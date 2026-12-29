import type { Report } from "./eval/report";

/** How a result is worded and coloured on the report page and the share card. */

export const COLORS = { INK: "#0d0d0d", BONE: "#f1efe8", CARD: "#ffffff", ACID: "#d4ff3a", HOT: "#ff4d1f", SUN: "#ffd23f", GREY: "#6b6b6b" };

/** The stamp's colours. The twin of the `.stamp.decision-*` rules in app/portal/portal.css: change them together. */
export function stampColors(decision: string | undefined): { bg: string; fg: string } {
  const { INK, CARD, ACID, HOT, SUN } = COLORS;
  const key = (decision ?? "").toLowerCase().replace(/\W+/g, "-");
  if (key === "accept") return { bg: ACID, fg: INK };
  if (key === "reject" || key === "failed") return { bg: HOT, fg: CARD };
  if (["defer", "waitlist", "regional-campus", "summer-session", "alternate-campus", "oakland-campus", "new-york-city-scholars", "london-scholars", "n-u-in"].includes(key)) return { bg: SUN, fg: INK };
  return { bg: CARD, fg: INK };
}

/** "Admitted to M&T" / "Not admitted to M&T · admitted to the Wharton School (single degree)" / "M&T: not decided yet"; a major decided at admission (JHU's BME) drops "(single degree)". */
export function placementLine(p: NonNullable<Report["placement"]>, decision?: string) {
  // the program also depends on something this read can't see (Brown|RISD: RISD's own admission)
  if (p.admitted && p.conditional) return `${p.program}: supported here · not the final answer`;
  if (p.admitted) return `Admitted to ${p.program}`;
  // a second-choice school (Carnegie Mellon): the first choice said no and the outcome is the second's
  if (p.kind === "second") return `Not admitted to ${p.program} · ${p.held ? "still considered for" : "admitted to"} ${p.school}`;
  if (p.admitted === false) return `Not admitted to ${p.program}${p.school ? ` · admitted to ${p.school}${p.major || p.kind ? "" : " (single degree)"}` : ""}`;
  return `${p.program}: ${decision === "Defer" ? "deferred with the rest of the file" : "not decided yet"}`;
}

