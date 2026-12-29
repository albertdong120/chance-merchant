"use client";

import { useEffect, useRef, useState } from "react";
import type { Report } from "@/lib/eval/report";
import { useBackdropClose } from "@/app/_ui/useBackdropClose";
import { drawShareCard, shareFileName } from "./shareCard";

type Done = "share" | "image" | null;

/**
 * The result as an image to copy, download or hand to the system's share sheet. The card is drawn here, in the browser,
 * as soon as the box opens, so the share sheet can be given a finished file inside the click (Safari refuses otherwise).
 * Nothing is uploaded.
 */
export default function ShareDialog({ report, collegeName, round, placement, onClose }: { report: Report; collegeName: string; round: string; placement?: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const backdrop = useBackdropClose(() => dialog.current?.close());
  const [showHeadline, setShowHeadline] = useState(true);
  const [card, setCard] = useState<{ blob: Blob; url: string } | null>(null);
  const [failed, setFailed] = useState(false);
  const [done, setDone] = useState<Done>(null);
  // what this browser can do, checked after mount so the first render matches the server's
  const [can, setCan] = useState({ share: false, copy: false });

  useEffect(() => {
    dialog.current?.showModal();
    const probe = new File([""], "card.png", { type: "image/png" });
    setCan({
      share: typeof navigator.canShare === "function" && navigator.canShare({ files: [probe] }),
      copy: typeof ClipboardItem !== "undefined" && !!navigator.clipboard?.write,
    });
  }, []);

  useEffect(() => {
    let stale = false;
    let url = "";
    drawShareCard({ report, collegeName, round, placement, showHeadline })
      .then((blob) => {
        if (stale) return;
        url = URL.createObjectURL(blob);
        setCard({ blob, url });
      })
      .catch(() => !stale && setFailed(true));
    return () => {
      stale = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [report, collegeName, round, placement, showHeadline]);

  const fileName = shareFileName(collegeName);

  // "Copied ✓" for two seconds
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(null), 2000);
    return () => clearTimeout(t);
  }, [done]);

  async function share() {
    if (!card) return;
    try {
      await navigator.share({ files: [new File([card.blob], fileName, { type: "image/png" })] });
      setDone("share");
    } catch {
      // closed without sending: nothing to say
    }
  }

  async function copy() {
    if (!card) return;
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": card.blob })]);
      setDone("image");
    } catch {
      // Download is right beside it
    }
  }

  return (
    <dialog ref={dialog} className="popup share-dialog" aria-labelledby="share-title" onClose={onClose} {...backdrop}>
      <div className="popup-box">
        <header>
          <h2 id="share-title">Share your read</h2>
          <span>{[collegeName, round].filter(Boolean).join(" · ")}</span>
          <button type="button" className="popup-close" onClick={() => dialog.current?.close()} aria-label="Close">
            ×
          </button>
        </header>
        <div className="share-body">
          <div className="share-preview">
            {card ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={card.url} alt={`Result card: ${collegeName}, ${report.mode === "rubric" ? report.decision : `${report.overall} out of 10`}. An AI estimate, not an admissions decision.`} />
            ) : (
              <div className="share-blank">{failed ? "Couldn't draw the card" : "Drawing your card…"}</div>
            )}
          </div>
          <div className="share-side">
            {report.headline && (
              <label className="check">
                <input type="checkbox" checked={showHeadline} onChange={(e) => setShowHeadline(e.target.checked)} />
                <span>Show the headline</span>
              </label>
            )}
            {can.share && (
              <button type="button" onClick={share} disabled={!card}>
                {done === "share" ? "Sent ✓" : "Share…"}
              </button>
            )}
            {can.copy && (
              <button type="button" onClick={copy} disabled={!card}>
                {done === "image" ? "Copied ✓" : "Copy image"}
              </button>
            )}
            {card ? (
              <a className="btn" href={card.url} download={fileName}>
                Download
              </a>
            ) : (
              <button type="button" disabled>
                Download
              </button>
            )}
            <p className="popup-note">The image is made on this computer and isn&apos;t uploaded anywhere.</p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
