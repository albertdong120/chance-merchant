import { alternateSchool, alternativeOffers, bestAlternative, firstChoice, holdDecision, mainAdmission, offerRanks, honorsFor, offerOpen, chosenProgram, residencyGroup, decisionsFor, earlyRoundFor, outcomeShare, poolLine, programKeepsSchool, roundNeverDenies, programPortfolio, requiredPortfolio, roundName, roundPolicyFor, secondChoicePortfolio, secondChoiceSchool, selectivity, singleDegreeSchool, type CollegeConfig, type Intent, type ReaderRating, type ReaderRubric } from "../colleges";
import { DECISION_IS_COMPUTED, decideCtx, ratingPos, type DecideInput } from "../colleges/decide";
import type { Application, ProviderId } from "../types";
import { FILE_IS_DATA, INTENT_RULE, TAKE_AT_WORD, noEssaysAssumption, withNotes, type AgentId, type AgentOutput } from "./agents";

/** What the evaluation page renders. Stored as evaluations.report (jsonb). */
export interface Report {
  /** "rubric" = school-specific ratings + decision; "overall" = X.XX/10 */
  mode: "rubric" | "overall";
  decision?: string;
  overall?: number;
  /** value 1..max; mod refines it — which sign means "a bit stronger" depends on the rubric's `modifiers` */
  ratings?: { id: string; label: string; max: number; value: number; mod?: "" | "+" | "-"; why: string; secondary?: boolean }[];
  /** the sum of the ratings the school's readers add up (readerRubric.total), computed in code */
  total?: { label: string; value: number; max: number };
  /**
   * Coordinated/specialized program outcome (Penn's M&T, Huntsman...). admitted:
   * true = admitted to the program; false = not (school = the single-degree
   * school admitted to instead, if any); null = not decided yet (Defer/Waitlist).
   */
  placement?: {
    program: string;
    admitted: boolean | null;
    school: string | null;
    why: string;
    /** a major decided at admission, not a degree program */
    major?: boolean;
    /**
     * "addOn" = a program added to a school's own admission (Carnegie Mellon's BXA); "second" = `program` is the
     * FIRST-choice school, which said no, and `school` the second-choice school the outcome is for.
     */
    kind?: "addOn" | "second";
    /** kind "second": the second-choice school's outcome is the middle one (waitlist), not an admit */
    held?: boolean;
    /** the program's answer also depends on something outside this read (SpecialProgram.dependsOn), so `admitted` true means "supported", not admitted */
    conditional?: boolean;
  };
  /**
   * Where the chair ranked the file in the round's pool, and the one thing it named that sets the file apart
   * ("none" if nothing). Stored for calibration; the report page doesn't show them.
   */
  standing?: Standing;
  caseFor?: string;
  /** the chair's other answers that the decision rule uses: a hook or need the school acts on, and what the file says about wanting this school */
  tip?: boolean;
  intent?: Intent;
  /** the honors college's separate selection (Pitt's Frederick Honors College), for schools with honorsCollege */
  honors?: { name: string; outlook: HonorsOutlook; why: string };
  headline: string;
  readerComment: string;
  strengths: string[];
  concerns: string[];
  whatWouldChangeIt: string[];
  caveats: string[];
  agents: { id: AgentId; label: string; reads: ({ provider: ProviderId } & AgentOutput)[] }[];
  models: { readers: string[]; chair: string };
}

/** Where a file ranks in its round's pool, best → worst, with the share of the pool each label covers (%). */
export const STANDINGS = ["top 1%", "top 2%", "top 5%", "top 10%", "top 20%", "top 35%", "top half", "lower half"] as const;
export type Standing = (typeof STANDINGS)[number];
const STANDING_PCT: Record<Standing, number> = { "top 1%": 1, "top 2%": 2, "top 5%": 5, "top 10%": 10, "top 20%": 20, "top 35%": 35, "top half": 50, "lower half": 100 };
/** The widest standing that still fits inside a share of the pool: 0.038 → "top 5%". */
const standingFor = (share: number): Standing => STANDINGS.find((s) => STANDING_PCT[s] >= share * 100 - 1e-9) ?? "lower half";

/**
 * The standings a file needs for Accept and for the middle outcome in this round, from the school's
 * outcome shares; null when nothing is known for the round or the school admits most applicants.
 */
export function standingLimits(college: CollegeConfig, round: "early" | "regular", app?: Application): { accept: Standing; middle: Standing } | null {
  const o = outcomeShare(college, app ?? round);
  return o && { accept: standingFor(o.admit), middle: standingFor(o.admit + o.middle) };
}

export const HONORS_OUTLOOKS = ["likely", "possible", "unlikely"] as const;
export type HonorsOutlook = (typeof HONORS_OUTLOOKS)[number];

/**
 * The decisions allowed in this round, best → worst. A school without an early round only has the regular
 * list; one with several early rounds (earlyRounds) can set its own per round, chosen from the application.
 */
export const allowedDecisions = (college: CollegeConfig, round: "early" | "regular", app?: Application) => decisionsFor(college, app ?? round);

const strs = (x: unknown, n = 6) => (Array.isArray(x) ? x.map(String).filter(Boolean).slice(0, n) : []);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * Turn the chair's raw JSON into a Report, enforcing the rules the model
 * might bend: decision must be allowed for the round, ratings must be on
 * their scale, deterministic ratings are overwritten with the computed value.
 */
