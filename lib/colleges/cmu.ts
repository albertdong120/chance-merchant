import type { CollegeConfig, RequiredPortfolio, SchoolTesting } from "./index";

// Majors by college: Carnegie Mellon's admission "Majors & Programs" pages (cmu.edu/admission/majors-programs/<college>,
// Oct 2026). The real drop-downs are only visible inside the Common App, so re-check them each cycle.
// The School of Computer Science has a shared first year ("you'll get to explore the various majors before you make
// your choice in the second semester of your sophomore year"), so the major named here isn't binding.
const SCS_MAJORS = ["Computer Science", "Artificial Intelligence", "Computational Biology", "Human-Computer Interaction", "Robotics"];
// Engineering admits "directly to a department/major unless they choose undecided". Biomedical Engineering, Engineering
// and Public Policy and EDIE are additional majors declared in the first spring, so they aren't first-year choices.
const ENG_MAJORS = [
  "Undecided",
  "Chemical Engineering", "Civil and Environmental Engineering", "Electrical and Computer Engineering",
  "Materials Science and Engineering", "Mechanical Engineering",
];
// The four departments on the Mellon College of Science page. "Undecided" is our addition (the page doesn't say
// whether the application offers it).
const MCS_MAJORS = ["Undecided", "Biological Sciences", "Chemistry", "Mathematical Sciences", "Physics"];
// Primary majors on the Dietrich College page, by department; minors and additional majors left out. "Undecided" is
// our addition, as for MCS.
const DIETRICH_MAJORS = [
  "Undecided",
  "Anthropology", "Behavioral Economics", "Cognitive Science", "Creative Writing", "Decision Science", "Economics",
  "Economics and Mathematical Sciences", "Economics and Politics", "Economics and Statistics",
  "Ethics, History, and Public Policy", "Film and Visual Media", "Global Cultures and Emerging Technologies", "History",
  "International Relations and Political Science", "Languages and Cultures", "Linguistics", "Literature and Culture",
  "Logic and Computation", "Neuroscience", "Philosophy", "Policy and Management",
  "Political Science, Security, and Technology", "Professional Writing", "Psychology", "Psychology and Biological Sciences",
  "Science, Technology, and Society", "Statistics and Data Science", "Statistics and Machine Learning", "Technical Writing",
];
const ARCH_MAJORS = ["Bachelor of Architecture (5-year)", "Bachelor of Arts in Architecture"];
// The School of Drama's options. Directing is left out: "Admission to the John Wells Directing Program is currently paused."
const DRAMA_AUDITION = ["Acting", "Music Theater"];
const DRAMA_PORTFOLIO = ["Design", "Production Technology and Management"];
const DRAMA_MAJORS = [...DRAMA_AUDITION, ...DRAMA_PORTFOLIO, "Dramaturgy"];
const MUSIC_AUDITION = ["Instrumental Performance", "Piano Performance", "Vocal Performance"];
const MUSIC_MAJORS = [...MUSIC_AUDITION, "Composition", "Electronic Music", "Music and Technology"];

// Testing differs by college for fall 2027 entry (cmu.edu/admission/admission/standardized-testing and the 2026–27 catalog).
const TEST_REQUIRED: SchoolTesting = {
  required: true,
  policy: "The School of Computer Science requires an SAT or ACT score. Carnegie Mellon superscores the SAT but not the ACT.",
};
const TEST_FLEXIBLE: SchoolTesting = {
  flexible: true,
  policy:
    "Test flexible: this college requires test results, but you choose which: the SAT, ACT, AP exams, IB exams (predicted or actual), Cambridge A-Levels or the French Baccalaureate. If you aren't sending an SAT or ACT, pick “Not submitting”; this form doesn't collect the other exams' scores.",
};
const TEST_OPTIONAL: SchoolTesting = {
  policy: "The College of Fine Arts is test optional: no SAT or ACT is needed, and the portfolio or audition is required instead.",
};

// Carnegie Mellon last published admission rates by college for Fall 2020 (archived admission-statistics page), when
// the university admitted 17.3% (4,524 of 26,189, CDS 2020–21). It now admits 11.1%. To calibrate each college to
// today's pool we keep each college's 2020 rate RELATIVE to the university's and apply it to today's overall rate.
// That is our estimate (admitRateEstimated), and the first thing to replace if CMU publishes by college again.
const est = (rate2020: number) => Math.round(rate2020 * (0.1107 / 0.1727) * 1000) / 1000;
const estNote = (rate2020: number, apps2020: string) =>
  `our estimate: Carnegie Mellon last published rates by college for Fall 2020 (${Math.round(rate2020 * 100)}% of ${apps2020} applications here, when the university admitted 17.3%), scaled to today's 11.1% overall`;

// Selectivity tiers, from those Fall 2020 rates (see research_notes/CMU admissions reader model/rating_model.md).
const TIER_MOST =
  "In both rounds Overall 2 is Accept only with FIT 1 AND something that sets the file apart for this school (or a hook or need); otherwise Waitlist (Defer in Early Decision). Overall 2- is Waitlist (Defer in Early Decision) with FIT 2 or better, otherwise Reject. Everything else in the guide applies unchanged.";
const TIER_BASE = "The guide applies as written.";
const TIER_OPEN =
  "This school's pool is small and self-selected around one art, and its faculty decide mainly on the work itself. In both rounds: Overall 2 → Accept whatever the FIT rating; Overall 2- → Accept with FIT 1, Waitlist (Defer in Early Decision) with FIT 2 or 2+, otherwise Reject. Everything else in the guide applies unchanged.";
// which schools each tier covers, for readerRubric.decide; the tier texts above say the same in words
const TIER_MOST_IDS = ["scs", "design", "drama"];
const TIER_OPEN_IDS = ["architecture", "music"];

