import "server-only";
import type { ProviderId } from "../types";
import { apiKey } from "../keys";

/**
 * Thin fetch-based streaming clients (no SDKs — one code path for every
 * provider). Model IDs change often; override with env vars rather than
 * editing code.
 */
export const MODELS: Record<ProviderId, string> = {
  claude: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5",
  openai: process.env.OPENAI_MODEL || "gpt-5.6-terra",
  gemini: process.env.GEMINI_MODEL || "gemini-3.5-flash",
};
/** the committee chair — the strongest model, used once per evaluation */
export const CHAIR_MODEL = process.env.CHAIR_MODEL || "claude-opus-5-5";

const TIMEOUT_MS = 240_000;

/**
 * USD per 1M tokens [input, output, cached input]. Output includes hidden reasoning
 * tokens, which both providers bill. Cached input defaults to a tenth of the input
 * price. Verify against the providers' pricing pages.
 */
export const PRICES: Record<string, [number, number, number?]> = {
  "claude-opus-5-5": [4, 20, 0.2],
  "claude-sonnet-5-5": [2, 10],
  "claude-haiku-4-5": [1, 5],
  "gpt-5.6-terra": [2, 12],
  "gpt-5.6-luna": [0.2, 1.2],
  "gpt-6-luna": [0.1, 0.5],
};

export interface Usage {
  model: string;
  input: number;
  output: number;
  /** the part of `input` served from the prompt cache, billed at about a tenth of the input price */
  cached?: number;
  /** Claude: the part of `input` written to the prompt cache, billed at 1.25× the input price */
  cacheWrite?: number;
  /** OpenAI: the call ran on the Flex tier, billed at half price */
  flex?: boolean;
}

export const usageCost = (u: Usage): number | null => {
  const p = PRICES[u.model];
  if (!p) return null;
  const cached = Math.min(u.cached ?? 0, u.input);
  const written = Math.min(u.cacheWrite ?? 0, u.input - cached);
  return (((u.input - cached - written) * p[0] + written * p[0] * 1.25 + cached * (p[2] ?? p[0] * 0.1) + u.output * p[1]) / 1e6) * (u.flex ? 0.5 : 1);
};

/** Providers that sit on the reading panel. Gemini is supported but not used by default. */
export function readerProviders(): ProviderId[] {
  const out: ProviderId[] = [];
  if (apiKey("anthropic")) out.push("claude");
  if (apiKey("openai")) out.push("openai");
  return out;
}

export interface StreamOpts {
  /** override the provider's default model (used for the chair) */
  model?: string;
  effort?: "low" | "medium" | "high";
  maxTokens?: number;
  onDelta?: (text: string) => void;
  /** Claude: called once the response has begun streaming; from then on other calls can read the prompt prefix this one cached */
  onStart?: () => void;
  /** OpenAI: routes calls that share a prompt prefix to the same cache */
  cacheKey?: string;
  /** reported once the stream finishes */
  onUsage?: (u: Usage) => void;
}

/**
 * The user message, either whole or in parts. Parts are for calls that share the start of their prompt
 * with other calls: put what is shared first and what differs last. On Claude the system prompt and
 * every part but the last are then cached (it needs the boundaries marked); OpenAI and Gemini cache
 * by themselves and get the parts joined. The model reads them as one text, so each carries its own spacing.
 */
export type UserPrompt = string | string[];

/** Streams a completion, calling onDelta for each text chunk. Resolves to the full text. */
export async function streamText(provider: ProviderId, system: string, user: UserPrompt, opts: StreamOpts = {}): Promise<string> {
  if (provider === "claude") return claudeStream(system, user, opts);
  const whole = typeof user === "string" ? user : user.join("");
  if (provider === "openai") return openaiStream(system, whole, opts);
  return geminiStream(system, whole, opts);
}

export class RefusalError extends Error {}