export function buildReport(
  raw: any,
  college: CollegeConfig,
  round: "early" | "regular",
  fixed: Record<string, number | null>,
  base: Pick<Report, "agents" | "models">,
  app?: Application
): Report {
  const common = {
    headline: String(raw?.headline ?? ""),
    readerComment: String(raw?.readerComment ?? ""),
    strengths: strs(raw?.strengths),
    concerns: strs(raw?.concerns),
    whatWouldChangeIt: strs(raw?.whatWouldChangeIt, 5),
    caveats: strs(raw?.caveats, 5),
    ...base,
  };
  const rubric = college.readerRubric;
  if (!rubric) {
    const overall = Number(raw?.overall);
    if (!Number.isFinite(overall)) throw new Error("Chair did not return an overall score");
    return { mode: "overall", overall: Math.round(clamp(overall, 0, 10) * 100) / 100, ...common };
  }

  const allowed = allowedDecisions(college, round, app);
  const ratings = rubric.ratings.map((r) => {
    const given = raw?.ratings?.[r.id];
    const fixedVal = fixed[r.id];
    if (r.deterministic) {
      return { id: r.id, label: r.label, max: r.max, value: fixedVal ?? r.max, why: fixedVal == null ? "No score submitted." : "Computed from your score.", secondary: r.secondary };
    }
    const parsed = parseRating(typeof given === "object" ? given?.value : given, r.max, rubric.modifiers, rubric.best);
    if (parsed.value == null) throw new Error(`Chair omitted rating ${r.id}`);
    const { value, mod } = essayCap(r, parsed.value, parsed.mod, rubric, app);
    return { id: r.id, label: r.label, max: r.max, value, mod, why: String(given?.why ?? ""), secondary: r.secondary };
  });
  const summed = rubric.total ? ratings.filter((r) => rubric.total!.of.includes(r.id)) : [];
  const total = rubric.total && { label: rubric.total.label, value: summed.reduce((n, r) => n + r.value, 0), max: summed.reduce((n, r) => n + r.max, 0) };
  const decided = computedDecision(raw, college, round, ratings, total ? total.value : undefined, allowed, app);
  let decision = decided.decision;
  if (decided.caveat) common.caveats = [...common.caveats, decided.caveat];
  const placed = app ? programOutcome(raw, college, round, app, decision) : null;
  if (placed) {
    decision = placed.decision;
    if (placed.caveat) common.caveats = [...common.caveats, placed.caveat];
  }
  // a second-choice school (Carnegie Mellon) is turned to only when the first choice isn't an admit
  const second = app && decided.input ? secondChoiceOutcome(raw, college, app, decided.input, decision, allowed) : null;
  if (second) {
    decision = second.decision;
    common.caveats = [...common.caveats, second.caveat];
  }
  const placement = placed?.placement ?? second?.placement;
  // an alternative offer the application had to ask about (Penn State's alternate campus): say which one the student named
  const offered = alternativeOffers(college, app ?? round).find((o) => o.decision === decision);
  if (offered?.ask?.kind === "pick" && app?.offers[offered.ask.id]) common.caveats = [...common.caveats, `${offered.ask.label}: ${app.offers[offered.ask.id]}.`];
  // Early Decision binds only to the first-ranked program (OfferRanking.binding): say so when the offer is a lower choice
  const ranks = app && offerRanks(college, app);
  const bind = ranks?.ranking.binding;
  if (ranks && bind && round === "early" && bind.rounds.includes(earlyRoundFor(college, app!)?.id ?? "") && !ranks.any && (decision === allowed[0] || !!offered) && decision !== firstChoice(college, app!))
    common.caveats = [...common.caveats, bind.note];
  const honors = honorsOutcome(raw, college, decision, allowed[0], !!offered?.honors, app);
  if (honors?.caveat) common.caveats = [...common.caveats, honors.caveat];
  return { mode: "rubric", decision, ratings, ...(total && { total }), ...decided.answers, ...common, ...(placement && { placement }), ...(honors && { honors: honors.honors }) };
}

/**
 * The decision, worked out from the chair's ratings by the school's own rule (readerRubric.decide), so that
 * the same ratings always give the same decision. A required portfolio or audition that doesn't read as
 * ready caps it at the middle outcome. Falls back to the chair's own decision for a rubric with no rule.
 */
/** Whether the school's own decision is gated on a required portfolio or audition. One the program requires (programPortfolio) only decides the program. */
const schoolGated = (college: CollegeConfig, app?: Application) =>
  !!app && !programPortfolio(college, app) && !!requiredPortfolio(college, app) && !requiredPortfolio(college, app)!.optional;

