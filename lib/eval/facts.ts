import type { Application } from "../types";
import { PORTFOLIO_KINDS, RECOMMENDER_TYPES } from "../types";
import { activeSupplements, alternateSchool, alternativeOffers, offerOpen, offerRanks, chosenProgram, extraPortfolio, groupProgress, majorsFor, residencyFor, supplementGroup, requiredFor, requiredPortfolio, artsPortfolioRead, recommendersRead, roundName, secondChoicePortfolio, secondChoiceSchool, singleDegreeSchool, testingFor, unseenItems, type CollegeConfig, type SchoolHook } from "../colleges";
import { activityStarted } from "../validate";

/**
 * Deterministic facts: things code computes better than an LLM. They're shown
 * to every agent and the chair as ground truth, so nobody re-derives
 * (and mis-derives) "is 1540 above Stanford's median".
 */

const ACT_TO_SAT: Record<number, number> = {
  36: 1590, 35: 1540, 34: 1500, 33: 1460, 32: 1430, 31: 1400, 30: 1370, 29: 1340,
  28: 1310, 27: 1280, 26: 1240, 25: 1210, 24: 1180, 23: 1140, 22: 1110, 21: 1080,
  20: 1040, 19: 1010, 18: 970, 17: 930, 16: 890, 15: 850, 14: 800, 13: 760, 12: 710,
};

export function satEquivalent(app: Application): number | null {
  if (app.satTotal != null) return app.satTotal;
  if (app.actComposite != null) return ACT_TO_SAT[Math.round(app.actComposite)] ?? null;
  return null;
}

/** Stanford-style TEST rating 1 (best) – 6. Thresholds match the rubric text in stanford.ts. */
export function testRating(app: Application): number | null {
  const act = app.actComposite;
  const sat = app.satTotal;
  if (sat == null && act == null) return null;
  const fromSat = sat == null ? 6 : sat >= 1530 ? 1 : sat >= 1490 ? 2 : sat >= 1440 ? 3 : sat >= 1380 ? 4 : sat >= 1300 ? 5 : 6;
  const fromAct = act == null ? 6 : act >= 35 ? 1 : act >= 34 ? 2 : act >= 33 ? 3 : act >= 31 ? 4 : act >= 28 ? 5 : 6;
  return Math.min(fromSat, fromAct);
}

/**
 * The activities a reader at this school sees. Schools with their own, smaller
 * activities form (MIT: 4 slots) get the student's first N, in the student's
 * order; with jobsSeparate, paid work goes in its own jobs section instead.
 */
export function schoolActivities(app: Application, college: CollegeConfig) {
  const all = app.activities.filter(activityStarted).map((a, i) => ({ a, n: i + 1 }));
  const isJob = (x: (typeof all)[number]) => !!college.jobsSeparate && x.a.type === "Work (Paid)";
  const main = all.filter((x) => !isJob(x));
  const slots = college.activitySlots ?? Infinity;
  return { shown: main.slice(0, slots), jobs: all.filter(isJob), left: Math.max(0, main.length - slots) };
}

/** Hooks this school doesn't consider (hookLabels: null) don't count. */
const hookOn = (app: Application, college: CollegeConfig, k: SchoolHook) => app[k] && college.hookLabels?.[k] !== null;

export interface Facts {
  satEquivalent: number | null;
  testVsMiddle50: string;
  /** math section vs the school's math middle 50%, when both are known */
  mathVsMiddle50: string | null;
  /** the score against the student's own high school, at schools that read it that way (CollegeConfig.localNormsTesting) */
  testVsSchool: string | null;
  testRating: number | null;
  /** how this school's readers see scores, when it differs from a plain percentile comparison (CollegeConfig.testNote) */
  testNote: string | null;
  /** the school doesn't use SAT/ACT scores at all (CollegeConfig.testBlind): no score is in these facts, whatever the draft holds */
  testBlind: boolean;
  /** which GPA this school reads and which one the student gave, at schools that recalculate their own (CollegeConfig.ucGpa) */
  gpaNote: string | null;
  /** the applicant's residency group and what it means here (CollegeConfig.residency) */
  residency: string | null;
  rigor: string;
  activityCount: number;
  hooks: string[];
}

