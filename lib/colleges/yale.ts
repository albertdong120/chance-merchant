import type { CollegeConfig } from "./index";

export const YALE: CollegeConfig = {
  id: "yale",
  name: "Yale University",
  location: "New Haven, CT",
  // Class of 2030 (news.yale.edu, Mar 2026): 2,328 admits from 54,919 applicants, incl. 779
  // SCEA and 118 QuestBridge Match. Class of 2029: 2,308 of 50,227 (4.6%).
  admitRate: 0.042,
  admitRateNote:
    "Class of 2030: 2,328 admits from 54,919 applicants (≈4.2%), the second-largest pool in Yale's history. Class of 2029: 2,308 of 50,227 (≈4.6%).",
  earlyRoundName: "Single-Choice Early Action",
  // Class of 2030 SCEA: 779 of 7,140 (10.9%); 18% deferred, 70% denied (Yale Daily News, Dec 2025).
  earlyAdmitRate: 0.109,
  // SCEA: Class of 2030 (779 of 7,140 admitted, ≈18% deferred). RD: 1,549 of ≈47,800; the waitlist figure
  // (≈1,000–1,200 offered) is secondary, hence estimated.
  outcomeShares: { regular: { admit: 0.032, middle: 0.02, estimated: true }, early: { admit: 0.109, middle: 0.18 } },
  roundPolicy: {
    early:
      "Yale's Single-Choice Early Action is non-binding but restrictive, and Yale says it does not give an advantage to applicants who apply early: the criteria are the same in every round. Give NO boost for applying early. The higher SCEA admit rate (≈11% vs ≈4% overall) comes from a stronger, more self-selected and more hooked pool. Unlike Harvard and MIT, Yale denies most early applicants it doesn't admit (Class of 2030: ≈70% denied, ≈18% deferred), and a denied SCEA applicant can't be reconsidered in Regular Decision. Reject is the normal outcome for any file that isn't competitive at Yale; use Defer only for a genuinely competitive file that is still undecided — where senior-year grades or seeing the full pool would settle it — not as a soft reject.",
    regular:
      "Regular Decision is Yale's main round (≈4% admitted overall), where deferred SCEA applicants are reconsidered with the full pool. Applying RD is neither a plus nor a minus. Yale offers roughly 1,000+ waitlist spots and in many years admits few or none from it: Waitlist is for admit-worthy files that were strong in committee but lost out on room, not a soft reject.",
  },
  // CDS 2025–26 (enrolled Class of 2029, test-flexible year; ≈90% sent SAT/ACT). The p50 is an
  // outside estimate — the CDS gives only quartiles.
  sat: { p25: 1470, p50: 1540, p75: 1560 },
  act: { p25: 33, p50: 34, p75: 35 },
  testPolicy:
    "SAT or ACT required again from the 2026–27 cycle (Class of 2031), restoring the pre-2020 policy; AP and IB scores no longer satisfy the requirement (they may still be sent). Yale says SAT/ACT scores are strong predictors of Yale academic performance, and the overwhelming majority of its students scored in the top 5% of test takers. Scores are read in context and are 'Considered', not 'Very Important', on the Common Data Set.",
  testRequired: true,
  // "As of this moment, what academic areas seem to fit your interests or goals most comfortably?"
  // Up to three, unranked; students declare at the end of sophomore year.
  majorChoices: 3,
  requiredRecommenders: { counselor: 1, teacher: 2 },
  recommenderNote:
    "Yale asks for two teacher letters and a counselor letter. Choose teachers who know you well, ideally from core academic subjects in junior or senior year: Yale reads teacher letters for your curiosity, energy, relationships in the classroom and impact on the class.",
  acceptsArtsPortfolio: true, // arts supplement via Yale's Arts Portfolio Submission Tool; "most successful applicants submit only the required materials"
  artsPortfolioKinds: ["music", "visual_art", "film", "dance", "creative_writing"], // admissions.yale.edu/supplementary
  extraPortfolios: ["research"], // STEM Research Supplement (paper, abstract or poster), read by a dedicated science/engineering team
  hookPolicy:
    "Recruited athletes (Ivy League, Division I) are a strong hook. Legacy and faculty/staff ties are a moderate plus: alumni relation is 'Considered' on Yale's Common Data Set (≈11% of the Class of 2027 were legacies) — not decisive for an otherwise uncompetitive file. First-gen/low-income changes how every achievement should be read (first generation is 'Considered'; ≈19% of the Class of 2030 are first-gen and ≈23% Pell-eligible). Demonstrated interest is NOT considered. Sibling attendance is noted but not weighted. Interviews are evaluative but offered only to a limited number of applicants; we don't see them, and a missing interview is never held against the student.",
  // Yale has never published its reader scales. These are OUR reconstruction: an academic and a
  // personal axis (the shape consultants describe, unverified), Yale's CDS factor weights
  // (extracurriculars, talent and character all Very Important) and its two guiding questions.
  // Calibrated to ≈4.2% admitted, SCEA ≈70% denied / ≈18% deferred, waitlist ≈0.
  // See research_notes/Yale admissions reader model/.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Yale doesn't publish its reader scales. These ratings are our reconstruction from Yale admissions officers' public statements and Yale's published data, not Yale's own card.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 4,
        description: "Who is likely to make the most of Yale's resources, academically. Yale calls academic strength 'the single most important factor' and the transcript 'the single most important document' — but 'necessary, but not sufficient'. Weigh consistent excellence across all four years in the most rigorous courses available, in context; test scores confirm readiness. 1 = rare: at the very top of a demanding program AND academic work recognized beyond school (substantive research with results, national/international olympiad-level results, original scholarship) — the student would push a Yale seminar; 2 = top grades in the most rigorous program available, SAT ≈1500+ / ACT 34+, with real intellectual engagement — typical of admits; 3 = ready for Yale with gaps: some B's, less than the most rigorous program, or SAT ≈1420–1490 / ACT 32–33; 4 = readiness in question: uneven grades or scores well below Yale's range (Yale says a score near the 50th percentile of all test takers raises serious concerns). The intended academic areas should fit the coursework: a chemistry interest without the available AP Chemistry, or a writing-heavy area with weak reading/writing scores, is a mild concern. Read access in context: a student isn't marked down for courses their school doesn't offer." },
      { id: "EC", label: "Extracurricular & talent", max: 4,
        description: "Activities, talent and impact (all 'Very Important' at Yale), including work and family responsibilities. Yale: some admits show 'exceptional ability in a particular endeavor'. 1 = rare: among the very best in the country or internationally in their field (national champion, nationally recognized artist or writer, research or a built project experts recognize at the top level); 2 = national-level recognition, or major leadership with impact well beyond the school — typical of strong admits; 3 = school or regional leader, solid sustained involvement; 4 = little or no involvement (not a negative if work, family obligations or a long commute take the time — say so)." },
      { id: "PERS", label: "Personal & community", max: 4,
        description: "Who will contribute most significantly to the Yale community — character ('Very Important') and what this person would bring to a residential college, a seminar table and New Haven. From the essays, short takes, activities and likely letters. Reflective, kind and generous students count as much as outgoing ones. 1 = exceptional character or a singular capacity to lead, inspire or care for others — very rare; 2 = strong, specific evidence of contribution, maturity and genuine voice (≈ admits); 3+ = clearly positive, but like many strong applicants; 3 = generally positive, few specific signals; 4 = concerns. Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 4,
        description: "Holistic rating — how this file would fare before Yale's five-person admissions committee (admissions officers, Yale College deans and faculty). Yale says most applicants are qualified, and admits usually stand out because a lot of little things, added up, tip the scale. 1 = a clear admit: exceptional on Yale's two questions — always admitted; 2 = a strong case in committee (2+ is usually admitted, 2 about half the time, 2- usually not); 3 = highly qualified and like most of the pool (3+ = a strong case but like many others — rarely admitted); 4 = not competitive at Yale." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "The decision follows OVR (Overall). Overall 1 or 2+ → Accept. Overall 2 → Accept if one profile rating (Academic, Extracurricular, Personal) is a 1 or there is a hook or need: a recruited athlete; first-gen/low-income with standout achievement; or a substantive STEM/engineering file — real research or building with results, fitting the coursework — of the kind Yale actively recruits (YES Scholars, the STEM Research Supplement). Otherwise Waitlist (RD) / Defer (SCEA). Overall 2- → Waitlist (RD) / Defer (SCEA). Overall 3+ or worse → Reject in both rounds: Yale denies about 70% of early applicants outright, so Defer is for competitive files only. In Regular Decision a generic application makes Overall 2 a Waitlist and Overall 2- a Reject. Listing an engineering or STEM area is NOT a need by itself; only substantive work is. Accept is scarce (≈4% of applicants); most excellent, fully qualified files are not admitted, and no single number decides a file.",
    decide: (c) => {
      if (c.le("OVR", "2+")) return c.A;
      if (c.le("OVR", "2")) return (["ACAD", "EC", "PERS"].some(c.one) || c.tip) && !c.generic ? c.A : c.M;
      if (c.le("OVR", "2-")) return c.generic ? c.R : c.M;
      return c.R;
    },
  },
  // Majors as listed on admissions.yale.edu/majors (≈80 programs). Verify each cycle.
  majors: [
    "Undecided",
    "African Studies",
    "American Studies",
    "Anthropology",
    "Applied Mathematics",
    "Applied Physics",
    "Archaeological Studies",
    "Architecture",
    "Art",
    "Astronomy",
    "Astrophysics",
    "Biomedical Engineering",
    "Black Studies",
    "Chemical Engineering",
    "Chemistry",
    "Classical Civilization",
    "Classics",
    "Cognitive Science",
    "Comparative Literature",
    "Computer Science",
    "Computer Science and Economics",
    "Computer Science and Mathematics",
    "Computer Science and Psychology",
    "Computing and Linguistics",
    "Computing and the Arts",
    "Earth and Planetary Sciences",
    "East Asian Languages and Literatures",
    "East Asian Studies",
    "Ecology and Evolutionary Biology",
    "Economics",
    "Economics and Mathematics",
    "Electrical Engineering",
    "Electrical Engineering and Computer Science",
    "English",
    "Environmental Engineering",
    "Environmental Studies",
    "Ethics, Politics, and Economics",
    "Ethnicity, Race, and Migration",
    "Film and Media Studies",
    "French",
    "German Studies",
    "Global Affairs",
    "Greek, Ancient and Modern",
    "History",
    "History of Art",
    "History of Science, Medicine, and Public Health",
    "Humanities",
    "Italian Studies",
    "Jewish Studies",
    "Latin American Studies",
    "Linguistics",
    "Mathematics",
    "Mathematics and Philosophy",
    "Mathematics and Physics",
    "Mechanical Engineering",
    "Modern Middle East Studies",
    "Molecular Biophysics and Biochemistry",
    "Molecular, Cellular, and Developmental Biology",
    "Music",
    "Near Eastern Languages and Civilizations",
    "Neuroscience",
    "Philosophy",
    "Physics",
    "Physics and Geosciences",
    "Physics and Philosophy",
    "Political Science",
    "Portuguese",
    "Psychology",
    "Religious Studies",
    "Russian",
    "Russian, East European, and Eurasian Studies",
    "Sociology",
    "South Asian Studies",
    "Spanish",
    "Special Divisional Major",
    "Statistics and Data Science",
    "Theater, Dance, and Performance Studies",
    "Urban Studies",
    "Women's, Gender, and Sexuality Studies",
  ],
  // "What Yale Looks For" (admissions.yale.edu/what-yale-looks-for), the admissions podcast, and
  // Yale's STEM recruiting (YES Scholars likely letters, STEM Research Supplement), condensed.
  institutionalValues: [
    "Yale's two guiding questions: who is likely to make the most of Yale's resources, and who will contribute most significantly to the Yale community",
    "Academic strength first — the transcript is the single most important document; consistent excellence in the most rigorous courses available, in context. Necessary, but not sufficient",
    "Intellectual curiosity and excitement — ideas pursued beyond requirements; faculty on committee respond to applicants who ask questions and pose new ideas",
    "Character and contribution to a residential-college community; a genuine voice that sounds like the writer",
    "Exceptional ability in a particular endeavor, academic, artistic, athletic or otherwise",
    "Science and engineering: Yale actively recruits students with significant STEM research or engineering work (YES Scholars, a dedicated STEM-supplement reader team); about half of recent classes list a STEM interest. Substantive work counts — a listed major alone does not",
  ],
  weightingNote:
    "Yale's two questions run through all three: who will make the most of Yale's resources and who will contribute most to its community. Academics are the gate; among the many qualified files, a lot of little things added up tip the scale.",
  personalStatementMaxWords: 650,
  // Yale dropped "Why Yale" for 2026–27: the answers "didn't tell us anything new or interesting about the applicant",
  // and "connecting the dots between you and Yale is more our job than it is your job"
  // (admissions.yale.edu/posts/2026-08-17-application-update-2026-2027).
  noWhyUsEssay: true,
  // 2026–27 Yale questions (Common App / Coalition), verbatim. Short takes are limited to
  // 200 characters (≈35 words); our form counts words. The 400-word essay is one of three
  // options — listed together in one prompt.
  supplements: [
    { id: "yale_topic", kind: "short_essay", maxWords: 200, prompt: "Tell us about a topic or idea that excites you and is related to one or more academic areas you selected above. Why are you drawn to it?" },
    { id: "yale_take_course", kind: "short_answer", maxWords: 35, prompt: "If you could teach any college course, write a book, or create an original piece of art of any kind, what would it be? (200 characters)" },
    { id: "yale_take_grow", kind: "short_answer", maxWords: 35, prompt: "What is one aspect of yourself that you hope to grow or develop during college? (200 characters)" },
    { id: "yale_take_else", kind: "short_answer", maxWords: 35, prompt: "What is something about you that is not included anywhere else in your application? (200 characters)" },
    { id: "yale_essay", kind: "short_essay", maxWords: 400, prompt: "Choose ONE and say which: (1) Reflect on a time you discussed an issue important to you with someone holding an opposing view. Why did you find the experience meaningful? (2) Reflect on your membership in a community to which you feel connected. Why is this community meaningful to you? You may define community however you like. (3) Reflect on an element of your personal experience that you feel will enrich your college. How has it shaped you?" },
  ],
  sources: [
    "https://news.yale.edu/2026/03/26/yale-admits-2328-applicants-class-2030",
    "https://news.yale.edu/2026/09/02/yale-college-welcomes-new-first-year-transfer-and-adult-students",
    "https://yaledailynews.com/articles/yale-accepts-10-9-percent-of-early-action-applicants",
    "https://admissions.yale.edu/single-choice-early-action",
    "https://news.yale.edu/2026/05/27/undergraduate-admissions-updates-testing-policy",
    "https://admissions.yale.edu/what-yale-looks-for",
    "https://admissions.yale.edu/posts/2026-09-01-what-yale-looks-for-part-1-academic-strength",
    "https://admissions.yale.edu/posts/episode-1-reading-transcript",
    "https://admissions.yale.edu/posts/episode-49",
    "https://admissions.yale.edu/supplementary",
    "https://admissions.yale.edu/majors",
    "https://oir.yale.edu/common-data-set", // CDS 2025–26 (C7 factors, C9 tests)
    "https://yaledailynews.com/blog/2025/02/06/admissions-office-rolls-out-likely-letters-to-prospective-students", // YES Scholars
    "https://yaledailynews.com/blog/2023/02/17/new-stem-recruitment-program-seeks-to-increase-yield-of-stem-matriculates",
    "https://www.koppelmangroup.com/blog/2026/7/5/how-to-write-the-yale-supplement-2026-2027",
    "https://gradpilot.com/news/yale-supplemental-essays-2026-2027",
  ],
};
