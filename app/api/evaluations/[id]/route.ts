import { NextResponse } from "next/server";
import { failIfStale } from "@/lib/eval/stale";
import { deleteRun, getRun, isLive, readEvents } from "@/lib/store";
import { fail } from "@/lib/errors";

export const runtime = "nodejs";

/** Status + live events after ?after=<lastEventId> + the report once done. Polled by the evaluation page. */
export async function GET(req: Request, ctx: RouteContext<"/api/evaluations/[id]">) {
  const { id } = await ctx.params;
  const run = getRun(id);
  if (!run) return fail(404, "Not found");
  const after = Number(new URL(req.url).searchParams.get("after")) || 0;
  const { usage: _, ...evaluation } = failIfStale(run);
  return NextResponse.json({ evaluation, events: readEvents(id, after) });
}

/** Delete one run: its saved application copy, report and feed. */
export async function DELETE(_req: Request, ctx: RouteContext<"/api/evaluations/[id]">) {
  const { id } = await ctx.params;
  const run = getRun(id);
  if (!run) return fail(404, "Not found");
  if (isLive(failIfStale(run))) return fail(409, "This run is still in committee. Delete it once it has finished.");
  try {
    deleteRun(id);
  } catch (e) {
    return fail(500, "Couldn't delete this run. Try again.", e);
  }
  return NextResponse.json({ ok: true });
}