export function computeFacts(app: Application, college: CollegeConfig): Facts {
  const testing = testingFor(college, app);
  // test-blind (the University of California): the draft is shared, so a score saved for another school is dropped here, before any fact is computed
  if (testing.blind) app = { ...app, satTotal: undefined, actComposite: undefined, satMath: undefined, actMath: undefined, schoolTestAvg: undefined };
  const sat = satEquivalent(app);
  const { p25, p75 } = college.sat ?? { p25: 0, p75: 0 };
  const testVsMiddle50 = testing.blind
    ? `not used — ${testing.who} is test-blind: SAT and ACT scores play no part in the review, so none is shown in this file even if the student has one. Never mention a score or the lack of one; read the academics from the grades, the rigor and any AP/IB results the student reports`
    : // at a test-optional school a missing score is the school's own option, so say so where every reader sees it
    sat == null ? (testing.required ? "no test submitted" : testing.flexible
          // test-flexible (Carnegie Mellon outside computer science and the arts): other exams stand in for the SAT/ACT, and we don't collect them
          ? `no SAT or ACT submitted — ${testing.who} is test-flexible: an applicant must send exam results but may use AP, IB or similar exams in place of the SAT/ACT, and those scores aren't collected here. So this is not a weakness; read the academics from grades, rigor and the AP/IB record`
          : `no test submitted — ${testing.who} is test-optional, so this is not a weakness; read the academics from grades and rigor`) : sat > p75 ? `above the 75th percentile (${p75})` : sat >= p25 ? `inside the middle 50% (${p25}–${p75})` : college.noHarmTesting
          // No Harm (UChicago): a score is used only if it helps. The school publishes no cut-off; "below the middle 50%" is our reading.
          ? `below the middle 50% (${p25}–${p75}) — under ${college.name}'s No Harm policy a score that wouldn't help is not considered, so read the academics as if no score was sent; it is not a weakness`
          : `below the 25th percentile (${p25}) by ${p25 - sat}`;
  const band = college.mathSection;
  const res = residencyFor(college, app);
  const math = app.satMath != null ? { v: app.satMath, b: band?.sat, name: "SAT Math" } : app.actMath != null ? { v: app.actMath, b: band?.act, name: "ACT Math" } : null;
  const mathVsMiddle50 =
    !band || !math?.b ? null
    : `${math.name} ${math.v} → ${math.v >= math.b.p75 ? `at the top of the middle 50% (${math.b.p25}–${math.b.p75})` : math.v >= math.b.p25 ? `inside the middle 50% (${math.b.p25}–${math.b.p75})` : `below the 25th percentile (${math.b.p25}) by ${math.b.p25 - math.v}`}`;
  // Schools that read a score against the applicant's own high school (Dartmouth). The code states the gap and the
  // school's rule; it sets no cut-off of its own. Null everywhere else, so other schools' facts don't change.
  const own = app.satTotal != null ? { v: app.satTotal, name: "SAT" } : app.actComposite != null ? { v: app.actComposite, name: "ACT" } : null;
  const avg = app.schoolTestAvg;
  const testVsSchool =
    !college.localNormsTesting || !own ? null
    : avg == null
      ? `the average score at the student's high school wasn't given, so how ${own.name} ${own.v} compares with the school's own norm is not known. ${college.localNormsTesting.note} Use what the file says about the school where it helps, say that the comparison is approximate, and don't assume the score is high or low for the school.`
      : `${own.name} ${own.v} is ${own.v === avg ? "the same as" : `${Math.abs(own.v - avg)} points ${own.v > avg ? "above" : "below"}`} the average at the student's high school (${own.name} ${avg}, as the student reports it). ${college.localNormsTesting.note}`;
  const taken = app.apIbCoursesTaken;
  const offered = app.apIbCoursesOffered;
  // No percentage on purpose: nobody takes every AP offered, and "48%" primed
  // readers to mark down students who took the hardest track available.
  const rigor = taken == null ? "unknown" : offered ? `${taken} AP/IB taken (school offers ${offered})` : `${taken} AP/IB (school total not given)`;
  // No "total hours per year" here on purpose: Common App hours are busiest-period
  // estimates, so hrs × weeks overstates by design and primed readers to call it inflated.
  return {
    satEquivalent: sat,
    testVsMiddle50,
    mathVsMiddle50,
    testVsSchool,
    testRating: college.readerRubric?.ratings.some((r) => r.id === "TEST") ? testRating(app) : null,
    testNote: college.testNote ?? null,
    testBlind: testing.blind,
    gpaNote: college.ucGpa ? `${ucGpaLine(app) ? `the UC GPA is given (${ucGpaLine(app)})` : `the student gave only the GPA their school reports, NOT a UC GPA, so compare it with ${college.name}'s published UC GPA ranges only approximately and say so`}. ${college.ucGpa.note}` : null,
    residency: res ? `${res.label} (from the country and state on the application). ${college.residency!.note}` : null,
    rigor,
    activityCount: (({ shown, jobs }) => shown.length + jobs.length)(schoolActivities(app, college)),
    hooks: [
      hookOn(app, college, "recruitedAthlete") && (college.hookLabels?.recruitedAthlete ?? "recruited athlete"),
      hookOn(app, college, "legacy") && (college.hookLabels?.legacy ?? "legacy (parent attended)"),
      hookOn(app, college, "facultyStaffChild") && "faculty/staff child",
      app.firstGen && "first-generation college student",
      app.lowIncome && "low-income / fee waiver",
      hookOn(app, college, "siblingAttends") && "sibling attends (note only — not weighted)",
    ].filter((x): x is string => !!x),
  };
}

