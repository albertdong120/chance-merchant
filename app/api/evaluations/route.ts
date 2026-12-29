import { NextResponse, after } from "next/server";
import { ApplicationSchema } from "@/lib/types";
import { getCollege } from "@/lib/colleges";
import { missingFields } from "@/lib/validate";
import { runEvaluation } from "@/lib/eval/run";
import { failIfStale } from "@/lib/eval/stale";
import { readerProviders } from "@/lib/llm/providers";
import { createRun, isLive, listRuns } from "@/lib/store";
import { fail } from "@/lib/errors";

export const runtime = "nodejs";
// The committee runs inside after(), which shares this route's time budget.
export const maxDuration = 300;

/** Start an evaluation ({ application }). It runs in the background; the reply is 202 { id }. */
export async function POST(req: Request) {
  if (!readerProviders().length) return fail(503, "Add an API key in Settings first.", undefined, { needsKey: true });
  const body = await req.json().catch(() => null);
  // "Run again" re-submits a stored evaluation's input
  const parsed = ApplicationSchema.safeParse(body?.application);
  if (!parsed.success) return fail(400, "Invalid application");
  const college = getCollege(parsed.data.collegeId);
  if (!college) return fail(400, "Unknown college");
  const missing = missingFields(parsed.data, college);
  if (missing.length) return fail(400, "Missing required fields", undefined, { missing });

  try {
    // One run at a time, so a double click doesn't pay for two.
    const live = listRuns().map(failIfStale).find(isLive);
    if (live) return fail(409, "You already have an evaluation running.", undefined, { id: live.id });
    const { id } = createRun(parsed.data);
    after(() => runEvaluation(id));
    return NextResponse.json({ id }, { status: 202 });
  } catch (e) {
    return fail(500, "Couldn't start the run. Try again.", e);
  }
}
