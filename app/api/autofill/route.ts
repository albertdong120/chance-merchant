import { NextResponse } from "next/server";
import { AUTOFILL_KINDS, AUTOFILL_MAX_CHARS, NoKeyError, extractRows, type AutofillKind } from "@/lib/autofill";
import { fail, vendorProblem } from "@/lib/errors";

export const runtime = "nodejs";
export const maxDuration = 90;

/** Read pasted text into activity rows or honor rows ({ kind, text }). Nothing is stored. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const kind = body?.kind as AutofillKind;
  if (!AUTOFILL_KINDS.includes(kind)) return fail(400, "Unknown autofill kind");
  const text = String(body?.text ?? "").slice(0, AUTOFILL_MAX_CHARS);
  if (!text.trim()) return fail(400, `Paste your ${kind} first.`);
  try {
    return NextResponse.json(await extractRows(kind, text));
  } catch (e) {
    if (e instanceof NoKeyError) return fail(503, e.message);
    return fail(422, vendorProblem(e) ?? "Couldn't read that. Try again, or fill the rows in by hand.", e);
  }
}