/** The University of California GPA as the student entered it: "3.95 unweighted; 4.25 weighted and capped; 4.6 fully weighted", or "" when none was given. */
export const ucGpaLine = (app: Application) =>
  [app.ucGpa.unweighted != null && `${app.ucGpa.unweighted} unweighted`, app.ucGpa.capped != null && `${app.ucGpa.capped} weighted and capped`, app.ucGpa.weighted != null && `${app.ucGpa.weighted} fully weighted`].filter(Boolean).join("; ");

const grade = (g: number) => (g === 13 ? "post-grad" : `${g}th`);
const TIMING: Record<string, string> = { school_year: "school year", school_break: "school break", all_year: "all year" };

/** The whole file as a reader would see it. Sections can be dropped for agents that shouldn't see them. */
export function renderApplication(app: Application, college: CollegeConfig, opts: { essays?: boolean } = {}): string {
  const L: string[] = [];
  L.push(`COLLEGE: ${college.name} — ${roundName(college, app)}`);
  L.push(...placementLines(app, college));
  // what the application asks so that another offer of admission can be made (Penn State: a summer start, the alternate campus)
  for (const o of alternativeOffers(college, app)) if (o.ask) L.push(`${o.ask.label}: ${o.ask.kind === "optIn" ? (offerOpen(o, app) ? "yes" : "no") : offerOpen(o, app) ? app.offers[o.ask.id] : "not named"}`);
  // a ranking of the school's first-year programs (Northeastern), in the student's order
  const ranks = offerRanks(college, app);
  if (ranks) L.push(`${ranks.ranking.label}: ${ranks.any ? ((app.offers[ranks.ranking.id] ?? "") ? ranks.ranking.any.label : `not given (read as ${ranks.ranking.any.label.toLowerCase()})`) : ranks.ranked.map((ch, i) => `${i + 1}. ${ch.label}`).join("  ")}`);
  const majors = majorsFor(college, app);
  const firstMajor = chosenProgram(college, app)?.major;
  const testing = testingFor(college, app);
  if (majors.choices > 0) L.push(`${firstMajor ? `Majors if not admitted to ${firstMajor.name} (ranked)` : "Intended majors (ranked)"}: ${app.majors.filter(Boolean).map((m, i) => `${i + 1}. ${m}`).join("  ") || "undecided"}`);
  else L.push(`Intended major: not asked (${singleDegreeSchool(college, app)?.name ?? "this program"} doesn't ask applicants for one)`);

  const schoolGpa = `${app.gpaUnweighted != null ? `${app.gpaUnweighted} unweighted (4.0 scale)` : app.gpaWeighted != null ? `${app.gpaWeighted} weighted (${(app.gpaWeightedScale ?? 5).toFixed(1)} scale)` : "not given"}`;
  L.push("", "ACADEMICS:");
  // a school that recalculates its own GPA (the University of California) is shown that one first, and the school-reported one labelled as such
  if (college.ucGpa) L.push(`- UC GPA (A–G courses, 10th and 11th grade): ${ucGpaLine(app) || "not given"}`, `- GPA as the high school reports it (not the UC GPA): ${schoolGpa}`);
  L.push(
    ...(college.ucGpa ? [] : [`- GPA: ${schoolGpa}`]),
    `- Class rank: ${app.classRankPercent != null ? `top ${app.classRankPercent}%` : "school doesn't rank / not given"}`,
    `- AP/IB: ${app.apIbCoursesTaken ?? "?"} taken of ${app.apIbCoursesOffered ?? "?"} offered`,
    testing.blind
      ? `- Test: not shown (${testing.who} doesn't use SAT or ACT scores)`
      : `- Test: ${app.satTotal != null ? `SAT ${app.satTotal}${app.satMath != null ? ` (Math ${app.satMath})` : ""}` : app.actComposite != null ? `ACT ${app.actComposite}${app.actMath != null ? ` (Math ${app.actMath})` : ""}` : testing.required ? "none submitted" : testing.flexible ? "no SAT or ACT submitted (applying test-flexible, on other exam results)" : "none submitted (applying test-optional)"}`
  );
  if (app.transcript?.text) L.push("", "TRANSCRIPT (extracted from the student's uploaded transcript):", app.transcript.text);
  else L.push("- Transcript: not provided (assume courses not listed as AP/IB were standard college-prep classes)");

  L.push("", "CONTEXT:");
  L.push(`- ${app.schoolType} school, ${[app.state, app.country].filter(Boolean).join(", ")}`);
  const res = residencyFor(college, app);
  if (res) L.push(`- Applying as: ${res.label}`);
  if (app.schoolContext.trim()) L.push(`- School context (from student): ${app.schoolContext.trim()}`);
  if (app.schoolChange.trim()) L.push(`- Changed high schools: ${app.schoolChange.trim()}`);
  const parents = app.parents.filter((p) => p.occupation.trim() || p.education);
  if (parents.length)
    L.push(`- Parents: ${parents.map((p, i) => `parent ${i + 1}: ${[p.occupation.trim(), p.education && `highest education: ${p.education}`].filter(Boolean).join(", ")}`).join("; ")}`);
  const hooks = computeFacts(app, college).hooks;
  L.push(`- Hooks / background: ${hooks.join("; ") || "none"}`);

  const acts = schoolActivities(app, college);
  const renderAct = ({ a }: (typeof acts.shown)[number], i: number) =>
    L.push(
      `${i + 1}. [${a.type || "Other"}] ${a.organization || "(no organization listed)"}`,
      `   Role: ${a.role || "no specific position"} | Grades: ${a.grades.map(grade).join(", ") || "?"} | ${TIMING[a.timing] ?? "?"} | ${a.hoursPerWeek ?? "?"} hrs/wk × ${a.weeksPerYear ?? "?"} wks/yr`,
      `   ${a.description}`
    );
  L.push(
    "",
    college.activitySlots
      ? `ACTIVITIES (${college.name}'s own form has room for only ${college.activitySlots} — the student chose these as the ones that mean the most; hrs/wk = typical hours during the busiest parts of the year):`
      : college.activitiesForm
        ? `ACTIVITIES (${college.activitiesForm.note} Entered here in Common App format: hrs/wk = typical hours during the busiest parts of the year):`
        : "ACTIVITIES (Common App format; hrs/wk = typical hours during the busiest parts of the year, per Common App instructions):"
  );
  acts.shown.forEach(renderAct);
  if (college.jobsSeparate) {
    L.push("", "JOBS (the application's separate employment section):");
    if (!acts.jobs.length) L.push("(none listed)");
    acts.jobs.forEach(renderAct);
  }

  const hons = app.honors.filter((h) => h.name.trim());
  L.push("", "HONORS:");
  if (!hons.length) L.push("(none listed)");
  hons.forEach((h, i) => L.push(`${i + 1}. ${h.name} — ${h.level} level, grade ${h.grades.map(grade).join("/") || "?"}`));

  const recs = recommendersRead(college, app);
  if (college.noLetters) L.push("", `RECOMMENDERS: none, and none are expected. ${college.noLetters.note}`);
  else L.push("", "RECOMMENDERS (letters themselves not available):");
  if (!recs.length && !college.noLetters) L.push("(none listed)");
  recs.forEach((r, i) => L.push(`${i + 1}. ${RECOMMENDER_TYPES[r.type]}: ${r.subject || "?"}${r.relationship ? ` — ${r.relationship}` : ""}`));

  const required = requiredPortfolio(college, app);
  if (artsPortfolioRead(college, app) && app.portfolio?.description.trim()) {
    const what = required
      ? required.optional
        ? `OPTIONAL PORTFOLIO — ${required.label}, invited ${requiredFor(college, required, app)}`
        : `REQUIRED PORTFOLIO — ${required.label}, required ${requiredFor(college, required, app)}`
      : "ARTS PORTFOLIO";
    L.push("", `${what} (${PORTFOLIO_KINDS[app.portfolio.kind]}; media not reviewed, description only):`, app.portfolio.description.trim());
  } else if (required && !required.optional) L.push("", `REQUIRED PORTFOLIO — ${required.label}, required ${requiredFor(college, required, app)}: not described.`);
  // what the second-choice school requires (Carnegie Mellon's fine-arts schools): the student's description, never the work
  const second = secondChoiceSchool(college, app);
  const secondNeeds = secondChoicePortfolio(college, app);
  if (second && secondNeeds)
    L.push("", `SECOND-CHOICE ${secondNeeds.optional ? "OPTIONAL" : "REQUIRED"} PORTFOLIO — ${secondNeeds.label}, for ${second.name}${app.secondPortfolio.trim() ? " (media not reviewed, description only):" : ": not described."}`, ...(app.secondPortfolio.trim() ? [app.secondPortfolio.trim()] : []));
  const extra = college.extraPortfolios ?? [];
  if (extra.includes("maker") && app.makerPortfolio?.description.trim())
    L.push("", `${extraPortfolio(college, "maker").label.toUpperCase()} (${extraPortfolio(college, "maker").summary}; media not reviewed here, description only):`, app.makerPortfolio.description.trim());
  if (extra.includes("research") && app.researchSupplement?.description.trim()) {
    const r = app.researchSupplement;
    L.push("", `${extraPortfolio(college, "research").label.toUpperCase()} (${extraPortfolio(college, "research").summary}${r.mentor.trim() ? `; mentor: ${r.mentor.trim()}, who writes a letter` : ""}; abstract/poster not reviewed here, description only):`, r.description.trim());
  }
  // a graded written paper the school asks for (Princeton): readers get the student's description, never the paper
  if (college.gradedPaper) {
    const g = app.gradedPaper;
    if (g?.description.trim())
      L.push("", `GRADED WRITTEN PAPER (${[g.course.trim(), g.grade.trim() && `grade received: ${g.grade.trim()}`].filter(Boolean).join("; ") || "course not given"}). ${college.gradedPaper.note} The paper itself was NOT reviewed here, only the student's description below: judge only what the description supports (the course, the kind of argument, the teacher's response), say that you could not see the paper, and never treat it as a writing sample.`, g.description.trim());
    else if (college.gradedPaper.required)
      L.push("", `GRADED WRITTEN PAPER: not described. ${college.name} asks every applicant for one, but it can't be read here; assume writing typical of the rest of the file (neutral) and don't hold its absence against the student.`);
  }
  // something the real application takes that can't be seen here (Rice's Box image): the student's description, never an essay
  for (const u of unseenItems(college, app))
    if (u.text) L.push("", `NOT SEEN HERE — ${u.prompt} Only the student's own description is below; the item itself was not seen. ${u.note}`, u.text);
  if (app.additionalInfo.trim()) L.push("", "ADDITIONAL INFORMATION:", app.additionalInfo.trim());

  if (opts.essays !== false && app.hasEssays) {
    const wc = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);
    // schools with their own application (MIT) have no personal statement, so their readers never see it
    if (college.personalStatementMaxWords != null)
      L.push(
        "",
        `PERSONAL STATEMENT (${wc(app.essays.personalStatement)}/${college.personalStatementMaxWords} words${college.personalStatementOptional ? `; optional at ${college.name}` : ""}):`,
        app.essays.personalStatement.trim() || (college.personalStatementOptional ? `(not submitted: ${college.name} doesn't require one, so this is not a gap)` : "(blank)")
      );
    const groupsShown = new Set<string>();
    for (const s of activeSupplements(college, app)) {
      const t = app.essays.supplements[s.id] ?? "";
      // an answer-N-of-M set (the UC personal insight questions): one heading with the count, then only the ones written
      const g = supplementGroup(college, s);
      if (g) {
        if (!groupsShown.has(g.id)) {
          groupsShown.add(g.id);
          const { prompts, written } = groupProgress(college, app, g);
          L.push("", `${g.label.toUpperCase()}: the application asks for ${g.answer} of these ${prompts.length} prompts, chosen by the student. ${written} ${written === 1 ? "is" : "are"} written here${written < g.answer ? `; the other ${g.answer - written} ${g.answer - written === 1 ? "isn't" : "aren't"} written yet, so assume ${g.answer - written === 1 ? "it" : "they"} would be typical of the pool's (the no-essay rule), neither a plus nor a gap` : ""}. A prompt the student didn't choose is never a gap.`);
        }
        if (!t.trim()) continue;
      }
      if (s.options && s.optionsFor && !t && !app.essays.supplements[s.optionsFor]?.trim()) continue; // labels an essay that wasn't written
      if (s.unseen) continue; // not an essay: rendered above for every reader
      if (s.options) L.push("", `QUESTION — ${s.prompt}`, t || "(not answered)");
      else L.push("", `SUPPLEMENT — ${s.prompt} (${wc(t)}/${s.maxWords} words):`, t.trim() || "(blank)");
    }
  } else if (opts.essays !== false) {
    L.push("", "ESSAYS: not provided (neutral, not a weakness: see the no-essay rule).");
  }
  return L.join("\n");
}

/**
 * Where the student is applying inside a university that admits into one
 * undergraduate school (Penn). Empty for every other school.
 */
export function placementLines(app: Application, college: CollegeConfig): string[] {
  if (!college.undergradSchools) return [];
  const p = chosenProgram(college, app);
  // "single degree" only means something next to programs (Penn); Cornell's colleges are just the college
  if (!p) {
    const second = secondChoiceSchool(college, app);
    return [
      `APPLYING TO: ${singleDegreeSchool(college, app)?.name ?? "(no school chosen)"}${college.programs?.some((x) => !x.major && !x.addOn) ? " (single degree)" : ""}`,
      ...(second ? [`SECOND CHOICE: ${second.name}${app.secondMajor ? ` — ${app.secondMajor}` : ""}. Reviewed only if the student is not admitted to the first choice. ${college.secondChoice!.note}`] : []),
    ];
  }
  const alt = alternateSchool(college, app);
  if (p.addOn)
    return [
      `APPLYING TO: ${alt?.name ?? "(no school chosen)"}, with ${p.name} — ${p.degrees}; ${p.size}.`,
      `The student is reviewed for ${alt?.name ?? "the school"}; ${p.short} is decided on top of that${p.decidedInRegular && app.round === "early" ? ", and only in the spring with the Regular Decision pool" : ""}. ${p.addOn.ifNotAdmitted}${p.dependsOn ? ` ${p.dependsOn}` : ""}`,
    ];
  if (p.major)
    return [
      `APPLYING TO: ${college.name}, with ${p.name} as first-choice major — ${p.degrees}; ${p.size}.`,
      `If not admitted to ${p.short}: still considered for ${college.name}${alt ? `, with a second-choice major in ${alt.name}` : ""}. ${p.major.ifNotAdmitted}`,
    ];
  const altLine = !alt
    ? `No alternate named: if not admitted to ${p.short}, the student is not admitted to ${college.name}.`
    : app.round === "early" && !app.alternateEarly
      ? `If not admitted to ${p.short}: reviewed for ${alt.name} as a single-degree applicant in Regular Decision (the student chose not to bind the alternate in ${roundName(college, app)}).`
      : `If not admitted to ${p.short}: reviewed for ${alt.name} as a single-degree applicant${app.round === "early" ? ` in ${roundName(college, app)} too (binding)` : ""}.`;
  return [`APPLYING TO: ${p.name} — ${p.degrees}; ${p.size}.`, altLine];
}

export function renderFacts(f: Facts): string {
  return [
    "DETERMINISTIC FACTS (computed in code — treat as ground truth):",
    f.testBlind ? `- SAT/ACT: ${f.testVsMiddle50}` : `- SAT-equivalent: ${f.satEquivalent ?? "none"} → ${f.testVsMiddle50}`,
    f.gpaNote ? `- GPA: ${f.gpaNote}` : "",
    f.residency ? `- Residency: ${f.residency}` : "",
    f.mathVsMiddle50 ? `- Math section: ${f.mathVsMiddle50}` : "",
    f.testNote ? `- How these scores are read here: ${f.testNote}` : "",
    f.testVsSchool ? `- Score against the student's high school: ${f.testVsSchool}` : "",
    f.testRating != null ? `- TEST rating (fixed, do not change): ${f.testRating}` : "",
    `- Rigor: ${f.rigor}`,
    `- Activities listed: ${f.activityCount}`,
    `- Hooks: ${f.hooks.join("; ") || "none"}`,
  ]
    .filter(Boolean)
    .join("\n");
}
