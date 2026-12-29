import { z } from "zod";

/**
 * The application as the student enters it. Saved as a draft (lib/store.ts)
 * and copied into the run on submit. This schema only checks
 * shape; "is it complete enough to submit" lives in lib/validate.ts.
 *
 * Race/ethnicity is intentionally not collected (SFFA v. Harvard, 2023).
 */

const optNum = z.preprocess(
  (v) => (v === "" || v === null || v === undefined || Number.isNaN(v) ? undefined : Number(v)),
  // finite and non-negative; the real ranges (a 1600 SAT, a 36 ACT) are checked on submit in lib/validate.ts
  z.number().finite().min(0).max(100000).optional()
);

/** Common App activity types, verbatim. */
export const ACTIVITY_TYPES = [
  "Academic", "Art", "Athletics: Club", "Athletics: JV/Varsity", "Career Oriented",
  "Community Service (Volunteer)", "Computer/Technology", "Cultural", "Dance", "Debate/Speech",
  "Environmental", "Family Responsibilities", "Foreign Exchange", "Foreign Language", "Internship",
  "Journalism/Publication", "Junior R.O.T.C.", "LGBT", "Music: Instrumental", "Music: Vocal",
  "Religious", "Research", "Robotics", "School Spirit", "Science/Math", "Social Justice",
  "Student Govt./Politics", "Theater/Drama", "Work (Paid)", "Other Club/Activity",
] as const;

/** 9–12 = grade levels, 13 = after graduating high school. */
export const ACTIVITY_GRADES = [9, 10, 11, 12, 13] as const;

/**
 * Mirrors the Common App activity entry. The form enforces Common App's
 * character limits (role 50, organization 100, description 150); the schema
 * is looser so imported historical records aren't rejected over a few chars.
 */
export const ActivitySchema = z.object({
  type: z.string().max(60).default(""),
  hasRole: z.boolean().nullable().default(null), // the form's Yes/No answer to "did you have a role?"; null = not answered
  role: z.string().max(200).default(""), // position / leadership role — blank if none
  organization: z.string().max(200).default(""),
  description: z.string().max(400).default(""),
  grades: z.array(z.number().int().min(9).max(13)).default([]),
  timing: z.enum(["", "school_year", "school_break", "all_year"]).default(""),
  hoursPerWeek: optNum,
  weeksPerYear: optNum,
});
export type Activity = z.infer<typeof ActivitySchema>;

export const HonorLevel = z.enum(["school", "regional", "state", "national", "international"]);
export const HonorSchema = z.object({
  name: z.string().max(200).default(""),
  level: HonorLevel.default("school"),
  grades: z.array(z.number().int().min(9).max(13)).default([]), // same codes as ActivitySchema.grades
});
export type Honor = z.infer<typeof HonorSchema>;

export const EssaysSchema = z.object({
  personalStatement: z.string().max(8000).default(""),
  /** keyed by supplement prompt id from the college config */
  supplements: z
    .record(z.string().max(60), z.string().max(3000))
    .refine((r) => Object.keys(r).length <= 60, "too many supplements")
    .default({}),
});
export type Essays = z.infer<typeof EssaysSchema>;

export const RECOMMENDER_TYPES = {
  counselor: "School counselor",
  teacher: "Teacher",
  research_mentor: "Research mentor",
  coach: "Coach",
  employer: "Employer / supervisor",
  other: "Other",
  // a letter from a friend, teammate or sibling: only schools that invite one (CollegeConfig.peerRecommendation) offer and read it
  peer: "Peer (friend, teammate, sibling)",
} as const;
export type RecommenderType = keyof typeof RECOMMENDER_TYPES;

export const RecommenderSchema = z.object({
  type: z.enum(Object.keys(RECOMMENDER_TYPES) as [RecommenderType, ...RecommenderType[]]).default("teacher"),
  subject: z.string().max(60).default(""), // e.g. "AP Biology" or "university biology lab"
  relationship: z.string().max(200).default(""), // how they know you
});
export type Recommender = z.infer<typeof RecommenderSchema>;

