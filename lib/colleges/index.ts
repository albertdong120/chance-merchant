/**
 * College registry. To add a school: create a config file like stanford.ts and
 * add it to COLLEGES. Give it a readerRubric to get school-specific ratings and
 * a decision; without one the report gives an overall X.XX/10 instead.
 */
import { PORTFOLIO_KINDS, RECOMMENDER_TYPES, type Application, type PortfolioKind, type RecommenderType } from "../types";
import type { Decide } from "./decide";

export interface SupplementPrompt {
  id: string;
  kind: "short_answer" | "short_essay";
  prompt: string;
  maxWords: number;
  /** answered by picking one option instead of writing (Penn's Huntsman target language); rendered as a select */
  options?: string[];
  /** this pick-one only records which prompt the essay with this id answers (UChicago's extended essay), so it is asked for only once that essay is written */
  optionsFor?: string;
  /** asked only when the first-choice major is one of these (Cornell AAP: one prompt per major) */
  forMajors?: string[];
  /**
   * The real application takes something here that can't be seen on ours (Rice's "Box": an image). The form asks the
   * student to describe it instead, and this sentence tells readers how the school uses the real thing. It is never
   * read as an essay: see unseenItems.
   */
  unseen?: string;
  /** one of a set the applicant answers only some of (the UC personal insight questions: 4 of 8): the id of its CollegeConfig.supplementGroups entry */
  group?: string;
}

/**
 * A set of prompts of which the applicant answers a fixed number (UC: "You must respond to only 4 of the 8
 * questions"). The form shows them together with a count, validation refuses more than `answer`, and readers
 * see only the ones written and how many of `answer` that is. Fewer is never a gap by itself: unwritten
 * essays fall under the no-essay rule. Read it through groupProgress.
 */
export interface SupplementGroup {
  id: string;
  /** what the application calls the set, e.g. "Personal Insight Questions" */
  label: string;
  /** how many of the group's prompts are answered */
  answer: number;
  /** the application's own instruction, shown on the form */
  note?: string;
}

/** Where an applicant lives relative to a public university (see CollegeConfig.residency). */
export type ResidencyGroup = "resident" | "domestic" | "international";

/**
 * A portfolio a school requires for some of its majors (Cornell: B.Arch, Fine
 * Arts, Landscape Architecture, the Human Ecology design majors; Northwestern's
 * Bienen School: the prescreening and audition). The form then shows the
 * portfolio section as required and readers see it labelled.
 */
export interface RequiredPortfolio {
  /** the majors that require it; omit when every applicant to the school must submit it (Vanderbilt's Blair prescreen and audition) */
  majors?: string[];
  /** what the school calls it, e.g. "Architecture portfolio and video interview" */
  label: string;
  /** what's asked for and how it's reviewed — fed to the portfolio reader */
  note: string;
  /** what the student should describe on our form, when the default (visual work) doesn't fit, e.g. an audition */
  describe?: string;
  /** invited for these majors but not required (Northwestern's Music Theatre portfolio for Theatre applicants): the form doesn't require it and it is never a gate */
  optional?: boolean;
}

/**
 * One of a school's undergraduate schools/colleges, for universities that admit
 * a student INTO one of them (Penn: the College, Wharton, Penn Engineering,
 * Nursing; Cornell: its nine colleges). Its own prompt is asked of everyone
 * applying to it, and of program applicants who name it as their alternate.
 */
export interface UndergradSchool {
  id: string;
  name: string;
  /** what this school's readers look for (preparation, interests) — fed to every reader and the chair */
  note: string;
  /** majors the application asks for; omit when this school doesn't ask for one (Penn: only Penn Engineering does) */
  majors?: string[];
  /** how many it asks for (default 1) */
  majorChoices?: number;
  supplements: SupplementPrompt[];
  /**
   * For universities whose schools differ a lot in selectivity and decide
   * separately (Cornell): this school's own admit rate (0–1) and counts. Readers
   * and the chair calibrate to it (see selectivity).
   */
  admitRate?: number;
  admitRateNote?: string;
  /**
   * The university's overall rate in the year `admitRate` is from, when that isn't the year of CollegeConfig.admitRate
   * (Berkeley: by college for fall 2025, overall for fall 2026). outcomeShare then scales by this school's rate
   * relative to its own year, so a change in the overall rate between the two years isn't counted as the school's.
   */
  admitRateOf?: number;
  /** this school's rate isn't published for a recent class and is our estimate (Carnegie Mellon); the form and the prompts say so */
  admitRateEstimated?: boolean;
  /** how the decision guide shifts at this school — fed to the chair after the rubric's decisionGuide */
  decisionGuide?: string;
  /**
   * An honors program chosen by the admission office from the same application, for this school's applicants only
   * (UVA: the Echols Scholars Program in the College of Arts & Sciences, the Rodman Scholars Program in Engineering).
   * Same shape and handling as CollegeConfig.honorsCollege, which it replaces for this school; read it through honorsFor.
   */
  honorsCollege?: { name: string; note: string };
  /** this school's own rule on who writes letters (Cornell Engineering: one math/science/CS teacher) — shown on the form, fed to the recs reader */
  recommenderNote?: string;
  /** portfolios this school requires for some majors */
  portfolios?: RequiredPortfolio[];
  /** overrides the university's acceptsArtsPortfolio for this school (Cornell: ILR and Brooks don't consider the music supplement) */
  acceptsArtsPortfolio?: boolean;
  /** this school's own SAT/ACT rule, when the university's schools differ (Carnegie Mellon); read it only through testingFor */
  testing?: SchoolTesting;
  /** this school can't be applied to in the early round (Carnegie Mellon's Schools of Drama and Music): why, in the school's words — see earlyBlocked */
  noEarly?: string;
}

/** One school's SAT/ACT rule inside a university whose schools set their own (see UndergradSchool.testing). */
export interface SchoolTesting {
  /** SAT or ACT required of every applicant to this school */
  required?: boolean;
  /**
   * Test-flexible: a result is required, but exams we don't collect (AP, IB, A-level...) can stand in for the
   * SAT/ACT. The form doesn't demand an SAT/ACT and readers are told a missing one is not a weakness.
   */
  flexible?: boolean;
  /** the rule for the current cycle — shown on the form */
  policy: string;
}

/**
 * A small coordinated dual-degree or specialized program the student applies to
 * on the first-year application (Penn: Huntsman, M&T, LSM...). It has its own
 * essays and is judged separately; a student who isn't admitted to it can be
 * reviewed for an alternate single-degree school.
 */