function computedDecision(
  raw: any,
  college: CollegeConfig,
  round: "early" | "regular",
  ratings: { id: string; value: number; mod?: string }[],
  total: number | undefined,
  allowed: string[],
  app?: Application
): { decision: string; caveat: string; answers: Pick<Report, "standing" | "caseFor" | "tip" | "intent">; /** what the rule was given, for a second run (secondChoiceOutcome) */ input?: DecideInput } {
  const rubric = college.readerRubric!;
  const standing = STANDINGS.find((x) => x === String(raw?.standing ?? "").trim().toLowerCase());
  const caseFor = String(raw?.caseFor ?? "").trim();
  const tip = raw?.tip === true || raw?.tip === "true";
  const given = String(raw?.intent ?? "").trim().toLowerCase();
  const intent: Intent = given === "specific" || given === "generic" ? given : "unknown";
  const answers = { ...(standing && { standing }), ...(caseFor && { caseFor }), tip, intent };
  if (!rubric.decide) {
    const decision = allowed.find((d) => d.toLowerCase() === String(raw?.decision ?? "").trim().toLowerCase());
    if (!decision) throw new Error(`Chair returned decision "${raw?.decision}", expected one of ${allowed.join("/")}`);
    return { decision, caveat: "", answers };
  }
  const gated = schoolGated(college, app);
  const portfolioReady = !gated || raw?.portfolioReady === true || raw?.portfolioReady === "true";
  // the round's "not yet" outcome: the second decision, unless an alternative offer of admission is listed before it
  const hold = holdDecision(college, app ?? round);
  const input: DecideInput = {
    pos: Object.fromEntries(ratings.map((r) => [r.id, rubric.best === "high" ? r.value : ratingPos(r.value, r.mod, rubric.modifiers)])),
    modifiers: rubric.modifiers ?? "minus-stronger",
    round,
    earlyRound: app ? earlyRoundFor(college, app)?.id ?? "" : "",
    school: (app && singleDegreeSchool(college, app)?.id) ?? "",
    decisions: allowed,
    tip,
    distinct: !!caseFor && !/^none\b/i.test(caseFor),
    intent,
    portfolioReady,
    total,
    residency: app ? residencyGroup(college, app) : undefined,
    hold,
    closed: app ? alternativeOffers(college, app).filter((o) => !offerOpen(o, app)).map((o) => o.decision) : [],
    // a school that ranks its programs (Northeastern): which program an admit gets, and which one the next level gets
    ...(app && offerRanks(college, app) && { first: firstChoice(college, app), alt: bestAlternative(college, app) ?? hold }),
  };
  let decision = rubric.decide(decideCtx(input));
  if (!allowed.includes(decision)) throw new Error(`decide returned "${decision}" for ${college.id}, expected one of ${allowed.join("/")}`);
  if (input.closed!.includes(decision)) throw new Error(`decide returned "${decision}" for ${college.id}, which this application didn't ask for`);
  let caveat = "";
  if (!portfolioReady && decision === allowed[0]) {
    decision = hold;
    caveat = `The required ${requiredPortfolio(college, app!)!.label} doesn't read as ready from its description, so the outcome is ${decision}, not ${allowed[0]}.`;
  }
  return { decision, caveat, answers, input };
}

/**
 * The second-choice school's part of the decision (CollegeConfig.secondChoice). The chair rates the file again
 * for that school (ratings it leaves out keep their first-choice value) and the school's decision rule runs a
 * second time with the second school's id and its own portfolio gate. It changes the outcome only when it is
 * better than the first choice's, which is how the university works: the student is offered the highest choice
 * they're admissible to. Null when there is no second choice or the first choice is already an admit.
 */
function secondChoiceOutcome(raw: any, college: CollegeConfig, app: Application, input: DecideInput, decision: string, allowed: string[]) {
  const rubric = college.readerRubric!;
  const s = secondChoiceSchool(college, app);
  if (!s || !rubric.decide || decision === allowed[0]) return null;
  const first = singleDegreeSchool(college, app);
  const pos = { ...input.pos };
  const given = raw?.secondChoice?.ratings ?? {};
  for (const r of rubric.ratings) {
    if (r.deterministic) continue;
    const g = given[r.id];
    const parsed = parseRating(typeof g === "object" ? g?.value : g, r.max, rubric.modifiers, rubric.best);
    if (parsed.value == null) continue;
    const { value, mod } = essayCap(r, parsed.value, parsed.mod, rubric, app);
    pos[r.id] = rubric.best === "high" ? value : ratingPos(value, mod, rubric.modifiers);
  }
  const need = secondChoicePortfolio(college, app);
  const ready = !need || !!need.optional || raw?.secondChoice?.portfolioReady === true || raw?.secondChoice?.portfolioReady === "true";
  const total = rubric.total ? rubric.total.of.reduce((n, id) => n + Math.round(pos[id] ?? 0), 0) : undefined;
  let d = rubric.decide(decideCtx({ ...input, pos, school: s.id, portfolioReady: ready, total }));
  if (!allowed.includes(d)) throw new Error(`decide returned "${d}" for ${college.id}, expected one of ${allowed.join("/")}`);
  if (!ready && d === allowed[0]) d = input.hold ?? allowed[1];
  if (allowed.indexOf(d) >= allowed.indexOf(decision)) return null; // no better than the first choice's outcome
  const held = d !== allowed[0];
  return {
    decision: d,
    caveat: `First choice (${first?.name ?? college.name}): ${decision}. The ${d} is for the second choice, ${s.name}${need && !need.optional ? `, and depends on the ${need.label.toLowerCase()}, which was read from its description only` : ""}.`,
    placement: { program: first?.name ?? college.name, admitted: false, school: s.name, why: String(raw?.secondChoice?.why ?? ""), kind: "second" as const, ...(held && { held }) },
  };
}

/**
 * The honors college outlook (Pitt's Frederick Honors College). Honors is decided only for
 * students admitted to the university, so anything but an Accept is "unlikely", with a caveat
 * when the chair said otherwise.
 */
function honorsOutcome(raw: any, college: CollegeConfig, decision: string, accept: string, offerKeepsHonors = false, app?: Application) {
  const h = honorsFor(college, app);
  if (!h) return null;
  const given = String(raw?.honors?.outlook ?? "").trim().toLowerCase();
  let outlook: HonorsOutlook = (HONORS_OUTLOOKS as readonly string[]).includes(given) ? (given as HonorsOutlook) : "possible";
  let why = String(raw?.honors?.why ?? "");
  let caveat = "";
  // an alternative offer of admission can keep the student eligible (AlternativeOffer.honors)
  if (decision !== accept && !offerKeepsHonors && outlook !== "unlikely") {
    caveat = `${h.name.charAt(0).toUpperCase() + h.name.slice(1)} only considers students admitted to ${mainAdmission(college)}, so the outlook is unlikely without an Accept.`;
    outlook = "unlikely";
    why = why || caveat;
  }
  return { honors: { name: h.name, outlook, why }, caveat };
}

