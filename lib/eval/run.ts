import "server-only";
import type { Application, ProviderId } from "../types";
import { getRun, updateRun, type Run } from "../store";
import { vendorProblem } from "../errors";
import { getCollege, type CollegeConfig } from "../colleges";
import { CHAIR_MODEL, MODELS, RefusalError, extractJSON, readerProviders, streamText, usageCost, type Usage, type UserPrompt } from "../llm/providers";
import { AGENTS, BANDS, EFFECTS, READER_GUIDE, outputFormat, outputShape, parseBand, type AgentDef, type AgentOutput } from "./agents";
import { computeFacts, renderApplication, renderFacts } from "./facts";
import { buildReport, chairGuide, chairShape, type Report } from "./report";
import { apiKey } from "../keys";
import { EventWriter, afterMarker, notesSplitter, thinkingSplitter } from "./events";
import { READER_LABEL } from "./labels";

/** One entry per model call (including failed/retried ones — they're billed too). */
type UsageLog = (Usage & { call: string })[];

/** Shown when a call fails, with what to do about it when we know (vendorProblem). The full cause is in the terminal. */
const READER_FAILED = "This reader couldn't finish its read.";
const RUN_FAILED = "The committee couldn't finish this read.";
const withProblem = (message: string, e: unknown) => [message, vendorProblem(e)].filter(Boolean).join(" ");

/** The longest the other Claude readers wait for the first one to begin streaming (see the specialists step). */
const CACHE_LEAD_MS = 3000;

/**
 * Runs one evaluation end to end. Called from after() in POST /api/evaluations,
 * so it outlives the request; everything the user sees goes through the run's files (lib/store.ts).
 */
