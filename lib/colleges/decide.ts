/**
 * The decision as a function of the ratings. Until Oct 2026 the chair picked the decision freely after
 * rating, so two runs with identical ratings could come back Accept and Defer. Now each school's
 * readerRubric.decide turns the chair's ratings and a few yes/no answers into the decision, in code
 * (buildReport), and the school's decisionGuide says the same thing in words for the chair.
 */

export type Modifiers = "minus-stronger" | "plus-stronger" | "none";
export type Intent = "specific" | "generic" | "unknown";

/**
 * Where a rating sits on its scale: the number, a third toward the stronger neighbour for the "stronger"
 * sign and a third toward the weaker one for the other. On a 1-is-best scale lower is stronger, so with
 * Harvard's signs 2+ → 1.67, 2 → 2, 2− → 2.33, and with Stanford's 2− → 1.67, 2+ → 2.33.
 */
export function ratingPos(value: number, mod: string | undefined, modifiers: Modifiers = "minus-stronger"): number {
  if (!mod || modifiers === "none") return value;
  const stronger = modifiers === "plus-stronger" ? "+" : "-";
  return value + (mod === stronger ? -1 / 3 : 1 / 3);
}

/** "2+", "3-", "1" → a position, for comparing against in a decide function. */
export function markPos(mark: string, modifiers: Modifiers = "minus-stronger"): number {
  const m = /^(\d+)([+-]?)$/.exec(mark.trim());
  if (!m) throw new Error(`bad rating mark "${mark}"`);
  return ratingPos(Number(m[1]), m[2] || undefined, modifiers);
}

export interface DecideInput {
  /** each rating's position (ratingPos); on a "high is best" scale the plain number */
  pos: Record<string, number>;
  modifiers: Modifiers;
  round: "early" | "regular";
  /** the chosen early round's id at schools with several ("ed1", "ea"…); "" otherwise */
  earlyRound: string;
  /** the chosen undergraduate school's id ("" when the school has none) */
  school: string;
  /** allowed decisions in this round, best → worst */
  decisions: string[];
  /** the chair's answer: a hook or institutional need this school acts on applies */
  tip: boolean;
  /** the chair named something that sets the file apart from similar ones (caseFor isn't "none") */
  distinct: boolean;
  /** what the application says about wanting THIS school; only "generic" ever changes a decision, and only in Regular Decision */
  intent: Intent;
  /** a required portfolio or audition (Bienen, Blair, Cornell B.Arch) reads as ready from its description; true when none is required */
  portfolioReady: boolean;
  /** the summed ratings, for a rubric with `total` (Duke) */
  total?: number;
  /** the applicant's residency group at a public university that admits the groups at different rates (CollegeConfig.residency); undefined elsewhere */
  residency?: "resident" | "domestic" | "international";
  /** this round's "not yet" outcome when it isn't simply the second decision (a school that lists an alternative offer before it: see holdDecision) */
  hold?: string;
  /** alternative offers that can't be made to this student (AlternativeOffer.ask: no summer start asked for, no alternate campus named) */
  closed?: string[];
  /** at a school that ranks its programs (ReaderRubric.offerRanking): the student's first choice, and the offer for a file one level below it */
  first?: string;
  alt?: string;
}

/** What a decide function works with: the input plus readable comparisons. */
export interface DecideCtx extends DecideInput {
  /** rating `id` is at `mark` or stronger: le("OVR", "2+") is true for 1, 1−, 2+ on Harvard-style scales */
  le: (id: string, mark: string) => boolean;
  /** rating `id` is a 1 (with any sign) */
  one: (id: string) => boolean;
  /** the plain number of a rating on a scale without signs (Penn, Duke, Princeton) */
  n: (id: string) => number;
  /** Regular Decision and the application reads as written for any selective school */
  generic: boolean;
  /** an alternative offer (Pitt's "Regional campus", Penn State's "Summer session") can be made to this student */
  open: (decision: string) => boolean;
  /** this round's decisions: best, middle (Waitlist or Defer), worst */
  A: string;
  M: string;
  R: string;
  /**
   * At a school that ranks its programs (Northeastern): the decision for a file that earns an admission, which is the
   * student's first-choice program (A when that is the main admission or they're open to any), and the offer for a
   * file one level below, the highest-ranked other program. Without a ranking, `first` is A and `alt` is M.
   */
  first: string;
  alt: string;
}

export type Decide = (c: DecideCtx) => string;

export function decideCtx(i: DecideInput): DecideCtx {
  const EPS = 1e-6;
  return {
    ...i,
    le: (id, mark) => (i.pos[id] ?? Infinity) <= markPos(mark, i.modifiers) + EPS,
    one: (id) => (i.pos[id] ?? Infinity) < 1.5,
    n: (id) => Math.round(i.pos[id] ?? 0),
    generic: i.round === "regular" && i.intent === "generic",
    open: (d) => i.decisions.includes(d) && !i.closed?.includes(d),
    A: i.decisions[0],
    M: i.hold ?? i.decisions[1],
    R: i.decisions[i.decisions.length - 1],
    first: i.first ?? i.decisions[0],
    alt: i.alt ?? i.hold ?? i.decisions[1],
  };
}

/** What every decisionGuide ends with: who decides, and what "generic" does. */
export const DECISION_IS_COMPUTED =
  "You don't choose the decision: it is worked out from your ratings and your answers by exactly these rules, so apply them yourself and write the comment to agree with the result. 'A hook or need' means your \"tip\" answer; 'something that sets the file apart' means your \"caseFor\" isn't 'none'.";
