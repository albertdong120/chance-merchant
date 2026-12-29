import type { CollegeConfig } from "./index";

// Majors by school: the admissions majors table (admissions.northwestern.edu/academics/majors-minors, "Major"
// options only, Oct 2026). Verify each cycle. Adjunct majors (African Studies, Global Health Studies,
// International Studies, Science in Human Culture) need a second major and aren't offered as a first choice here.
// "You may apply undecided to the Weinberg College of Arts and Sciences, the McCormick School of Engineering
// and Applied Sciences and the School of Education and Social Policy" (academic-path page). Medill has one
// major (Journalism), so it doesn't ask.
const WEINBERG_MAJORS = [
  "Undecided",
  "American Studies", "Anthropology", "Art History", "Art Theory and Practice", "Asian American Studies",
  "Asian Languages and Cultures", "Biological Sciences", "Black Studies", "Chemistry", "Classics", "Cognitive Science",
  "Comparative Literary Studies", "Data Science", "Earth and Planetary Sciences", "Economics", "English: Creative Writing",
  "English: Literature", "Environmental Policy and Culture", "Environmental Sciences", "French",
  "Gender and Sexuality Studies", "German", "History", "Integrated Science Program", "Italian", "Jewish Studies",
  "Latina and Latino Studies", "Legal Studies", "Linguistics", "Mathematical Methods in the Social Sciences",
  "Mathematics", "Middle East North African Studies", "Neuroscience", "Philosophy", "Physics and Astronomy",
  "Political Science", "Psychology", "Religious Studies", "Russian and East European Studies",
  "Russian Language, Literature, and Culture", "Sociology", "Spanish", "Statistics",
];
// Artificial Intelligence is new for Fall 2026 (June 2026 counselor update). The table also lists a BA version
// of Computer Science; one entry covers both here.
const MCCORMICK_MAJORS = [
  "Undecided",
  "Applied Mathematics", "Artificial Intelligence", "Biomedical Engineering", "Chemical Engineering", "Civil Engineering",
  "Computer Engineering", "Computer Science", "Electrical Engineering", "Environmental Engineering",
  "Industrial Engineering", "Integrated Engineering Studies", "Manufacturing and Design Engineering",
  "Materials Science and Engineering", "Mechanical Engineering",
];
const COMMUNICATION_MAJORS = [
  "Communication Studies", "Dance", "Human Communication Sciences", "Performance Studies", "Radio/Television/Film", "Theatre",
];
const SESP_MAJORS = [
  "Undecided",
  "Human Development in Context", "Learning and Organizational Change", "Learning Sciences", "Secondary Teaching", "Social Policy",
];
const BIENEN_MAJORS = [
  "Music Performance: Brass", "Music Performance: Jazz Studies", "Music Performance: Percussion", "Music Performance: Piano",
  "Music Performance: Strings", "Music Performance: Voice & Opera", "Music Performance: Woodwinds",
  "Music Studies: Cognition", "Music Studies: Composition", "Music Studies: Music Education", "Music Studies: Musicology",
  "Music Studies: Music Theory", "Combined Music and Communication Program",
];

// Northwestern's high-school course minimum for every school but McCormick (admissions FAQ, "High School Courses").
const UNITS_16 =
  "Required: at least 16 academic courses ('most applicants present more'), including a minimum of 2 years of one foreign language, 2 of history and social science, 2 of laboratory science and 3 of mathematics.";

// "Fewer than 200 words per question" → 199. Northwestern: "You may answer 0–2 optional questions… We'll give
// equal consideration to students who answer 0, 1, or two."
const OPTIONAL = "(Optional: Northwestern encourages one and accepts at most two of its five optional questions; fewer than 200 words.) ";

