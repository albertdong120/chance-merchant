import type { CollegeConfig } from "./index";

export const STANFORD: CollegeConfig = {
  id: "stanford",
  name: "Stanford University",
  location: "Stanford, CA",
  admitRate: 0.038,
  admitRateNote: "Class of 2029: 2,302 admits from 60,646 applicants (≈3.8%).",
  earlyRoundName: "Restrictive Early Action",
  // Not published since ~2018; outside estimates put REA at ~7–10% vs ~3–4% RD,
  // a gap driven by who applies early (hooks, self-selection), not easier standards.
  earlyAdmitRate: null,
  // RD: CDS 2025–26, Class of 2029: 2,302 of 60,646 admitted; waitlist 669 offered (573 accepted, 57 admitted), read
  // from secondary summaries of the CDS. REA: last published splits are old (Class of 2020: 745 admitted and 701
  // deferred of 7,822; Class of 2017: 725 and 572 of 6,103), hence estimated.
  outcomeShares: { regular: { admit: 0.038, middle: 0.011 }, early: { admit: 0.095, middle: 0.09, estimated: true } },
  roundPolicy: {
    early:
      "Stanford's REA is non-binding, and Stanford says it holds early applicants to the same standard as Regular Decision — a student admitted early would be admitted in RD too. Give NO boost for applying early. The early pool is, if anything, stronger (more self-selected top applicants and more hooked applicants), so don't relax the bar. Stanford defers few REA applicants and rejects most non-admits outright: use Defer only for a genuinely competitive file that is still undecided — where senior-year grades or seeing the full pool would settle it — not as a soft reject.",
    regular:
      "Regular Decision is Stanford's largest and most competitive round (roughly 3–4% admitted). Applying RD is neither a plus nor a minus. Waitlist is for files that are admit-worthy and strong in committee but lost out on room — not a soft reject.",
  },
  sat: { p25: 1520, p50: 1550, p75: 1570 },
  act: { p25: 34, p50: 35, p75: 36 },
  testPolicy: "SAT or ACT required starting with the Class of 2030 (fall 2026 entry).",
  testRequired: true,
  majorChoices: 3,
  requiredRecommenders: { counselor: 1, teacher: 2 },
  acceptsArtsPortfolio: true, // optional arts portfolio via SlideRoom
  artsPortfolioKinds: ["music", "visual_art", "dance", "theater"], // art practice, dance, music or theater; one area only
  // Rating labels follow the commonly cited Stanford reader-card scales. The
  // value anchors below are ours. The bar for Accept is set high on purpose: a strong
  // overall rating (Eval 2−) without a hook is a waitlist, not an admit.
  readerRubric: {
    ratings: [
      { id: "TEST", label: "SAT / ACT", max: 6, deterministic: true,
        description: "Computed in code. 1 = SAT 1530+ / ACT 35+; 2 = 1490–1520 / 34; 3 = 1440–1480 / 33; 4 = 1380–1430 / 31–32; 5 = 1300–1370 / 28–30; 6 = below." },
      { id: "HSR", label: "High school record & rigor", max: 6,
        description: "Grades and course rigor relative to what the school offers. 1 = rare: an academic record far beyond the school (e.g. extensive college or post-AP coursework at the top of a nationally elite school); 2 = flawless grades with most-demanding rigor PLUS something extra (an academically elite school, or substantial coursework past the school's ceiling); 3 = flawless or near-flawless grades with most-demanding rigor — the typical competitive Stanford applicant; 4 = strong but some B's, or less than most-demanding rigor; 5 = uneven; 6 = weak for Stanford." },
      { id: "IV", label: "Intellectual vitality", max: 5,
        description: "Genuine curiosity and pursuit of ideas beyond requirements (research, self-study, original work). 1 = rare, a handful per reader's pile: original work recognized by experts at the top level; 2 = clearly strong, with real original work or research; 3 = solid; 4 = little evidence; 5 = none." },
      { id: "CSP", label: "Character & self-presentation", max: 5, secondary: true,
        description: "Who they are as a person: integrity, maturity, kindness, community — mostly from essays, activities and recs. 1 = exceptional; 3 = good; 5 = concerns." },
      { id: "DC", label: "Depth of commitment", max: 5, secondary: true,
        description: "Sustained, escalating involvement in a few things over years. 1 = deep multi-year spike with real results; 3 = some depth; 5 = scattered." },
      { id: "EC", label: "Extracurriculars", max: 4,
        description: "Impact and level of activities and honors. 1 = truly exceptional, among the very best in the country or internationally in the field (e.g. top winner of the premier national competition, impact recognized far beyond the student's region) — rare; 2 = national-level honors or recognition, or major regional impact — typical of strong admits, and held by many denied applicants too; 3 = a leader with school, regional or state-level results, however many of them — the usual rating for a strong applicant; 4 = participation." },
      { id: "SPIV", label: "Self-presentation of intellectual vitality", max: 4, secondary: true,
        description: "How well the essays/short answers convey their intellectual life. 1 = vivid and specific; 2 = good; 3 = generic; 4 = absent or weak (essays not yet written don't count as absent). Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "Eval", label: "Overall evaluation", max: 4,
        description: "Holistic reader verdict. 1 = a clear admit, among the very best files read; 2 = in real contention: one of the few files a committee would argue over (the reader is leaning in) — together with the 1s, only about 1 file in 20; 3 = strong and fully qualified but like many others in the pool (the reader is leaning out) — the usual rating for an excellent applicant, and a denial; 4 = not competitive." },
    ],
    // Stanford REA can defer; RD can waitlist.
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "The decision follows Eval. Eval 1+ or better → Accept. Eval 2− → Accept with a hook or need, otherwise Waitlist (Regular Decision) / Defer (REA). Eval 2 → Waitlist / Defer. Eval 2+ or worse → Reject; Eval 3 is where most excellent, fully qualified applicants land. In Regular Decision a generic application makes Eval 2− a Waitlist and Eval 2 a Reject. Most ratings for competitive applicants are 2s and 3s; 1s are rare and must be earned outright.",
    decide: (c) => {
      if (c.le("Eval", "1+")) return c.A;
      if (c.le("Eval", "2-")) return c.tip && !c.generic ? c.A : c.M;
      if (c.le("Eval", "2")) return c.generic ? c.R : c.M;
      return c.R;
    },
  },
  // Stanford's application asks for academic interests, not a major ("you apply to the university as a
  // whole"), and its drop-down is only visible inside the Common App. So this is every undergraduate
  // field on Stanford's own list (majors.stanford.edu, read Oct 2026; each program page states the
  // degrees offered): first the degree-granting majors, then the fields offered only as a minor, which
  // applicants do pick (Creative Writing). Left out: coterm- and honors-only programs, and Mathematical
  // and Computational Science (closed to new majors in 2022; now Data Science). Re-read each cycle.
  majors: [
    "Undecided",
    "Aeronautics and Astronautics",
    "African and African American Studies",
    "American Studies",
    "Anthropology",
    "Archaeology",
    "Art History",
    "Art Practice",
    "Asian American Studies",
    "Atmosphere/Energy",
    "Bioengineering",
    "Biology",
    "Biomechanical Engineering",
    "Biomedical Computation",
    "Chemical Engineering",
    "Chemistry",
    "Chicana/o-Latina/o Studies",
    "China Studies",
    "Civil Engineering",
    "Classics",
    "Communication",
    "Comparative Literature",
    "Comparative Studies in Race and Ethnicity",
    "Computer Science",
    "Data Science",
    "Data Science and Social Systems",
    "Data Science for Artistic and Cultural Analysis",
    "Design",
    "Earth and Planetary Sciences",
    "Earth Systems",
    "East Asian Studies",
    "Economics",
    "Electrical Engineering",
    "Energy Science and Engineering",
    "Engineering Physics",
    "English",
    "Environmental Systems Engineering",
    "Feminist, Gender, and Sexuality Studies",
    "Film and Media Studies",
    "French",
    "Geophysics",
    "German Studies",
    "History",
    "Human Biology",
    "Iberian and Latin American Cultures",
    "International Relations",
    "Italian",
    "Japanese",
    "Jewish Studies",
    "Korean",
    "Linguistics",
    "Management Science and Engineering",
    "Materials Science and Engineering",
    "Mathematics",
    "Mechanical Engineering",
    "Music",
    "Native American Studies",
    "Philosophy",
    "Philosophy and Religious Studies",
    "Physics",
    "Political Science",
    "Psychology",
    "Public Policy",
    "Religious Studies",
    "Science, Technology, and Society",
    "Slavic Languages and Literatures",
    "Sociology",
    "Spanish",
    "Sustainable Architecture + Engineering",
    "Symbolic Systems",
    "Theater and Performance Studies",
    "Urban Studies",
    "Individually Designed Major",
    // minor only
    "African Studies",
    "Creative Writing",
    "Dance",
    "Digital Humanities",
    "Education",
    "Environmental Justice",
    "Ethics and Technology",
    "Ethics in Society",
    "European Studies",
    "Global Studies",
    "Human Rights",
    "Iranian Studies",
    "Islamic Studies",
    "Latin American Studies",
    "Medieval Studies",
    "Middle Eastern Language, Literature and Culture",
    "Modern Languages",
    "Portuguese",
    "South Asian Studies",
    "Statistics",
    "Sustainability",
    "Translation Studies",
  ],
  // Checked Oct 2026: no evidence of a field or gender-by-field tip (e.g. humanities, or women in
  // STEM). Stanford admits to the university, not a major, and publishes no admit data by major.
  // Its humanities push (2010–12: letters and brochures to humanities-minded students, ~10–18% of
  // applicants humanities-first) was recruitment, not a selection preference. Don't add one
  // without a source.
  institutionalValues: [
    "Intellectual vitality — curiosity and love of learning beyond grades",
    "Academic excellence in the context of available opportunities",
    "Extracurricular depth and impact, not just breadth",
    "Personal context, character, and contribution to a residential community",
    "Authentic, specific voice in writing",
  ],
  weightingNote: "Intellectual vitality runs through all three.",
  personalStatementMaxWords: 650,
  supplements: [
    { id: "sa_challenge", kind: "short_answer", maxWords: 50, prompt: "What is the most significant challenge that society faces today?" },
    { id: "sa_summers", kind: "short_answer", maxWords: 50, prompt: "How did you spend your last two summers?" },
    { id: "sa_history", kind: "short_answer", maxWords: 50, prompt: "What historical moment or event do you wish you could have witnessed?" },
    { id: "sa_extracurricular", kind: "short_answer", maxWords: 50, prompt: "Briefly elaborate on one of your extracurricular activities, a job you hold, or responsibilities you have for your family." },
    { id: "sa_five_things", kind: "short_answer", maxWords: 50, prompt: "List five things that are important to you." },
    { id: "se_learning", kind: "short_essay", maxWords: 250, prompt: "The Stanford community is deeply curious and driven to learn in and out of the classroom. Reflect on an idea or experience that makes you genuinely excited about learning." },
    { id: "se_roommate", kind: "short_essay", maxWords: 250, prompt: "Virtually all of Stanford's undergraduates live on campus. Write a note to your future roommate that reveals something about you or that will help your roommate — and us — get to know you better." },
    { id: "se_contribution", kind: "short_essay", maxWords: 250, prompt: "Please describe what aspects of your life experiences, interests, and character would help you make a distinctive contribution as an undergraduate to Stanford University." },
  ],
  // none of the prompts asks "why this school", so the fit reader never marks a file down for not saying
  noWhyUsEssay: true,
  sources: [
    "https://majors.stanford.edu/majors", // majors and minors list
    "https://admission.stanford.edu/apply/first-year/apply.html", // Stanford Questions, "prospective majors and career interests"
    "https://empowerly.com/blog/stanford-acceptance-rate-class-2029",
    "https://www.selectiveadmissions.com/blog-posts/stanford-supplemental-essay-prompts-2025-2026",
    "https://stanforddaily.com/?p=1044136", // admissions: no early advantage, same standard
    "https://www.koppelmangroup.com/blog/2026/6/4/restrictive-early-action-strategy-for-stanford-2026-2027",
    "https://www.selectiveadmissions.com/blog-posts/stanford-acceptance-rate-early-action-vs-regular-decision",
    "https://stanforddaily.com/2025/08/06/stanford-to-continue-legacy-admissions-reinstate-standardized-test-requirements/",
  ],
};