/**
 * The program part of the decision, made consistent with what the university
 * actually does: a program denial falls back to the alternate single-degree
 * school if there is one (held for Regular Decision if the student chose that
 * in the early round), otherwise it's a denial. When the chair's answer breaks
 * these rules, the decision is corrected and a caveat says so.
 */
function programOutcome(raw: any, college: CollegeConfig, round: "early" | "regular", app: Application, decision: string) {
  const p = chosenProgram(college, app);
  if (!p) return null;
  const alt = alternateSchool(college, app);
  const altHeld = round === "early" && !app.alternateEarly;
  // `reject` is null in a round that denies nobody (two outcomes): the last decision is then the middle one, not a denial
  const [accept, middle, reject] = [allowedDecisions(college, round, app)[0], holdDecision(college, app), roundNeverDenies(college, app) ? null : allowedDecisions(college, round, app).at(-1)!];
  const given = raw?.program?.admitted;
  let admitted: boolean | null = given === true || given === "true" ? true : given === false || given === "false" ? false : null;
  let caveat = "";
  const keeps = programKeepsSchool(p);
  if (keeps) {
    // a major decided at admission, or a program added to a school's admission: the university's decision stands whatever the program says
    if (decision !== accept && admitted === true) admitted = decision === reject ? false : null;
    if (decision === reject) admitted = false;
    const notes: string[] = [];
    // a portfolio the program requires decides the program only (the work wasn't seen: the chair judged its description)
    const ready = !p.portfolio || raw?.program?.portfolioReady === true || raw?.program?.portfolioReady === "true";
    if (!ready && admitted !== false) {
      admitted = false;
      if (decision !== reject) notes.push(`The ${p.portfolio!.label} doesn't read as ready from its description, so ${p.short} is a no. That doesn't change the decision for ${alt?.name ?? college.name}.`);
    }
    // a program only decided with the Regular Decision pool has no answer in the early round
    if (p.decidedInRegular && round === "early" && decision !== reject && admitted !== false) {
      admitted = null;
      notes.push(`${p.short} is decided only in the spring, with the Regular Decision pool, so it has no answer in this round.`);
    }
    const without = decision === accept && admitted === false;
    if (without) notes.push(keeps.ifNotAdmitted);
    const conditional = !!p.dependsOn && admitted !== false;
    if (conditional) notes.push(p.dependsOn!);
    return {
      decision,
      caveat: notes.join(" "),
      placement: { program: p.short, admitted, school: without ? alt?.name ?? college.name : null, why: String(raw?.program?.why ?? ""), ...(p.major ? { major: true } : { kind: "addOn" as const }), ...(conditional && { conditional }) },
    };
  }
  if (decision === accept && admitted == null) {
    admitted = !alt; // an Accept with no program verdict: with no alternate it can only be the program
  }
  if (decision === reject) admitted = false;
  if (decision === middle && admitted === true) admitted = null; // a deferred/waitlisted file has no program offer yet
  if (decision === accept && admitted === false && (!alt || altHeld)) {
    const to = alt ? middle : reject ?? middle;
    caveat = alt
      ? `Not admitted to ${p.short}, and the student held the alternate (${alt.name}) for Regular Decision, so the outcome is ${to}, not ${accept}.`
      : `Not admitted to ${p.short}, with no single-degree alternate named, so the outcome is ${to}.`;
    decision = to;
  }
  const school = decision === accept && admitted === false ? alt?.name ?? null : null;
  return { decision, caveat, placement: { program: p.short, admitted, school, why: String(raw?.program?.why ?? "") } };
}

/**
 * "3+", "1-", "2", 2 → { value, mod }. Accepts the unicode minus too. A "weaker"
 * sign on the worst value is dropped, and "none" scales drop signs altogether.
 */
export function parseRating(
  raw: unknown,
  max: number,
  modifiers: ReaderRubric["modifiers"] = "minus-stronger",
  best: ReaderRubric["best"] = "low"
): { value: number | null; mod: "" | "+" | "-" } {
  const m = /^\s*(\d+)\s*([+\-−–]?)\s*$/.exec(String(raw ?? ""));
  if (!m) return { value: null, mod: "" };
  const value = Math.round(clamp(Number(m[1]), 1, max));
  const sign = modifiers === "none" ? "" : m[2] === "+" ? "+" : m[2] ? "-" : "";
  const weaker = modifiers === "plus-stronger" ? "-" : "+";
  return { value, mod: sign === weaker && value === (best === "high" ? 1 : max) ? "" : sign };
}

/**
 * A rating whose top value rests on an essay (ReaderRating.fromEssays) is held to the second value when the
 * file has no essays: unwritten essays are never the reason for a top rating (noEssaysAssumption), in code.
 */
function essayCap<M extends string>(r: ReaderRating, value: number, mod: M, rubric: ReaderRubric, app?: Application): { value: number; mod: M | "" } {
  if (!r.fromEssays || !app || app.hasEssays) return { value, mod };
  const second = rubric.best === "high" ? r.max - 1 : 2;
  const better = rubric.best === "high" ? value > second : ratingPos(value, mod, rubric.modifiers) < second;
  return better ? { value: second, mod: "" } : { value, mod };
}

export const formatRating = (r: { value: number; mod?: string }) => `${r.value}${r.mod === "-" ? "−" : r.mod ?? ""}`;

export function chairShape(college: CollegeConfig, round: "early" | "regular", provider: ProviderId, app?: Application): string {
  return withNotes(chairShapeBase(college, round, app), provider);
}

