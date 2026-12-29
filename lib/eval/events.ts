import { appendEvents } from "../store";

export type EventKind = "status" | "thinking" | "result" | "error";
interface Pending {
  agent: string;
  provider: string | null;
  kind: EventKind;
  content: string;
}

/**
 * Buffers the live feed and writes it to the run's events file in batches
 * (~every 750ms), so a dozen parallel token streams don't become thousands of
 * writes. Consecutive thinking chunks from the same stream are merged.
 */
export class EventWriter {
  private queue: Pending[] = [];
  private timer: ReturnType<typeof setInterval>;

  constructor(private runId: string) {
    this.timer = setInterval(() => this.flush(), 750);
  }

  push(agent: string, provider: string | null, kind: EventKind, content: string) {
    const last = this.queue[this.queue.length - 1];
    if (kind === "thinking" && last && last.kind === "thinking" && last.agent === agent && last.provider === provider) {
      last.content += content;
      return;
    }
    this.queue.push({ agent, provider, kind, content });
  }

  flush() {
    try {
      appendEvents(this.runId, this.queue.splice(0));
    } catch (e: any) {
      console.error("[eval] events not written:", e.message);
    }
  }

  close() {
    clearInterval(this.timer);
    this.flush();
  }
}

export const MARKER = "===JSON===";

/**
 * Splits a streamed "think out loud, then ===JSON===, then JSON" response:
 * forwards only the prose part to `emit`, holding back a few characters so a
 * marker split across chunks never leaks into the feed.
 */
export function thinkingSplitter(emit: (text: string) => void) {
  let full = "";
  let sent = 0;
  let done = false;
  return {
    push(delta: string) {
      full += delta;
      if (done) return;
      const at = full.indexOf(MARKER);
      const visibleEnd = at >= 0 ? at : Math.max(sent, full.length - MARKER.length);
      if (visibleEnd > sent) emit(full.slice(sent, visibleEnd));
      sent = visibleEnd;
      if (at >= 0) done = true;
    },
    text: () => full,
  };
}

/**
 * Streams the value of the top-level "notes" string out of JSON that is still
 * arriving (Claude's reader notes), decoding escapes and holding back any
 * escape sequence split across chunks.
 */
export function notesSplitter(emit: (text: string) => void) {
  let full = "";
  let pos = -1; // index in `full` of the next unread char inside the notes string
  let done = false;
  const SIMPLE: Record<string, string> = { n: "\n", t: "\t", r: "", '"': '"', "\\": "\\", "/": "/", b: "", f: "" };
  return {
    push(delta: string) {
      full += delta;
      if (done) return;
      if (pos < 0) {
        const m = /"notes"\s*:\s*"/.exec(full);
        if (!m) return;
        pos = m.index + m[0].length;
      }
      let out = "";
      while (pos < full.length) {
        const c = full[pos];
        if (c === '"') {
          done = true;
          break;
        }
        if (c !== "\\") {
          out += c;
          pos++;
          continue;
        }
        const n = full[pos + 1];
        if (n === undefined) break; // wait for the rest of the escape
        if (n === "u") {
          if (pos + 6 > full.length) break;
          out += String.fromCharCode(parseInt(full.slice(pos + 2, pos + 6), 16));
          pos += 6;
        } else {
          out += SIMPLE[n] ?? n;
          pos += 2;
        }
      }
      if (out) emit(out);
    },
    text: () => full,
  };
}

/** The JSON part of a finished response. */
export function afterMarker(text: string): string {
  const at = text.indexOf(MARKER);
  return at >= 0 ? text.slice(at + MARKER.length) : text;
}
