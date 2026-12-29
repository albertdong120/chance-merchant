import "server-only";
import { isLive, lastActivity, updateRun, type Run } from "../store";

const STALE_MESSAGE = "The evaluation stopped responding (the app may have been closed or restarted). Run it again.";

/** A running job that has written nothing for this long is assumed dead (the server stopped mid-run). */
const STALE_MS = 4 * 60 * 1000;

/** Marks a dead run failed, so it doesn't sit "In committee…" forever or block the next one. Returns the run as it now is. */
export function failIfStale(run: Run): Run {
  if (!isLive(run) || Date.now() - lastActivity(run) <= STALE_MS) return run;
  const patch = { status: "error" as const, error: STALE_MESSAGE };
  updateRun(run.id, patch, true);
  return { ...run, ...patch };
}