export async function runEvaluation(evaluationId: string): Promise<void> {
  const events = new EventWriter(evaluationId);
  // only while the run is still live: one the status poll gave up on stays failed
  const setStatus = (patch: Partial<Run>) => updateRun(evaluationId, patch, true);
  const usage: UsageLog = [];
  const cost = (): Partial<Run> => {
    if (!usage.length) return {};
    const summary = summarizeUsage(usage);
    console.log(`[eval] ${evaluationId} cost ≈ ${summary.totalUsd == null ? "unknown" : `$${summary.totalUsd.toFixed(3)}`}`, summary.byModel);
    return { cost_usd: summary.totalUsd, usage: summary };
  };

  try {
    const run = getRun(evaluationId);
    if (!run) throw new Error("run not found");
    const app = run.input;
    const college = getCollege(run.college_id);
    if (!college) throw new Error(`unknown college ${run.college_id}`);
    const providers = readerProviders();
    if (!providers.length) throw new Error("No API key is set.");

    setStatus({ status: "running" });
    const agents = AGENTS.filter((a) => a.applies(app, college));
    events.push("committee", null, "status", `${agents.length} specialist readers × ${providers.map((p) => READER_LABEL[p]).join(" + ")} are reading the file…`);

    // ---- specialists: every agent on every provider, all in parallel ----
    // Every reader's prompt starts the same way (guide + file), and on Claude a cached prompt can only be
    // read once the call that writes it has begun streaming. So one Claude reader goes a moment ahead
    // (one that sees the essays, so it caches the file both with and without them) and the rest read its
    // cache. OpenAI readers don't wait: in testing its cache only served exact repeats of a whole prompt.
    const lead = agents.find((a) => a.seesEssays) ?? agents[0];
    const leadStarted = Promise.withResolvers<void>();
    let failure: unknown;
    const reads = await Promise.all(
      agents.flatMap((agent) =>
        providers.map(async (provider) => {
          const leads = provider === "claude" && agent === lead;
          try {
            if (provider === "claude" && !leads) await Promise.race([leadStarted.promise, new Promise((r) => setTimeout(r, CACHE_LEAD_MS))]);
            const out = await runAgent(agent, provider, app, college, events, usage, { cacheKey: `eval-${evaluationId}`, onStart: leads ? leadStarted.resolve : undefined });
            events.push(agent.id, provider, "result", JSON.stringify({ score: out.score, effect: out.effect, summary: out.summary }));
            return { agent, provider, out };
          } catch (e: any) {
            console.error(`[eval] ${evaluationId} ${agent.id}/${provider}:`, e?.message ?? e);
            events.push(agent.id, provider, "error", withProblem(READER_FAILED, e));
            failure ??= e;
            return null;
          } finally {
            if (leads) leadStarted.resolve();
          }
        })
      )
    );
    const ok = reads.filter((r): r is NonNullable<typeof r> => !!r);
    if (!ok.length) throw failure;

    // ---- chair ----
    events.push("committee", null, "status", "The chair is weighing the readers' notes…");
    const notes = agents
      .map((a) => {
        const rs = ok.filter((r) => r.agent.id === a.id);
        if (!rs.length) return `## ${a.label}\n(all reads failed)`;
        return `## ${a.label}\n${apart(rs.map((r) => r.out))}` + rs.map((r) => `### ${READER_LABEL[r.provider]}\n${JSON.stringify(r.out)}\n`).join("\n");
      })
      .join("\n\n");
    const facts = computeFacts(app, college);
    const chairUser = (p: ProviderId) =>
      `${renderApplication(app, college)}\n\n${renderFacts(facts)}\n\nSPECIALIST READERS' NOTES:\n${notes}\n\nReturn JSON exactly in this shape:\n${chairShape(college, app.round, p, app)}`;

    // Claude Opus chairs; if it's unavailable or declines, OpenAI takes the chair.
    const chairs: ProviderId[] = [...(apiKey("anthropic") ? (["claude"] as const) : []), ...providers.filter((p) => p !== "claude")];
    let chairRaw: unknown;
    for (const [i, p] of chairs.entries()) {
      try {
        const system = `${chairGuide(college, app.round, app)}\n\n${outputFormat(p, "200–400")}`;
        // medium effort: Opus thinking is billed as output and was the biggest single cost at "high"
        chairRaw = (await streamed(p, system, chairUser(p), "chair", events, usage, { model: p === "claude" ? CHAIR_MODEL : undefined, effort: "medium", maxTokens: 32000 })).json;
        break;
      } catch (e: any) {
        if (i === chairs.length - 1) throw e;
        console.error(`[eval] ${evaluationId} chair/${p}:`, e?.message ?? e);
        events.push("chair", p, "error", "The chair couldn't finish; a backup chair is taking over.");
      }
    }

    const report: Report = buildReport(chairRaw, college, app.round, { TEST: facts.testRating }, {
      agents: agents.map((a) => ({
        id: a.id,
        label: a.label,
        reads: ok.filter((r) => r.agent.id === a.id).map((r) => ({ provider: r.provider, ...r.out })),
      })),
      models: { readers: providers.map((p) => READER_LABEL[p]), chair: "Chair" },
    }, app);
    events.push("committee", null, "status", "Decision reached.");
    events.close();
    setStatus({ status: "done", report, ...cost() });
  } catch (e: any) {
    console.error("[eval]", evaluationId, e);
    const message = withProblem(RUN_FAILED, e);
    events.push("committee", null, "error", message);
    events.close();
    setStatus({ status: "error", error: message, ...cost() });
  }
}

async function runAgent(
  agent: AgentDef,
  provider: ProviderId,
  app: Application,
  college: CollegeConfig,
  events: EventWriter,
  usage: UsageLog,
  opts: { cacheKey?: string; onStart?: () => void } = {}
): Promise<AgentOutput> {
  // Ordered for prompt caching: what every reader of this file shares comes first (the guide, then the
  // file without essays and the facts, then the essays for the readers who see them) and this reader's own job last.
  const system = `${READER_GUIDE(college, app.round, app)}\n\n${outputFormat(provider, "120–250")}`;
  const facts = `\n\n${renderFacts(computeFacts(app, college))}`;
  const file = renderApplication(app, college, { essays: false });
  const full = renderApplication(app, college, { essays: agent.seesEssays });
  const job = `\n\n---\n\n${agent.focus(college, app)}\n\nReturn JSON exactly in this shape:\n${outputShape(agent, provider)}`;
  // the essays are the last thing rendered, so the file without them is the start of the file with them
  const user = full.startsWith(file) ? [file + facts, full.slice(file.length), job] : [full + facts, job];
  // low effort: the written notes carry the reasoning; extra hidden thinking mostly added cost
  const { json: raw, notes } = (await streamed(provider, system, user, agent.id, events, usage, { ...opts, effort: "low" })) as { json: any; notes: string };
  // the score is never the model's own number: it comes from the band, so both models share one scale
  const given = parseBand(raw?.band);
  // a reader's own limit (the fit reader: preparation alone, or essays nobody has seen) lowers the band, never raises it
  const cap = given && agent.cap?.(app, typeof raw?.details === "object" && raw.details ? raw.details : undefined, college);
  const band = given && cap && BANDS.indexOf(given.band) < BANDS.indexOf(cap) ? parseBand(cap) : given;
  const effect = EFFECTS.find((e) => e === String(raw?.effect ?? "").trim().toLowerCase());
  if (agent.output === "effect" ? !effect : !band) throw new Error(agent.output === "effect" ? "reader returned no effect" : "reader returned no band");
  return {
    notes,
    ...(agent.output === "effect" ? { effect } : { score: band!.score, band: band!.label }),
    summary: String(raw?.summary ?? ""),
    strengths: Array.isArray(raw?.strengths) ? raw.strengths.map(String).slice(0, 4) : [],
    concerns: Array.isArray(raw?.concerns) ? raw.concerns.map(String).slice(0, 4) : [],
    details: typeof raw?.details === "object" && raw.details ? raw.details : undefined,
  };
}

