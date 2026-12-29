import "server-only";
import { NextResponse } from "next/server";

/** An error reply: `message` goes to the page, the cause to the terminal. */
export function fail(status: number, message: string, cause?: unknown, extra?: Record<string, unknown>): NextResponse {
  if (cause !== undefined) console.error(`[api] ${status} ${message}`, cause instanceof Error ? cause.message : cause);
  return NextResponse.json({ error: message, ...extra }, { status });
}

/**
 * What a failed model call means for the person running the app, in words they can act on. The vendor's own message
 * is in the terminal.
 */
export function vendorProblem(e: unknown): string | null {
  const m = e instanceof Error ? e.message : String(e);
  if (/\b401\b|invalid.{0,12}api.?key|incorrect api key|authentication/i.test(m)) return "The API key was refused. Check it in Settings.";
  if (/credit balance|insufficient_quota|exceeded your current quota|billing/i.test(m)) return "The API account is out of credit. Add credit with the provider, then try again.";
  if (/\b429\b|rate.?limit/i.test(m)) return "The provider's rate limit was reached. Wait a minute and try again.";
  if (/\b404\b|model.{0,40}(not found|does not exist)|do not have access/i.test(m)) return "Your API key can't use the chosen model. See the model settings in .env.example.";
  return null;
}