export interface SpecialProgram {
  id: string;
  /** full name, e.g. "Jerome Fisher Program in Management and Technology (M&T)" */
  name: string;
  /** short name for the form and report, e.g. "M&T" */
  short: string;
  /** what the student earns, e.g. "BS in Economics (Wharton) + BSE or BAS (Penn Engineering)" */
  degrees: string;
  /** e.g. "50–55 admitted a year" or "size not published" */
  size: string;
  /** UndergradSchool ids the student may name as the single-degree alternate */
  alternateSchools: string[];
  /** what the program looks for and how it's reviewed — fed to every reader and the chair */
  note: string;
  /**
   * A capacity-limited MAJOR decided at admission (Johns Hopkins' Biomedical Engineering), not a separate degree
   * program: the student names it as first-choice major and is always reviewed for the university too. So the
   * alternate school (the school of the second-choice major) is required and is never held for Regular Decision.
   * `ifNotAdmitted` says what a student admitted without the major can do — fed to the chair and shown as a caveat.
   */
  major?: { name: string; ifNotAdmitted: string };
  /**
   * A program ADDED to admission into one of the university's schools (Carnegie Mellon's BXA degrees): the student
   * applies to one of `alternateSchools` (required, like `major`), flags the program, and is reviewed for that school;
   * the program's answer comes with or after the school's offer and never lowers it. `ifNotAdmitted` says what a
   * student admitted to the school without the program can do — fed to the chair and shown as a caveat.
   */
  addOn?: { ifNotAdmitted: string };
  /** the `alternateSchools` with which the program can be applied to in the early round, when not all of them (see earlyBlocked) */
  earlySchools?: string[];
  /** the program reviews an arts/visual portfolio even if the school otherwise doesn't (Penn VIC) */
  acceptsArtsPortfolio?: boolean;
  /**
   * A portfolio the PROGRAM itself requires (Brown|RISD: the portfolio that goes to RISD). The student describes it;
   * nobody here sees it. It decides the program's answer only: the chair says whether it reads as ready
   * ("program.portfolioReady"), and one that doesn't makes the program outcome a no. It never changes the school's own
   * decision, unlike a portfolio the school requires (UndergradSchool.portfolios). Read it through programPortfolio.
   */
  portfolio?: RequiredPortfolio;
  /**
   * Something outside this read that the program's answer depends on (Brown|RISD: RISD's own admission, on a separate
   * application). Fed to the chair and shown as a caveat whenever the program outcome isn't a plain no; the report
   * then says the file supports the program instead of "admitted".
   */
  dependsOn?: string;
  /** the program is only ever decided with the Regular Decision pool (Brown|RISD's joint committee meets in March): in the early round its outcome stays undecided */
  decidedInRegular?: boolean;
  /** the program's own SAT/ACT rule, when it differs from the school's (Penn State's B.S./M.D. needs a score at a test-optional university); read it only through testingFor */
  testing?: SchoolTesting;
  /** the program can't be applied to in the early round at all (it has its own deadline and timeline): why, in the school's words — see earlyBlocked */
  noEarly?: string;
  supplements: SupplementPrompt[];
  /**
   * Ids of the university's or a school's prompts that this program's own prompts stand in for (Boston College:
   * Human-Centered Engineering applicants answer Prompt #5 instead of choosing one of the first four). A student who
   * chooses the program isn't asked them; read only through activeSupplements.
   */
  replacesSupplements?: string[];
}

export type ExtraPortfolioKind = "maker" | "research";

/** How one school names and reviews an optional maker or research submission (see CollegeConfig.extraPortfolioInfo). */
export interface ExtraPortfolioInfo {
  /** the school's name for it, e.g. "STEM Portfolio" */
  label?: string;
  /** what it covers and how the school reviews it — fed to the maker/research reader */
  review?: string;
  /** a few words on what it is, shown to every reader in the heading above the student's description */
  summary?: string;
  /** the form's checkbox text */
  check?: string;
  /** placeholder for the form's link field */
  linkHint?: string;
}

/**
 * How one round's applicants are split between the outcomes, as fractions of that round's pool (0–1):
 * `admit` = admitted, `middle` = offered the middle outcome (waitlisted, or deferred in an early round).
 * The rest are denied. `estimated` = the school doesn't publish the split for this round, so the
 * numbers are ours (dated or derived); the prompts say so.
 */
export interface OutcomeShare {
  admit: number;
  middle: number;
  estimated?: boolean;
}

export type { Decide, DecideCtx, Intent } from "./decide";

/** One of several early rounds at a school (see CollegeConfig.earlyRounds). */
export interface EarlyRound {
  id: string;
  /** the school's exact term, e.g. "Early Decision II" */
  name: string;
  /** what's specific to this round — appended to roundPolicy.early for the chair and every reader */
  policy: string;
  /** this round's admit rate if published separately */
  admitRate?: number | null;
  /** this round's own split, when it differs from outcomeShares.early (see CollegeConfig.outcomeShares) */
  outcomeShares?: OutcomeShare;
  /** decisions this round issues, when they differ from readerRubric.decisions.early */
  decisions?: string[];
}

/** One reader rating. Lower = stronger on every scale (1 is best), like real reader cards. */
export interface ReaderRating {
  id: string;
  label: string;
  /** worst value on the scale (best is always 1) */
  max: number;
  /** what the rating covers and what its values mean — fed to the chair */
  description: string;
  /** computed in code, not by the AI (e.g. test scores) */
  deterministic?: boolean;
  /** still rated, but not on the school's main card (real readers usually leave it blank); shown collapsed */
  secondary?: boolean;
  /**
   * The top value rests on an essay the school asks for (a "why here" answer, UChicago's extended essay). With
   * no essays in the file it can't be better than the second value: buildReport enforces the no-essay rule
   * here, because the chair gave top fit ratings to files that said nothing about the school (Oct 2026).
   */
  fromEssays?: boolean;
}

/**
 * A decision that is an offer of admission other than the one the student applied for (Pitt: a regional campus;
 * Penn State: a summer start at University Park, or the alternate campus under its 2+2 plan). It is listed in
 * ReaderRubric.decisions like any other decision and returned by the school's decide rule; this says what it is.
 * Read these only through alternativeOffers / holdDecision / offerOpen.
 */
export interface AlternativeOffer {
  /** the decision, exactly as it appears in ReaderRubric.decisions */
  decision: string;
  /** what the offer is, in the school's words — fed to the chair */
  note: string;
  /**
   * What the real application asks so that this offer can be made, when it asks anything. "optIn": a yes/no
   * question, and the offer is only possible after a yes (a summer start). "pick": the student names one of
   * `options` (the alternate campus), required when `required`. The answer is saved per school in
   * Application.offers[id]; the decide rule sees whether the offer is open (DecideCtx.open).
   */
  ask?: { id: string; kind: "optIn" | "pick"; label: string; note?: string; options?: string[]; required?: boolean };
  /** the honors college (CollegeConfig.honorsCollege) still considers a student holding this offer; without it only the best decision does */
  honors?: boolean;
}

/**
 * A question on the real application that ranks first-year programs, each of which the university can offer
 * (Northeastern: Boston, Oakland, New York City Scholars, London Scholars, the N.U.in Program, or "open to any").
 * Unlike AlternativeOffer.ask, a ranking never closes an offer: every applicant is considered for every program, and
 * the ranking only says which one a decide rule should prefer (DecideCtx.first / DecideCtx.alt). The answer is
 * saved per school in Application.offers[id] as the chosen `value`s, comma-separated, or `any.value`. Read it
 * only through offerRanks / firstChoice / bestAlternative.
 */