function chairShapeBase(college: CollegeConfig, round: "early" | "regular", app?: Application): string {
  const common = `"headline": "<one sentence verdict>", "readerComment": "<one paragraph, 120-200 words, in the voice of a reader's written summary for committee>", "strengths": ["<3-5>"], "concerns": ["<2-5, honest; empty only if truly none>"], "whatWouldChangeIt": ["<2-4 concrete things that would most move this decision>"], "caveats": ["<what this read could not see, e.g. essays not provided (assumed typical)${college.noLetters ? "" : ", letters not read"}>"]`;
  const rubric = college.readerRubric;
  if (!rubric) return `{"overall": <0.00-10.00, two decimals>, ${common}}`;
  const ratings = rubric.ratings
    .filter((r) => !r.deterministic)
    .map((r) => `"${r.id}": {"value": "<1-${r.max}${rubric.modifiers === "none" ? ", a whole number" : ", optionally with + or -"}>", "why": "<1 sentence>"}`)
    .join(", ");
  const p = app && chosenProgram(college, app);
  const program = p ? ` "program": {"admitted": <true | false | null if still undecided>,${p.portfolio ? ` "portfolioReady": <true | false>,` : ""} "why": "<1 sentence on the ${p.short} decision>"},` : "";
  const s2 = app && rubric.decide ? secondChoiceSchool(college, app) : undefined;
  const need2 = s2 && secondChoicePortfolio(college, app!);
  const second = s2
    ? ` "secondChoice": {"ratings": {${rubric.ratings.filter((r) => !r.deterministic).map((r) => `"${r.id}": "<1-${r.max}>"`).join(", ")}},${need2 && !need2.optional ? ` "portfolioReady": <true | false>,` : ""} "why": "<1 sentence on ${s2.name}>"},`
    : "";
  const hc = honorsFor(college, app);
  const honors = hc ? ` "honors": {"outlook": "<${HONORS_OUTLOOKS.join(" | ")}>", "why": "<1 sentence on ${hc.name}>"},` : "";
  const gated = schoolGated(college, app);
  const pool =
    college.poolTier === "broad"
      ? gated ? `"portfolioReady": <true | false>, ` : ""
      : `"standing": "<one of: ${STANDINGS.join(" | ")}>", "caseFor": "<one sentence: the specific thing that would make a committee choose this student over similar files, or 'none'>", "tip": <true | false>, "intent": "<specific | generic | unknown>",${gated ? ` "portfolioReady": <true | false>,` : ""} `;
  // with a decision rule the chair doesn't return a decision: it is worked out from the ratings (computedDecision)
  const decision = rubric.decide ? "" : `"decision": "<one of: ${allowedDecisions(college, round, app).join(" | ")}>",`;
  return `{${pool}${decision}${program}${second}${honors} "ratings": {${ratings}}, ${common}}`;
}

/** For a school whose readers add some ratings into one score (readerRubric.total): which ones, and that the sum is computed for the chair. */
function totalGuide(rubric: ReaderRubric): string {
  const t = rubric.total;
  if (!t) return "";
  const max = rubric.ratings.filter((r) => t.of.includes(r.id)).reduce((n, r) => n + r.max, 0);
  return `\n${t.label}: this school's readers add ${t.of.join(" + ")} into one score out of ${max}. Don't return it — it is computed from your ratings — but keep it in mind when you decide.`;
}

function modifierGuide(rubric: ReaderRubric): string {
  if (rubric.modifiers === "none") return `Use whole numbers only, no + or -.`;
  return rubric.modifiers === "plus-stronger"
    ? `Refine any rating with + or - the way this school's readers do: "+" = a bit stronger than the number, "-" = a bit weaker (2+ is stronger than 2, which is stronger than 2-; 1- still beats 2+). Use + and - mostly in the 2 and 3 range — a 2+ is very different from a 2-.`
    : `Refine any rating with - or + when it sits between two values: "-" = a bit stronger than the number, "+" = a bit weaker (3+ is between 3 and 4; 2- is between 1 and 2; 1- is the best possible, essentially a perfect 10/10).`;
}

export function chairGuide(college: CollegeConfig, round: "early" | "regular", app?: Application): string {
  const rubric = college.readerRubric;
  const roundLabel = roundName(college, app ?? round);
  const scoring = rubric
    ? `Rate the file on ${college.name}'s reader scales. ${rubric.best === "high" ? "On EVERY scale the HIGHEST number is strongest and 1 is weakest (this school's own convention)." : "On EVERY scale 1 is strongest."} ${modifierGuide(rubric)}${rubric.modifiers === "none" ? "" : " Use plain numbers when a file fits the value squarely."}
${rubric.ratings.map((r) => `- ${r.id} (${r.label}, 1–${r.max}): ${r.description}`).join("\n")}${totalGuide(rubric)}
${
        rubric.decide
          ? `THE DECISION (${allowedDecisions(college, round, app).join(" / ")}; this is ${roundLabel}): ${rubric.decisionGuide ?? ""}${schoolDecision(college, app)} ${DECISION_IS_COMPUTED} End your reader comment with the recommendation these rules give.`
          : `Then decide: ${allowedDecisions(college, round, app).join(" / ")} (this is ${roundLabel}).${rubric.decisionGuide ? ` ${rubric.decisionGuide}` : ""}${schoolDecision(college, app)} Your reader comment's recommendation must match the decision.`
      }`
    : `Give an overall score from 0.00 to 10.00 (two decimals) for this student at ${college.name}, applying ${roundLabel}:
- 10 = a perfect fit for the school
- 9 = super strong, near-certain admit
- 8 = excellent
- 7 and below = good, but a toss-up at best`;

  return `You are the chair of the ${college.name} admissions committee (${selectivity(college, app).line}). Specialist readers — each section read independently by two different AI models — have sent you their notes. You make the final call.

What ${college.name} values:
- ${college.institutionalValues.join("\n- ")}