export const NORTHWESTERN: CollegeConfig = {
  id: "northwestern",
  name: "Northwestern University",
  location: "Evanston, IL",
  // Class of 2029 (Fall 2025), CDS 2025–26 C1/C21: 3,933 admits of 52,676 applicants (7.5%); ED 1,212 of 5,939
  // (20.4%); RD derived ≈5.8% (2,721 of 46,737); 2,139 enrolled (yield 54%, ≈57% of them from ED). Class of 2030:
  // the dean's letters give only "over 54,000" applications, "around 7%", "over 5,600" ED applications and
  // "over half" the class admitted ED; counts arrive with the CDS 2026–27. Northwestern publishes nothing by school.
  admitRate: 0.075,
  admitRateNote:
    "Class of 2029: 3,933 admits from 52,676 applicants (≈7.5%; Early Decision 1,212 of 5,939, ≈20.4%; Regular Decision ≈5.8%, derived). Class of 2030: 'over 54,000' applications and an admit rate 'around 7%'. The rate has stayed at 7.2–7.7% since the Class of 2026. Northwestern says its six undergraduate schools are 'all equally competitive' and publishes no rates by school.",
  earlyRoundName: "Early Decision",
  earlyAdmitRate: 0.204,
  // RD ≈5.8% (Class of 2029, derived); waitlist offers are never published, so the waitlist is taken to be as
  // large as the admitted group. No ED split is published.
  outcomeShares: { regular: { admit: 0.058, middle: 0.058, estimated: true } },
  roundPolicy: {
    early:
      "Northwestern's Early Decision is binding: an admitted student must withdraw every other application. Unlike the non-binding early rounds at Harvard, Stanford, MIT and Yale, binding ED is a real plus here. ED admitted ≈20–23% in each of the last four classes (Class of 2029: 1,212 of 5,939, ≈20.4%) against ≈5.5–5.9% in Regular Decision, and fills more than half the entering class (≈57%). Northwestern uses 'the same review criteria for both early and regular decision' but tells applicants that applying ED 'best positions you within a competitive applicant pool'. Part of the gap is the pool, though: recruited athletes and QuestBridge Match scholars are in the early cohort. So for an unhooked file treat ED as about half a rating step at the margin: a file that would be on the edge in Regular Decision (a Waitlist there) can be admitted in ED; ED never lifts a file that isn't competitive. Northwestern gives most early applicants a final answer ('we… admitted or denied far more students than we deferred'), so Reject is the normal outcome for any file that isn't competitive; use Defer only for a competitive file that is still undecided — where senior grades or the full pool would settle it — not as a soft reject. Northwestern expects to admit only 'a small number' of deferred candidates in Regular Decision. An ED denial is final: denied applicants 'may not reapply in the same year'.",
    regular:
      "Regular Decision fills less than half the class: ≈5.8% admitted (Class of 2029, derived from the Common Data Set), with deferred ED applicants reconsidered alongside. Applying RD is neither a plus nor a minus; it's the baseline the ED plus is measured against. Northwestern admits few students from its unranked waitlist (55 to 167 a year for the Classes of 2026–2029): Waitlist is for admit-worthy files that lost out on room, not a soft reject.",
  },
  // CDS 2025–26 C9 (Fall 2025): SAT 1520/1540/1560, ACT 34/35/35, from the 48% who sent an SAT and the 25% who
  // sent an ACT under a test-optional policy, so these describe submitters and overstate the class.
  sat: { p25: 1520, p50: 1540, p75: 1560 },
  act: { p25: 34, p50: 35, p75: 35 },
  testPolicy:
    "Test-optional for 2026–27: SAT or ACT scores are not required, and 'applying without an SAT or ACT score will not impact our review process or your chances of admission'. Scores that are sent are weighed 'alongside all of their other application materials' (test scores are only 'Considered' on Northwestern's Common Data Set). The SAT is superscored; self-reporting is allowed. A file without scores is read on the transcript alone and must not be marked down for it.",
  testRequired: false,
  // "You only need to select one area of study at the time of your application." Majors come from the chosen
  // school (see undergradSchools / majorsFor); this top-level list is Weinberg's.
  majorChoices: 1,
  majors: WEINBERG_MAJORS,
  // admissions.northwestern.edu/apply/requirements.html: "We require two letters of recommendation."
  requiredRecommenders: { counselor: 1, teacher: 1 },
  recommenderNote:
    "Northwestern requires two letters: one from your counselor (whoever can 'best speak to your overall high school curriculum and involvement within the context of your high school') and one from a teacher 'who can address your strengths as a student in the classroom', most likely in a core subject in your junior or senior year. Supplemental letters are accepted if each 'provides new or different information about you'.",
  // "Northwestern does not accept unsolicited supplemental items, such as artwork, portfolios, recordings."
  // The only arts materials are Bienen's supplement and the optional Music Theatre portfolio (on the schools).
  acceptsArtsPortfolio: false,
  hookLabels: { legacy: "Legacy at Northwestern (parent attended)" },
  hookPolicy:
    "Recruited athletes (Big Ten, Division I) are a strong hook. Legacy is 'Considered' on Northwestern's Common Data Set and has been described by the university as a tie-breaker between otherwise equal applicants, never decisive: a small plus at the margin only. Children of Northwestern faculty/staff are a moderate plus. First-gen/low-income changes how every achievement should be read (first generation is 'Considered'; over 16% of early admits are first-gen and Northwestern is a major QuestBridge partner). Level of interest is 'Considered': binding Early Decision is its clearest form and the essays show it, but campus visits and contacts are not in this file, so their absence must never be read as a lack of interest. Northwestern holds no interviews (Interview is 'Not Considered'), and its optional videos carry 'no disadvantage' when missing, so nothing is missing there. The Common App personal essay is optional at Northwestern: a file without one has no gap. Sibling attendance is noted but not weighted.",
  // No Northwestern rubric has been published or leaked. These scales are OUR reconstruction from the CDS C7
  // weights (rigor, class rank, GPA, essay, recommendations, extracurriculars, talent and character all Very
  // Important; test scores only Considered) and Northwestern's own words ("standouts in their high school and
  // community settings", "sum of merits and vision for college", "fit is a story you tell us"), in Cornell's
  // reconstructed shape. Calibrated to ≈7.5% overall, ≈5.8% RD, ≈20% ED, ED rejecting most non-admits and few
  // waitlist admits. See research_notes/Northwestern admissions reader model/rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Northwestern has never published its reader ratings. These scales, and how they map to a decision, are our reconstruction from what Northwestern says it looks for and its own admissions data, not Northwestern's guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 4,
        description: "Academic strength and preparation for the chosen school. Rigor, class rank and GPA are all 'Very Important' on Northwestern's Common Data Set; test scores are only 'Considered' and optional. Northwestern says: 'We are not simply looking for high grades; the strength of your academic program is also considered.' 1 = rare (top of the pool): top grades in the most demanding program AND academic work recognized beyond school (olympiad-level results, research with results, published or performed work); 2 = clears Northwestern's bar: at or near the top of the class in a demanding program and, if scores were sent, SAT ≈1520+ / ACT 34+ — typical of admits (2+ near the top of that range); 3 = below Northwestern's typical range: some B's in core subjects, noticeably less than the most demanding program available, or submitted scores around SAT 1450–1510 / ACT 32–33 — competitive only with strong context, a hook or a clear spike; 4 = readiness in question. No test score is neutral: rate the transcript alone and never mark a file down for not sending one. The coursework should fit the chosen school (see the school note: e.g. McCormick prefers calculus, chemistry and physics); missing a course the high school offered and the school asks for costs about half a step. Read in context: 'Every secondary school is different in its level of competitiveness and in the range of courses offered', and a student isn't marked down for courses their school doesn't offer." },
      { id: "EC", label: "Involvement", max: 4,
        description: "Activities, work, family responsibilities, research and creative work. Extracurriculars and talent are 'Very Important' at Northwestern, which looks for 'standouts in their high school and community settings' and says 'there's no \"right answer\" to what kind of activities we like to see'. 1 = distinctive: national-level achievement or real impact beyond the school, with leadership — rare; 2 = sustained involvement with leadership or clear impact at school or regional level, or substantial work/family responsibility — typical of admits (2+ for clear impact beyond the school); 3 = solid participation with few distinctive signals; 4 = little involvement (not a negative if work, family obligations or a long commute take the time — say so)." },
      { id: "PERS", label: "Personal", max: 4,
        description: "Character and personal qualities, 'Very Important' on Northwestern's Common Data Set: 'character and demonstrated potential for impact', and how the student's background has shaped them. 1 = exceptional, specific evidence across essays, activities and likely letters; 2 = clear, specific evidence — typical of admits; 3 = positive but generic or thin; 4 = real concerns. Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral). A missing personal statement is not a gap: Northwestern doesn't require one." },
      { id: "FIT", label: "Engagement & fit", max: 4, fromEssays: true,
        description: "The student's 'vision for college' at Northwestern and in the chosen school: 'fit is a story you tell us about how you see yourself thriving on campus', and the one required essay asks how the student sees themself 'engaging in Northwestern's community'. 1 = Northwestern and the chosen school are an obvious, specific home: what the student has already done and the essays both point to it, and the essays tie what is there to that work instead of listing it (often across disciplines, which Northwestern prizes) — uncommon, and never earned by preparation alone (matching coursework is a 2); 2 = a clear, informed case for Northwestern and the school — typical of admits; 3 = generic or prestige-driven: the answers could be sent anywhere, or the interests sit more naturally in another Northwestern school; 4 = mismatch. Without essays, rate from the chosen school, major and activities on the no-essay assumption (essays typical of the pool: neutral). Answering none of the optional questions is not a negative." },
      { id: "OVR", label: "Overall", max: 4,
        description: "The reader's overall recommendation against Northwestern's pool. 1 = a standout admit; 2+ = a strong admit case; 2 = admit-worthy and competitive — the decision turns on fit and the round; 2- = strong but like many others; 3+ = a good file that isn't competitive here; 3 = clearly below; 4 = weak." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "Calibrate to Northwestern's pool: Northwestern admits ≈7–7.5% overall, ≈5.8% in Regular Decision and ≈20% in binding Early Decision. That is more than Harvard, Stanford, Yale and MIT (≈4–5%) and a little less than Cornell (≈9%), and its Regular Decision pool overlaps theirs (Northwestern enrolls only about a third of the students it admits in Regular Decision). A strong, unhooked file that would be waitlisted at Stanford or Harvard is competitive here, but in Regular Decision it is not a clear admit. The decision follows OVR, read with FIT, and is the same at all six undergraduate schools ('they are all equally competitive'). Regular Decision: Overall 1 or 2+ → Accept. Overall 2 → Accept with FIT 1, a 1 on Academic, Extracurricular or Personal, or a hook or need; otherwise Waitlist. Overall 2- → Waitlist if FIT is 2 or better (not 2-), otherwise Reject. Overall 3+ or worse → Reject. Early Decision adds about half a step: Overall 2 → Accept; Overall 2- → Accept with FIT 1, Defer with FIT 2 or 2+, otherwise Reject (Northwestern defers few); anything 3+ or worse → Reject. In Regular Decision a generic application makes Overall 2 a Waitlist and Overall 2- a Reject. Accept needs more than the absence of weaknesses: Northwestern admits 'only a small percentage of candidates who are positioned as standouts in their high school and community settings'.",
    decide: (c) => {
      if (c.le("OVR", "2+")) return c.A;
      if (c.round === "early") return c.le("OVR", "2") ? c.A : !c.le("OVR", "2-") ? c.R : c.one("FIT") ? c.A : c.le("FIT", "2") ? c.M : c.R;
      if (c.le("OVR", "2")) return (["FIT", "ACAD", "EC", "PERS"].some(c.one) || c.tip) && !c.generic ? c.A : c.M;
      return c.le("OVR", "2-") && c.le("FIT", "2") && !c.generic ? c.M : c.R;
    },
  },
  // "Northwestern requires all applicants to apply to one of the six undergraduate schools. There is no
  // strategic advantage to applying to any specific school, as we use the same admission review criteria for
  // all Northwestern undergraduate applicants" (academic-path page), so the schools carry no admitRate of their
  // own and no school-specific essay exists in 2026–27. Coursework: the "High School Courses" FAQ.
  undergradSchools: [
    { id: "weinberg", name: "the Weinberg College of Arts and Sciences",
      note: `Northwestern's largest school: the humanities, natural sciences, mathematics and social sciences; students may apply undecided and declare by the end of sophomore year. ${UNITS_16} Two Weinberg programs have their own, separate applications that are decided after admission and never affect it: the Integrated Science Program (expects four years of mathematics including calculus and four of science including chemistry and physics) and Mathematical Methods in the Social Sciences (a year of calculus; about 30 first-years a year). Read a student who lists either as a Weinberg applicant with that interest; do not decide the program.`,
      majors: WEINBERG_MAJORS,
      supplements: [] },
    { id: "mccormick", name: "the McCormick School of Engineering",
      note: "Engineering, computer science and applied mathematics; students may apply undecided within engineering. McCormick 'encourages strong preparation in mathematics and science': at least 3 years of laboratory science ('chemistry and physics preferred') and 3.5–4 years of mathematics ('calculus preferred, if available'; the minimum is two years of algebra, one of plane geometry and a semester of trigonometry), plus 5–6 further academic courses including foreign language, history and social sciences. Northwestern's review criteria are the same as for every other school; what differs is that the math and science preparation should be there.",
      majors: MCCORMICK_MAJORS,
      supplements: [] },
    { id: "medill", name: "the Medill School of Journalism, Media, Integrated Marketing Communications",
      note: `One undergraduate major, Journalism, taught by doing: reporting, writing and producing across media, with a Journalism Residency at a professional outlet. ${UNITS_16} Fit shows in sustained writing, reporting, editing or media work (a school paper, broadcast, a publication, independent projects) and curiosity about the world, not in a particular title.`,
      supplements: [] },
    { id: "communication", name: "the School of Communication",
      note: `Five departments spanning the 'arts and sciences of communication': Communication Studies, Human Communication Sciences (speech, language and hearing), Performance Studies, Radio/Television/Film, and Theatre (with Dance). Students apply directly to a major; there is no undecided option. ${UNITS_16} No audition is required for Theatre, Dance or Radio/Television/Film; Theatre applicants interested in the Music Theatre Certificate may send an optional portfolio.`,
      majors: COMMUNICATION_MAJORS,
      portfolios: [
        { majors: ["Theatre"], optional: true, label: "Music Theatre Supplemental Portfolio",
          note: "Theatre applicants who want to pursue the Music Theatre Certificate 'are encouraged to submit an optional Music Theatre Supplemental Portfolio' (a video personal statement, a video performance selection and optional supporting materials). It is for the certificate: Northwestern doesn't say it affects the admission decision, so treat a strong one as supporting evidence of talent and commitment and a missing one as nothing.",
          describe: "Your performance selection (songs, style), voice type and training, dance and acting experience, roles and productions" },
      ],
      supplements: [] },
    { id: "sesp", name: "the School of Education and Social Policy (SESP)",
      note: `A small school 'committed to helping people, places and institutions thrive': human development, learning sciences, learning and organizational change, social policy and secondary teaching; students may apply undecided. ${UNITS_16} Fit shows in sustained work with people, communities, schools or policy (teaching, tutoring, mentoring, service, organizing, research) and an interest in how people and organizations learn and change.`,
      majors: SESP_MAJORS,
      supplements: [] },
    { id: "bienen", name: "the Bienen School of Music",
      decisionGuide:
        "At Bienen the music faculty's review of the prescreening and audition (or the composition portfolio, or the Bachelor of Arts in Music materials) is a gate on top of the same academic review: no Accept unless the description shows preparation and achievement for a conservatory-level program in the chosen area; without that, the best outcome is Waitlist (Defer in Early Decision). With it, the guide applies unchanged. The audition itself can't be heard here, so say that the musical judgment rests on the student's description.",
      note: `'Conservatory-level musical training with the academic rigor of a top-tier research institution.' Students apply to a specific program: performance on an instrument or voice, jazz studies, composition, music education, musicology, music theory or music cognition. ${UNITS_16} Every Bienen applicant also completes the Bienen School Supplement (prescreening recordings where the program requires them, then an audition; a portfolio for composition; written materials for the Bachelor of Arts in Music), with a music résumé and a music teacher's letter. Admitted students are expected to stay in the music major for at least a year.`,
      majors: BIENEN_MAJORS,
      recommenderNote: "Bienen School of Music: a music teacher's recommendation is also required, submitted through the Bienen School Supplement.",
      portfolios: [
        { label: "Bienen School Supplement: prescreening and audition",
          note: "Every Bienen applicant must submit the Bienen School Supplement: prescreening recordings where the program requires them and then a live audition for performance programs, a portfolio of scores for composition, or written materials for the Bachelor of Arts in Music (Supplement due Oct 15 for Early Decision and Dec 1 for Regular Decision; auditions by Nov 23 or on Feb 5–14). The music faculty judge it; it can't be heard here, so the read rests on the description of the repertoire, training, teachers, ensembles and results.",
          describe: "Instrument or voice type (or composition/academic area), years of study and teachers, prescreening and audition repertoire, ensembles, competitions, festivals and results" },
      ],
      supplements: [] },
  ],
  // Northwestern's own words: the admission-decisions FAQ, the Fit Factor page, the requirements page and the
  // 2026–27 writing supplements.
  institutionalValues: [
    "'We can admit only a small percentage of candidates who are positioned as standouts in their high school and community settings via academic and extracurricular merits, character and demonstrated potential for impact'",
    "'The applicants whose sum of merits and vision for college signal they will make the most of the University's vast resources, thrive in our campus culture and enhance their communities at Northwestern and beyond'",
    "Academics in context: 'We are not simply looking for high grades; the strength of your academic program is also considered', and each school's competitiveness and course offerings are taken into account",
    "Fit: 'not about being perfect, but about how your strengths overlap with those of a college or university' — 'a story you tell us about how you see yourself thriving on campus'",
    "'A distinctively interdisciplinary culture': 'discovery and innovation thrive at the intersection of diverse ideas, perspectives, and academic interests' (students apply to one of six schools but study across them)",
    "Personal context: how the student's background (identity, school setting, community, household) has shaped how they would engage in Northwestern's community",
    "Involvement of any kind: 'There's no \"right answer\" to what kind of activities we like to see'",
  ],
  weightingNote:
    "At Northwestern the heaviest parts are read for a 'vision for college': what the student has done as a standout in their own setting, and a specific, believable picture of how they would use Northwestern and the school they chose. The required essay is about engaging in Northwestern's community, and the personal statement is optional.",
  personalStatementMaxWords: 650,
  // "…the Common/Coalition Application personal essay, which we no longer require" (requirements page).
  personalStatementOptional: true,
  // Northwestern 2026–27 First-Year Writing Supplements, verbatim (admissions.northwestern.edu/apply/requirements.html).
  // One required question (300 words or fewer); then "we encourage you to answer at least one and no more than
  // two" of five, in "fewer than 200 words per question". The optional note in each prompt is ours.
  supplements: [
    { id: "northwestern_background", kind: "short_essay", maxWords: 300,
      prompt: "We want to be sure we're considering your application in the context of your personal experiences: What aspects of your background (your identity, your school setting, your community, your household, etc.) have most shaped how you see yourself engaging in Northwestern's community, be it academically, extracurricularly, culturally, politically, socially, or otherwise?" },
    { id: "northwestern_rock", kind: "short_essay", maxWords: 199,
      prompt: `${OPTIONAL}Painting "The Rock" is a tradition at Northwestern that invites all forms of expression—students promote campus events or extracurricular groups, support social or activist causes, show their Wildcat spirit (what we call "Purple Pride"), celebrate their culture, and more. What would you paint on The Rock, and why?` },
    { id: "northwestern_idea", kind: "short_essay", maxWords: 199,
      prompt: `${OPTIONAL}Northwestern fosters a distinctively interdisciplinary culture. We believe discovery and innovation thrive at the intersection of diverse ideas, perspectives, and academic interests. Within this setting, if you could dream up an undergraduate class, research project, or creative effort (a start-up, a design prototype, a performance, etc.), what would it be? Who might be some ideal classmates or collaborators?` },
    { id: "northwestern_community", kind: "short_essay", maxWords: 199,
      prompt: `${OPTIONAL}Community and belonging matter at Northwestern. Tell us about one or more communities, networks, or student groups you see yourself connecting with on campus.` },
    { id: "northwestern_location", kind: "short_essay", maxWords: 199,
      prompt: `${OPTIONAL}Northwestern's location is special: on the shore of Lake Michigan, steps from downtown Evanston, just a few miles from Chicago. What aspects of our location are most compelling to you, and why?` },
    { id: "northwestern_perspectives", kind: "short_essay", maxWords: 199,
      prompt: `${OPTIONAL}Northwestern is a place where people with diverse backgrounds from all over the world can study, live, and talk with one another. This range of experiences and viewpoints immeasurably enriches learning. How might your individual background contribute to this diversity of perspectives in Northwestern's classrooms and around our campus?` },
  ],
  sources: [
    "https://www.enrollment.northwestern.edu/data/common-data-set.html", // CDS index
    "https://www.enrollment.northwestern.edu/data/2025-2026.pdf", // C1, C2, C7, C9, C21 (Fall 2025)
    "https://www.enrollment.northwestern.edu/data/2024-2025.pdf",
    "https://www.enrollment.northwestern.edu/data/2023-2024.pdf",
    "https://www.enrollment.northwestern.edu/data/2022-23.pdf",
    "https://admissions.northwestern.edu/docs/northwestern-early-decision-context-2025.pdf", // Class of 2030 ED letter: deferrals, denials
    "https://admissions.northwestern.edu/docs/northwestern-regular-decision-context-2026.pdf", // Class of 2030 RD letter
    "https://admissions.northwestern.edu/docs/summer_2026_counselor_update.pdf", // 2026–27 deadlines, test-optional
    "https://admissions.northwestern.edu/docs/winter_2026_counselor_update.pdf",
    "https://admissions.northwestern.edu/apply/requirements.html", // 2026–27 supplements, letters, interviews, Bienen/ISP/MMSS/Music Theatre
    "https://admissions.northwestern.edu/faqs/writing-supplements/", // personal essay optional; 0–2 optional questions
    "https://admissions.northwestern.edu/faqs/standardized-testing-policy/",
    "https://admissions.northwestern.edu/faqs/admission-decisions/", // "standouts…", "sum of merits and vision for college"
    "https://admissions.northwestern.edu/faqs/application-process/", // no unsolicited portfolios; no interviews
    "https://admissions.northwestern.edu/faqs/high-school-courses/", // course units; McCormick preparation
    "https://admissions.northwestern.edu/apply/advice/academic-path.html", // six schools "all equally competitive"; undecided
    "https://admissions.northwestern.edu/apply/advice/the-fit-factor.html",
    "https://admissions.northwestern.edu/academics/majors-minors/index.html",
    "https://admissions.northwestern.edu/academics/degree-options.html",
    "https://www.music.northwestern.edu/admission/undergraduate/application-timeline", // Bienen Supplement and audition dates
    "https://www.music.northwestern.edu/admission/undergraduate/auditions/programs",
    "https://www.music.northwestern.edu/academics/dual/music-liberal-arts", // dual degrees (not modelled)
    "https://www.isp.northwestern.edu/admissions/deadlines.html", // ISP decided after admission (not modelled)
    "https://www.mmss.northwestern.edu/admission/", // MMSS (not modelled)
    "https://dailynorthwestern.com/?p=245362", // HPME ended in 2020
    "https://www.registrar.northwestern.edu/registration-graduation/transfer-and-test-credit/interschool-transfer.html",
    "https://dailynorthwestern.com/2026/03/25/lateststories/northwestern-admit-rate-stays-around-7-for-class-of-2030/",
  ],
};