export interface OfferRanking {
  id: string;
  /** what the form calls the question */
  label: string;
  /** the university's rule in its own words — shown on the form and fed to the chair */
  note: string;
  /** the programs that can be ranked; one without `decision` is the main admission (the round's best decision) */
  choices: { value: string; label: string; decision?: string }[];
  /** the "open to any program" answer, which can only come first */
  any: { value: string; label: string };
  /** how many programs can be ranked */
  max: number;
  /** the alternative offer made when no alternative is ranked (open to any, or only the main admission ranked): ours to choose, say why in the config */
  fallback: string;
  /** early rounds (EarlyRound ids) in which only the first choice binds: `note` is shown when the decision is an offer of a lower choice there */
  binding?: { rounds: string[]; note: string };
}

export interface ReaderRubric {
  ratings: ReaderRating[];
  /**
   * Which end of every scale is strongest. "low" (default): 1 is best, like
   * Stanford/Harvard cards. "high": the school's own card runs the other way
   * (Penn: 1–9, 9 highest).
   */
  best?: "low" | "high";
  /** allowed decisions per round, best → worst (no early list for schools without an early round: Pitt) */
  decisions: { early?: string[]; regular: string[] };
  /** how the ratings map to a decision at this school, in words — fed to the chair; must say exactly what `decide` does */
  decisionGuide?: string;
  /**
   * The decision as a function of the chair's ratings and yes/no answers (see decide.ts). buildReport calls it,
   * so the same ratings always give the same decision; without it the chair's own decision is used.
   */
  decide?: Decide;
  /**
   * What + and − mean on this school's cards. "minus-stronger" (default, our
   * Stanford convention): 3+ sits between 3 and 4, 1− is the best possible.
   * "plus-stronger" (Harvard's real convention): 2+ > 2 > 2−, and 1− still beats 2+.
   * "none": plain integers only (Penn's 9-point scales).
   */
  modifiers?: "minus-stronger" | "plus-stronger" | "none";
  /** shown under the ratings on the report, e.g. that the scales are reconstructed rather than the school's own */
  note?: string;
  /** which of the decisions are offers of admission other than the one applied for (see AlternativeOffer) */
  alternativeOffers?: AlternativeOffer[];
  /** the application ranks the programs these offers belong to (see OfferRanking) */
  offerRanking?: OfferRanking;
  /**
   * The school's readers add some of the ratings into one score (Duke: curriculum, grades, recommendations and
   * extracurriculars, each 1–5, summed). The sum is computed in code from the chair's ratings, never by the AI,
   * and shown under the ratings; the chair is told which ratings are summed.
   */
  total?: { label: string; of: string[] };
}

/** Hooks that name a specific school; saved per draft, not in the shared profile. */
export type SchoolHook = "legacy" | "facultyStaffChild" | "recruitedAthlete" | "siblingAttends";