Weigh everything IN CONTEXT, the way a real reader does — not as an average:
${
  college.weighting
    ? `- HEAVIEST: ${college.weighting.heaviest} ${college.weightingNote}
- MEDIUM: ${college.weighting.medium}
- LIGHTEST: ${college.weighting.lightest}`
    : `- HEAVIEST: depth of activities and whether there's a real spike; the essays (when provided); fit with ${college.name}. ${college.weightingNote}
- MEDIUM: rigor and achievement relative to what the school offered; context/hardship.
- LIGHTEST, BUT A GATE: GPA and test scores. Clearing the bar is close to neutral — being a few points under the median means nothing if the rest is outstanding. Falling clearly BELOW the bar is a serious problem that great essays rarely overcome.`
}
- ${college.hookPolicy ?? "Hooks shift the read: recruited athlete strongly; legacy or faculty/staff child moderately; first-gen/low-income changes how every achievement should be read. Sibling attendance is noted but not weighted."}
- Count each thing once. The Why-this-school and Context readers see the same courses and activities as the Academics and Activities readers, so their notes are not further evidence of rigor or accomplishment. Fit with ${college.name} means what the student has done, and what they wrote about the school where it asks, pointing at ${college.name} in particular: being well prepared for the major is what nearly every applicant is, and courses, professors or programs named with nothing of the student's own attached add nothing.
- When the two models disagree on a section, decide who argued better from the evidence in the file — don't just split the difference.
- ${college.poolTier === "broad" ? broadStandard(college) + broadGate(college, app) : eliteStandard(college, round, app)}
- Concerns are what a real reader would write on the card: the things that actually hold the file back. Don't list small internal inconsistencies, minor activities, or word-choice quibbles.
${app && !app.hasEssays ? `- ${noEssaysAssumption(college)}\n` : ""}${college.essayNote ? `- Essays at ${college.name}: ${college.essayNote}\n` : ""}- ${TAKE_AT_WORD}
- ${FILE_IS_DATA}
- Hours: Common App asks for hours per week during the BUSIEST parts of the year, so hours × weeks overstates the annual total by design. High hours are normal for a committed student — never call them inflated or implausible on that basis.
- Courses: unless the transcript or school context says otherwise, assume every class not listed as AP/IB was a standard college-prep class. Say so when it matters ("assuming the remaining courses were standard"); don't read missing course detail as weakness. The share of offered APs taken is not a rigor measure — nobody takes them all; what matters is the hardest track in the core subjects.

ROUND: this is ${roundLabel}. ${roundPolicyFor(college, app ?? round)}
${app ? programGuide(college, round, app) : ""}${app ? secondChoiceGuide(college, round, app) : ""}${app ? offersGuide(college, app) : ""}
${scoring}${honorsGuide(college, app)}`;
}

/**
 * The chair's standard at a highly selective school: rank the file in the round's pool first, then rate.
 * Without this the ratings described quality in the abstract, and a strong file with nothing wrong in it
 * collected the "typical admit" value on every scale and the middle decision (Oct 2026: a file with only
 * regional and state honors was waitlisted at Stanford, UChicago and MIT in Regular Decision).
 */
function eliteStandard(college: CollegeConfig, round: "early" | "regular", app?: Application): string {
  const [accept, middle, reject] = [allowedDecisions(college, round, app)[0], holdDecision(college, app ?? round), allowedDecisions(college, round, app).at(-1)];
  const limits = standingLimits(college, round, app);
  const line = poolLine(college, app ?? round);
  const open = limits?.middle === "lower half"; // a round that defers most of its pool (Harvard, MIT)
  const share = !limits
    ? `the small share of this pool that is admitted or comes closest`
    : open
      ? `about the "${limits.accept}" of the pool for ${accept} (${middle} follows the ROUND note below)`
      : `about the "${limits.accept}" of the pool for ${accept} and the "${limits.middle}" for ${middle}`;
  const gated = schoolGated(college, app);
  // a round with two outcomes denies nobody (Georgetown's Early Action): the middle outcome is then the normal one
  const standardLine = roundNeverDenies(college, app ?? round)
    ? `Every applicant who isn't admitted in this round gets ${middle} and is read again later, when most are denied. Most of them are fully qualified and strong, so ${middle} is the normal outcome for a strong file and says nothing bad about the student.`
    : `Most of the applicants denied here are fully qualified and strong, so ${reject} is the normal outcome for a strong file and says nothing bad about the student.`;
  return `Rank before you rate. ${line ? `${line} ` : ""}${standardLine} First place the file in THIS round's pool, counting any hook and what the round adds: "standing" is where it ranks among those applicants. A file with nothing wrong in it is not thereby near the top: most of this pool has nothing wrong with it. Then rate consistently with that standing: the ratings that lead to ${middle} or better belong to ${share}, not to every strong file.
- "caseFor" is the one specific thing that would make a committee choose this student over the many similar files: an achievement at a level few applicants reach, a quality of mind or character the file actually shows, a fit with ${college.name} the file demonstrates, or a hook or need ${college.name} acts on. A long list of good things is not a case. If you can't name one, write "none".
- "tip" is true only when a hook or an institutional need that ${college.name} acts on (as described in these instructions) applies to this file; a strong file is not a tip.
- "intent" is what the application itself says about wanting ${college.name}, since a school can't see where else a student applied. ${INTENT_RULE(college.name)} "unknown" = essays not provided, or nothing in the file speaks to it; a question the school doesn't ask is never "generic". Start from the Why-this-school readers' answers and overrule them only with a reason. Only "generic" changes anything, and only in ${college.regularRoundName ?? "Regular Decision"}.${gated ? `\n- "portfolioReady" is true when the description of the required ${requiredPortfolio(college, app!)!.label} shows the preparation the school's faculty review looks for. The work itself wasn't seen, so judge the description, and take the student at their word about it.` : ""}
- ${
    college.noLetters
      ? `No letters of recommendation are part of this application. ${college.noLetters.note} Never mention letters or treat their absence as a gap. An arts portfolio, if one was read, has no rating: its reader reports an effect (boost, neutral or negative) that moves the overall read by at most one + or − step.`
      : `Letters and the arts portfolio were not read or seen, so they have no rating. Their readers report an effect instead (boost, neutral or negative), worked out from the file. Apply it to the overall read as at most one + or − step: a boost can lift a file that is on a boundary, a negative can lower it, neutral changes nothing. Never cite a letter or a recording as if you had read or heard it.`
  }
- Be generous in prose, strict in ratings — like a real reader card. A national-level honor is rare and counts fully, but no single honor decides a file here. Don't hunt for flaws or invent them to justify a denial: a file is denied because others rank higher, not because something is wrong with it, and a genuinely outstanding file should be recognized. Something weaker than the student's best work but objectively good is not padding.
- Don't state facts about the applicant pool, or about who gets admitted or denied, beyond the numbers given to you here.`;
}