// What every College of Fine Arts decision carries, because nobody here can see or hear the work.
const ARTS_GATE =
  "The faculty's review of the work is the main or a significant part of this decision and it could not be seen or heard here: no Accept stands unless the description shows the preparation that review looks for (your \"portfolioReady\" answer), and say in the caveats that the outcome depends on the actual portfolio or audition.";

const ARCH_PORTFOLIO: RequiredPortfolio = {
  label: "Architecture portfolio",
  note: "Every School of Architecture applicant must submit a portfolio of 10 creative works showing curiosity, critical thinking and problem-solving (due with the application in Early Decision; in Regular Decision a week or so after the January deadline). The decision is 'a holistic review of both that portfolio and your other application materials'.",
};
const ART_PORTFOLIO: RequiredPortfolio = {
  label: "Art portfolio",
  note: "Every School of Art applicant must submit a portfolio of 10 to 20 recent creative works showing imagination and technical skill (due with the application in Early Decision; in Regular Decision a week or so after the January deadline). The decision is 'a holistic review of both that portfolio and your other application materials'.",
};
const DESIGN_PORTFOLIO: RequiredPortfolio = {
  label: "Design portfolio and About Me video",
  note: "Every School of Design applicant must submit a portfolio of 10 to 19 slides, including a 90-second 'About Me' video (due with the application in Early Decision; in Regular Decision a week or so after the January deadline). The decision is 'a holistic review of both that portfolio and your other application materials'.",
  describe: "The projects in your slides (what each is, how you made it, what problem it answers), your process, and what your About Me video says",
};
const DRAMA_PORTFOLIOS: RequiredPortfolio[] = [
  { majors: DRAMA_AUDITION, label: "Drama pre-screening and audition",
    note: "Acting and Music Theater applicants submit a pre-screening through the School of Drama's own application (due December 1); selected applicants are invited to audition. 'Together, the pre-screening and audition are the main basis for your admission decision.'",
    describe: "Your pre-screen and audition material (monologues, songs, dance), your training and teachers, productions and roles, and any selective programs or competitions" },
  { majors: DRAMA_PORTFOLIO, label: "Drama portfolio and interview",
    note: "Design and Production Technology and Management applicants submit a portfolio through the School of Drama's own application (due December 1); selected applicants are interviewed, and the interview is the main basis of the decision.",
    describe: "The productions you designed, built, stage-managed or ran (your role, scale, what you made or solved), your training, and what your portfolio shows" },
  { majors: ["Dramaturgy"], label: "Dramaturgy materials",
    note: "Dramaturgy applicants submit a résumé, a letter of under 750 words, two recommendation letters and two writing samples of about 1,000 words each through the School of Drama's own application (due December 1).",
    describe: "Your two writing samples (what each argues), your theater and research experience, and what your letter says about why dramaturgy" },
];
const MUSIC_PORTFOLIOS: RequiredPortfolio[] = [
  { majors: MUSIC_AUDITION, label: "Music prescreen and audition",
    note: "Performance applicants submit a prescreen with the School of Music application (due December 1) and are told whether they are invited to a live audition, held in February. Admission to the School of Music 'is based primarily on a pre-screen, audition or (for select School of Music programs) portfolio review'.",
    describe: "Your instrument or voice type, years of study and teachers, prescreen and audition repertoire, ensembles, and competitions or selective programs" },
  { majors: ["Composition"], label: "Composition portfolio",
    note: "Composition applicants submit three original composition manuscripts and an audio recording of each with the School of Music application (due December 1).",
    describe: "Your three pieces (forces, length, how each was written and performed), your composition study and teachers, and performances or prizes" },
  { majors: ["Electronic Music"], label: "Electronic music portfolio and interview",
    note: "Electronic Music applicants submit a portfolio of sound and video recordings of their electronic music work with the School of Music application (due December 1), then interview with faculty.",
    describe: "The pieces in your portfolio (tools, how each was made, where it was played or released), your musical training, and your technical background" },
  { majors: ["Music and Technology"], label: "Music and Technology portfolio",
    note: "Music and Technology applicants choose a concentration and submit a portfolio with the School of Music application (due December 1); a music or composition concentration needs additional materials.",
    describe: "Your concentration, the projects in your portfolio (what each does, how you built or recorded it), your musical training and your technical background" },
];

// What a BXA applicant is told (cmu.edu/admission/admission/college-of-fine-arts-applicants and the 2026–27 catalog).
const BXA_REVIEW =
  "Carnegie Mellon says BXA applicants 'are only reviewed for the College of Fine Arts', 'must meet the admission standards of their academic choice and complete the specific application requirements for their CFA focus', and that 'indicating interest does not mean your offer of admission will include acceptance to one of our BXA programs': 'notification of BXA admission will follow your initial offer.'";
const BXA_IF_NOT =
  "A student admitted to the College of Fine Arts school without the BXA program is admitted to that school's own degree; Carnegie Mellon sends the BXA answer after the offer of admission.";
const BXA_HOSTS = ["architecture", "art", "design", "music"]; // "BXA options aren't available for those applying to the School of Drama"
const BXA_EARLY = ["architecture", "art"]; // "Under Early Decision, BXA is only available for the Schools of Architecture and Art."

