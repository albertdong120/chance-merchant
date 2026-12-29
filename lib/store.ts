import "server-only";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { ApplicationSchema, type Application } from "./types";
import type { Report } from "./eval/report";
import type { EventKind } from "./eval/events";

/**
 * Everything the app remembers, as plain files on this computer:
 *
 *   data/drafts/<collegeId>.json     one autosaved draft per college
 *   data/runs/<runId>.json           one run: the application as it was sent, its status and the report
 *   data/runs/<runId>.events.jsonl   that run's live feed, one event per line
 *   data/settings.json               API keys added on the Settings page (lib/keys.ts)
 *
 * The folder is git-ignored and readable only by the account that runs the server. Calls are synchronous on purpose:
 * within the one server process nothing can run between a read and the write that follows it, so no locks are needed.
 */
const DATA = process.env.DATA_DIR || path.join(/*turbopackIgnore: true*/ process.cwd(), "data");
const DRAFTS = path.join(DATA, "drafts");
const RUNS = path.join(DATA, "runs");

const isUuid = (s: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(s);
const isSlug = (s: string) => /^[a-z0-9-]{1,40}$/.test(s);

/** Written beside the target, then renamed over it, so a crash never leaves half a file. */
function writeJson(file: string, value: unknown) {
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  const tmp = `${file}.${randomUUID()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, file);
}

/** The file's contents, or null if it isn't there. A file that can't be parsed is reported in the log and skipped. */
function readJson(file: string): any {
  let text: string;
  try {
    text = fs.readFileSync(file, "utf8");
  } catch (e: any) {
    if (e.code === "ENOENT") return null;
    throw e;
  }
  try {
    return JSON.parse(text);
  } catch {
    console.error(`[store] ${file} isn't valid JSON; ignoring it`);
    return null;
  }
}

const list = (dir: string) => {
  try {
    return fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
  } catch {
    return [];
  }
};

// ---------- drafts ----------

export function saveDraft(app: Application): string {
  if (!isSlug(app.collegeId)) throw new Error("bad college id");
  const updatedAt = new Date().toISOString();
  writeJson(path.join(DRAFTS, `${app.collegeId}.json`), { updatedAt, data: app });
  return updatedAt;
}

/** Every saved draft, newest first. One that no longer fits the schema is left out. */
export function listDrafts(): { collegeId: string; data: Application }[] {
  return list(DRAFTS)
    .flatMap((f) => {
      const row = readJson(path.join(DRAFTS, f));
      const parsed = ApplicationSchema.safeParse(row?.data);
      return parsed.success ? [{ collegeId: f.slice(0, -".json".length), updatedAt: String(row.updatedAt ?? ""), data: parsed.data }] : [];
    })
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .map(({ collegeId, data }) => ({ collegeId, data }));
}

/** The transcript belongs to the shared profile, so removing it clears it from every college's draft. */
export function removeTranscriptFromDrafts() {
  for (const { data } of listDrafts()) if (data.transcript) saveDraft({ ...data, transcript: null });
}

// ---------- runs ----------

export interface Run {
  id: string;
  college_id: string;
  status: "queued" | "running" | "done" | "error";
  input: Application;
  report: Report | null;
  error: string | null;
  /** what the model calls cost, estimated from PRICES (lib/llm/providers.ts); null for a model with no listed price */
  cost_usd: number | null;
  /** token counts per model and per call */
  usage: unknown;
  created_at: string;
  updated_at: string;
}

export interface RunEvent {
  id: number;
  agent: string;
  provider: string | null;
  kind: EventKind;
  content: string;
}

const runFile = (id: string) => {
  if (!isUuid(id)) throw new Error("bad run id");
  return path.join(RUNS, `${id}.json`);
};
const eventsFile = (id: string) => runFile(id).replace(/\.json$/, ".events.jsonl");

export function createRun(input: Application): Run {
  const now = new Date().toISOString();
  const run: Run = { id: randomUUID(), college_id: input.collegeId, status: "queued", input, report: null, error: null, cost_usd: null, usage: null, created_at: now, updated_at: now };
  writeJson(runFile(run.id), run);
  return run;
}

export const getRun = (id: string): Run | null => (isUuid(id) ? readJson(runFile(id)) : null);

/** Newest first. */
export const listRuns = (): Run[] =>
  list(RUNS)
    .map((f) => getRun(f.slice(0, -".json".length)))
    .filter((r): r is Run => !!r)
    .sort((a, b) => b.created_at.localeCompare(a.created_at));

/** Changes a run, unless it has been deleted, or (with `onlyLive`) has already finished or been given up on. */
export function updateRun(id: string, patch: Partial<Run>, onlyLive = false) {
  const run = getRun(id);
  if (!run || (onlyLive && !isLive(run))) return;
  writeJson(runFile(id), { ...run, ...patch, updated_at: new Date().toISOString() });
}

export const isLive = (r: Pick<Run, "status">) => r.status === "queued" || r.status === "running";

export function deleteRun(id: string) {
  fs.rmSync(runFile(id), { force: true });
  fs.rmSync(eventsFile(id), { force: true });
}

export function appendEvents(id: string, events: Omit<RunEvent, "id">[]) {
  if (!events.length || !fs.existsSync(runFile(id))) return;
  fs.appendFileSync(eventsFile(id), events.map((e) => JSON.stringify(e) + "\n").join(""), { mode: 0o600 });
}

/** The feed after event number `after` (events are numbered from 1 in the order they were written). */
export function readEvents(id: string, after = 0): RunEvent[] {
  let text: string;
  try {
    text = fs.readFileSync(eventsFile(id), "utf8");
  } catch {
    return [];
  }
  return text
    .split("\n")
    .filter(Boolean)
    .map((line, i) => ({ id: i + 1, ...JSON.parse(line) }))
    .slice(after);
}

/** When the run last did anything: its newest event, or its own last change. */
export function lastActivity(run: Run): number {
  const changed = new Date(run.updated_at).getTime();
  try {
    return Math.max(changed, fs.statSync(eventsFile(run.id)).mtimeMs);
  } catch {
    return changed;
  }
}

// ---------- settings ----------

const SETTINGS = path.join(DATA, "settings.json");
export const readSettings = (): Record<string, unknown> => readJson(SETTINGS) ?? {};
export const writeSettings = (settings: Record<string, unknown>) => writeJson(SETTINGS, settings);
