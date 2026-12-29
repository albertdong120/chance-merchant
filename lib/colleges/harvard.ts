import type { CollegeConfig } from "./index";

export const HARVARD: CollegeConfig = {
  id: "harvard",
  name: "Harvard University",
  location: "Cambridge, MA",
  admitRate: 0.042,
  admitRateNote:
    "Class of 2029: 2,003 admits from 47,893 applicants (≈4.2%). Harvard now publishes figures once a year after federal reporting; Class of 2030 not yet released.",
  earlyRoundName: "Restrictive Early Action",
  // Class of 2028 (last published): 692 of 7,921 (8.74%); ~83% deferred, ~8% rejected.
  earlyAdmitRate: 0.0874,
  // REA: Class of 2028 (692 admitted, ≈83% deferred, ≈8% rejected). RD: Harvard doesn't publish waitlist offers,
  // so the waitlist is taken to be as large as the admitted group.
  outcomeShares: { regular: { admit: 0.042, middle: 0.042, estimated: true }, early: { admit: 0.087, middle: 0.83 } },
  roundPolicy: {
    early:
      "Harvard's REA is non-binding, and Harvard says applying early gives no advantage: an applicant's result would likely be the same in either round. The higher early admit rate (≈8–9% vs ≈4% overall) comes from a stronger, more self-selected and more hooked pool. Give NO boost for applying early. Unlike most schools, Harvard defers the large majority of early applicants it doesn't admit (Class of 2028: ≈83% deferred, ≈8% rejected) so it can reread them against the full pool in RD. Defer is the normal outcome for any plausible file that isn't an admit now; Reject is only for files that are clearly not competitive at Harvard.",
    regular:
      "Regular Decision is Harvard's main round (≈4% admitted overall), where deferred early applicants are also reread. Applying RD is neither a plus nor a minus. The waitlist is unranked and few come off it (75 admitted from it for the Class of 2029): Waitlist is for admit-worthy files that lost out on room, not a soft reject.",
  },
  // Class of 2029 enrolled (first class with tests required again): SAT EBRW 720–770, Math 730–790;
  // Harvard doesn't publish a composite, so these composites are estimates. ACT 33–35.
  sat: { p25: 1490, p50: 1540, p75: 1570 },
  act: { p25: 33, p50: 34, p75: 35 },
  testPolicy:
    "SAT or ACT required (since the Class of 2029). AP, IB or national exams are accepted instead only when the SAT/ACT isn't accessible. No score cutoffs.",
  testRequired: true,
  majorChoices: 3, // "First / Second / Third Choice" fields of study; Harvard doesn't admit to programs
  requiredRecommenders: { counselor: 1, teacher: 2 }, // two teachers from different academic subjects
  acceptsArtsPortfolio: true, // optional supplementary materials via SlideRoom — "neither expected nor required"
  // Scales and value wording follow Harvard's "Reading Procedures – Class of 2023"
  // (SFFA v. Harvard trial exhibit), condensed. Calibration figures are from the
  // trial record (Classes of 2014–2019, Judge Burroughs' 2019 opinion and the
  // Arcidiacono/Card reports). The record covers 5/6 "special circumstance" codes
  // for extracurricular/athletic; we fold those into the description instead of
  // scoring them, since 5 would read as "worst" here. Post-2023 procedures aren't public.
  readerRubric: {
    modifiers: "plus-stronger",
    ratings: [
      { id: "ACAD", label: "Academic", max: 5,
        description: "Grades, scores, rigor in the school's context, academic prizes and any academic work. 1 = summa potential, a potential major academic contributor: a genuine scholar with near-perfect scores and grades plus unusual creativity and evidence of original scholarship, often substantiated by faculty or mentors; possible national/international academic recognition — rare (under 1% of applicants); 2 = magna potential: top grades and SAT ≈1500+ (mid-700s per section) or ACT 33+; possible local, regional or national academic recognition — common (≈40% of applicants, ≈90% of admits); 3 = cum laude potential: excellent grades, SAT ≈1300–1490 (mid-600s to low-700s per section) or ACT 29–32; 4 = adequate: respectable grades, SAT ≈1200–1300 or ACT 26–29; 5 = marginal. The score anchors bend: a strong program or real strength in one field can lift low-700s per section to a 2-." },
      { id: "EC", label: "Extracurricular", max: 4,
        description: "Activities, community, employment and family commitments. 1 = unusual strength: truly unusual achievement, possible national-level achievement or professional experience; a potential major contributor at Harvard — rare (under 1% of applicants). National-level honors alone usually make a 2+, not a 1; 2 = strong contribution in one or more areas (class president, newspaper editor, concertmaster, significant involvement outside school), possible local or regional recognition, accomplishments with impact beyond the classroom — ≈24% of applicants, ≈75% of admits. Significant term-time work or family responsibilities alongside other involvement count here; 3 = solid participation without special distinction (a particularly extensive, substantive 3+ can be upgraded to 2-); 4 = little or no participation (not a negative if work, family obligations or a long commute take the time — say so)." },
      { id: "ATH", label: "Athletic", max: 4, secondary: true,
        description: "From activities listed as sports. 1 = unusually strong prospect for Harvard varsity, possibly recruited, or national/international/Olympic-level individual achievement; 2 = strong, long-standing (3–4 years) school or travel-team contribution, captain, possible state/regional recognition; 3 = active participation, some leadership or local/conference recognition; 4 = little or no participation — this is NOT a negative and doesn't count against the file." },
      { id: "PERS", label: "Personal", max: 4,
        description: "What effect this person would have on others at Harvard and beyond — the dining hall conversation, study groups, society after graduation — from essays, activities, what they've done for others and what recommenders would likely say. Qualities not synonymous with extroversion count equally: reflective, insightful or dedicated applicants rate higher. 1 = truly outstanding character: enormous courage against seemingly insurmountable obstacles, a singular ability to lead or inspire, extraordinary compassion — exceptionally rare (a handful a year); 2 = very strong: strong leadership, maturity beyond their years, uncommon genuineness, selflessness or humility, strong resilience — ≈20% of applicants, ≈75–85% of admits; 3+ = above average: leadership, commitment, good judgment, positive citizenship, camaraderie with peers; 3 = generally positive, perhaps somewhat neutral; 4 = questionable or worrisome. Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 5,
        description: "The reader's holistic rating. 1 = tops for admission: exceptional, a clear admit with very strong objective and subjective support — always admitted; 2 = very strong credentials but not an inevitable admit — only ≈4–5% of unhooked applicants get a 2 or better, and historically ≈60–80% of them were admitted; 3 = solid contender with good credentials and support (3+ = a strong case but like many others — a likely reject; most excellent applicants land here); 3- = somewhat neutral, respectable; 4 = neutral, generally respectable credentials; 5 = credentials below those of other candidates." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "The decision follows OVR (Overall). Overall 1 or 2+ → Accept. Overall 2 → Accept if something sets the file apart beyond strong numbers; otherwise Waitlist (RD) / Defer (REA). Overall 2- → Waitlist (RD) / Defer (REA); Accept only with a hook or need. Overall 3+ → in RD Reject, or Waitlist if one profile rating (Academic, Extracurricular, Personal, Athletic) is a 1; Defer in REA. Overall 3 → Reject in RD; Defer in REA. Overall 3- or worse → Reject in both rounds (applicants at 3- or worse were admitted under 0.03% of the time). In Regular Decision a generic application turns each conditional Accept above into a Waitlist and the Overall 3+ Waitlist into a Reject. Profile 2s are common — about 40% of applicants have Academic 1–2 — but Overall 2 is scarce: give it only to files that would stand out among Harvard's admits, typically with two or more profile ratings of 1–2 (≈70% of applicants with three or four such ratings were admitted).",
    decide: (c) => {
      if (c.le("OVR", "2+")) return c.A;
      if (c.le("OVR", "2")) return c.distinct && !c.generic ? c.A : c.M;
      if (c.le("OVR", "2-")) return c.tip && !c.generic ? c.A : c.M;
      if (c.round === "early") return c.le("OVR", "3") ? c.M : c.R;
      return c.le("OVR", "3+") && ["ACAD", "EC", "PERS", "ATH"].some(c.one) && !c.generic ? c.M : c.R;
    },
  },
  // Fields of study as listed on Harvard's 2026–27 supplement (50 concentrations), plus
  // Special Concentration. "Human Biology, Behavior, and Evolution" was "Human Evolutionary
  // Biology" until July 2025. Verify each cycle against the supplement PDF.
  majors: [
    "Undecided",
    "African and African American Studies",
    "Anthropology",
    "Applied Mathematics",
    "Art, Film, and Visual Studies",
    "Astrophysics",
    "Biomedical Engineering",
    "Chemical and Physical Biology",
    "Chemistry",
    "Chemistry and Physics",
    "Classics",
    "Comparative Literature",
    "Computer Science",
    "Earth and Planetary Sciences",
    "East Asian Studies",
    "Economics",
    "Electrical Engineering",
    "Energy, Climate, and the Environment",
    "Engineering Sciences",
    "English",
    "Environmental Science and Engineering",
    "Environmental Science and Public Policy",
    "Folklore and Mythology",
    "Germanic Languages and Literatures",
    "Government",
    "History",
    "History and Literature",
    "History and Science",
    "History of Art and Architecture",
    "Human Biology, Behavior, and Evolution",
    "Human Developmental and Regenerative Biology",
    "Integrative Biology",
    "Linguistics",
    "Mathematics",
    "Mechanical Engineering",
    "Molecular and Cellular Biology",
    "Music",
    "Near Eastern Languages and Civilizations",
    "Neuroscience",
    "Philosophy",
    "Physics",
    "Psychology",
    "Religion, Comparative Study of",
    "Romance Languages and Literatures",
    "Slavic Languages and Literatures",
    "Social Studies",
    "Sociology",
    "South Asian Studies",
    "Statistics",
    "Theater, Dance, and Media",
    "Women, Gender, and Sexuality, Studies of",
    "Special Concentration",
  ],
  institutionalValues: [
    "Growth and potential — achievement in the context of the opportunities the student had ('talent is everywhere, but opportunity and access are not')",
    "Interests and activities — caring deeply about something, intellectual, extracurricular or personal, and pursuing it with real impact",
    "Personal character — maturity, integrity, leadership, self-confidence, humor, energy, concern for others, grace under pressure; reflective and dedicated students count as much as outgoing ones",
    "Contribution to the Harvard community — a diversity of perspectives and experiences; what this person would bring to the dining hall, study groups and society after graduation",
    "Academic excellence and intellectual curiosity, with no score cutoffs",
  ],
  weightingNote:
    "Character runs through all three: Harvard rates personal qualities on their own scale and weighs them as heavily as academics and activities — what effect this person would have on others at Harvard and beyond.",
  personalStatementMaxWords: 650,
  // 2026–27 Harvard Questions (Fall 2027 entry), verbatim. Five required, 150 words max;
  // Harvard says each "can be answered in about 100 words". No optional essay.
  supplements: [
    { id: "harvard_contribute", kind: "short_essay", maxWords: 150, prompt: "Harvard has long recognized the importance of enrolling a student body with a diversity of perspectives and experiences. How will the life experiences that shaped who you are today enable you to contribute to Harvard?" },
    { id: "harvard_disagree", kind: "short_essay", maxWords: 150, prompt: "Describe a time when you strongly disagreed with someone about an idea or issue. How did you communicate or engage with this person? What did you learn from this experience?" },
    { id: "harvard_activities", kind: "short_essay", maxWords: 150, prompt: "Briefly describe any of your extracurricular activities, employment experience, travel, or family responsibilities that have shaped who you are." },
    { id: "harvard_future", kind: "short_essay", maxWords: 150, prompt: "How do you hope to use your Harvard education in the future?" },
    { id: "harvard_roommates", kind: "short_essay", maxWords: 150, prompt: "Top 3 things your roommates might like to know about you." },
  ],
  // none of the prompts asks "why this school", so the fit reader never marks a file down for not saying
  noWhyUsEssay: true,
  sources: [
    "https://college.harvard.edu/sites/default/files/2026-08/Harvard_FY_supplement_2026-2027.pdf",
    "https://college.harvard.edu/admissions/apply/application-requirements",
    "https://college.harvard.edu/admissions/admissions-statistics",
    "https://media.thecrimson.com/pdf/2018/10/29/1333554.pdf", // Reading Procedures – Class of 2023 (trial exhibit)
    "https://storage.courtlistener.com/recap/gov.uscourts.mad.165519/gov.uscourts.mad.165519.672.0.pdf", // Burroughs opinion, 2019
    "https://studentsforfairadmissions.org/wp-content/uploads/2019/09/legacyathlete.pdf",
    "https://studentsforfairadmissions.org/wp-content/uploads/2018/06/Doc-415-1-Arcidiacono-Expert-Report.pdf",
    "https://www.thecrimson.com/article/2025/4/2/heb-concentration-name-change",
  ],
};
