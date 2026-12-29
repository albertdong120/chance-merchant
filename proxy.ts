import { NextResponse, type NextRequest } from "next/server";

/** Request bodies are refused above these sizes before anything reads them. */
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // /api/transcript and /api/import: a 4 MB file plus the form wrapping
const MAX_JSON_BYTES = 256 * 1024; // everything else: a full application is ≈30 KB

const refuse = (status: number, error: string) => NextResponse.json({ error }, { status });

/** "localhost:3025" → true. Anything that isn't this computer's own loopback name → false. */
function isLocal(host: string | null): boolean {
  if (!host) return false;
  try {
    return ["localhost", "127.0.0.1", "[::1]"].includes(new URL(`http://${host}`).hostname);
  } catch {
    return false;
  }
}

/**
 * The app has no sign-in, so this is what keeps other people and other websites out. The server listens on this
 * computer only (package.json), and:
 * - a request must be addressed to localhost. A website can point its own domain at 127.0.0.1 and have the browser
 *   send requests here ("DNS rebinding"); those arrive with that domain as their Host and are refused.
 * - a request that changes something must come from our own pages: browsers send Origin on every cross-site write.
 * - bodies are bounded.
 */
export function proxy(request: NextRequest) {
  const host = request.headers.get("host");
  if (!isLocal(host)) return refuse(403, "This app only answers on localhost.");

  if (!["GET", "HEAD", "OPTIONS"].includes(request.method)) {
    let from: string | null = null;
    try {
      from = new URL(request.headers.get("origin") ?? request.headers.get("referer") ?? "").host;
    } catch {}
    if (from !== host) return refuse(403, "Request refused.");

    const path = request.nextUrl.pathname;
    const length = Number(request.headers.get("content-length") ?? NaN);
    // a body with no declared length can't be bounded here, so it is refused (browsers always send one)
    if (request.body && !Number.isFinite(length)) return refuse(411, "Request refused.");
    if (length > (path === "/api/transcript" || path === "/api/import" ? MAX_UPLOAD_BYTES : MAX_JSON_BYTES)) return refuse(413, "That request is too large.");
  }
  return NextResponse.next();
}

export const config = { matcher: ["/", "/portal/:path*", "/api/:path*"] };