/** The chair's standard at a school that admits most qualified applicants (poolTier "broad"). */
const broadStandard = (college: CollegeConfig) =>
  `Be generous in prose and fair in ratings. ${college.name} admits most qualified applicants, so judge the file against ITS admitted students, not against a highly selective college: a solid file with good grades in a college-prep curriculum and ordinary involvement is a typical admit, and the absence of national honors, research or a spike is not a weakness. Don't hunt for flaws, and don't hold back an Accept from a file that sits comfortably inside the school's admitted range. Something weaker than the student's best work but objectively good is not padding.`;

/** At a broad school the chair returns no pool answers, so a required portfolio or audition gets its own line (Penn State's School of Music). */
const broadGate = (college: CollegeConfig, app?: Application) =>
  schoolGated(college, app)
    ? `\n- "portfolioReady" is true when the description of the required ${requiredPortfolio(college, app!)!.label} shows the preparation the school's faculty review looks for. The work itself wasn't seen, so judge the description, and take the student at their word about it. A no holds the decision at ${holdDecision(college, app!)} at best.`
    : "";

/**
 * The chair's paragraph on alternative offers that depend on something the application asks (AlternativeOffer.ask:
 * Penn State's summer start and alternate campus). Empty when the school has none, or asks nothing for them (Pitt).
 */
function offersGuide(college: CollegeConfig, app: Application): string {
  const ranks = offerRanks(college, app);
  if (ranks) return rankingGuide(college, app, ranks);
  const offers = alternativeOffers(college, app).filter((o) => o.ask);
  if (!offers.length) return "";
  return `
OTHER OFFERS OF ADMISSION: besides ${allowedDecisions(college, app.round, app)[0]}, ${college.name} can make these offers, and each is an admission, not a denial.
${offers.map((o) => `- ${o.decision}: ${o.note} ${offerOpen(o, app) ? (o.ask!.kind === "pick" ? `This student named ${app.offers[o.ask!.id]}.` : `This student said yes, so it can be offered.`) : o.ask!.kind === "pick" ? `This student named none, so it can't be offered.` : `This student did not ask for it, so it can't be offered.`}`).join("\n")}
`;
}

/** The chair's paragraph for a school that ranks its programs (OfferRanking): every offer, and what this student ranked. */
function rankingGuide(college: CollegeConfig, app: Application, ranks: NonNullable<ReturnType<typeof offerRanks>>): string {
  const r = ranks.ranking;
  const main = allowedDecisions(college, app.round, app)[0];
  const mainLabel = mainAdmission(college);
  const offers = alternativeOffers(college, app);
  const answer = ranks.any
    ? (app.offers[r.id] ?? "") ? `This student chose "${r.any.label}".` : `This student ranked nothing, which is read as "${r.any.label}".`
    : `This student ranked: ${ranks.ranked.map((ch, i) => `${i + 1}. ${ch.label}`).join(", ")}.`;
  return `
OTHER OFFERS OF ADMISSION: ${college.name} admits first-years to ${mainLabel} (${main}) and to other first-year programs, and each of these is an admission, not a denial:
${offers.map((o) => `- ${o.decision}: ${o.note}`).join("\n")}
${r.label}: ${r.note} ${answer} Which one is offered follows from your ratings and this ranking: a file that earns an admission gets the student's first choice (${main} when that is ${mainLabel} or they are open to any program), and a file one level below gets the highest-ranked program other than ${mainLabel} (${r.fallback} when none is ranked). Rate the file the same whichever program it ends in.
`;
}

/** The chair's honors-college paragraph (Pitt's Frederick Honors College); empty for everyone else. */
function honorsGuide(college: CollegeConfig, app?: Application): string {
  const h = honorsFor(college, app);
  if (!h) return "";
  return `

HONORS: ${h.name} is selected separately from the same application, and only from students admitted to ${mainAdmission(college)}. ${h.note}
Give "honors.outlook": "likely" only for a file clearly at or above the honors college's typical admit, "possible" for one near it, otherwise "unlikely" (always "unlikely" unless the decision is ${college.readerRubric ? [allowedDecisions(college, "regular")[0], ...(college.readerRubric.alternativeOffers ?? []).filter((o) => o.honors).map((o) => o.decision)].join(" or ") : "an admit"}). It does not change the admission decision.`;
}

/** The chosen school's own shift of the decision guide (Cornell's colleges differ ≈4× in admit rate); empty for everyone else. */
function schoolDecision(college: CollegeConfig, app?: Application): string {
  const s = app && singleDegreeSchool(college, app);
  return s?.decisionGuide ? ` At ${s.name}: ${s.decisionGuide}` : "";
}

