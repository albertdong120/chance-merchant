"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { KeyName, KeyStatus } from "@/lib/keys";

/** One provider's key: whether it is set, and a box to add, replace or remove it. The saved key is never sent back here. */
export default function KeyForm({ name, label, powers, placeholder, href, status }: { name: KeyName; label: string; powers: string; placeholder: string; href: string; status: KeyStatus }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save(key: string | null) {
    setBusy(true);
    setError(null);
    const res = await fetch("/api/settings", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ name, key }) }).catch(() => null);
    const j = await res?.json().catch(() => null);
    setBusy(false);
    if (!res?.ok) return setError(j?.error ?? "Couldn't save. Try again.");
    setValue("");
    router.refresh(); // the page and the "add a key" notice are drawn on the server
  }

  return (
    <form
      className="field keyform"
      onSubmit={(e) => {
        e.preventDefault();
        void save(value);
      }}
    >
      <label className="lbl" htmlFor={`key-${name}`}>
        {label}
      </label>
      <span className="muted small">
        {powers} · <a href={href} target="_blank" rel="noopener noreferrer">Get a key ↗</a>
      </span>
      {status.source && (
        <span className="keyset">
          <span className="chip">Set · ends in {status.last4}</span>
          {status.source === "env" ? (
            <span className="muted small">From .env. Change it there.</span>
          ) : (
            <button type="button" className="link" onClick={() => save(null)} disabled={busy}>
              remove
            </button>
          )}
        </span>
      )}
      {status.source !== "env" && (
        <span className="keyrow">
          <input id={`key-${name}`} type="password" autoComplete="off" spellCheck={false} value={value} onChange={(e) => setValue(e.target.value)} placeholder={status.source ? "Paste a new key to replace it" : placeholder} />
          <button type="submit" disabled={busy || !value.trim()}>
            {busy ? "Saving…" : "Save"}
          </button>
        </span>
      )}
      {error && <span className="req small" role="alert">{error}</span>}
    </form>
  );
}