/** Common App "Family" section — highest education levels, in order. */
export const PARENT_EDUCATION = [
  "None", "Some high school", "High school", "Some college", "Associate", "Bachelor's", "Master's", "Doctorate", "Professional (MD/JD/etc.)",
] as const;

export const ParentSchema = z.object({
  occupation: z.string().max(100).default(""), // e.g. "Nurse, County Hospital"
  education: z.enum(["", ...PARENT_EDUCATION]).default(""),
});
export type Parent = z.infer<typeof ParentSchema>;

export const PORTFOLIO_KINDS = {
  music: "Music",
  visual_art: "Visual art",
  dance: "Dance",
  theater: "Theater",
  film: "Film / media",
  creative_writing: "Creative writing",
  architecture: "Architecture",
  design: "Design / fashion",
  other: "Other",
} as const;
export type PortfolioKind = keyof typeof PORTFOLIO_KINDS;

export const PortfolioSchema = z.object({
  kind: z.enum(Object.keys(PORTFOLIO_KINDS) as [PortfolioKind, ...PortfolioKind[]]).default("music"),
  url: z.string().max(500).default(""),
  description: z.string().max(1000).default(""),
});
export type Portfolio = z.infer<typeof PortfolioSchema>;

/** MIT-style Maker Portfolio: technical, hands-on projects. Shared profile; only schools that accept one see it. */
export const MakerPortfolioSchema = z.object({
  url: z.string().max(500).default(""),
  description: z.string().max(1500).default(""),
});
export type MakerPortfolio = z.infer<typeof MakerPortfolioSchema>;

/** MIT-style Research Supplement: one research project done outside class, with a mentor. */
export const ResearchSupplementSchema = z.object({
  url: z.string().max(500).default(""), // abstract / poster / paper link
  mentor: z.string().max(200).default(""), // e.g. "Dr. Lee, university biology lab — writing a letter"
  description: z.string().max(1500).default(""),
});
export type ResearchSupplement = z.infer<typeof ResearchSupplementSchema>;

/** Princeton-style graded written paper: described, since readers can't see the paper. Shared profile; only schools that ask see it. */
export const GradedPaperSchema = z.object({
  course: z.string().max(100).default(""), // e.g. "AP English Language, grade 11"
  grade: z.string().max(30).default(""), // as marked, e.g. "A-" or "94/100"
  description: z.string().max(1000).default(""), // thesis, length, teacher comments
});
export type GradedPaper = z.infer<typeof GradedPaperSchema>;

/** Uploaded transcript: `text` is what the AI extracted from it once at upload; the file itself isn't kept. */
export const TranscriptSchema = z.object({
  fileName: z.string().max(200),
  text: z.string().max(12000),
});
export type Transcript = z.infer<typeof TranscriptSchema>;

