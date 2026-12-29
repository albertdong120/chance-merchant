"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useBackdropClose } from "@/app/_ui/useBackdropClose";

/** Asked before every run, because a run spends money on the API keys of whoever runs the app. */
export default function RunDialog({ application, collegeName, onClose }: { application: unknown; collegeName?: string; onClose: () => void }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [needsKey, setNeedsKey] = useState(false);
  const backdrop = useBackdropClose(() => !busy && dialog.current?.close());

  useEffect(() => dialog.current?.showModal(), []);

  async function start() {
    setBusy(true);
    setError(null);
    setNeedsKey(false);
    try {
      const res = await fetch("/api/evaluations", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ application }) });
      const j = await res.json();
      // 409: a run is already going, so show that one
      if (res.ok || (res.status === 409 && j.id)) return router.push(`/portal/history/${j.id}`);
      setNeedsKey(!!j.needsKey);
      throw new Error(j.missing ? `Missing: ${j.missing.join("; ")}` : j.error);
    } catch (e: any) {
      setError(e.message ?? String(e));
      setBusy(false);
    }
  }

  return (
    <dialog ref={dialog} className="popup" aria-labelledby="run-title" onClose={onClose} {...backdrop}>
      <div className="popup-box">
        <header>
          <h2 id="run-title">Send to the committee?</h2>
          <span>{collegeName ? `One read · ${collegeName}` : "One read"}</span>
          <button type="button" className="popup-close" onClick={() => dialog.current?.close()} disabled={busy} aria-label="Close">
            ×
          </button>
        </header>
        <p>
          This makes up to about 15 AI calls with your own API keys. A read costs roughly <b>40–50¢</b> with both keys set, billed by Anthropic and OpenAI.
        </p>
        <button type="button" className={`primary${busy ? " sending" : ""}`} onClick={start} disabled={busy}>
          {busy ? "Sending to the committee…" : <>Get chanced <span className="arrow">→</span></>}
        </button>
        <p className="popup-note">Your application is sent to those companies to be read. The result is an AI estimate, not an admissions decision.</p>
        {error && (
          <div className="warn">
            ⚠ {error} {needsKey && <Link href="/portal/settings">Open Settings</Link>}
          </div>
        )}
      </div>
    </dialog>
  );
}
