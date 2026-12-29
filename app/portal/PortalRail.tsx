"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, MotionConfig } from "framer-motion";

const ICON = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const ApplicationIcon = () => (
  <svg {...ICON} aria-hidden="true">
    <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
    <path d="M14 3v5h5M9 13h6M9 17h6" />
  </svg>
);

const HistoryIcon = () => (
  <svg {...ICON} aria-hidden="true">
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5M12 7v5l3 2" />
  </svg>
);

const SettingsIcon = () => (
  <svg {...ICON} aria-hidden="true">
    <path d="M3 7h10M19 7h2M3 17h2M11 17h10" />
    <circle cx="16" cy="7" r="3" />
    <circle cx="8" cy="17" r="3" />
  </svg>
);

/** Left icon rail on desktop, bottom bar on phones. Evaluation pages count as History.
 *  The highlight behind the active item slides between items (shared layoutId), and moves on
 *  click rather than waiting for the server to render the new page. */
export default function PortalRail() {
  const realPath = usePathname();
  const [clicked, setClicked] = useState<{ href: string; from: string } | null>(null);
  // a click is only "pending" until the route changes (or back/forward moves somewhere else);
  // forget it then, or coming back to the page it was made on would show its target again
  if (clicked && clicked.from !== realPath) setClicked(null);
  const path = clicked ? clicked.href : realPath;
  const items = [
    { href: "/portal", label: "App", icon: <ApplicationIcon />, on: path === "/portal", end: false },
    { href: "/portal/history", label: "History", icon: <HistoryIcon />, on: path.startsWith("/portal/history"), end: false },
    // pinned to the bottom of the rail on desktop (.rail-end)
    { href: "/portal/settings", label: "Settings", icon: <SettingsIcon />, on: path.startsWith("/portal/settings"), end: true },
  ];
  return (
    <MotionConfig reducedMotion="user">
      {/* layoutRoot: the rail is position: fixed, so the highlight's slide must be measured inside it. Without it,
          a change in the page's scroll position on navigation is read as movement and the highlight flies across. */}
      <motion.nav layoutRoot className="rail" aria-label="Portal">
        <Link href="/portal" className="rail-logo" aria-label="Chance Merchant home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" className="brandlogo" width={48} height={48} />
        </Link>
        {items.map((i) => (
          <Link key={i.href} href={i.href} onClick={() => setClicked({ href: i.href, from: realPath })} className={`rail-item${i.on ? " on" : ""}${i.end ? " rail-end" : ""}`} aria-current={i.on ? "page" : undefined}>
            {i.on && <motion.span layoutId="rail-on" className="rail-on" transition={{ type: "spring", stiffness: 320, damping: 32 }} />}
            {i.icon}
            <span>{i.label}</span>
          </Link>
        ))}
      </motion.nav>
    </MotionConfig>
  );
}