export interface CollegeConfig {
  id: string;
  name: string;
  location: string;
  /** most recent overall admit rate (0–1). Used for prior correction + baseline. */
  admitRate: number;
  admitRateNote: string;
  /** "Restrictive Early Action", "Early Decision", ...; null = no early round (Pitt's rolling admission), and the form hides the round picker */
  earlyRoundName: string | null;
  /** the name of the main round, if it isn't "Regular Decision" (Pitt: "Rolling admission") */
  regularRoundName?: string;
  /**
   * How the application round changes the read at this school, fed to the
   * chair and every reader. E.g. MIT's non-binding EA gives no edge; binding
   * ED schools often give a real boost — say how much. No early text when
   * there's no early round.
   */
  roundPolicy: { early?: string; regular: string };
  /**
   * Schools with more than one early round (Vanderbilt: Early Decision I and II). The form offers
   * each; `roundPolicy.early` is then the text they share, followed by the chosen round's `policy`.
   */
  earlyRounds?: EarlyRound[];
  /**
   * A public university that admits residents of its state, other U.S. applicants and international applicants
   * at different rates (Berkeley). `state` and `codes` name the state as a student might type it; each group has
   * its own admit rate (0–1) and a note with the counts. The group comes from the Country and State on the
   * form (residencyGroup); selectivity and outcomeShare scale by it the way they do by a college's own rate, and
   * a decide rule can read it (DecideInput.residency). `note` is the university's policy in its own words.
   * `rounds` (optional, per group): the group's own admit rate in a round, keyed "regular", "early" or an early
   * round's id, for a university that publishes rates by residency AND round (UVA: Virginians and out-of-state
   * applicants are almost level in Early Decision and far apart in Early Action). Where it is set, the round's pool
   * split and the selectivity line use it instead of scaling the round by the group's overall rate.
   */
  residency?: {
    state: string;
    codes: string[];
    note: string;
    groups: Record<ResidencyGroup, { label: string; admitRate: number; note: string; rounds?: Partial<Record<string, { admitRate: number; note: string }>> }>;
  };
  /** early-round admit rate if known; null if not published */
  earlyAdmitRate: number | null;
  /**
   * How each round's pool is split between admitted, waitlisted/deferred and denied. Fed to the chair
   * and every reader so that ratings are placed against the pool, and enforced on the decision
   * (buildReport). Read it only through outcomeShare/poolLine. With no regular entry the waitlist is
   * taken to be as large as the admitted group (published ones run 0.3–1× of admits); with no early
   * entry nothing is assumed or enforced for the early round. Not used for poolTier "broad".
   */
  outcomeShares?: { regular?: OutcomeShare; early?: OutcomeShare };
  /** middle 50% of enrolled students' scores; left out only by a test-blind school, which has none */
  sat?: { p25: number; p50: number; p75: number };
  act?: { p25: number; p50: number; p75: number };
  /** math-section middle 50%, for schools that weigh the math section on its own (MIT) */
  mathSection?: { sat: { p25: number; p75: number }; act: { p25: number; p75: number } };
  /**
   * How this school's readers actually see scores, when the middle-50% comparison alone would mislead
   * (Caltech: section scores shown as buckets, no composite). Added to the facts every reader and the chair get.
   */
  testNote?: string;
  /**
   * The school reads a score against the norms of the applicant's own high school, not only against its class
   * (Dartmouth: "a score that falls below our class mean but several hundred points above the mean at the student's
   * school is 'high'"). The form then asks for the school's average score (optional, Application.schoolTestAvg) and
   * the facts state the gap, or say the school's norm isn't known. `note` is the school's rule in its own words.
   */
  localNormsTesting?: { note: string };
  testPolicy: string;
  /** SAT or ACT required → form marks the test field with * */
  testRequired: boolean;
  /**
   * The school uses a submitted score only when it helps the applicant (UChicago's "No Harm" policy). Readers are
   * told to set aside a score below the school's middle 50% and read the file as if none was sent.
   */
  noHarmTesting?: boolean;
  /**
   * Test-blind (the University of California's "test-free"): SAT and ACT scores are not used in any part of the
   * review, even if sent. The form doesn't ask for them, and a score saved in the shared profile for another
   * school is never shown to this school's readers or used in a fact. Read it through testingFor(...).blind.
   */
  testBlind?: boolean;
  /**
   * The school recalculates its own GPA and reads that, not the one on the transcript (the University of
   * California: A–G courses from the summer after 9th grade through the summer after 11th, unweighted,
   * weighted with capped honors points, and fully weighted). The form asks for it (Application.ucGpa) and readers
   * are told which GPA they are looking at; a school-reported GPA is never passed off as this one. `note` is the
   * rule in the university's words, fed to readers and shown on the form.
   */
  ucGpa?: { note: string };
  /**
   * How the academic record is read. Default: a bar that nearly every applicant clears (the most selective
   * private universities). "primary": the pool is selective AND grades and rigor are the heaviest factor in the
   * read (Berkeley: both "Very Important", and its own study found grades carry the most weight), so the
   * academics reader ranks the record within the pool instead of checking a bar. A school that admits most
   * applicants uses poolTier "broad" instead.
   */
  academicsRead?: "primary";  /** how many ranked intended majors the application asks for (schools with undergradSchools: see majorsFor) */
  majorChoices: number;
  /** undergraduate majors offered, shown as a dropdown */
  majors: string[];
  /** minimum recommenders by type, e.g. { counselor: 1, teacher: 2 } */
  requiredRecommenders: Record<string, number>;
  /** whether the school reviews an optional arts portfolio; the form offers one only when it does (see reviewsArtsPortfolio) */
  acceptsArtsPortfolio: boolean;
  /** the disciplines that optional arts portfolio accepts; omit when the school takes any creative work (Cornell: music only) */
  artsPortfolioKinds?: PortfolioKind[];
  /** school-specific optional portfolios beyond the arts one (MIT: Maker Portfolio, Research Supplement) */
  extraPortfolios?: ExtraPortfolioKind[];
  /**
   * This school's own names and review process for its extraPortfolios (Caltech: "STEM Portfolio",
   * "Research paper or publication"). Anything left out keeps the default wording, which is MIT's
   * Maker Portfolio / Research Supplement. Read it only through extraPortfolio / extraPortfolioWeight.
   */
  extraPortfolioInfo?: Partial<Record<ExtraPortfolioKind, ExtraPortfolioInfo>> & {
    /** how much a submission counts and whether its absence matters — fed to the maker/research reader */
    weight?: string;
  };
  /** what the school says about who should write letters — shown on the form and fed to the recs reader */
  recommenderNote?: string;
  /**
   * The school invites an optional letter from a peer (Dartmouth). The form then offers the "peer" recommender type
   * and readers see it; `note` (what it is for, that it is never required) is shown on the form and fed to the
   * recommendations reader. Never list "peer" in requiredRecommenders. Read it through recommenderTypesFor / recommendersRead.
   */
  peerRecommendation?: { note: string };
  /**
   * The application takes no letters of recommendation (the University of California). Recommenders saved in the
   * shared profile for other schools are not shown to this school's readers, the recommendations reader doesn't
   * run, the form hides the section, and the chair is told letters aren't part of the file, so their absence is
   * never a gap. `note` is the school's practice in its own words. Read it through recommendersRead.
   */
  noLetters?: { note: string };
  /**
   * The school's own application lists activities differently from the Common App (the UC application: up to
   * 20 activities and awards in six categories). Our form stays Common App-shaped, so this only tells readers
   * and the student how the two relate: `note` goes in the heading above the activities readers see, `formNote`
   * on the form.
   */
  activitiesForm?: { note: string; formNote: string };  /**
   * The school's own activities form has fewer slots than the Common App's 10
   * (MIT: 4). Readers see only the first N non-job activities; with
   * jobsSeparate, "Work (Paid)" activities go in their own jobs section.
   */
  activitySlots?: number;
  jobsSeparate?: boolean;
  /** replaces the default "how hooks shift the read" line for the chair and readers */
  hookPolicy?: string;
  /** relabel a school-specific hook checkbox; null hides it (and it isn't counted) */
  hookLabels?: Partial<Record<SchoolHook, string | null>>;
  readerRubric?: ReaderRubric;
  /**
   * The student applies to ONE of these (Penn, Cornell). When set, the form asks for the
   * school, majors come from the chosen school (see majorsFor) and its prompt is
   * added to the supplements (see activeSupplements).
   */
  undergradSchools?: UndergradSchool[];
  /** optional coordinated/specialized programs, chosen instead of a single school (Penn: Huntsman, M&T...) */
  programs?: SpecialProgram[];
  /**
   * The application lets a student name a SECOND school to be reviewed for if the first says no (Carnegie Mellon:
   * Regular Decision only, and only a College of Fine Arts school). `rounds` = where it's allowed, `schools` = the
   * undergradSchools ids that may be named second, `note` = the university's own rule, fed to readers and the chair
   * and shown on the form. The second school is judged on its own note, decisionGuide and portfolios; its own
   * supplements aren't asked. Not offered to program applicants. Read it only through secondChoiceSchool.
   */
  secondChoice?: { rounds: Round[]; schools: string[]; note: string };
  /** what the form calls the undergradSchools choice (default "College or school"; Princeton: "Degree") */
  placementLabel?: string;
  /**
   * How the undergradSchools choice is read, replacing the default "admits students into one undergraduate
   * school" line for readers and the chair (Princeton: students apply to the university; A.B./B.S.E. isn't binding).
   */
  placementNote?: string;
  /**
   * The school asks for a graded written paper (Princeton). The form collects a description (we can't read
   * the paper); `required` means every applicant is asked for one, so a missing description is read as typical.
   */
  gradedPaper?: { required: boolean; note: string };
  /**
   * Who applies and how the shared prompts calibrate to them. "elite" (default): the ≈4–10% schools,
   * where nearly every applicant is strong and most excellent files are denied. "broad": a school
   * that admits most qualified applicants (Pitt ≈59%): readers calibrate to the school's own admitted
   * profile, a solid college-prep file is a typical admit, and academics are the main read, not a gate.
   */
  poolTier?: "elite" | "broad";
  /**
   * Replaces the chair's default HEAVIEST/MEDIUM/LIGHTEST weighting lines for a school whose own
   * factor weights (CDS C7) differ from the elite holistic default (Pitt: rigor, GPA and essay first).
   * weightingNote is still appended to the heaviest line.
   */
  weighting?: { heaviest: string; medium: string; lightest: string };
  /** the school's essay rule when essays are optional or conditional (Pitt) — shown on the form, fed to the essays and fit readers and the chair */
  essayNote?: string;
  /**
   * An honors college decided from the same application but notified separately (Pitt's Frederick
   * Honors College). The chair adds an outlook (likely/possible/unlikely) shown under the decision.
   * A school inside the university can name its own (UndergradSchool.honorsCollege); read it through honorsFor.
   */
  honorsCollege?: { name: string; note: string };
  /** what this school's readers say they look for — fed to every agent */
  institutionalValues: string[];
  /** one sentence on what runs through the heaviest-weighted parts of the file at this school — fed to the chair */
  weightingNote: string;
  /** null = the school has its own application without a personal statement (MIT) */
  personalStatementMaxWords: number | null;
  /** the school reads the Common App personal statement if sent but doesn't require it (Northwestern): a blank one is never a gap */
  personalStatementOptional?: boolean;
  supplements: SupplementPrompt[];
  /** sets of prompts of which only some are answered (see SupplementGroup) */
  supplementGroups?: SupplementGroup[];
  /**
   * What a school without a personal statement says about its short responses, for the essays reader. Without
   * it the reader gets the default sentence, which is MIT's ("not a writing test").
   */
  shortResponseNote?: string;
  /**
   * The school asks supplements but none of them is a "why this school" question, and it doesn't track interest
   * (Johns Hopkins). The fit reader then judges preparation and trajectory, as at schools with no supplements
   * (Pitt), and never marks a file down for not explaining why this school.
   */
  noWhyUsEssay?: boolean;
  sources: string[];
}

