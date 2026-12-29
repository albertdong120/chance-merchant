import type { CollegeConfig } from "./index";

// Majors from admission.princeton.edu/academics/degrees-departments (Oct 2026: "37 concentrations (computer science
// offers both A.B. and B.S.E.)"). The page doesn't label them by degree: the A.B./B.S.E. split below is ours, by
// department (the six engineering departments grant the B.S.E.). Linguistics became a major in Feb 2026 (PAW).
// Verify against the Undergraduate Announcement each cycle.
const AB_MAJORS = [
  "Undecided",
  "African American Studies", "Anthropology", "Architecture", "Art and Archaeology", "Astrophysical Sciences",
  "Chemistry", "Classics", "Comparative Literature", "Computer Science", "East Asian Studies",
  "Ecology and Evolutionary Biology", "Economics", "English", "French and Italian", "Geosciences", "German",
  "History", "Linguistics", "Mathematics", "Molecular Biology", "Music", "Near Eastern Studies", "Neuroscience",
  "Philosophy", "Physics", "Politics", "Psychology", "Public and International Affairs", "Religion",
  "Slavic Languages and Literatures", "Sociology", "Spanish and Portuguese",
];
const BSE_MAJORS = [
  "Undecided",
  "Chemical and Biological Engineering", "Civil and Environmental Engineering", "Computer Science",
  "Electrical and Computer Engineering", "Mechanical and Aerospace Engineering",
  "Operations Research and Financial Engineering",
];

// admission.princeton.edu/apply/before-you-apply (2026–27), condensed; "not a list of admission requirements".
const COURSEWORK =
  "Princeton expects, 'if possible', four years of English (with continued practice in writing), four years of mathematics, four years of one language, at least two years of laboratory science and at least two years of history, and says most candidates have some study in the visual or performing arts. 'This is not a list of admission requirements… we give full consideration to students who don't have access to all of these courses.'";

