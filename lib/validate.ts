import type { Application } from "./types";
import { alternativeOffers, offerOpen, groupProgress, residencyGroup, activeSupplements, alternateSchool, chosenProgram, earlyBlocked, extraPortfolio, hasEarlyRound, majorsFor, requiredFor, requiredPortfolio, artsPortfolioRead, secondChoicePortfolio, secondChoiceSchool, testingFor, type CollegeConfig } from "./colleges";

const blank = (v: unknown) => v === undefined || v === null || (typeof v === "number" && Number.isNaN(v)) || (typeof v === "string" && !v.trim());

/** True if the student started filling this activity in (untouched rows are ignored). */
export const activityStarted = (a: Application["activities"][number]) =>
  !!(a.type || a.description.trim() || a.organization.trim() || a.role.trim() || a.grades.length || a.timing || a.hoursPerWeek != null || a.weeksPerYear != null);

/**
 * Everything that must be filled in before an evaluation can run. Returns
 * human-readable problems; empty array = OK. Used by the form (to disable
 * submit and list what's missing) and by POST /api/evaluations (authoritative).
 */
export function missingFields(app: Application, college: CollegeConfig): string[] {
  const out: string[] = [];
  const program = chosenProgram(college, app);
  // a draft can carry "early" from another school's form; rolling schools have no early round
  if (app.round === "early" && !hasEarlyRound(college)) out.push(`Round: ${college.name} has no early round`);
  if (college.undergradSchools) {
    if (!program && !college.undergradSchools.some((s) => s.id === app.undergradSchool)) out.push(`${college.placementLabel ?? (college.programs?.length ? "Undergraduate school or program" : "College or school")} at ${college.name}`);
    if (program && app.alternateSchool && !alternateSchool(college, app)) out.push(`Alternate school: not an option for ${program.short}`);
    // a major decided at admission (JHU's BME): the student is always reviewed for the university too
    if (program?.major && !app.alternateSchool) out.push(`School of your second-choice major (if not admitted to ${program.short})`);
    // a program added to a school's admission (Carnegie Mellon's BXA): the school is what the student applies to
    if (program?.addOn && !app.alternateSchool) out.push(`School you're applying to with ${program.short}`);
    // some schools and programs don't take early applicants (Carnegie Mellon's Drama and Music)
    const blocked = hasEarlyRound(college) ? earlyBlocked(college, app) : undefined;
    if (blocked) out.push(`Round: ${blocked}`);
    // an optional second choice (Carnegie Mellon). One left over from a round or placement that doesn't allow it is
    // simply not read (secondChoiceSchool), so it never blocks; a real one needs what that school requires
    const second = secondChoiceSchool(college, app);
    if (second) {
      if (second.majors?.length && !second.majors.includes(app.secondMajor)) out.push(`Second choice: pick a major or option in ${second.name}`);
      const need = secondChoicePortfolio(college, app);
      if (need && !need.optional && !app.secondPortfolio.trim()) out.push(`${need.label} (required for your second choice): describe it`);
    }
  }
  // something the real application requires so that another offer can be made (Penn State: an alternate campus)
  for (const o of alternativeOffers(college, app)) if (o.ask?.kind === "pick" && o.ask.required && !offerOpen(o, app)) out.push(o.ask.label);
  const majors = majorsFor(college, app);
  if (majors.choices > 0 && !app.majors[0]) out.push("1st-choice major");
  // a draft can carry majors from another school at the same university (Penn); the single-school colleges keep their old behaviour
  if (college.undergradSchools && majors.choices > 0 && app.majors.some((m) => m && !majors.list.includes(m))) out.push("Major: pick one offered by the school you're applying to");
  // pick-one questions (Huntsman's target language) are part of the application itself, not an optional essay;
  // one that only labels an essay (UChicago's extended-essay prompt) is asked for once that essay is written
  for (const s of activeSupplements(college, app))
    if (s.options && !s.options.includes(app.essays.supplements[s.id] ?? "") && (!s.optionsFor || app.essays.supplements[s.optionsFor]?.trim()))
      out.push(`${program?.short ?? college.name}: ${s.prompt.split(/(?<=\.)\s+/).pop()!.replace(/^Please /, "").replace(/\.$/, "").toLowerCase()}`);
  // a school that reads its own recalculated GPA (the University of California) takes that in place of the school's
  const ucGpaGiven = !!college.ucGpa && Object.values(app.ucGpa).some((v) => !blank(v));
  if (blank(app.gpaUnweighted) && blank(app.gpaWeighted) && !ucGpaGiven) out.push(college.ucGpa ? "UC GPA (or your school's GPA)" : "GPA");
  if (college.ucGpa) {
    if (app.ucGpa.unweighted != null && app.ucGpa.unweighted > 4) out.push("UC GPA, unweighted: 4.0 at most");
    if ([app.ucGpa.capped, app.ucGpa.weighted].some((v) => v != null && v > 5)) out.push("UC GPA, weighted: 5.0 at most");
  }
  // a public university that reads residents and non-residents differently (Berkeley) needs to know which the student is
  if (college.residency && !residencyGroup(college, app)) out.push(`State (${college.name} admits ${college.residency.state} residents, other U.S. applicants and international applicants at different rates)`);
  // answer-N-of-M sets (the UC personal insight questions): fewer is fine while the essays aren't written, more isn't possible on the real application
  if (app.hasEssays)
    for (const g of college.supplementGroups ?? []) {
      const { written } = groupProgress(college, app, g);
      if (written > g.answer) out.push(`${g.label}: answer only ${g.answer} (you've written ${written})`);
    }
  const testing = testingFor(college, app);
  if (testing.required && blank(app.satTotal) && blank(app.actComposite)) out.push(`SAT or ACT score (required by ${testing.who})`);
  if (blank(app.apIbCoursesTaken)) out.push("AP/IB courses taken (0 if none)");
  if (blank(app.country)) out.push("Country");

  const acts = app.activities.filter(activityStarted);
  if (acts.length === 0) out.push("At least one activity");
  acts.forEach((a) => {
    const i = app.activities.indexOf(a) + 1;
    const miss = [
      !a.type && "type",
      !a.description.trim() && "description",
      a.grades.length === 0 && "grades",
      !a.timing && "time of year",
      blank(a.hoursPerWeek) && "hours/week",
      blank(a.weeksPerYear) && "weeks/year",
    ].filter(Boolean);
    if (miss.length) out.push(`Activity ${i}: ${miss.join(", ")}`);
  });

  app.honors.forEach((h, idx) => {
    if (!h.name.trim() && h.grades.length === 0) return; // untouched row
    const miss = [!h.name.trim() && "title", h.grades.length === 0 && "grade level"].filter(Boolean);
    if (miss.length) out.push(`Honor ${idx + 1}: ${miss.join(", ")}`);
  });

  // the school's average score, where the school reads scores against it (Dartmouth): optional, but it has to be a possible score
  if (college.localNormsTesting && app.schoolTestAvg != null) {
    const [lo, hi, name] = app.satTotal != null ? [400, 1600, "SAT total"] as const : [1, 36, "ACT composite"] as const;
    if ((app.satTotal != null || app.actComposite != null) && (app.schoolTestAvg < lo || app.schoolTestAvg > hi)) out.push(`Your school's average score: enter an ${name} (${lo}–${hi}), or leave it blank`);
  }
  for (const [type, n] of Object.entries(college.requiredRecommenders)) {
    const have = app.recommenders.filter((r) => r.type === type && r.subject.trim()).length;
    if (have < n) out.push(`${n} ${type === "counselor" ? "counselor" : type}${n > 1 ? "s" : ""} in Recommendations (${have} entered)`);
  }

  // a portfolio the school requires for this major (Cornell's B.Arch, Fine Arts, design majors) can't be skipped
  const required = requiredPortfolio(college, app);
  if (required && !required.optional && !app.portfolio?.description.trim()) out.push(`${required.label} (required ${requiredFor(college, required, app)}): describe it`);
  else if (artsPortfolioRead(college, app) && app.portfolio && (app.portfolio.url.trim() || app.portfolio.description.trim()) && !app.portfolio.description.trim())
    out.push("Portfolio: description (the AI can't open links)");
  const extra = college.extraPortfolios ?? [];
  if (extra.includes("maker") && app.makerPortfolio && !app.makerPortfolio.description.trim())
    out.push(`${extraPortfolio(college, "maker").heading}: description (the AI can't open links)`);
  if (extra.includes("research") && app.researchSupplement && !app.researchSupplement.description.trim())
    out.push(`${extraPortfolio(college, "research").heading}: description of the project`);
  // optional to submit here (Princeton reviews a file without one), but a started entry needs its description
  if (college.gradedPaper && app.gradedPaper && (app.gradedPaper.course.trim() || app.gradedPaper.grade.trim()) && !app.gradedPaper.description.trim())
    out.push("Graded written paper: describe it (the AI can't read the paper)");
  if (app.satMath != null && app.satTotal != null && app.satMath > app.satTotal) out.push("SAT Math can't be higher than the SAT total");
  // numbers that can't be real (a typo, or a request that didn't come from the form)
  const outside = (v: number | undefined, min: number, max: number) => v != null && (v < min || v > max);
  if (outside(app.satTotal, 400, 1600)) out.push("SAT total: 400 to 1600");
  if (outside(app.satMath, 200, 800)) out.push("SAT Math: 200 to 800");
  if (outside(app.actComposite, 1, 36)) out.push("ACT composite: 1 to 36");
  if (outside(app.actMath, 1, 36)) out.push("ACT Math: 1 to 36");
  if (outside(app.classRankPercent, 0, 100)) out.push("Class rank: a percentage from 0 to 100");
  acts.forEach((a) => {
    const i = app.activities.indexOf(a) + 1;
    if (outside(a.hoursPerWeek, 0, 168)) out.push(`Activity ${i}: hours/week can't be over 168`);
    if (outside(a.weeksPerYear, 0, 52)) out.push(`Activity ${i}: weeks/year can't be over 52`);
  });
  return out;
}
