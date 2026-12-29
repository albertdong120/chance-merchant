import { NextResponse } from "next/server";
import { ApplicationSchema } from "@/lib/types";
import { getCollege } from "@/lib/colleges";
import { saveDraft } from "@/lib/store";
import { fail } from "@/lib/errors";

/** Autosave. Shape-checked only; completeness is checked on submit. */
export async function PUT(req: Request) {
  const parsed = ApplicationSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail(400, "Invalid application");
  if (!getCollege(parsed.data.collegeId)) return fail(400, "Unknown college");
  try {
    return NextResponse.json({ updatedAt: saveDraft(parsed.data) });
  } catch (e) {
    return fail(500, "Couldn't save your draft. Try again.", e);
  }
}
