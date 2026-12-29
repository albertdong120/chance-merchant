import { NextResponse } from "next/server";
import { TRANSCRIPT_MAX_BYTES, extractTranscript, sniffType } from "@/lib/transcript";
import { removeTranscriptFromDrafts } from "@/lib/store";
import { apiKey } from "@/lib/keys";
import { fail, vendorProblem } from "@/lib/errors";

export const runtime = "nodejs";
export const maxDuration = 120;

/** Read a transcript's text once with a cheap model. The file itself isn't kept; the form saves the text on the draft. */
export async function POST(req: Request) {
  if (!apiKey("openai")) return fail(503, "Reading a transcript needs an OpenAI API key. Add one in Settings.");
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return fail(400, "No file");
  if (file.size > TRANSCRIPT_MAX_BYTES) return fail(400, "File is over 4 MB.");
  const bytes = await file.arrayBuffer();
  // The type comes from the file's own bytes, not from what the browser said it was.
  const type = sniffType(bytes);
  if (!type) return fail(400, "Upload a PDF, PNG, JPG or WebP.");
  try {
    const text = await extractTranscript(bytes, type);
    // the form names the file; keep only what a file name needs
    const fileName = file.name.replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 200) || "transcript";
    return NextResponse.json({ fileName, text });
  } catch (e) {
    return fail(422, vendorProblem(e) ?? "Couldn't read the transcript. Try again, or try a clearer scan.", e);
  }
}

/** Remove the transcript from every saved draft. Past runs keep their copy until they are deleted. */
export async function DELETE() {
  try {
    removeTranscriptFromDrafts();
  } catch (e) {
    return fail(500, "Couldn't remove the transcript. Try again.", e);
  }
  return NextResponse.json({ ok: true });
}