export const ApplicationSchema = z.object({
  collegeId: z.string().max(40).default("stanford"),
  round: z.enum(["early", "regular"]).default("regular"),
  /** schools with several early rounds (CollegeConfig.earlyRounds): the id of the one chosen; "" = the first / not applicable */
  earlyRound: z.string().max(40).default(""),
  /** ranked: [0] = first choice. Up to the college's majorChoices (3 for Stanford/Harvard, 1 for MIT). */
  majors: z.array(z.string().max(120)).max(3).default([]),
  /** schools that admit into one undergraduate school (CollegeConfig.undergradSchools, Penn): its id */
  undergradSchool: z.string().max(40).default(""),
  /** optional coordinated/specialized program (CollegeConfig.programs) applied to instead; "" = none */
  program: z.string().max(40).default(""),
  /** single-degree school to be reviewed for if not admitted to the program; "" = no alternate */
  alternateSchool: z.string().max(40).default(""),
  /** early round only: review the alternate in the early round too (binding at ED schools), or hold it for Regular Decision */
  alternateEarly: z.boolean().default(true),
  /** universities that take a second choice (CollegeConfig.secondChoice, Carnegie Mellon): the second school's id; "" = none */
  secondSchool: z.string().max(40).default(""),
  /** the major or option chosen in the second-choice school, if it asks for one */
  secondMajor: z.string().max(120).default(""),
  /** the portfolio or audition the second-choice school requires, described (readers can't see or hear it) */
  secondPortfolio: z.string().max(1000).default(""),
  /**
   * What the application asks so that an alternative offer can be made (AlternativeOffer.ask, by its id): "yes" to a
   * yes/no question (Penn State: would start in the summer session), or the option picked (the alternate campus).
   */
  offers: z.record(z.string().max(40), z.string().max(80)).default({}),

  // Academics. The form asks for ONE GPA and ONE test (student picks which).
  gpaUnweighted: optNum, // 0–4 scale
  gpaWeighted: optNum,
  gpaWeightedScale: optNum, // the school's weighted max (e.g. 4.2, 4.5, 5.0); blank = 5.0
  // The University of California's own GPA (A–G courses, summer after 9th grade through summer after 11th): unweighted,
  // weighted with honors points capped at 8 semesters, and fully weighted. Only schools that read it (CollegeConfig.ucGpa)
  // ask for it and show it to readers; it never stands in for the school-reported GPA above, or the other way round.
  ucGpa: z.object({ unweighted: optNum, capped: optNum, weighted: optNum }).default({}),
  classRankPercent: optNum, // top X% (1 = top 1%). Blank if school doesn't rank.
  apIbCoursesTaken: optNum,
  apIbCoursesOffered: optNum, // school context for rigor
  satTotal: optNum,
  actComposite: optNum,
  satMath: optNum, // optional section score; MIT weighs the math section on its own
  actMath: optNum,
  // the high school's average score on the test the student reports (SAT total or ACT composite); only schools that read scores against the school's norm (CollegeConfig.localNormsTesting) ask for it and show it to readers
  schoolTestAvg: optNum,
  transcript: TranscriptSchema.nullable().default(null),

  // Context / hooks
  schoolType: z.enum(["public", "private", "charter", "magnet", "homeschool", "international"]).default("public"),
  country: z.string().max(80).default("United States"),
  state: z.string().max(80).default(""),
  schoolContext: z.string().max(1000).default(""), // what the school offers / doesn't
  schoolChange: z.string().max(300).default(""), // e.g. "moved from a public school in 11th grade"
  parents: z.array(ParentSchema).max(2).default([]),
  firstGen: z.boolean().default(false),
  lowIncome: z.boolean().default(false), // e.g. Pell-eligible / fee waiver
  legacy: z.boolean().default(false),
  facultyStaffChild: z.boolean().default(false),
  recruitedAthlete: z.boolean().default(false),
  siblingAttends: z.boolean().default(false), // sibling currently attends / attended this college

  activities: z.array(ActivitySchema).max(10).default([]),
  honors: z.array(HonorSchema).max(5).default([]),
  recommenders: z.array(RecommenderSchema).max(10).default([]),
  portfolio: PortfolioSchema.nullable().default(null),
  makerPortfolio: MakerPortfolioSchema.nullable().default(null),
  researchSupplement: ResearchSupplementSchema.nullable().default(null),
  gradedPaper: GradedPaperSchema.nullable().default(null),
  additionalInfo: z.string().max(3000).default(""),

  hasEssays: z.boolean().default(false),
  essays: EssaysSchema.default({ personalStatement: "", supplements: {} }),

  /** Form-only state, saved so a reload restores the form exactly as it was left. Readers never see it. */
  ui: z
    .object({
      gpaType: z.enum(["unweighted", "weighted"]).optional(), // which the student picked, even before typing a GPA
      testType: z.enum(["sat", "act", "none"]).optional(),
      folded: z
        .object({ acts: z.boolean().default(false), hons: z.boolean().default(false), recs: z.boolean().default(false), essays: z.boolean().default(false) })
        .default({}),
      transcriptOpen: z.boolean().default(false),
    })
    .default({}),
});
export type Application = z.infer<typeof ApplicationSchema>;

export type ProviderId = "claude" | "openai" | "gemini";