type Placement = Pick<Application, "undergradSchool" | "program" | "alternateSchool">;

export type Round = Application["round"];
/** A round as the student chose it: early or regular, plus which early round at schools with several (earlyRounds). */
export type RoundChoice = Round | { round: Round; earlyRound?: string };

const roundOf = (r: RoundChoice): Round => (typeof r === "string" ? r : r.round);

/** The chosen early round at a school with several (unknown or blank id → the first); undefined for everyone else and in the regular round. */
export const earlyRoundFor = (c: CollegeConfig, r: RoundChoice): EarlyRound | undefined =>
  roundOf(r) !== "early" || !c.earlyRounds?.length ? undefined : (typeof r !== "string" && c.earlyRounds.find((e) => e.id === r.earlyRound)) || c.earlyRounds[0];

/** The school's own name for a round. */
export const roundName = (c: CollegeConfig, r: RoundChoice) =>
  roundOf(r) === "early" ? earlyRoundFor(c, r)?.name ?? c.earlyRoundName ?? "Early" : c.regularRoundName ?? "Regular Decision";

/** How the round changes the read at this school: the shared early text, then the chosen early round's own. */
export const roundPolicyFor = (c: CollegeConfig, r: RoundChoice) => {
  const e = earlyRoundFor(c, r);
  return e ? [c.roundPolicy.early, e.policy].filter(Boolean).join(" ") : c.roundPolicy[roundOf(r)] ?? "";
};

/** The decisions allowed in this round, best → worst. */
export const decisionsFor = (c: CollegeConfig, r: RoundChoice): string[] => {
  const d = c.readerRubric?.decisions;
  return (roundOf(r) === "early" ? earlyRoundFor(c, r)?.decisions ?? d?.early : d?.regular) ?? d?.regular ?? [];
};

/**
 * A round with only two outcomes: nobody is denied in it, and everyone who isn't admitted gets the second one
 * (Georgetown's Early Action defers every applicant it doesn't admit). The denial, if any, comes in a later round.
 */
export const roundNeverDenies = (c: CollegeConfig, r: RoundChoice) => decisionsFor(c, r).length === 2;

/** The alternative offers this school can make in this round (AlternativeOffer); empty for most schools. */
export const alternativeOffers = (c: CollegeConfig, r: RoundChoice): AlternativeOffer[] =>
  (c.readerRubric?.alternativeOffers ?? []).filter((o) => decisionsFor(c, r).includes(o.decision));

/**
 * The round's "not yet" outcome (Waitlist, or Defer in an early round): the first decision after the best one
 * that isn't an alternative offer of admission. For a school with no such offer listed before it, that is
 * simply the second decision.
 */
export const holdDecision = (c: CollegeConfig, r: RoundChoice): string => {
  const d = decisionsFor(c, r);
  const offers = alternativeOffers(c, r).map((o) => o.decision);
  return d.slice(1).find((x) => !offers.includes(x)) ?? d[1];
};

/** Whether an alternative offer can be made to this student: nothing is asked for it, or the student said yes / named a valid option. */
export const offerOpen = (o: AlternativeOffer, a: Pick<Application, "offers">): boolean => {
  if (!o.ask) return true;
  const v = a.offers?.[o.ask.id] ?? "";
  return o.ask.kind === "optIn" ? v === "yes" : !!o.ask.options?.includes(v);
};

/**
 * The student's answer to the school's program ranking (OfferRanking): the ranked choices in order, or `any` when
 * they chose "open to any" or left it blank (then nothing is ranked). Null when the school has no ranking.
 */
export const offerRanks = (c: CollegeConfig, a: Pick<Application, "offers">) => {
  const r = c.readerRubric?.offerRanking;
  if (!r) return null;
  const given = (a.offers?.[r.id] ?? "").split(",").map((v) => v.trim()).filter(Boolean);
  if (!given.length || given[0] === r.any.value) return { ranking: r, any: true, ranked: [] as OfferRanking["choices"] };
  const ranked = given.map((v) => r.choices.find((ch) => ch.value === v)).filter((ch, i, all): ch is OfferRanking["choices"][number] => !!ch && all.indexOf(ch) === i);
  return { ranking: r, any: !ranked.length, ranked: ranked.slice(0, r.max) };
};

/** What the main admission is called where a school ranks its programs ("Northeastern University Boston"); the school's name everywhere else. */
export const mainAdmission = (c: CollegeConfig) => c.readerRubric?.offerRanking?.choices.find((ch) => !ch.decision)?.label ?? c.name;

/** The decision that is the student's first choice in this round: the ranked-first program's offer, or the main admission (also for "open to any"). Undefined without a ranking. */
export const firstChoice = (c: CollegeConfig, a: Pick<Application, "offers" | "round" | "earlyRound">): string | undefined => {
  const k = offerRanks(c, a);
  if (!k) return undefined;
  const main = decisionsFor(c, a)[0];
  const d = k.ranked[0]?.decision;
  return d && alternativeOffers(c, a).some((o) => o.decision === d) ? d : main;
};

/** The offer for a file one level below the main admission: the highest-ranked program that isn't the main admission, else the ranking's fallback. Undefined without a ranking. */
export const bestAlternative = (c: CollegeConfig, a: Pick<Application, "offers" | "round" | "earlyRound">): string | undefined => {
  const k = offerRanks(c, a);
  if (!k) return undefined;
  const open = alternativeOffers(c, a).map((o) => o.decision);
  return k.ranked.map((ch) => ch.decision).find((d): d is string => !!d && open.includes(d)) ?? (open.includes(k.ranking.fallback) ? k.ranking.fallback : undefined);
};

/**
 * The rounds this school offers, for the form. With several early rounds the
 * value is "early:<id>"; splitRound turns it back into round + earlyRound.
 */
export const roundsFor = (c: CollegeConfig): { value: string; label: string }[] => [
  { value: "regular", label: c.regularRoundName ?? "Regular Decision" },
  ...(c.earlyRounds?.length
    ? c.earlyRounds.map((e) => ({ value: `early:${e.id}`, label: e.name }))
    : c.earlyRoundName != null
      ? [{ value: "early", label: c.earlyRoundName }]
      : []),
];
export const roundValue = (c: CollegeConfig, r: RoundChoice) => (roundOf(r) !== "early" ? "regular" : c.earlyRounds?.length ? `early:${earlyRoundFor(c, r)!.id}` : "early");
export const splitRound = (v: string): { round: Round; earlyRound: string } =>
  v.startsWith("early") ? { round: "early", earlyRound: v.split(":")[1] ?? "" } : { round: "regular", earlyRound: "" };