export const CMU: CollegeConfig = {
  id: "cmu",
  name: "Carnegie Mellon University",
  location: "Pittsburgh, PA",
  // CDS 2025–26 C1 (Pittsburgh campus, Fall 2025 = Class of 2029): 3,859 admitted of 34,867 (11.07%), 1,804 enrolled
  // (yield 46.7%). Fall 2024: 3,959 of 33,941 (11.7%); Fall 2023: 3,843 of 33,707; Fall 2022: 3,873 of 34,261;
  // Fall 2021: 4,453 of 32,896 (13.5%); Fall 2020: 4,524 of 26,189 (17.3%). Class of 2030 isn't published yet
  // (the CDS 2026–27 is due around spring 2027). CMU's research office no longer posts first-year admission files.
  admitRate: 0.111,
  admitRateNote:
    "Class of 2029: 3,859 admits from 34,867 applicants (≈11.1%; Early Decision 553 of 2,680, ≈20.6%; Regular Decision ≈3,306 of ≈32,187, ≈10.3%, derived). Class of 2028: 3,959 of 33,941 (≈11.7%). More than twice the rate at Harvard, Stanford, Yale and MIT, and it varies several-fold by college: Carnegie Mellon admits into a college or school, and the last rates it published by college (Fall 2020) ran from 4% (Drama) and 7% (Computer Science) to 34% (Architecture).",
  earlyRoundName: "Early Decision",
  // CDS 2025–26 C21: 553 of 2,680. Earlier: 612 of 4,423 (Fall 2024), 567 of 4,528 (Fall 2022), 592 of 2,972 (Fall 2021),
  // 445 of 1,780 (Fall 2020). Carnegie Mellon had a second Early Decision round for Fall 2022–2024 entry and dropped it
  // for Fall 2025; ED applications fell by 40% while ED admits stayed at 550–615, which is why the rate jumped.
  earlyAdmitRate: 0.206,
  // RD: admits ≈3,306 of ≈32,187 (C1 minus C21, so it includes the few admitted from the waitlist and after deferral);
  // waitlist offers 7,117 (CDS 2025–26 C2; 16,484 the year before, so this share swings). No early entry: Carnegie
  // Mellon publishes no deferred/denied split, so nothing is assumed or enforced for Early Decision.
  outcomeShares: { regular: { admit: 0.103, middle: 0.221 } },
  roundPolicy: {
    early:
      "Carnegie Mellon's Early Decision is binding: an admitted student must enroll and withdraw every other application, and an ED applicant names ONE college or program (no second choice). Give NO boost for applying early. Carnegie Mellon says so ('Applying Early Decision won't affect your overall admission decision'), and its numbers agree: in the years it ran two ED rounds the ED and Regular Decision rates were nearly the same (Class of 2028: 612 of 4,423, ≈13.8%, against ≈11.3% in Regular Decision; Class of 2026: ≈12.5% against ≈11.1%). The ≈20.6% for the Class of 2029 (553 of 2,680) came from the pool shrinking when the second round was dropped, not from more admits: ED admits have stayed at about 550–615 a year, about three in ten of the entering class. Legacy isn't considered and athletics is Division III, so little of the ED pool is hooked; it is simply self-selected. Carnegie Mellon gives three ED outcomes (admit, not admit, 'or, in some cases, defer to Regular Decision') and publishes no counts for them: Reject is the normal outcome for a file that isn't competitive at the chosen college, and Defer is for a competitive file that is still undecided, not a soft reject. A student not admitted in ED can't apply again in Regular Decision that year; a deferred student is read again with the Regular Decision pool.",
    regular:
      "Regular Decision is Carnegie Mellon's main round (≈10.3% admitted for the Class of 2029, derived from its Common Data Set; about seven in ten of the class enter this way). Applying RD is neither a plus nor a minus. It is the only round in which a student may name a second choice, and only a College of Fine Arts school. Carnegie Mellon offers a very large waitlist and admits almost nobody from it (Class of 2029: 7,117 offered, 4,937 accepted, 36 admitted; the three classes before: 32, 75 and 43 admitted): Waitlist is for admit-worthy files that lost out on room, not a soft reject, and it almost never turns into a place.",
  },
  // CDS 2025–26 C9 (the table is labelled "Fall 2024" but the numbers are the new class's): SAT 1500/1540/1560
  // (65.5% submitted), EBRW 730–770, Math 770–800; ACT 34/35/36 (18.1%), Math 33–36. Submitters only. Fall 2020 admitted
  // ranges by college (the last published) are in the school notes.
  sat: { p25: 1500, p50: 1540, p75: 1560 },
  act: { p25: 34, p50: 35, p75: 36 },
  testPolicy:
    "Testing depends on the college you apply to (fall 2027 entry): the School of Computer Science requires the SAT or ACT; the College of Fine Arts is test optional; every other college is test flexible (results are required, but AP, IB, A-Level or French Baccalaureate exams can be sent in place of the SAT or ACT). The SAT is superscored; the ACT is not. Test scores are only 'Considered' on Carnegie Mellon's Common Data Set.",
  // required only at the School of Computer Science: see undergradSchools[].testing and testingFor
  testRequired: false,
  // Carnegie Mellon asks for a college and then its program or major (see undergradSchools / majorsFor); this top-level list is Dietrich's.
  majorChoices: 1,
  majors: DIETRICH_MAJORS,
  // cmu.edu/admission/admission/undergraduate-admission-requirements: "Secondary school counselor evaluation and teacher recommendation"
  requiredRecommenders: { counselor: 1, teacher: 1 },
  recommenderNote:
    "Carnegie Mellon asks for a school counselor evaluation and ONE teacher recommendation, and says 'we require our committees to consider only two recommendations in the decision-making process', so extra letters aren't read.",
  // "CMU doesn't accept supplemental submissions such as resumes, artwork, portfolios, recordings, or websites": there
  // is no optional arts supplement. The portfolios and auditions the fine-arts schools REQUIRE are on those schools.
  acceptsArtsPortfolio: false,
  // CDS C7: alumni relation, level of applicant's interest and interview are all Not Considered; first generation is
  // Important. Nothing found on faculty/staff children, so that box is hidden too. NCAA Division III, UAA.
  hookLabels: { legacy: null, facultyStaffChild: null, recruitedAthlete: "Supported by a Carnegie Mellon coach (Division III)" },
  hookPolicy:
    "Carnegie Mellon does NOT consider legacy ('Alumni/ae relation: Not Considered' on its Common Data Set), so a family connection is ignored. It competes in NCAA Division III (University Athletic Association) with no athletic scholarships: a coach's support is a modest plus for a student who meets the chosen college's bar, never a way around it. First generation is rated 'Important', the same level as the essay and recommendations, and 17.1% of the Class of 2029 are first-generation students: first-gen/low-income changes how every achievement should be read and is a real plus at the margin. Geographical residence is 'Considered' and state residency is not: where a student is from is at most a tie-breaker. Demonstrated interest and interviews are both 'Not Considered': nothing in the file should be read as interest or its absence, and no interview is expected (the only interviews are the ones some fine-arts programs hold as part of their own review). Sibling attendance is noted but not weighted.",
  // No Carnegie Mellon reader card has ever been published or leaked. These scales are OUR reconstruction from its
  // Common Data Set weights and its "Admission Consideration" language, in Cornell's reconstructed shape (the other
  // university here that admits into a college and calibrates by college). No letters rating: letters can't be read,
  // and the recommendations reader reports an effect instead. See research_notes/CMU admissions reader model/rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Carnegie Mellon has never published its reader ratings. These scales, and how they map to a decision at each college, are our reconstruction from what Carnegie Mellon says it considers and its own admissions data, not its guidelines. It last published admission rates by college for Fall 2020, so the per-college calibration is our estimate.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 4,
        description: "Readiness for the chosen college's work. Rigor, class rank and GPA are all 'Very Important' on Carnegie Mellon's Common Data Set and test scores only 'Considered': 'We pay close attention to your curriculum rigor, the grades you've earned and the work you've accomplished.' Engineering, Science, Computer Science and Tepper read 'with emphasis on strength in mathematics and science'; Dietrich and Information Systems 'with emphasis on reading and comprehension abilities along with mathematics coursework'. 1 = rare (top of the pool): top grades in the most demanding program AND academic work recognized beyond school (olympiad-level results, research with results, college mathematics well past calculus); 2 = clears Carnegie Mellon's bar: near-top grades in a demanding program, and where a score was sent SAT ≈1500+ / ACT 34+ (for the quantitative colleges, SAT Math ≈770+) — typical of admits (2+ near the top of that range); 3 = below the typical range: some B's in core subjects, less than the most demanding program available, or SAT ≈1400–1490 / ACT 31–33 — competitive only with strong context, a hook or a clear spike; 4 = readiness in question. The coursework must meet what the chosen college REQUIRES (see the college note: e.g. four years of mathematics with calculus strongly encouraged, plus physics, for Computer Science; chemistry, physics and biology for Engineering, Science and Tepper); missing a required course the school offered costs about half a step. A missing SAT or ACT never lowers this rating outside the School of Computer Science (the other colleges are test flexible or test optional). At the College of Fine Arts academics are secondary to the artistic review: 2 is any record that shows the student can do university coursework alongside the studio or conservatory load. Read in context: a student isn't marked down for courses their school doesn't offer." },
      { id: "EC", label: "Involvement", max: 4,
        description: "What the student did outside class: 'your non-academic interests, including extracurricular accomplishments, part-time jobs, hobbies and community service'. Extracurricular activities and volunteer work are 'Very Important' on the Common Data Set, talent 'Important', work experience 'Considered'. 1 = distinctive: national-level achievement or real impact beyond the school, with leadership — rare; 2 = sustained involvement with leadership or impact at school or regional level, or substantial work or family responsibility — typical of admits (2+ for clear impact beyond the school); 3 = solid participation with few distinctive signals; 4 = little involvement (not a negative if work, family obligations or a long commute take the time — say so)." },
      { id: "PERS", label: "Personal", max: 4,
        description: "Character and personal qualities, 'Very Important' on the Common Data Set. Carnegie Mellon names 'leadership, motivation, passion and perseverance, concern and advocacy for others', and its values put collaboration ('our interdisciplinary approach') and dedication ('our distinctive work ethic') first. 1 = exceptional, specific evidence across essays, activities and likely letters; 2 = clear, specific evidence of several of these — typical of admits; 3 = positive but generic or thin; 4 = real concerns. Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "FIT", label: "College fit", max: 4,
        description: "Fit with the college or school the student applied to, not with Carnegie Mellon in general: 'you apply directly to a college or school within Carnegie Mellon', and its first question to every applicant is what 'passion or inspiration led you to choose this area of study'. 1 = the college is an obvious home: the student has already done real work in this field at a level that stands out in this college's pool, and the direction is specific — uncommon, and never earned by preparation alone (matching coursework and activities are a 2); 2 = a clear, prepared case for the college and the field — typical of admits; 3 = thin or prestige-driven: little in the file beyond the choice itself points at this field, or the interests sit more naturally in another Carnegie Mellon college; 4 = mismatch with what the college requires. At the College of Fine Arts FIT is the art itself as far as the file shows it: the training, body of work and results described for the portfolio or audition, since 'your artistic performance will be either the main factor or a significant factor (depending on the program)'; the work was not seen or heard, so rate what the description supports. Carnegie Mellon asks no 'why us' question and doesn't track interest, so never lower FIT for not naming Carnegie Mellon. Without essays, rate from the chosen college, major and activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 4,
        description: "The reader's overall recommendation for the chosen college or school, against THAT college's pool, not Harvard's or Stanford's and not Carnegie Mellon's as a whole. 1 = a standout admit at any Carnegie Mellon college; 2+ = a strong admit case; 2 = admit-worthy and competitive — the decision turns on FIT and the college; 2- = strong but like many others; 3+ = a good file that isn't competitive here; 3 = clearly below; 4 = weak." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "Calibrate to Carnegie Mellon's pool, and within it to the chosen college's: Carnegie Mellon admits ≈11% overall — more than twice the rate at Harvard, Stanford, Yale and MIT — with a lower share in the top tenth of the class (82.5% of the enrolled students who reported a rank, against 95–97% there) and much lower yield (≈47% against 68–86%), but its colleges differ several-fold, so a file that is an admit at one college can be a denial at another. A strong, unhooked file that would be waitlisted or denied at Stanford or MIT is often an admit at most Carnegie Mellon colleges; at Computer Science, Design and Drama it usually is not. The decision follows OVR, read with FIT, at the chosen college; 'FIT 2 or better' never includes 2-. The rule is the same in both rounds, since Early Decision gives no boost here (Defer takes Waitlist's place): Overall 1 or 2+ → Accept. Overall 2 → Accept when FIT is 2 or better; otherwise Waitlist (Defer). Overall 2- → Waitlist (Defer) when FIT is 2 or better; otherwise Reject. Overall 3+ or worse → Reject. Carnegie Mellon doesn't consider interest and asks no 'why us' question, so your \"intent\" answer changes nothing here. Accept still needs more than the absence of weaknesses: most applicants to every college are denied.",
    decide: (c) => {
      const [fit1, fit2] = [c.one("FIT"), c.le("FIT", "2")];
      if (c.le("OVR", "2+")) return c.A;
      if (!c.le("OVR", "2-")) return c.R;
      const two = c.le("OVR", "2");
      if (TIER_MOST_IDS.includes(c.school)) return two ? (fit1 && (c.distinct || c.tip) ? c.A : c.M) : fit2 ? c.M : c.R;
      if (TIER_OPEN_IDS.includes(c.school)) return two || fit1 ? c.A : fit2 ? c.M : c.R;
      return fit2 ? (two ? c.A : c.M) : two ? c.M : c.R;
    },
  },
  // Coursework by college: cmu.edu/admission/admission/academic-requirements-college-level-work (years of English,
  // mathematics, science, foreign language, electives). What each group weighs: the 2026–27 Undergraduate Catalog's
  // admission chapter. Fall 2020 rates, application counts and admitted middle 50% ranges: the archived
  // admission-statistics page (web.archive.org/web/20210729151139/…/undergraduate-admission-statistics).
  // Carnegie Mellon asks no college-specific essays, so no school has supplements.
  undergradSchools: [
    { id: "scs", name: "the School of Computer Science",
      admitRate: est(0.07), admitRateEstimated: true, admitRateNote: estNote(0.07, "8,329"),
      decisionGuide: `Computer Science is Carnegie Mellon's most selective academic college by a wide margin (7% in Fall 2020, when the university admitted 17%; lower now). ${TIER_MOST}`,
      testing: TEST_REQUIRED,
      note: "Five majors (Computer Science, Artificial Intelligence, Computational Biology, Human-Computer Interaction, Robotics) with a shared first year: 'You'll get to explore the various majors before you make your choice in the second semester of your sophomore year', so the major named isn't binding. Required: 4 years of English, 4 of mathematics (algebra, geometry, trigonometry, analytic geometry, pre-calculus; 'advanced mathematics courses are encouraged, especially a course in calculus'), 1 of physics, 2 of chemistry, biology or computer science, 2 of a foreign language, 3 electives. Applicants are 'evaluated on their academic performance, with emphasis on strength in mathematics and science'. The SAT or ACT is REQUIRED here (the only Carnegie Mellon college where it is). The last admitted ranges Carnegie Mellon published (Fall 2020): SAT Math 800, SAT reading and writing 770–780, GPA 3.95. 'It takes a logical mind and a bold spirit to move the world forward.' Optional: a short video about a project (VIVA), which isn't collected here.",
      majors: SCS_MAJORS,
      supplements: [] },
    { id: "eng", name: "the College of Engineering",
      admitRate: est(0.2), admitRateEstimated: true, admitRateNote: estNote(0.2, "9,824"),
      decisionGuide: TIER_BASE,
      testing: TEST_FLEXIBLE,
      note: "Applicants are 'admitted directly to a department/major unless they choose undecided'; undecided students choose in the spring of the first year, and later changes 'are not guaranteed to be approved'. Biomedical Engineering, Engineering and Public Policy and EDIE can only be added as second majors. Required: 4 years of English, 4 of mathematics (through pre-calculus; calculus 'preferred or strongly encouraged'), 1 each of chemistry, physics and biology, 2 of a foreign language, 3 electives. Applicants are 'evaluated on their academic performance, with emphasis on strength in mathematics and science'. Test flexible. Last published admitted ranges (Fall 2020): SAT Math 790–800, GPA 3.91. The college describes its students as people who enjoy critical thinking, collaborative work and creative problem-solving.",
      majors: ENG_MAJORS,
      supplements: [] },
    { id: "mcs", name: "the Mellon College of Science",
      admitRate: est(0.22), admitRateEstimated: true, admitRateNote: estNote(0.22, "6,614"),
      decisionGuide: TIER_BASE,
      testing: TEST_FLEXIBLE,
      note: "Biological Sciences, Chemistry, Mathematical Sciences and Physics: 'A place for scientists with ideas and ideals.' Required: 4 years of English, 4 of mathematics (through pre-calculus; calculus 'preferred or strongly encouraged'), 1 each of chemistry, physics and biology, 2 of a foreign language, 3 electives. Applicants are 'evaluated on their academic performance, with emphasis on strength in mathematics and science'. Test flexible. Last published admitted ranges (Fall 2020): SAT Math 800, GPA 3.92.",
      majors: MCS_MAJORS,
      supplements: [] },
    { id: "dietrich", name: "the Dietrich College of Humanities and Social Sciences",
      admitRate: est(0.26), admitRateEstimated: true, admitRateNote: estNote(0.26, "5,724"),
      decisionGuide: TIER_BASE,
      testing: TEST_FLEXIBLE,
      note: "Humanities, social sciences and data-driven fields (economics, statistics and data science, psychology, cognitive science, decision science, history, English, philosophy, languages, politics): 'In Dietrich College, we learn by doing.' Required: 4 years of English, 3 of mathematics for Bachelor of Arts programs (through pre-calculus; advanced mathematics encouraged for Bachelor of Science programs such as statistics and economics), 1 of science (2 or more preferred), 2 of a foreign language, 6 electives. Applicants are evaluated 'with emphasis on reading and comprehension abilities along with mathematics coursework'. Test flexible. Last published admitted ranges (Fall 2020): SAT Math 790–800, SAT reading and writing 740–770, GPA 3.87.",
      majors: DIETRICH_MAJORS,
      supplements: [] },
    { id: "tepper", name: "the Tepper School of Business",
      admitRate: est(0.23), admitRateEstimated: true, admitRateNote: estNote(0.23, "3,295"),
      decisionGuide: TIER_BASE,
      testing: TEST_FLEXIBLE,
      note: "One undergraduate degree, Business Administration, quantitative and analytical (concentrations such as finance, accounting, AI and business, product management are chosen later; Economics is applied to through Dietrich College). Required: 4 years of English, 4 of mathematics (through pre-calculus; calculus recommended), 1 each of chemistry, physics and biology, 2 of a foreign language, 3 electives. Applicants are 'evaluated on their academic performance, with emphasis on strength in mathematics and science'. Test flexible. Last published admitted ranges (Fall 2020): SAT Math 790–800, GPA 3.88. Tepper says the future 'demands leaders with vigor, imagination, and a collaborative spirit born of self-awareness and diverse experiences'.",
      supplements: [] },
    { id: "is", name: "the Information Systems program",
      admitRate: est(0.24), admitRateEstimated: true, admitRateNote: estNote(0.24, "1,655"),
      decisionGuide: TIER_BASE,
      testing: TEST_FLEXIBLE,
      note: "One major, Information Systems (a joint program of Dietrich College and Heinz College): technology applied to organizations and society, with project work for real clients. Required: 4 years of English, 4 of mathematics (through pre-calculus; advanced mathematics encouraged), 1 of science (2 or more preferred), 2 of a foreign language, 6 electives. Applicants are evaluated 'with emphasis on reading and comprehension abilities along with mathematics coursework'. Test flexible. Last published admitted ranges (Fall 2020): SAT Math 780–800, GPA 3.89.",
      supplements: [] },
    { id: "architecture", name: "the School of Architecture (College of Fine Arts)",
      admitRate: est(0.34), admitRateEstimated: true, admitRateNote: estNote(0.34, "500"),
      decisionGuide: `${TIER_OPEN} ${ARTS_GATE}`,
      testing: TEST_OPTIONAL,
      note: "A five-year, professionally accredited Bachelor of Architecture or a four-year Bachelor of Arts in Architecture. Required: 4 years of mathematics (through pre-calculus; advanced mathematics encouraged), 1 of physics, 2 of a foreign language, 5 electives. Architecture, Art and Design applicants 'will be evaluated not only on the basis of their portfolio review but also on their academic performance'. Test optional. A portfolio of 10 creative works is required.",
      majors: ARCH_MAJORS,
      portfolios: [ARCH_PORTFOLIO],
      supplements: [] },
    { id: "art", name: "the School of Art (College of Fine Arts)",
      admitRate: est(0.23), admitRateEstimated: true, admitRateNote: estNote(0.23, "740"),
      decisionGuide: `${TIER_BASE} ${ARTS_GATE}`,
      testing: TEST_OPTIONAL,
      note: "One degree, the Bachelor of Fine Arts in Art (concentrations in drawing, painting, printmaking and photography; sculpture, installation and site work; electronic and time-based media; contextual practice). Required: 4 years of English and 10 electives; no mathematics or science requirement. Architecture, Art and Design applicants 'will be evaluated not only on the basis of their portfolio review but also on their academic performance'. Test optional. A portfolio of 10 to 20 recent works is required.",
      portfolios: [ART_PORTFOLIO],
      supplements: [] },
    { id: "design", name: "the School of Design (College of Fine Arts)",
      admitRate: est(0.11), admitRateEstimated: true, admitRateNote: estNote(0.11, "683"),
      decisionGuide: `Design is one of Carnegie Mellon's most selective schools (11% in Fall 2020, when the university admitted 17%). ${TIER_MOST} ${ARTS_GATE}`,
      testing: TEST_OPTIONAL,
      note: "One degree, the Bachelor of Design (tracks in communications, products and environments, chosen after a shared start). Required: 4 years of English, 2 of mathematics, 2 of science, 2 of a foreign language, 6 electives. Architecture, Art and Design applicants 'will be evaluated not only on the basis of their portfolio review but also on their academic performance'. Test optional. A portfolio of 10 to 19 slides, including a 90-second 'About Me' video, is required.",
      portfolios: [DESIGN_PORTFOLIO],
      supplements: [] },
    { id: "drama", name: "the School of Drama (College of Fine Arts)",
      admitRate: est(0.04), admitRateEstimated: true, admitRateNote: estNote(0.04, "2,798"),
      decisionGuide: `Drama is Carnegie Mellon's most selective school (4% in Fall 2020, when the university admitted 17%). ${TIER_MOST} ${ARTS_GATE}`,
      testing: TEST_OPTIONAL,
      noEarly: "The School of Drama does not consider applicants for Early Decision: apply in Regular Decision (its deadline is December 1, a month before the others).",
      note: "A conservatory Bachelor of Fine Arts in Drama: Acting, Music Theater, Design (costume, lighting, scenic, sound, video and media), Production Technology and Management, or Dramaturgy (admission to Directing is paused). Required: 4 years of English and 10 electives; no mathematics or science requirement. 'Admission to the Schools of Drama and Music is based primarily on a pre-screen, audition or (for select School of Music programs) portfolio review': for Acting and Music Theater 'the pre-screening and audition are the main basis for your admission decision'; for Design and Production the interview is. The file's academics only need to show the student can do the coursework. Test optional. Drama has its own second application and a December 1 deadline, and can't be combined with a BXA program.",
      majors: DRAMA_MAJORS,
      portfolios: DRAMA_PORTFOLIOS,
      supplements: [] },
    { id: "music", name: "the School of Music (College of Fine Arts)",
      admitRate: est(0.31), admitRateEstimated: true, admitRateNote: estNote(0.31, "812"),
      decisionGuide: `${TIER_OPEN} ${ARTS_GATE}`,
      testing: TEST_OPTIONAL,
      noEarly: "The School of Music does not consider applicants for Early Decision: apply in Regular Decision (its deadline is December 1, a month before the others).",
      note: "A conservatory within the university: Bachelor of Fine Arts degrees in Instrumental, Piano and Vocal Performance, Composition and Electronic Music, and a Bachelor of Science in Music and Technology. Required: 4 years of English, 2 of a foreign language and 10 electives; no mathematics or science requirement. 'Admission to the Schools of Drama and Music is based primarily on a pre-screen, audition or (for select School of Music programs) portfolio review'; live auditions are held in February. The file's academics only need to show the student can do the coursework. Test optional. Music has its own second application and a December 1 deadline.",
      majors: MUSIC_MAJORS,
      portfolios: MUSIC_PORTFOLIOS,
      supplements: [] },
  ],
  // The BXA Intercollege Degree Programs: one degree that combines a College of Fine Arts concentration with another
  // college. Not separate applications: the student applies to a CFA school and flags the program (addOn).
  programs: [
    { id: "bha", name: "Bachelor of Humanities and Arts (BHA)", short: "BHA",
      degrees: "one intercollege degree: a College of Fine Arts concentration with Dietrich College", size: "size not published",
      alternateSchools: BXA_HOSTS, earlySchools: BXA_EARLY, addOn: { ifNotAdmitted: BXA_IF_NOT },
      note: `${BXA_REVIEW} For BHA the academic side is Dietrich College: 4 years of English, 3 or more of mathematics, and the reading, writing and quantitative record Dietrich looks for. It suits a student who wants to 'blend your interests in the liberal arts and the world of fine arts', with real work in both.`,
      supplements: [] },
    { id: "bsa", name: "Bachelor of Science and Arts (BSA)", short: "BSA",
      degrees: "one intercollege degree: a College of Fine Arts concentration with the Mellon College of Science", size: "size not published",
      alternateSchools: BXA_HOSTS, earlySchools: BXA_EARLY, addOn: { ifNotAdmitted: BXA_IF_NOT },
      note: `${BXA_REVIEW} For BSA the academic side is the Mellon College of Science: 4 years of mathematics (calculus strongly encouraged) with chemistry, physics and biology, and the strength in mathematics and science that college reads for. It suits a scientist with 'a creative streak' and real work in both.`,
      supplements: [] },
    { id: "bcsa", name: "Bachelor of Computer Science and Arts (BCSA)", short: "BCSA",
      degrees: "one intercollege degree: a College of Fine Arts concentration with the School of Computer Science", size: "size not published",
      alternateSchools: BXA_HOSTS, earlySchools: BXA_EARLY, addOn: { ifNotAdmitted: BXA_IF_NOT },
      note: `${BXA_REVIEW} For BCSA the academic side is the School of Computer Science, Carnegie Mellon's most selective college: 4 years of mathematics (calculus strongly encouraged) with physics, and the very strong mathematics and science record that school admits. It suits a student already working where computing and art meet (game design, computer animation, robotic art).`,
      supplements: [] },
    { id: "besa", name: "Bachelor of Engineering Studies and Arts (BESA)", short: "BESA",
      degrees: "one intercollege degree: a College of Fine Arts concentration with the College of Engineering", size: "size not published",
      alternateSchools: BXA_HOSTS, earlySchools: BXA_EARLY, addOn: { ifNotAdmitted: BXA_IF_NOT },
      note: `${BXA_REVIEW} For BESA the academic side is the College of Engineering: 4 years of mathematics (calculus strongly encouraged) with chemistry, physics and biology, and the strength in mathematics and science that college reads for. It gives 'depth and breadth in dual fields' to a student with real work in both.`,
      supplements: [] },
  ],
  // 2026–27 Undergraduate Catalog, admission chapter.
  secondChoice: {
    rounds: ["regular"],
    schools: ["architecture", "art", "design", "drama", "music"],
    note: "Carnegie Mellon takes a second choice only in Regular Decision, and only a College of Fine Arts school: 'You may apply to up to two colleges/programs if your second choice program is from the College of Fine Arts; you cannot apply to more than one academic program.' It says 'most applicants will only be selected for their highest-choice college to which they're admissible' and that it is 'rare … to be granted admission to more than one'.",
  },
  // Admission Consideration page and the 2026–27 catalog's admission chapter (admission.cmu.edu), who-we-are, and the
  // university's Vision, Mission and Values page for the last two.
  institutionalValues: [
    "'You apply directly to a college or school within Carnegie Mellon', and the file is read for that choice: 'most applicants will only be selected for their highest-choice college to which they're admissible'",
    "'No single grade, factor, score or activity will automatically gain or deny you admission to Carnegie Mellon.'",
    "Academic programs: 'your high school performance will be a significant factor' — 'We pay close attention to your curriculum rigor, the grades you've earned and the work you've accomplished' — with 'emphasis on strength in mathematics and science' for Engineering, Science, Computer Science and Tepper, and on 'reading and comprehension abilities along with mathematics coursework' for Dietrich and Information Systems",
    "Arts programs: 'your artistic performance will be either the main factor or a significant factor (depending on the program)'",
    "A reason for the field: Carnegie Mellon's first question to every applicant is what 'passion or inspiration led you to choose this area of study'",
    "Outside class: 'extracurricular accomplishments, part-time jobs, hobbies and community service', and 'leadership, motivation, passion and perseverance, concern and advocacy for others'",
    "Writing: every applicant is evaluated on the 'ability to communicate thoughts and ideas in writing'",
    "Collaboration across fields — 'Our interdisciplinary culture breaks all the traditional social and academic boundaries' — and dedication, 'reflected in our distinctive work ethic and in our commitment to excellence'",
  ],
  weightingNote:
    "At Carnegie Mellon the heaviest parts are read through the chosen college: activities and essays should show real work in, and a reason for, the field the student applied to, and how they work with other people. The academic record carries more weight here than at most selective schools (rigor, rank and GPA are all 'Very Important' on its Common Data Set, the essay 'Important'), and at the College of Fine Arts the portfolio or audition outweighs everything else.",
  personalStatementMaxWords: 650,
  // The three short answers are about the field, learning and the application as a whole; none asks "why Carnegie
  // Mellon", and interest is Not Considered, so the fit reader judges preparation for the chosen college instead.
  noWhyUsEssay: true,
  // Carnegie Mellon Writing Supplement 2026–27: three required short answers, 300 words each. Wording from two guides
  // dated for this cycle (Koppelman Group, Aug 2026; College Essay Guy 2026/2027), unchanged from 2025–26; Carnegie
  // Mellon's Admission Consideration page confirms three questions of 300 words on these three subjects. A student
  // with a second choice 'must detail your multiple interests in the Carnegie Mellon short response questions'.
  supplements: [
    { id: "cmu_passion", kind: "short_essay", maxWords: 300,
      prompt: "Most students choose their intended major or area of study based on a passion or inspiration that's developed over time – what passion or inspiration led you to choose this area of study?" },
    { id: "cmu_learning", kind: "short_essay", maxWords: 300,
      prompt: "Many students pursue college for a specific degree, career opportunity or personal goal. Whichever it may be, learning will be critical to achieve your ultimate goal. As you think ahead to the process of learning during your college years, how will you define a successful college experience?" },
    { id: "cmu_emphasize", kind: "short_essay", maxWords: 300,
      prompt: "Consider your application as a whole. What do you personally want to emphasize about your application for the admission committee's consideration? Highlight something that's important to you or something you haven't had a chance to share. Tell us, don't show us (no websites please)." },
  ],
  sources: [
    "https://www.cmu.edu/ira/CDS/pdf/cds_2025_26/cds-2025-c-first-time-first-year-admission.pdf", // CDS 2025–26 section C: C1, C2, C7, C9, C10, C21
    "https://www.cmu.edu/ira/CDS/pdf/cds_2024-25/cds-2024-c-first-time-first-year-freshman-admission-26jun2025.pdf", // CDS 2024–25
    "https://www.cmu.edu/ira/CDS/previouscds.html", // CDS 2020–21 to 2023–24 (admits, Early Decision and waitlist by year)
    "https://web.archive.org/web/20210729151139/https://admission.enrollment.cmu.edu/pages/undergraduate-admission-statistics", // Fall 2020 rates, applications and admitted ranges by college: the last published
    "https://web.archive.org/web/20240709000636/https://www.cmu.edu/ira/undergraduate-admission/pdfs/2023-pdfs/f23-first-year-cohort-admission-rates-30oct2023.pdf", // the research office's last admission-rates file: university-wide only
    "https://coursecatalog.web.cmu.edu/aboutcmu/undergraduateadmission/", // 2026–27 catalog: second choice, ED rules and its "won't affect" line, criteria by college, BXA
    "https://www.cmu.edu/admission/admission/application-plans-deadlines",
    "https://www.cmu.edu/admission/admission/admission-consideration",
    "https://www.cmu.edu/admission/admission/undergraduate-admission-requirements", // letters, short answers, no supplemental materials, VIVA
    "https://www.cmu.edu/admission/admission/academic-requirements-college-level-work", // coursework by college
    "https://www.cmu.edu/admission/admission/standardized-testing",
    "https://www.cmu.edu/admission/admission/college-of-fine-arts-applicants", // portfolios, pre-screens, auditions, no ED for Drama and Music, BXA
    "https://www.cmu.edu/admission/admission/admission-faq",
    "https://www.cmu.edu/admission/majors-programs", // one page per college and school
    "https://www.cmu.edu/admission/majors-programs/interdisciplinary-studies/bxa-intercollege-degree-programs",
    "https://www.cmu.edu/admission/who-we-are", // 17.1% first-generation, 1,804 enrolling
    "https://www.cmu.edu/about/mission.html", // values: dedication, collaboration
    "https://athletics.uchicago.edu/sports/2023/6/12/about-overview.aspx", // the University Athletic Association's eight members (NCAA Division III)
    "https://www.koppelmangroup.com/blog/2026/8/2/how-to-write-the-carnegie-mellon-supplement-2026-2027", // short answers, 2026–27 (secondary)
    "https://www.collegeessayguy.com/blog/carnegie-mellon-supplemental-essay", // short answers (secondary)
    "https://x.com/michaeltrivette/status/1818359578003898476", // the second ED round dropped, July 2024 (secondary; the CDS confirms one plan)
  ],
};