export const PRINCETON: CollegeConfig = {
  id: "princeton",
  name: "Princeton University",
  location: "Princeton, NJ",
  // Princeton stopped announcing admission statistics in Dec 2021 (admission.princeton.edu/admission-announcement),
  // so the only source of counts is the Common Data Set, about a year late. CDS 2025–26 C1 (Class of 2029):
  // 1,868 admits of 42,303 applicants (4.4%), 1,408 enrolled. Class of 2028: 1,868 of 40,468 (4.6%). Class of
  // 2027: 1,782 of 39,644 (4.5%). Class of 2030: 46,618 applicants, "just over 4 percent" admitted, yield 76%,
  // 1,414 enrolled (Daily Princetonian, Sept 2026, from a faculty committee report); the admit COUNT isn't
  // published until the CDS 2026–27 (≈summer 2027) — update then.
  admitRate: 0.044,
  admitRateNote:
    "Class of 2029: 1,868 admits from 42,303 applicants (≈4.4%, Common Data Set). Class of 2028: 1,868 of 40,468 (≈4.6%). For the Class of 2030 Princeton has published no admit count; the Daily Princetonian reports 46,618 applicants and 'just over 4 percent' admitted.",
  earlyRoundName: "Single-Choice Early Action",
  // Not published since the Class of 2024 cycle (Dec 2019: 791 admits; Princeton never confirmed the applicant
  // count). Last rates with Princeton's own denominators: Class of 2021 15.4%, 2022 14.7%, 2023 13.9%. The CDS has
  // no field for early-action counts. No deferred/denied split has been published for ANY year.
  earlyAdmitRate: null,
  // CDS, Class of 2029: 1,868 of 42,303 admitted, 1,370 offered a waitlist place. No early split is published.
  outcomeShares: { regular: { admit: 0.044, middle: 0.032 } },
  roundPolicy: {
    early:
      "Princeton's Single-Choice Early Action is non-binding but restrictive (no early application to another private college; public, international and rolling programs are allowed). Princeton says: 'There is no advantage to apply early action to Princeton and competition for early admission to Princeton is especially rigorous.' Give NO boost for applying early. Princeton has published no early numbers since 2019; when it did, the early rate was ≈14–15% (Classes of 2021–2023), which reflects a stronger, more self-selected and more hooked pool, not an easier round. Princeton has never published how many early applicants it defers versus denies, so don't assume either is the default. Its own description is that 'many strong applicants are deferred and reconsidered in context of the regular decision pool, with the additional information provided by mid-year grades.' So: Defer a file that is genuinely competitive at Princeton but not an admit now; Reject a file that isn't competitive (Defer is not a soft reject). Deferred applicants are reviewed again in Regular Decision; Princeton says there are 'no set numbers' admitted from the deferred group.",
    regular:
      "Regular Decision is Princeton's main round (≈4% admitted overall), where deferred early applicants are reconsidered with the full pool. Applying RD is neither a plus nor a minus. Princeton offers ≈1,300–1,700 waitlist places and admits few from it (36 of 1,086 who accepted a place for fall 2025; 40 of 1,396 for 2024; 52 of 1,032 for 2023): Waitlist is for admit-worthy files that lost out on room, not a soft reject.",
  },
  // CDS 2025–26 C9 (enrolled Class of 2029, test-optional year: 60% sent the SAT, 20% the ACT).
  sat: { p25: 1490, p50: 1530, p75: 1560 },
  act: { p25: 34, p50: 35, p75: 35 },
  testPolicy:
    "Test-optional for 2026–27 (students seeking to enroll in fall 2027): Princeton says applicants without an SAT or ACT score 'will not be at a disadvantage in our process'. SAT or ACT becomes required from the 2027–28 cycle (fall 2028 entry), after Princeton found that students who submitted scores did better academically. No minimum score; Princeton considers the highest SAT section scores across sittings and the highest ACT composite. When a score is sent, it counts: test scores are 'Very Important' on Princeton's Common Data Set.",
  testRequired: false, // flip to true for the 2027–28 cycle
  // Princeton asks which degree (see undergradSchools) and an intended major; how many it lets applicants list isn't
  // on Princeton's pages (unverified), so we ask for one. Not binding: "More than 70 percent of our undergraduates
  // are majoring in fields different from those they indicated when they applied."
  majorChoices: 1,
  majors: AB_MAJORS,
  // admission.princeton.edu/apply/application-checklist
  requiredRecommenders: { counselor: 1, teacher: 2 },
  recommenderNote:
    "Princeton asks for a counselor recommendation and two teacher recommendations from teachers 'who have taught you in higher level courses (e.g., AP, IB Higher/Standard Level, A-Levels, etc.) in different academic areas of study', in core academic subjects (English, language, humanities, social sciences, natural sciences or math).",
  // Optional Arts Supplement: architecture, creative writing, dance, music, music theater, theater, visual arts;
  // read by the arts faculty (admission.princeton.edu/apply/optional-arts-supplement).
  acceptsArtsPortfolio: true,
  artsPortfolioKinds: ["architecture", "creative_writing", "dance", "music", "theater", "visual_art"],
  // admission.princeton.edu/apply/graded-written-paper (2026–27): "We ask all students to submit a graded written
  // paper". Ivy Coach says it became optional for the Class of 2030; Princeton's pages contradict that (unverified).
  gradedPaper: {
    required: true,
    note: "Princeton asks every applicant for a graded written paper from an English, social studies or history course in the last three years of secondary school — 'expository, thesis-driven analytical writing', at least one page, with the prompt, the grade and any comments. It is used to 'assess the student's written expression in an academic setting', and Princeton is 'more interested in the quality of the writing than the grade it received'.",
  },
  hookLabels: { legacy: "Legacy at Princeton (parent attended)" },
  hookPolicy:
    "Recruited athletes (Ivy League, Division I) are a strong hook. Legacy is weaker at Princeton than at most peers: alumni relation is 'Considered' on the Common Data Set, and Princeton's trustees (2024) describe it as 'a tie-breaker between equally well-qualified applicants in limited instances' that benefits 'fewer than 30 students per year', with around 70 percent of legacy applicants denied (≈12% of the class are legacies). Treat legacy as a tie-breaker only: it can settle a file already at the admit line and never lifts one below it. For children of faculty/staff the only statement is from 2010 (the status 'is considered'); treat it as a tie-breaker too. First-gen/low-income changes how every achievement should be read (first generation is 'Considered'; 19% of the Class of 2030 are first-gen and 25% Pell-eligible, and Princeton trains readers to look for 'resilience, grit, and determination'). Level of interest is 'Not Considered': nothing in the file should be read as interest or its absence. Sibling attendance is noted but not weighted. Alumni interviews are optional and their comments are read, but we don't see them, and Princeton says not receiving one 'will not put you at a disadvantage': a missing interview is never held against the student.",
  // The SHAPE is real but old: the Education Department's Office for Civil Rights letter closing its review of
  // Princeton (case 02-08-6002, Sept 2015, on Class of 2010 files) describes a reader card with academic and
  // non-academic ratings, "'1' as the highest rating and '5' as the lowest", and a suggested action: "Admit",
  // "Strong Interest", "Only if Room" or "Unlikely". Princeton called the ratings a "snapshot" used for initial
  // sorting before "a more individualized and contextualized assessment". The anchors, the +/- convention (none
  // reported, so whole numbers) and the decision mapping are OURS, calibrated to ≈4.4% admitted, no published
  // early split and ≈40 waitlist admits a year. Princeton doesn't retain admission files, so nothing newer has
  // surfaced. See research_notes/Princeton admissions reader model/rating_model.md.
  readerRubric: {
    modifiers: "none",
    note: "The shape of these ratings (academic and non-academic 1–5, and the four reader recommendations) comes from a 2015 federal review of Princeton's Class of 2010 files. Princeton has published nothing since, and what each value means and how they map to a decision are our reconstruction, not Princeton's guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 5,
        description: "Academic achievement and readiness for 'Princeton's rigorous academic environment'. On Princeton's card this was a snapshot of grades, class rank and test scores; rigor, GPA, rank and tests are all 'Very Important' on its Common Data Set. Whole numbers only. 1 = rare, top of the pool: flawless grades in the most demanding program available AND academic work recognized beyond school (olympiad-level results, research with results, original scholarship), SAT ≈1550+ / ACT 35+ if sent; 2 = clears Princeton's bar comfortably: top grades in the most demanding program, SAT ≈1500+ / ACT 34+ if sent — typical of admits (72% of the enrolled class had a 4.0, and Princeton's president says about half the pool is well qualified, so a 2 is a bar, not a ranking); 3 = ready with gaps: some B's in core subjects, less than the most demanding program, or SAT ≈1440–1490 / ACT 32–33; 4 = below Princeton's range; 5 = readiness in question. No score sent in the test-optional 2026–27 cycle is neutral: rate on grades and rigor. For B.S.E. candidates Princeton 'look[s] closely at the math and science preparation': calculus and physics are expected before enrolling (chemistry recommended), and missing one the school offered costs about one step. Read in context: a student isn't marked down for courses their school doesn't offer." },
      { id: "NONACAD", label: "Non-academic", max: 5,
        description: "Achievement outside class: activities, talent, work, family responsibilities, service and their impact (extracurriculars and talent are 'Very Important' at Princeton; Princeton looks for 'strong personal and extracurricular accomplishments'). Whole numbers only. 1 = rare: among the best in the country or internationally in a field, or impact experts would recognize; 2 = national-level recognition, or leadership with real impact well beyond the school — typical of strong admits; 3 = sustained involvement with leadership or impact at school or regional level, or substantial work/family responsibility — common among admits when the rest of the file is strong (the federal review cites admitted students rated academic 1, non-academic 3); 4 = solid participation with few distinctive signals; 5 = little involvement (not a negative if work, family obligations or a long commute take the time — say so)." },
      { id: "REC", label: "Reader recommendation", max: 4,
        description: "The reader's suggested action after the whole file — on Princeton's card, one of four: 1 = Admit; 2 = Strong Interest; 3 = Only if Room; 4 = Unlikely. This is the holistic read that the two snapshot ratings don't capture: the essays and short answers, character ('Very Important'), 'curious minds, intellectual spark', what the student would 'contribute to the dynamic community that is Princeton', how their story meets Princeton's commitment to service and civic engagement, the likely letters, and the described graded paper. 1 = a file the committee would fight for: exceptional on the ratings AND a distinct, specific person on the page; 2 = a strong case that would go to committee; 3 = fully qualified but like many others; 4 = not competitive at Princeton. Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral)." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "The decision follows the reader recommendation (REC), read with the two ratings. REC 1 (Admit) → Accept. REC 2 (Strong Interest) → Accept if Academic or Non-academic is a 1, or there is a hook or need that Princeton acts on (a recruited athlete; first-gen/low-income with standout achievement); otherwise Waitlist (Regular Decision) / Defer (Single-Choice Early Action). REC 3 (Only if Room) → Waitlist (Regular Decision) / Defer (early) when Academic is 1 or 2, otherwise Reject. REC 4 (Unlikely) → Reject in both rounds. In Regular Decision a generic application makes REC 2 a Waitlist and REC 3 a Reject. Service, an intended engineering degree or a listed major are NOT needs by themselves: they count only through what the file shows. Accept is scarce (≈4% of applicants): Princeton's president says roughly half the pool is well qualified, so most excellent files are not admitted, and no single number decides a file.",
    decide: (c) => {
      const rec = c.n("REC");
      if (rec === 1) return c.A;
      if (rec === 2) return (c.n("ACAD") === 1 || c.n("NONACAD") === 1 || c.tip) && !c.generic ? c.A : c.M;
      if (rec === 3) return c.n("ACAD") <= 2 && !c.generic ? c.M : c.R;
      return c.R;
    },
  },
  placementLabel: "Degree",
  placementNote:
    "Students apply to the first-year class of Princeton University, not to a school, and say which degree they are most interested in: the A.B., the B.S.E. (engineering) or undecided. Princeton says 'these choices don't affect your chances for admission' and students aren't locked in, so read the file against the same bar either way — but 'we look closely at the math and science background of students interested in the B.S.E. program'.",
  // No separate admit rates exist (Princeton: "The Admission Office does not use quotas of any kind"), so neither
  // entry sets admitRate/decisionGuide. B.S.E. interest: 27.3% of the Class of 2029, 26% of 2030.
  undergradSchools: [
    { id: "ab", name: "the A.B. (Bachelor of Arts) program, or undecided",
      note: `The liberal arts degree; A.B. students choose a major by the end of sophomore year. ${COURSEWORK}`,
      majors: AB_MAJORS,
      supplements: [
        { id: "princeton_ab", kind: "short_essay", maxWords: 250, prompt: "As a research institution that also prides itself on its liberal arts curriculum, Princeton allows students to explore areas across the humanities and the arts, the natural sciences, and the social sciences. What academic areas most pique your curiosity, and how do the programs offered at Princeton suit your particular interests?" },
      ] },
    { id: "bse", name: "the B.S.E. (Bachelor of Science in Engineering) program",
      note: `The engineering degree; B.S.E. students choose a major by the end of the first year. Princeton: 'We look closely at the math and science preparation of students considering engineering studies', and 'students who intend to pursue the B.S.E. degree must complete a year of calculus and high school physics prior to enrolling at Princeton. Chemistry is also recommended.' ${COURSEWORK}`,
      majors: BSE_MAJORS,
      supplements: [
        { id: "princeton_bse", kind: "short_essay", maxWords: 250, prompt: "Please describe why you are interested in studying engineering at Princeton. Include any of your experiences in or exposure to engineering, and how you think the programs offered at the University suit your particular interests." },
      ] },
  ],
  // Princeton's own words: admission.princeton.edu/apply, Dean Karen Richardson (admission blog Aug 2025; PAW 2020),
  // the trustees' Ad Hoc Committee on Undergraduate Admission (Mar 2024) and President Eisgruber (2023).
  institutionalValues: [
    "'We look for students with intellectual curiosity, who have pursued and achieved academic excellence' — and 'students who will thrive in Princeton's rigorous academic environment'",
    "'Evidence of curious minds, intellectual spark' and 'a true desire to learn about and from others' (Dean Richardson); 'there's no \"one\" thing that we look \"for\"'",
    "'Strong personal and extracurricular accomplishments': 'we care about what students have accomplished in and out of the classroom'",
    "Purpose: 'What are you going to do with the education that you get here?' Princeton's trustees define merit as students who will 'benefit from and contribute to the very demanding education that Princeton offers' and 'use that education to do good in the world'",
    "Service: the informal motto is 'Princeton in the nation's service and the service of humanity', and every applicant writes about how their story intersects with 'service and civic engagement'. A value shown through what the student has actually done, not a box to tick",
    "Community: 'who is the student, what's important to them, and what will they contribute to the dynamic community that is Princeton?' — a residential university where students are expected 'to engage in respectful conversations that can expand their perspectives and challenge their ideas and beliefs'",
    "Character and authenticity: 'the courage to do right; the honesty to admit fault; and the compassion needed to understand and help others' (President Eisgruber); 'we count on authenticity in the application'",
  ],
  weightingNote:
    "At Princeton the heaviest parts are read for intellectual spark and for purpose: what the student will do with the education, and what they will contribute to a residential community and, through service, to society. Academics are the gate; about half the pool clears it.",
  personalStatementMaxWords: 650,
  // 2026–27 Princeton-specific questions (admission.princeton.edu/apply/princeton-specific-questions), verbatim;
  // the "(Please respond in …)" limits are in maxWords. The lived-experience essay changed from "500 words or
  // fewer" (2025–26) to "400-500 words", so the range is kept in the prompt. The degree prompts are on undergradSchools.
  supplements: [
    { id: "princeton_voice", kind: "short_essay", maxWords: 500, prompt: "Princeton values community and encourages students, faculty, staff and leadership to engage in respectful conversations that can expand their perspectives and challenge their ideas and beliefs. As a prospective member of this community, reflect on how your lived experiences will impact the conversations you will have in the classroom, the dining hall or other campus spaces. What lessons have you learned in life thus far? What will your classmates learn from you? In short, how has your lived experience shaped you? (400–500 words)" },
    { id: "princeton_service", kind: "short_essay", maxWords: 250, prompt: "Princeton has a longstanding commitment to understanding our responsibility to society through service and civic engagement. How does your own story intersect with these ideals?" },
    { id: "princeton_skill", kind: "short_answer", maxWords: 50, prompt: "What is a new skill you would like to learn in college?" },
    { id: "princeton_joy", kind: "short_answer", maxWords: 50, prompt: "What brings you joy?" },
    { id: "princeton_song", kind: "short_answer", maxWords: 50, prompt: "What song represents the soundtrack of your life at this moment?" },
  ],
  sources: [
    "https://ir.princeton.edu/sites/g/files/toruqf2041/files/documents/CDS_2526_Princeton_v2.pdf", // CDS 2025–26: C1, C2, C7, C9–C12, C22
    "https://ir.princeton.edu/sites/g/files/toruqf2041/files/documents/CDS_2425_Princeton_v1.2.pdf",
    "https://ir.princeton.edu/sites/g/files/toruqf2041/files/documents/cds_2324_princeton.pdf",
    "https://admission.princeton.edu/apply/admission-statistics", // enrolled Class of 2030 profile (no admit counts)
    "https://admission.princeton.edu/admission-announcement", // why Princeton stopped announcing statistics
    "https://www.dailyprincetonian.com/article/2026/09/princeton-news-adpol-admissions-class-of-2030-lowest-ever-acceptance-rate-highest-ever-yield",
    "https://www.dailyprincetonian.com/article/2025/09/princeton-news-adpol-university-admits-4-percent-of-applicants-class-of-2029",
    "https://www.dailyprincetonian.com/article/2021/12/princeton-early-action-2025-withholds-admissions-statistics",
    "https://dailyprincetonian.com/article/2018/12/early-admits-2023", // last early rate with Princeton's denominators
    "https://admission.princeton.edu/how-apply/application-dates-deadlines/single-choice-early-action",
    "https://admission.princeton.edu/faqs", // "no advantage to apply early action"; degree choice; interviews; quotas
    "https://admission.princeton.edu/apply/princeton-specific-questions",
    "https://admission.princeton.edu/apply/graded-written-paper",
    "https://admission.princeton.edu/apply/standardized-testing",
    "https://admission.princeton.edu/apply/application-checklist",
    "https://admission.princeton.edu/apply/before-you-apply",
    "https://admission.princeton.edu/apply/optional-arts-supplement",
    "https://admission.princeton.edu/academics/degrees-departments",
    "https://admission.princeton.edu/apply",
    "https://admission.princeton.edu/blogs/testing-rigor-ai-and-what-are-we-really-looking-your-questions-answered-dean-richardson",
    "https://paw.princeton.edu/article/qa-karen-richardson-93-assembling-class-and-virtual-admissions",
    "https://www.princeton.edu/sites/default/files/documents/2024/03/ad-hoc-committee-undergraduate-admission-031424.pdf", // trustees: merit, legacy tie-breaker, Pell goal
    "https://spia.princeton.edu/blogs/meaning-merit-college-admissions", // Eisgruber
    "https://www.ed.gov/sites/ed/files/about/offices/list/ocr/docs/investigations/02086002-a.pdf", // OCR letter (2015): reader card, 1–5 ratings, suggested actions
    "https://paw.princeton.edu/article/no-evidence-bias", // PAW on the OCR review: multiple readers, committee of at least five
    "https://www.dailyprincetonian.com/article/2006/10/letters-to-the-editor-437", // Malkiel on the academic rating
  ],
};