/** Whether the school has an early round at all (Pitt's rolling admission doesn't). */
export const hasEarlyRound = (c: CollegeConfig) => c.earlyRoundName != null || !!c.earlyRounds?.length;

/** The program the student applied to, if this school has programs and one is chosen. */
export const chosenProgram = (c: CollegeConfig, a: Placement) => (a.program ? c.programs?.find((p) => p.id === a.program) : undefined);

/** The program's alternate single-degree school, if the student named an allowed one. */
export const alternateSchool = (c: CollegeConfig, a: Placement) => {
  const p = chosenProgram(c, a);
  return p && p.alternateSchools.includes(a.alternateSchool) ? c.undergradSchools?.find((s) => s.id === a.alternateSchool) : undefined;
};

/**
 * The single-degree school whose prompt and majors apply: the chosen school, or
 * for a program applicant the alternate they named (Penn: "the Penn short answer
 * prompts should address your single-degree or single-school choice").
 */
export const singleDegreeSchool = (c: CollegeConfig, a: Placement) =>
  chosenProgram(c, a) ? alternateSchool(c, a) : c.undergradSchools?.find((s) => s.id === a.undergradSchool);

/**
 * The split of this round's pool between the outcomes, or null when nothing is known (an early round
 * with no published or dated split) or the school admits most applicants. A school that selects
 * separately (Cornell's colleges) scales both shares by its own admit rate.
 */
export function outcomeShare(c: CollegeConfig, r: RoundChoice): OutcomeShare | null {
  if (c.poolTier === "broad") return null;
  const base =
    roundOf(r) === "early"
      ? earlyRoundFor(c, r)?.outcomeShares ?? c.outcomeShares?.early ?? null
      : c.outcomeShares?.regular ?? { admit: c.admitRate, middle: c.admitRate, estimated: true };
  if (!base) return null;
  // r is the application itself when the caller has one, and then carries the chosen school
  const s = typeof r === "object" && "undergradSchool" in r ? singleDegreeSchool(c, r as unknown as Placement) : undefined;
  // a residency group's own rate scales the split the same way (the two are multiplied: no university publishes rates by college AND residency);
  // where the group's rate in this round is published (residency.groups[g].rounds), it replaces the round's own rate
  const res = typeof r === "object" && "country" in r ? residencyFor(c, r as unknown as Pick<Application, "country" | "state">) : undefined;
  const inRound = res && residencyInRound(c, res, r);
  const k = (s?.admitRate != null ? s.admitRate / (s.admitRateOf ?? c.admitRate) : 1) * (inRound ? inRound.admitRate / base.admit : res ? res.admitRate / c.admitRate : 1);
  const admit = Math.min(1, base.admit * k);
  // in a round that denies nobody, everyone who isn't admitted gets the middle outcome
  // the middle share is scaled, not published, for a residency group: say so (estimated)
  return { ...base, ...(res && { estimated: true }), admit, middle: roundNeverDenies(c, r) ? 1 - admit : Math.min(1 - admit, base.middle * k) };
}