/** A line for the chair when two readers of a section are a full band or more apart, or disagree on an effect. */
function apart(outs: AgentOutput[]): string {
  const bands = outs.map((o) => parseBand(o.band)).filter((b) => !!b);
  const idx = bands.map((b) => BANDS.indexOf(b!.band));
  const effects = [...new Set(outs.map((o) => o.effect).filter(Boolean))];
  if (idx.length > 1 && Math.max(...idx) - Math.min(...idx) >= 1) return `(The readers are a band or more apart here: say in your comment whose reading the evidence supports, and rate from that one rather than splitting the difference.)\n`;
  if (effects.length > 1) return `(The readers disagree on the effect here: decide which the file supports.)\n`;
  return "";
}

/**
 * One model call whose reader notes stream to the live feed (OpenAI: the prose
 * before ===JSON===; Claude: the JSON "notes" field). Returns the parsed JSON
 * and the notes. Malformed JSON is usually a one-off, so it retries once
 * without re-streaming to the feed.
 */
async function streamed(
  provider: ProviderId,
  system: string,
  user: UserPrompt,
  agent: string,
  events: EventWriter,
  usage: UsageLog,
  opts: { model?: string; effort?: "low" | "medium" | "high"; maxTokens?: number; cacheKey?: string; onStart?: () => void } = {}
): Promise<{ json: any; notes: string }> {
  const attempt = async (live: boolean) => {
    const feed = (t: string) => live && events.push(agent, provider, "thinking", t);
    const split = provider === "claude" ? notesSplitter(feed) : thinkingSplitter(feed);
    await streamText(provider, system, user, { ...opts, onDelta: split.push, onUsage: (u) => usage.push({ ...u, call: `${agent}/${provider}` }) });
    const text = split.text();
    const json: any = extractJSON(afterMarker(text));
    const at = text.indexOf("===JSON===");
    const notes = provider === "claude" ? String(json?.notes ?? "") : (at >= 0 ? text.slice(0, at) : "").trim();
    return { json, notes };
  };
  try {
    return await attempt(true);
  } catch (e) {
    if (!(e instanceof SyntaxError) || e instanceof RefusalError) throw e;
    return attempt(false);
  }
}

function summarizeUsage(log: UsageLog) {
  const byModel: Record<string, { calls: number; input: number; cached?: number; output: number; usd: number }> = {};
  for (const u of log) {
    const m = (byModel[u.model] ??= { calls: 0, input: 0, cached: 0, output: 0, usd: 0 });
    m.calls++;
    m.input += u.input;
    m.cached = (m.cached ?? 0) + (u.cached ?? 0);
    m.output += u.output;
    m.usd += usageCost(u) ?? 0;
  }
  // a model with no listed price (set through .env) makes the total unknown rather than too low
  const totalUsd = log.every((u) => usageCost(u) != null) ? Object.values(byModel).reduce((s, m) => s + m.usd, 0) : null;
  return { totalUsd, byModel, calls: log.map((u) => ({ call: u.call, model: u.model, input: u.input, cached: u.cached ?? 0, output: u.output, usd: usageCost(u) })) };
}