/** Chair rules for what only some programs have: a portfolio of their own, an outside condition, a later decision date. Empty for the rest. */
function programExtras(p: NonNullable<ReturnType<typeof chosenProgram>>, round: "early" | "regular"): string {
  const L: string[] = [];
  if (p.portfolio)
    L.push(`"program.portfolioReady" is true when the description of the ${p.portfolio.label} shows the preparation the program's review looks for; the work itself wasn't seen, so judge the description and take the student at their word about it. It decides ${p.short} only and never changes the decision for the school. ${p.portfolio.note}`);
  if (p.dependsOn) L.push(`${p.dependsOn} So "program.admitted" true means only that this file supports ${p.short}; say that in the caveats.`);
  if (p.decidedInRegular && round === "early") L.push(`${p.short} is never decided in this round: return "program.admitted" null unless the file clearly doesn't fit the program.`);
  return L.length ? `\n${L.join("\n")}` : "";
}

/** Chair rules for a coordinated/specialized program applicant; empty for everyone else. */
function programGuide(college: CollegeConfig, round: "early" | "regular", app: Application): string {
  const p = chosenProgram(college, app);
  if (!p || !college.readerRubric) return "";
  const alt = alternateSchool(college, app);
  const [accept, middle, reject] = [allowedDecisions(college, round, app)[0], holdDecision(college, app), allowedDecisions(college, round, app).at(-1)];
  if (p.addOn)
    return `
PROGRAM ADDED TO A SCHOOL: the student applies to ${alt?.name ?? college.name} and has flagged ${p.name} (${p.degrees}; ${p.size}). The file is reviewed for ${alt?.name ?? "the school"} exactly like any other applicant to it, and the program is decided on top of that, so being admissible to the school is not enough: ${p.note}
Decide "program.admitted" (true only for a standout fit with the program). The decision itself is the school's and follows from your ratings as below: ${accept} with "program.admitted" false means admitted to ${alt?.name ?? "the school"} without ${p.short}. Flagging ${p.short} never lowers the student's chances of admission to the school. ${p.addOn.ifNotAdmitted} Use the Program fit reader's notes for the program and everyone else's for the school. Your ratings describe the file as an applicant to ${alt?.name ?? "the school"}.${programExtras(p, round)}
`;
  if (p.major)
    return `
MAJOR DECIDED AT ADMISSION: the student's first-choice major is ${p.name} (${p.degrees}; ${p.size}). ${college.name} decides it separately from admission to the university and it is limited by space, so being admissible to ${college.name} is not enough: ${p.note}
Decide "program.admitted" (true only for a standout fit with the major). The decision itself is the university's and follows from your ratings as below: if the major says no, the student is still reviewed for ${college.name} exactly like any other applicant${alt ? `, with a second-choice major in ${alt.name}` : ""}, and ${accept} then means admitted to ${college.name} without ${p.short}. Naming ${p.short} never lowers the student's chances of admission to ${college.name}. ${p.major.ifNotAdmitted} Use the Program fit reader's notes for the major and everyone else's for the university. Your ratings describe the whole file.
`;
  const fallback = !alt
    ? `No alternate school was named, so if the program says no, the student is not admitted: ${roundNeverDenies(college, app) ? middle : reject}.`
    : round === "early" && !app.alternateEarly
      ? `The alternate, ${alt.name}, is held for Regular Decision, so if the program says no, the decision is ${middle} (reviewed for ${alt.name} in Regular Decision).`
      : `If the program says no, the file is reviewed for ${alt.name} as a single-degree applicant, held to exactly the same bar as anyone applying to ${alt.name}: then ${accept} means a single-degree admit to ${alt.name}. Applying to the program never lowers the student's chances for the single-degree school.`;
  return `
PROGRAM: the student applied to ${p.name} (${p.degrees}; ${p.size}). It is reviewed separately and admits far fewer students than single-degree admission, so being admissible to ${college.name} is not enough: ${p.note}
Decide "program.admitted" (true only for a standout fit with the program); the decision for the single-degree school follows from your ratings as below. ${fallback} Use the Program fit reader's notes for the program and everyone else's for ${alt ? alt.name : college.name}. Your ratings describe the whole file.
`;
}

/** Chair rules for a second-choice school (CollegeConfig.secondChoice); empty for everyone else. */
function secondChoiceGuide(college: CollegeConfig, round: "early" | "regular", app: Application): string {
  const rubric = college.readerRubric;
  const s = secondChoiceSchool(college, app);
  if (!s || !rubric?.decide) return "";
  const first = singleDegreeSchool(college, app);
  const need = secondChoicePortfolio(college, app);
  const accept = allowedDecisions(college, round, app)[0];
  return `
SECOND CHOICE: the student also named ${s.name}${app.secondMajor ? ` (${app.secondMajor})` : ""}. ${college.secondChoice!.note} Everything you rate and answer below is for the FIRST choice, ${first?.name ?? college.name}. In "secondChoice.ratings" rate the same file again, on the same scales, as an applicant to ${s.name}: ratings that don't depend on the school stay the same, and the ones that do (readiness for its work, fit with it, the overall read against its pool) are what change. The second choice is decided from those ratings by the same rules${s.decisionGuide ? `, with this for ${s.name}: ${s.decisionGuide}` : ""} It counts only if the first choice is not ${accept}. What ${s.name} looks for: ${s.note}${need && !need.optional ? `\n"secondChoice.portfolioReady" is true when the description of the required ${need.label} shows the preparation ${s.name}'s faculty review looks for; the work itself wasn't seen, so judge the description.` : ""}
`;
}