export function extractJSON(text: string): unknown {
  const cleaned = text.replace(/```(?:json)?/g, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start >= 0 && end > start) return JSON.parse(cleaned.slice(start, end + 1));
    throw new SyntaxError("Model did not return JSON");
  }
}

// ---------- SSE plumbing ----------

async function open(url: string, headers: Record<string, string>, body: unknown): Promise<Response> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok || !res.body) {
    const json: any = await res.json().catch(() => ({}));
    const msg = json?.error?.message || json?.error || res.statusText;
    throw new Error(`${res.status}: ${typeof msg === "string" ? msg : JSON.stringify(msg)}`);
  }
  return res;
}

/** Yields each `data:` payload of a server-sent-events body. */
async function* sse(res: Response): AsyncGenerator<string> {
  const reader = res.body!.getReader();
  const dec = new TextDecoder();
  let buf = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let i: number;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i).replace(/\r$/, "");
      buf = buf.slice(i + 1);
      if (line.startsWith("data:")) yield line.slice(5).trim();
    }
  }
}

// ---------- providers ----------

async function claudeStream(system: string, user: UserPrompt, o: StreamOpts): Promise<string> {
  // 5-minute cache: the calls that share a prefix all start within seconds of each other
  const cache = { cache_control: { type: "ephemeral" } };
  const parts = typeof user === "string" ? null : user.filter(Boolean);
  const res = await open(
    "https://api.anthropic.com/v1/messages",
    {
      "x-api-key": apiKey("anthropic")!,
      "anthropic-version": "2023-06-01",
      // on a safety-classifier decline, re-run on Anthropic's recommended fallback model
      "anthropic-beta": "server-side-fallback-2026-07-01",
    },
    {
      model: o.model ?? MODELS.claude,
      max_tokens: o.maxTokens ?? 16000,
      stream: true,
      fallbacks: "default",
      thinking: { type: "adaptive" },
      output_config: { effort: o.effort ?? "medium" },
      system: parts ? [{ type: "text", text: system, ...cache }] : system,
      messages: [{ role: "user", content: parts ? parts.map((text, i) => ({ type: "text", text, ...(i < parts.length - 1 && cache) })) : user }],
    }
  );
  let text = "";
  let stop = "";
  const usage: Usage = { model: o.model ?? MODELS.claude, input: 0, output: 0 };
  for await (const data of sse(res)) {
    const ev = JSON.parse(data);
    if (ev.type === "message_start") {
      const u = ev.message?.usage ?? {};
      usage.cached = u.cache_read_input_tokens ?? 0;
      usage.cacheWrite = u.cache_creation_input_tokens ?? 0;
      usage.input = (u.input_tokens ?? 0) + usage.cacheWrite + usage.cached;
      o.onStart?.();
    } else if (ev.type === "content_block_delta" && ev.delta?.type === "text_delta") {
      text += ev.delta.text;
      o.onDelta?.(ev.delta.text);
    } else if (ev.type === "message_delta") {
      stop = ev.delta?.stop_reason ?? stop;
      usage.output = ev.usage?.output_tokens ?? usage.output; // includes thinking tokens
    } else if (ev.type === "error") {
      throw new Error(ev.error?.message ?? "stream error");
    }
  }
  o.onUsage?.(usage);
  if (stop === "refusal") throw new RefusalError("The model declined this request (safety filter)");
  return text;
}

async function openaiStream(system: string, user: string, o: StreamOpts): Promise<string> {
  const res = await open(
    "https://api.openai.com/v1/chat/completions",
    { authorization: `Bearer ${apiKey("openai")}` },
    {
      model: o.model ?? MODELS.openai,
      stream: true,
      stream_options: { include_usage: true },
      max_completion_tokens: o.maxTokens ?? 16000,
      ...(o.cacheKey && { prompt_cache_key: o.cacheKey }),
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }
  );
  let text = "";
  for await (const data of sse(res)) {
    if (data === "[DONE]") break;
    const chunk = JSON.parse(data);
    const delta = chunk.choices?.[0]?.delta?.content;
    if (delta) {
      text += delta;
      o.onDelta?.(delta);
    }
    // the last chunk carries usage; completion_tokens includes reasoning tokens
    if (chunk.usage)
      o.onUsage?.({
        model: o.model ?? MODELS.openai,
        input: chunk.usage.prompt_tokens ?? 0,
        output: chunk.usage.completion_tokens ?? 0,
        cached: chunk.usage.prompt_tokens_details?.cached_tokens ?? 0,
      });
  }
  return text;
}

// Unused today: readerProviders() never returns it. If you turn it on, say so in the README, which names every company
// that receives application text.
async function geminiStream(system: string, user: string, o: StreamOpts): Promise<string> {
  const model = encodeURIComponent(o.model ?? MODELS.gemini);
  const res = await open(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`,
    { "x-goog-api-key": process.env.GEMINI_API_KEY! },
    {
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: user }] }],
      generationConfig: { maxOutputTokens: o.maxTokens ?? 16000 },
    }
  );
  let text = "";
  for await (const data of sse(res)) {
    const parts = JSON.parse(data).candidates?.[0]?.content?.parts ?? [];
    const delta = parts.map((p: any) => p.text ?? "").join("");
    if (delta) {
      text += delta;
      o.onDelta?.(delta);
    }
  }
  return text;
}
