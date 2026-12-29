import { NextResponse } from "next/server";
import { TRANSCRIPT_MAX_BYTES, sniffType } from "@/lib/transcript";
import { NotApplicationError, extractApplication } from "@/lib/import";
import { getCollege } from "@/lib/colleges";
import { fail, vendorProblem } from "@/lib/errors";

export const runtime = "nodejs";
export const maxDuration = 120;

/** Read an uploaded application PDF (the Common App's preview) into form fields. The file is read in memory and never stored. */
export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return fail(400, "No file");
  if (file.size > TRANSCRIPT_MAX_BYTES) return fail(400, "File is over 4 MB.");
  const bytes = await file.arrayBuffer();
  if (sniffType(bytes) !== "application/pdf") return fail(400, "Upload a PDF.");
  try {
    // the open college's own questions can be filled too; an unknown id just means none
    return NextResponse.json(await extractApplication(bytes, getCollege(String(form?.get("collegeId") ?? ""))));
  } catch (e) {
    return fail(422, e instanceof NotApplicationError ? e.message : vendorProblem(e) ?? "Couldn't read that file. Try again, or fill the form in by hand.", e);
  }
}
