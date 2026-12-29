import { NextResponse } from "next/server";
import { isKeyName, keyStatus, saveKey } from "@/lib/keys";
import { fail } from "@/lib/errors";

/** Save ({ name, key }) or remove ({ name, key: null }) an API key. The reply says whether it is set, never the key itself. */
export async function PUT(req: Request) {
  const body = await req.json().catch(() => null);
  if (!isKeyName(body?.name)) return fail(400, "Unknown key.");
  const { name } = body;
  if (keyStatus(name).source === "env") return fail(409, "This key is set in .env. Change it there and restart the app.");
  let key: string | null = null;
  if (body.key !== null) {
    key = typeof body.key === "string" ? body.key.trim() : "";
    // it goes into a request header, so visible ASCII only
    if (!key || !/^[\x21-\x7e]{20,400}$/.test(key)) return fail(400, "That doesn't look like an API key. Copy the whole key and paste it again.");
    if (name === "openai" && key.startsWith("sk-ant-")) return fail(400, "That is an Anthropic key. Paste it in the Anthropic box.");
    if (name === "anthropic" && !key.startsWith("sk-ant-")) return fail(400, "Anthropic keys start with sk-ant-. Copy the whole key and paste it again.");
  }
  try {
    saveKey(name, key);
  } catch (e) {
    return fail(500, "Couldn't save the key. Check that the data folder can be written to.", e);
  }
  return NextResponse.json(keyStatus(name));
}