/** The pool split in words, for the chair and every reader; "" when outcomeShare is null. */
export function poolLine(c: CollegeConfig, r: RoundChoice): string {
  const o = outcomeShare(c, r);
  if (!o) return "";
  const pct = (x: number) => Math.max(1, Math.round(x * 100));
  const [admit, mid] = [pct(o.admit), pct(o.middle)];
  // the "not yet" outcome, past any alternative offer listed before it (holdDecision; the second decision everywhere else)
  const middle = ((holdDecision(c, r) as string | undefined) ?? "Waitlist").toLowerCase();
  const verb = middle === "defer" ? "deferred" : middle === "waitlist" ? "waitlisted" : `given "${middle}"`;
  if (roundNeverDenies(c, r))
    return `Of every 100 applicants in this round (${roundName(c, r)}), about ${admit} ${admit === 1 ? "is" : "are"} admitted and the rest are ${verb}: nobody is denied in this round.`;
  // offers of admission other than the main one (Northeastern's first-year programs) aren't in the published shares
  const offers = alternativeOffers(c, r).map((x) => x.decision);
  const extra = offers.length
    ? ` "Admitted" here means admitted to ${mainAdmission(c)}; ${c.name} also makes other offers of admission (${offers.join(", ")}), which these shares don't count, so some of the applicants counted as denied receive one of them.`
    : "";
  return `Of every 100 applicants in this round (${roundName(c, r)}), about ${admit} ${admit === 1 ? "is" : "are"} admitted, about ${mid} ${verb} and about ${100 - admit - mid} denied${o.estimated ? ` (the ${verb} share is our estimate; ${c.name} doesn't publish it for this round)` : ""}.${extra}`;
}

/** A program whose applicant is always reviewed for a school too, whatever the program says: a major decided at admission, or an add-on. */
export const programKeepsSchool = (p?: SpecialProgram) => p?.major ?? p?.addOn;

type SecondChoice = Placement & Pick<Application, "round" | "secondSchool">;

/** The second-choice school, if this university takes one in this round and the student named an allowed one (see CollegeConfig.secondChoice). */
export const secondChoiceSchool = (c: CollegeConfig, a: SecondChoice) => {
  const sc = c.secondChoice;
  if (!sc || !a.secondSchool || chosenProgram(c, a) || !sc.rounds.includes(a.round) || a.secondSchool === a.undergradSchool || !sc.schools.includes(a.secondSchool)) return undefined;
  return c.undergradSchools?.find((s) => s.id === a.secondSchool);
};

/** Whether the form should offer a second choice at all for this placement and round. */
export const offersSecondChoice = (c: CollegeConfig, a: Placement & Pick<Application, "round">) =>
  !!c.secondChoice && !chosenProgram(c, a) && c.secondChoice.rounds.includes(a.round) && !!c.undergradSchools?.some((s) => s.id === a.undergradSchool);

/** A portfolio or audition the second-choice school requires of this student (of everyone, or for the second-choice major). */
export const secondChoicePortfolio = (c: CollegeConfig, a: SecondChoice & Pick<Application, "secondMajor">) =>
  secondChoiceSchool(c, a)?.portfolios?.find((p) => !p.majors || (!!a.secondMajor && p.majors.includes(a.secondMajor)));

/**
 * Why this choice can't be made in the early round, if it can't: the school doesn't take early applicants, or the
 * program only does with some of its schools. Undefined in the regular round and for everyone else.
 */
export const earlyBlocked = (c: CollegeConfig, a: Placement & Pick<Application, "round">): string | undefined => {
  if (a.round !== "early") return undefined;
  const p = chosenProgram(c, a);
  const s = singleDegreeSchool(c, a);
  if (s?.noEarly) return s.noEarly;
  if (p?.noEarly) return p.noEarly;
  if (p?.earlySchools && s && !p.earlySchools.includes(s.id))
    return `${p.short} with ${s.name} can't be applied to in ${c.earlyRoundName ?? "the early round"} (only with ${p.earlySchools.map((id) => c.undergradSchools?.find((x) => x.id === id)?.name ?? id).join(" or ")}).`;
  return undefined;
};

/**
 * The SAT/ACT rule for this student: the chosen school's own when the university's schools differ (Carnegie Mellon),
 * otherwise the university's. `who` is whose rule it is, for messages.
 */
export const testingFor = (c: CollegeConfig, a?: Placement): { required: boolean; flexible: boolean; blind: boolean; policy: string; who: string } => {
  const s = a && singleDegreeSchool(c, a);
  // a program with its own rule (Penn State's B.S./M.D.) comes before the school's
  const p = a && chosenProgram(c, a);
  const t = p?.testing ?? s?.testing;
  // test-blind is the whole university's rule (CollegeConfig.testBlind): no school inside it reads a score
  if (c.testBlind) return { required: false, flexible: false, blind: true, policy: c.testPolicy, who: c.name };
  if (p?.testing) return { required: !!p.testing.required, flexible: !!p.testing.flexible, blind: false, policy: p.testing.policy, who: p.short };
  return t ? { required: !!t.required, flexible: !!t.flexible, blind: false, policy: t.policy, who: s!.name } : { required: c.testRequired, flexible: false, blind: false, policy: c.testPolicy, who: c.name };
};

const US_NAMES = ["united states", "united states of america", "usa", "us", "u.s.", "u.s.a.", "america"];

/**
 * Which of a public university's residency groups this applicant is in (CollegeConfig.residency), from the
 * Country and State on the form: the university's own state → "resident", another U.S. state → "domestic",
 * another country → "international". Undefined when the school has no residency policy, or the country is the
 * United States and no state is given (validation then asks for it).
 */
export const residencyGroup = (c: CollegeConfig, a: Pick<Application, "country" | "state">): ResidencyGroup | undefined => {
  const r = c.residency;
  if (!r) return undefined;
  const norm = (x: string) => x.trim().toLowerCase().replace(/\s+/g, " ");
  if (!US_NAMES.includes(norm(a.country))) return norm(a.country) ? "international" : undefined;
  const st = norm(a.state);
  if (!st) return undefined;
  return [r.state, ...r.codes].some((x) => norm(x) === st) ? "resident" : "domestic";
};

/** The residency group's own numbers and wording, or undefined (see residencyGroup). */
export const residencyFor = (c: CollegeConfig, a?: Partial<Pick<Application, "country" | "state">>) => {
  const g = a && a.country != null && a.state != null ? residencyGroup(c, a as Pick<Application, "country" | "state">) : undefined;
  return g ? { group: g, ...c.residency!.groups[g] } : undefined;
};

/**
 * The residency group's own rate in the chosen round, when the university publishes one (residency.groups[g].rounds,
 * keyed by the early round's id, "early" or "regular"); undefined otherwise, and always for a caller with no round.
 */
function residencyInRound(c: CollegeConfig, res: NonNullable<ReturnType<typeof residencyFor>>, r?: unknown) {
  if (!res.rounds || !r || typeof r !== "object" || !("round" in r)) return undefined;
  const rc = r as { round: Round; earlyRound?: string };
  const key = rc.round === "early" ? earlyRoundFor(c, rc)?.id ?? "early" : "regular";
  const v = res.rounds[key];
  return v ? { ...v, round: roundName(c, rc) } : undefined;
}

/** The honors program this applicant is considered for: the chosen school's own (UVA's Echols, Rodman), else the university's (Pitt). */
export const honorsFor = (c: CollegeConfig, a?: Placement) => (a && singleDegreeSchool(c, a)?.honorsCollege) || c.honorsCollege;

/** The admit rate to calibrate to: the chosen school's if it has one (Cornell), otherwise the university's. */
export function selectivity(c: CollegeConfig, a?: Placement & Partial<Pick<Application, "country" | "state">>): { rate: number; line: string } {
  const s = a && singleDegreeSchool(c, a);
  const pct = (r: number) => `${(r * 100).toFixed(1)}%`;
  // a public university's residency groups (Berkeley): the applicant's own group, next to the overall rate
  const res = residencyFor(c, a);
  const inRound = res && residencyInRound(c, res, a);
  const resLine = res ? `; for ${res.label} ≈ ${pct(res.admitRate)} — ${res.note}${inRound ? `; in this round (${inRound.round}) ≈ ${pct(inRound.admitRate)} — ${inRound.note}` : ""}` : "";
  return s?.admitRate != null
    ? { rate: s.admitRate, line: `overall admit rate ≈ ${pct(c.admitRate)}; at ${s.name} ≈ ${pct(s.admitRate)}${s.admitRateNote ? ` — ${s.admitRateNote}` : ""}${resLine}` }
    : { rate: c.admitRate, line: `overall admit rate ≈ ${pct(c.admitRate)}${resLine}` };
}

/** The recommender guidance for this student: the university's, then the chosen school's own rule. */
export const recommenderGuidance = (c: CollegeConfig, a: Placement) =>
  [c.recommenderNote, singleDegreeSchool(c, a)?.recommenderNote, c.peerRecommendation?.note].filter(Boolean).join(" ") || undefined;

/** The recommender types this school's form offers: a peer letter only where the school invites one. */
export const recommenderTypesFor = (c?: CollegeConfig | null): RecommenderType[] =>
  (Object.keys(RECOMMENDER_TYPES) as RecommenderType[]).filter((t) => t !== "peer" || !!c?.peerRecommendation);

/** The recommenders this school's readers see (the profile is shared, so a peer letter saved for another school is left out). */
export const recommendersRead = (c: CollegeConfig, a: Pick<Application, "recommenders">) =>
  c.noLetters ? [] : a.recommenders.filter((r) => r.type !== "peer" || !!c.peerRecommendation);

/** A portfolio the chosen program itself requires (SpecialProgram.portfolio): it decides the program, never the school's own decision. */
export const programPortfolio = (c: CollegeConfig, a: Placement) => chosenProgram(c, a)?.portfolio;

/** A portfolio required of this student: by the chosen program, or by the chosen school (of everyone applying to it, or for their first-choice major). */
export const requiredPortfolio = (c: CollegeConfig, a: Placement & Pick<Application, "majors">) => {
  const m = a.majors[0];
  return programPortfolio(c, a) ?? singleDegreeSchool(c, a)?.portfolios?.find((p) => !p.majors || (!!m && p.majors.includes(m)));
};

/** Who a required portfolio is required of, for labels: "for Architecture" / "of every Blair School of Music applicant" / "for the Brown|RISD Dual Degree". */
export const requiredFor = (c: CollegeConfig, p: RequiredPortfolio, a: Placement & Pick<Application, "majors">) =>
  programPortfolio(c, a) === p ? `for ${chosenProgram(c, a)!.short}` : p.majors ? `for ${a.majors[0]}` : `of every applicant to ${singleDegreeSchool(c, a)?.name ?? c.name}`;

/** Majors the application asks for. Empty list = this school/program doesn't ask (Penn's College, Wharton, Nursing). */
export function majorsFor(c: CollegeConfig, a: Placement): { list: string[]; choices: number } {
  if (!c.undergradSchools) return { list: c.majors, choices: c.majorChoices };
  const s = singleDegreeSchool(c, a);
  return s?.majors ? { list: s.majors, choices: s.majorChoices ?? 1 } : { list: [], choices: 0 };
}

/**
 * Every prompt this student answers: the school's own, then the single-degree
 * school's, then the program's. Major-specific prompts (forMajors) only when the
 * first-choice major matches; prompts the program replaces (replacesSupplements) are left out.
 */
export const activeSupplements = (c: CollegeConfig, a: Placement & Partial<Pick<Application, "majors">>): SupplementPrompt[] => {
  const p = chosenProgram(c, a);
  return [...c.supplements, ...(singleDegreeSchool(c, a)?.supplements ?? []), ...(p?.supplements ?? [])].filter(
    (s) => (!s.forMajors || s.forMajors.includes(a.majors?.[0] ?? "")) && !p?.replacesSupplements?.includes(s.id)
  );
};

/** The prompts answered with a description of something we can't see (SupplementPrompt.unseen), with what the student wrote. */
export const unseenItems = (c: CollegeConfig, a: Placement & Partial<Pick<Application, "majors">> & Pick<Application, "essays">) =>
  activeSupplements(c, a)
    .filter((s) => s.unseen)
    .map((s) => ({ prompt: s.prompt, note: s.unseen!, text: (a.essays.supplements[s.id] ?? "").trim() }));

/** The answer-N-of-M set a prompt belongs to, if any (SupplementPrompt.group). */
export const supplementGroup = (c: CollegeConfig, s: SupplementPrompt) => (s.group ? c.supplementGroups?.find((g) => g.id === s.group) : undefined);

/** For one answer-N-of-M set: its prompts for this student, and how many they have written. */
export const groupProgress = (c: CollegeConfig, a: Placement & Partial<Pick<Application, "majors">> & Pick<Application, "essays">, g: SupplementGroup) => {
  const prompts = activeSupplements(c, a).filter((s) => s.group === g.id);
  return { prompts, written: prompts.filter((s) => (a.essays.supplements[s.id] ?? "").trim()).length };
};

/** Whether an arts portfolio is reviewed for this student (the school's policy, the program's, or one required for the major). */
export const reviewsArtsPortfolio = (c: CollegeConfig, a: Placement & Partial<Pick<Application, "majors">>) =>
  (singleDegreeSchool(c, a)?.acceptsArtsPortfolio ?? c.acceptsArtsPortfolio) ||
  !!chosenProgram(c, a)?.acceptsArtsPortfolio ||
  (!!a.majors && !!requiredPortfolio(c, { ...a, majors: a.majors }));

/**
 * The kinds of portfolio this student can submit here. A portfolio the school or program asks for itself
 * (required, invited, or Penn VIC's) isn't limited; the optional arts supplement is limited to artsPortfolioKinds.
 */
export const artsPortfolioKinds = (c: CollegeConfig, a: Placement & Partial<Pick<Application, "majors">>): PortfolioKind[] =>
  c.artsPortfolioKinds && !chosenProgram(c, a)?.acceptsArtsPortfolio && !(a.majors && requiredPortfolio(c, { ...a, majors: a.majors }))
    ? c.artsPortfolioKinds
    : (Object.keys(PORTFOLIO_KINDS) as PortfolioKind[]);

/** Whether this student's saved portfolio is read here: the school reviews one and takes that kind (the profile is shared across colleges). */
export const artsPortfolioRead = (c: CollegeConfig, a: Placement & Partial<Pick<Application, "majors" | "portfolio">>) =>
  reviewsArtsPortfolio(c, a) && (!a.portfolio || artsPortfolioKinds(c, a).includes(a.portfolio.kind));

/** The default wording for the optional maker and research submissions: MIT's Maker Portfolio and Research Supplement. */
const EXTRA_PORTFOLIO_DEFAULTS = {
  maker: {
    label: "Maker Portfolio",
    heading: "Maker portfolio",
    summary: "reviewed by faculty for technical creativity",
    check: "I’m submitting a Maker Portfolio (things I’ve designed and built: hardware, software, tools…)",
    linkHint: "SlideRoom, GitHub, a project page…",
    review: (c: CollegeConfig) =>
      `At ${c.name} a Maker Portfolio is reviewed by faculty and alumni makers for work that is substantial, original and technically creative — they care more about the build process (what the student designed, what failed, how they iterated, what they learned) than polished end results.`,
  },
  research: {
    label: "Research Supplement",
    heading: "Research supplement",
    summary: "one project outside high school classes",
    check: "I’m submitting a Research Supplement (one project done outside high school classes, with a mentor’s letter)",
    linkHint: "",
    review: () =>
      "A Research Supplement covers one significant project done outside high school classes, usually with a mentor: judge the student's own contribution, the question and methods, and whether the mentor is likely to confirm the student drove it.",
  },
};

/** One optional maker/research submission as this school names and reviews it (the school's extraPortfolioInfo over the defaults). */
export function extraPortfolio(c: CollegeConfig, kind: ExtraPortfolioKind) {
  const d = EXTRA_PORTFOLIO_DEFAULTS[kind];
  const own = c.extraPortfolioInfo?.[kind];
  return {
    label: own?.label ?? d.label,
    /** sentence-case name for form headings and validation messages */
    heading: own?.label ?? d.heading,
    summary: own?.summary ?? d.summary,
    check: own?.check ?? d.check,
    linkHint: own?.linkHint ?? d.linkHint,
    review: own?.review ?? d.review(c),
  };
}

/** How much an optional maker/research submission counts at this school. */
export const extraPortfolioWeight = (c: CollegeConfig) =>
  c.extraPortfolioInfo?.weight ??
  "These are truly optional: submitting one is neither necessary nor sufficient, but an outstanding one can be a real reason to admit a qualified student; an ordinary one adds little.";

import { BC } from "./bc";
import { BERKELEY } from "./berkeley";
import { BROWN } from "./brown";
import { CALTECH } from "./caltech";
import { CMU } from "./cmu";
import { CORNELL } from "./cornell";
import { DARTMOUTH } from "./dartmouth";
import { DUKE } from "./duke";
import { GEORGETOWN } from "./georgetown";
import { HARVARD } from "./harvard";
import { JHU } from "./jhu";
import { MIT } from "./mit";
import { NORTHEASTERN } from "./northeastern";
import { NORTHWESTERN } from "./northwestern";
import { PENN } from "./penn";
import { PENNSTATE } from "./pennstate";
import { PITT } from "./pitt";
import { PRINCETON } from "./princeton";
import { STANFORD } from "./stanford";
import { UCHICAGO } from "./uchicago";
import { RICE } from "./rice";
import { VANDERBILT } from "./vanderbilt";
import { UVA } from "./uva";
import { YALE } from "./yale";

export const COLLEGES: CollegeConfig[] = [BC, BERKELEY, BROWN, CALTECH, CMU, CORNELL, DARTMOUTH, DUKE, GEORGETOWN, HARVARD, JHU, MIT, NORTHEASTERN, NORTHWESTERN, PENN, PENNSTATE, PITT, PRINCETON, RICE, STANFORD, UCHICAGO, UVA, VANDERBILT, YALE];

export function getCollege(id: string): CollegeConfig | undefined {
  return COLLEGES.find((c) => c.id === id);
}

