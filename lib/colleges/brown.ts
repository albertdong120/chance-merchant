import type { CollegeConfig } from "./index";

// Concentrations (Brown's word for majors), scraped 11 Oct 2026 from the University Bulletin
// (bulletin.brown.edu/the-college/concentrations): 89 entries. "Undecided" is our addition. Brown has no minors.
// The application's "Brown Questions" ask for the applicant's "top choices of concentration"; the drop-down itself
// is only visible inside the Common App, so the count (3) is unverified. Verify each cycle.
const CONCENTRATIONS = [
  "Undecided",
  "Africana Studies", "American Studies", "Anthropology", "Applied Mathematics", "Applied Mathematics-Biology",
  "Applied Mathematics-Computer Science", "Applied Mathematics-Economics", "Archaeology and the Ancient World", "Architecture",
  "Astronomy", "Behavioral Decision Sciences", "Biochemistry & Molecular Biology", "Biology", "Biomedical Engineering", "Biophysics",
  "Chemical Engineering", "Chemical Physics", "Chemistry", "Classics", "Cognitive Neuroscience", "Cognitive Science",
  "Comparative Literature", "Computational Biology", "Computational Chemistry and Chemical Physics", "Computational Neuroscience",
  "Computer Engineering", "Computer Science", "Computer Science-Economics", "Contemplative Studies",
  "Critical Native American and Indigenous Studies", "Design Engineering", "Early Modern World", "Earth and Planetary Science",
  "Earth, Climate, and Biology", "East Asian Studies", "Economics", "Education Studies", "Egyptology and Assyriology",
  "Electrical Engineering", "Engineering", "Engineering and Physics", "English", "Environmental Engineering",
  "Environmental Sciences and Studies", "Ethnic Studies", "French and Francophone Studies", "Gender and Sexuality Studies",
  "Geochemistry and Environmental Chemistry", "Geophysics and Climate Physics", "German Studies", "Health & Human Biology",
  "Hispanic Literatures and Cultures", "History", "History of Art and Architecture", "Independent Concentration",
  "International and Public Affairs", "Italian Studies", "Judaic Studies", "Latin American and Caribbean Studies", "Linguistics",
  "Literary Arts", "Materials Engineering", "Mathematics", "Mathematics-Computer Science", "Mathematics-Economics",
  "Mechanical Engineering", "Medieval Cultures", "Middle East Studies", "Modern Culture and Media", "Music", "Neuroscience",
  "Philosophy", "Philosophy, Politics, and Economics", "Physics", "Physics and Philosophy", "Political Science",
  "Portuguese and Brazilian Studies", "Psychology", "Public Health", "Religious Studies", "Science, Technology, and Society",
  "Slavic Studies", "Social Analysis and Research", "Sociology", "South Asian Studies", "Statistics",
  "Theatre Arts and Performance Studies", "Urban Studies", "Visual Art",
];

// Brown's coursework guidance for every applicant (admission.brown.edu/ask/preparing-brown, 2026–27).
const COURSES =
  "'There are no specific course requirements for admission to Brown', but 'most successful applicants demonstrate preparation for university-level studies through a curriculum that is rigorous across academic disciplines': at least four academically rigorous courses a year, 'preferably five', with 4 years of English, 4 of mathematics ('continuing through calculus when possible, particularly for students interested in STEM'), 3–4 of science with two lab years ('particularly biology, physics, and chemistry when possible'), 3–4 of history and social studies and 3–4 of one world language. Brown 'would always prefer to see that a student has opted for the more rigorous approach' and has no preference between AP and IB.";

export const BROWN: CollegeConfig = {
  id: "brown",
  name: "Brown University",
  location: "Providence, RI",
  // Class of 2030 (Fall 2026), Brown's "Admission by the Numbers" page (as of Sept 2026): 47,944 applicants, 2,687
  // admitted (5.6%), 889 through Early Decision, 1,723 enrolled. On decision day (Brown Daily Herald): 890 of 5,406 in
  // ED (16.5%) and 1,674 of 42,531 in RD (3.94%), 5.35% together. Class of 2029 (CDS 2025–26): 2,710 of 42,774 (6.3%),
  // 1,719 enrolled, 295 admitted from the waitlist; decision day 2,418 of 42,765 (5.65%). See
  // research_notes/Brown admissions reader model/stats_and_values.md.
  admitRate: 0.056,
  admitRateNote:
    "Class of 2030: 2,687 admits from 47,944 applicants (≈5.6% after the waitlist; ≈5.35% on decision day: Early Decision 890 of 5,406, ≈16.5%; Regular Decision 1,674 of 42,531, ≈3.9%). Class of 2029: 2,710 of 42,774 (≈6.3%; ≈5.65% on decision day). Brown doesn't admit by concentration and publishes nothing by field.",
  earlyRoundName: "Early Decision",
  earlyAdmitRate: 0.165,
  // RD: Class of 2030. Waitlist offers are never published (CDS C2: "N/A"; only admits, 295 for Fall 2025), so the
  // waitlist is taken to be as large as the admitted group. ED: the admit share is the Class of 2030's; the deferred
  // share is the Class of 2029's (900 of 5,055 deferred, 3,120 denied: brown.edu/news, Dec 2024), since Brown
  // withheld the split for 2030. Hence both `estimated`.
  outcomeShares: { regular: { admit: 0.039, middle: 0.039, estimated: true }, early: { admit: 0.165, middle: 0.18, estimated: true } },
  roundPolicy: {
    early:
      "Brown's Early Decision is binding: an admitted student must enroll and withdraw every other application. ED admitted ≈16.5% for the Class of 2030 (890 of 5,406; ≈17.9% the year before) against ≈3.9% in Regular Decision, and fills about half the entering class. But Brown is unusually explicit that this is the pool and not a boost: 'Please do not assume that your admission chances are improved by applying under the Early Decision plan', and 'We admit Early Decision applicants only when we are confident that we would offer them admission as a Regular Decision applicant.' Its own 2024 review of admissions policy found that 'ED applicants have stronger academic records and are more likely to have one or more parents with an undergraduate degree from Brown', and the ED admits include the QuestBridge matches (about one in ten of them for the Class of 2029) and the recruited athletes. Brown also kept binding ED because without it it would lose strong students to other universities (it enrolls under two-thirds of those it admits). So treat ED as a tie-breaker at the margin and nothing more (our reading of those facts; it is less than the plus binding ED gets at Penn or Cornell): among files of equal strength that are admit-worthy, the commitment can settle it. Never raise the ACADEMIC rating for the round, and ED never lifts a file that isn't competitive. Brown denies most of the early applicants it doesn't admit (Class of 2029: about 18% of the pool deferred and 62% denied): 'we also turn down Early Decision applicants who, based on our experience, would not be competitive in our Regular Decision process.' Reject is the normal outcome for any file that isn't competitive; Defer is for a file that is 'well-qualified for study at Brown' and still undecided, to be 'considered anew among the Regular Decision applicants', not a soft reject. A denied ED applicant can't reapply in Regular Decision that year.",
    regular:
      "Regular Decision fills about half the class from almost nine-tenths of the applicants: ≈3.9% admitted for the Class of 2030 (1,674 of 42,531), ≈4.0% the year before, with deferred ED applicants reconsidered alongside. Applying RD is neither a plus nor a minus. Brown keeps an unranked waitlist, publishes no count of offers, and has admitted from about 120 to about 300 students from it in recent years: Waitlist is for admit-worthy files that lost out on room, not a soft reject, and not for files that aren't competitive.",
  },
  // CDS 2025–26 C9 (enrolled Class of 2029, the first test-required class; 77% sent an SAT, 28% an ACT): SAT
  // 1470/1520/1550 (EBRW 730/750/770, Math 730/770/790), ACT 33/35/35. Admitted Class of 2030 (Brown's page): SAT
  // 1470–1550, ACT 34–36.
  sat: { p25: 1470, p50: 1520, p75: 1550 },
  act: { p25: 33, p50: 35, p75: 35 },
  testPolicy:
    "SAT or ACT required (reinstated with the 2024–25 cycle after four test-optional years), superscored, self-reported scores accepted. Brown reads scores in context: 'Not determinative, but informative… Brown does not have minimum test scores required for admission, and a score that may be below our average test ranges should not deter a student from applying. Considering testing in context means that our understanding of a student's scores is based on multiple factors, including educational background, socioeconomic status, home and school community, and accessibility to well-equipped testing centers.' Its 2024 review gave the example of 'a student with scores that fall below the Brown median but which are at the very top of the range for their particular school', who 'may be a promising candidate for admission'.",
  testRequired: true,
  // read through the one school entry below (majorsFor); the same list
  majorChoices: 3,
  majors: CONCENTRATIONS,
  // admission.brown.edu/first-year/application-checklist and /school-forms
  requiredRecommenders: { counselor: 1, teacher: 2 },
  recommenderNote:
    "Brown requires a counselor recommendation and 'two letters of recommendation from teachers who have taught you in major academic subjects (science, social studies, mathematics, a world language or English)'. 'If you are considering a Bachelor of Science degree or the Program in Liberal Medical Education (PLME), at least one of your recommendations should come from a math or science teacher.' Brown reads the teachers' letters for 'your curiosity, problem-solving abilities, openness to different points of view, ability to express yourself orally and in writing, work ethic'. Extra letters are optional and not expected.",
  // "Visual art and music portfolios are reviewed for us by faculty members in our Visual Arts and Music
  // departments" (FAQ); for dance, theatre and performance studies "auditions and portfolios are neither required nor
  // reviewed" (Supplementary Materials). A research abstract or writing sample may be uploaded, with no review
  // process described, so no research supplement is offered here.
  acceptsArtsPortfolio: true,
  artsPortfolioKinds: ["music", "visual_art"],
  // Brown names exactly two family ties: "a parent who has graduated from Brown or who is currently employed by the
  // University" (FAQ); the 2024 committee defines a legacy as a parent with a Brown undergraduate degree.
  hookLabels: {
    legacy: "Parent graduated from Brown (undergraduate degree)",
    facultyStaffChild: "Parent currently works at Brown",
  },
  hookPolicy:
    "Recruited athletes (Ivy League, Division I: coaches 'may make a commitment to support a prospective student-athlete's application', and the Admission Office decides) are a strong hook. A parent who graduated from Brown or is employed there: Brown says it 'may be one consideration among many when reviewing equally strong candidates', and its 2024 review confirmed that both groups 'benefit from advantages in the admissions process' and left the practice in place (alumni relation is 'Considered' on the Common Data Set; legacies were 8% of the Class of 2027, employees' children 1–2%). Treat either as a modest plus between otherwise equal files, never decisive, and add nothing more for a legacy applying Early Decision. First-gen/low-income changes how every achievement should be read (first generation is 'Considered'; 19% of admitted students are first-generation; QuestBridge is a route in, not a separate preference). Geography is context, not a tip. Level of interest is 'Not Considered': 'the number of times you call, email or visit us will not have an impact on your admission decision', so nothing in the file should be read as interest or its absence. Brown has had no interviews since 2019–20; its optional video introduction isn't collected here, so nothing is missing there. Brown states 'there are no quotas of any kind' and that it does 'not admit students by academic interest': give no plus or minus for the intended concentration, for a STEM or humanities interest, or for anything else about who the student is. Sibling attendance is noted but not weighted.",
  // No Brown reader scale has been published or has surfaced. These scales are OUR reconstruction (Yale's shape plus a
  // fit rating) from the three things Brown says it evaluates ("academic profile, extracurricular pursuits and
  // potential fit"), the CDS C7 weights (rigor, rank, GPA, scores, essay, recommendations, talent and character Very
  // Important; activities Important) and Brown's own words on the Open Curriculum. Calibrated to ≈5.4% on decision
  // day, ≈3.9% RD, ≈16.5% ED with ≈18% deferred and ≈62% denied. See research_notes/…/rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Brown has never published its reader ratings. These scales, and how they map to a decision, are our reconstruction from what Brown says it looks for and its own admissions data, not Brown's guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 4,
        description: `Brown's 'academic profile'. 'The most important consideration in the admission process is your high school performance and preparedness': performance is the grades and 'how well you have mastered certain skills associated with learning'; preparedness is 'the depth and breadth of the academic learning you have undertaken', whether the student 'challenged yourself in advanced classes' and 'stretched yourself with outside-of-school educational opportunities'. Rigor, class rank, GPA and test scores are all 'Very Important' on Brown's Common Data Set. ${COURSES} 1 = rare (top of the pool): top of the class in the most demanding program available AND academic work that goes well beyond school, recognized or with results (olympiad-level results, research with results, original scholarship or writing); 2 = clears Brown's bar: at or near the top of the class in the most demanding program available, SAT ≈1500+ / ACT 34+ — typical of admits (nearly all enrolled students with a rank are in the top tenth; 2+ near the top of that range); 3 = below Brown's typical range: several B's in core subjects, less than the most demanding program available, or SAT ≈1420–1490 / ACT 31–33 — competitive only with strong context, a hook or a clear spike; 4 = readiness in question. Read scores in context, as Brown does: a score under the range that is at the very top of what the student's school produces is not a reason for a 3 by itself. The coursework should fit the intended concentration (calculus and the laboratory sciences for engineering, the physical sciences or a Bachelor of Science). A student isn't marked down for courses their school doesn't offer. The round never changes this rating.` },
      { id: "EC", label: "Extracurricular", max: 4,
        description: "Brown's 'extracurricular pursuits': activities, work, family responsibilities, research, creative work. Talent and ability are 'Very Important' and extracurricular activities 'Important' on Brown's Common Data Set; Brown asks for 'the achievements that make you feel particularly proud' and says 'a judiciously selected sampling may make a stronger impression than an exhaustive list'. 1 = distinctive: national-level achievement or real, demonstrable impact beyond the school, begun or driven by the student — rare; 2 = sustained commitment with leadership or clear impact at school or regional level, or substantial work or family responsibility — typical of admits (2+ for impact beyond the school); 3 = solid participation with few distinctive signals; 4 = little involvement (not a negative if work, family obligations or a long commute take the time — say so)." },
      { id: "PERS", label: "Personal", max: 4,
        description: "Character and personal qualities, 'Very Important' on Brown's Common Data Set. Brown's president names them: 'intellectual curiosity, creativity, and humility. A commitment to collaboration. An openness to new ideas and perspectives. A desire to make the world better. And it is resilience.' Brown's short essays (how growing up shaped the student, a class they would teach, what brings them joy) exist to show the person, and the teachers' letters are read for curiosity and 'openness to different points of view'. 1 = exceptional, specific evidence of these qualities across essays and activities — rare; 2 = clear, specific evidence — typical of admits; 3 = positive but generic or thin; 4 = real concerns. Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "FIT", label: "Open Curriculum fit", max: 4, fromEssays: true,
        description: "Brown's 'potential fit': 'your potential to thrive within the unique offerings of Brown University'. Brown has no core and no distribution requirements; 'as the architect of their own education, Brown students are responsible for their own intellectual and creative development', and it wants 'creative thinkers, intellectual risk-takers and entrepreneurial problem-solvers' who are 'exceptionally eager to learn'. The first Brown essay asks how the student will shape their approach to the Open Curriculum. Look for a student who already directs their own learning: questions pursued past what a class required, projects or courses sought out on their own, work that crosses fields, learning with and from other people. 1 = that pattern is unmistakable in the activities and the essays, and the Open Curriculum answer could only be this student's — rare; 2 = a clear, informed and positive case: real curiosity and a sensible plan for using the freedom — typical of admits; 3 = generic or prestige-driven: answers that could be sent to any selective college, 'freedom' praised with nothing the student would do with it, or a record that shows only what was assigned; 4 = a mismatch (a student who wants a set path and shows no appetite for choosing). Interest shown by visiting or contacting Brown is 'Not Considered' and never enters this rating. Without essays, rate from the activities and intended concentrations on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 4,
        description: "Our overall rating: the whole file weighed as Brown describes its review, 'individualized and contextual', 'what you have accomplished with the resources and opportunities available to you'. 1 = a standout admit in any round; 2+ = a strong admit case; 2 = admit-worthy and competitive — the decision turns on what is distinctive; 2- = strong but like many others in this pool; 3+ = a good file that isn't competitive here; 3 = clearly below; 4 = weak." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "Calibrate to Brown's pool. About 5.4% are admitted on decision day and about 5.6–6.3% after the waitlist; ≈3.9% in Regular Decision and ≈16.5% in binding Early Decision. That places it with Duke, Vanderbilt and Johns Hopkins: its Regular Decision round is as strict as Hopkins' and far stricter than Northwestern's or Cornell's. Its enrolled students' scores (middle 50% SAT 1470–1550) run a little under those schools' because Brown requires scores of everyone and reads them in context; the academic bar itself is as high (nearly every ranked student is in the top tenth). The decision follows OVR. Regular Decision: Overall 1 or 2+ → Accept. Overall 2 → Accept with a 1 on Academic, Extracurricular, Personal or Open Curriculum fit, or a hook; otherwise Waitlist. Overall 2- → Waitlist. Overall 3+ or worse → Reject. In Regular Decision a generic application makes Overall 2 a Waitlist and Overall 2- a Reject. Early Decision: Overall 1 or 2+ → Accept. Overall 2 → Accept with a 1 on one of those four ratings, a hook, or something that sets the file apart (this is all the round adds: the commitment settles it between equally strong files); otherwise Defer. Overall 2- → Defer if Academic is 2 or better, otherwise Reject. Overall 3+ or worse → Reject: Brown denies most early applicants it doesn't admit. Accept needs more than the absence of weaknesses: top grades and scores describe nearly every applicant here, and most of them are denied. What separates files at Brown is evidence of a student who directs their own learning and makes something of freedom, and a person others would want to learn beside.",
    decide: (c) => {
      if (c.le("OVR", "2+")) return c.A;
      const one = ["ACAD", "EC", "PERS", "FIT"].some(c.one);
      if (c.le("OVR", "2")) return c.round === "early" ? (one || c.tip || c.distinct ? c.A : c.M) : (one || c.tip) && !c.generic ? c.A : c.M;
      if (c.le("OVR", "2-")) return c.round === "early" ? (c.le("ACAD", "2") ? c.M : c.R) : c.generic ? c.R : c.M;
      return c.R;
    },
  },
  // Brown has one undergraduate college ("the College") and admits to it as a whole: "There are no quotas among
  // concentrations and we do not admit students by academic interest." It is a single entry here so that the two
  // programs decided at admission can be attached to it (`addOn`). Whether the application asks A.B. or Sc.B. is
  // only visible inside the Common App; Brown describes it as something a student is "considering", so it isn't a
  // choice here and changes nothing but the coursework read (ACAD) and the letter advice.
  placementLabel: "College or program",
  placementNote:
    "Brown admits every first-year student to one undergraduate college, the College, and not to a concentration or a degree: 'There are no quotas among concentrations and we do not admit students by academic interest.' The concentrations listed are current interests; read them only for whether the coursework and activities make sense with them. Two programs are chosen on the application and decided on top of admission to the College: the Program in Liberal Medical Education and the Brown|RISD Dual Degree.",
  undergradSchools: [
    { id: "college", name: "the College",
      note: `Brown's one undergraduate college, home of the Open Curriculum: no core, no distribution requirements, 80-plus concentrations, an A.B. or an Sc.B. ${COURSES} Brown hopes applicants 'will pursue a similarly broad base of knowledge prior to their arrival'.`,
      majors: CONCENTRATIONS,
      majorChoices: 3,
      supplements: [] },
  ],
  // admission.brown.edu/plme, plme.med.brown.edu (application process, FAQ), admission.brown.edu/brown-risd and
  // risd.brown.edu (apply, FAQ), read Oct 2026. Both are decided ON TOP of admission to the College and never lower
  // it, which is what `addOn` means. Counts: Brown's "Admission by the Numbers" page (Class of 2030). Admits are
  // not published for either program, so no rate is stated.
  programs: [
    { id: "plme", short: "PLME",
      name: "Program in Liberal Medical Education (PLME)",
      degrees: "an A.B. or Sc.B. from Brown, then the M.D. at the Warren Alpert Medical School (eight years, no MCAT)",
      size: "about 50 students enroll a year; 4,687 applied for the Class of 2030",
      alternateSchools: ["college"],
      addOn: {
        ifNotAdmitted:
          "A student admitted to Brown without the PLME enrolls in the College like any other student and can still prepare for medical school there; the PLME can't be entered later. In Early Decision that admission is binding all the same ('bound by the early decision agreement to attend the College regardless of non-acceptance into the PLME program'), and the student is considered for the PLME again in Regular Decision.",
      },
      note:
        "'The only combined baccalaureate-MD program in the Ivy League': a liberal education in any concentration, then Brown's medical school. A PLME applicant 'is, by definition, an applicant to Brown' on one application, and 'candidates considered admissible by the Office of College Admission are reviewed by the PLME Advisory Selection Board'; 'the number of PLME applicants will greatly exceed the places available'. 'No candidate for admission [is] denied solely on the basis of the degree program', so one not chosen for the PLME is still a candidate for the College. Brown publishes no selection criteria for the board and no course requirements ('successful applicants typically pursue a rigorous and well-balanced curriculum across core academic subjects'; one letter should come from a math or science teacher), and the PLME doesn't track interest or contact. So read it (our reading) from what its three essays ask: a reason for medicine that has been tested against the real thing (clinical exposure, caregiving, service, or research the student actually did), a reason for this eight-year liberal-education route in particular and not just an early guarantee, and a person beyond the pre-med record 'that you think will make you a great doctor' — in a file that is already among the strongest the College would admit. With about ninety applicants for every place, a strong pre-med file with nothing more is a no.",
      supplements: [
        { id: "brown_plme_medicine", kind: "short_essay", maxWords: 250, prompt: "Why medicine?" },
        { id: "brown_plme_why", kind: "short_essay", maxWords: 250, prompt: "Why PLME?" },
        { id: "brown_plme_doctor", kind: "short_essay", maxWords: 250, prompt: "Tell us something about yourself, beyond your interest in medicine, that you think will make you a great doctor." },
      ] },
    { id: "brdd", short: "Brown|RISD",
      name: "Brown|RISD Dual Degree",
      degrees: "an A.B. or Sc.B. from Brown and a B.F.A. from the Rhode Island School of Design (five years)",
      size: "a class of about 15 is sought; 856 applied and 20 enrolled for the Class of 2030",
      alternateSchools: ["college"],
      addOn: {
        ifNotAdmitted:
          "A student admitted to Brown without the Dual Degree enrolls in the College and can still take RISD courses by cross-registration; the program can't be entered later. Early Decision to Brown is binding whatever RISD and the Dual Degree committee decide ('you are obligated to attend Brown even if you are not admitted to the Brown|RISD Dual Degree Program').",
      },
      // "In mid-March of the application year, the Dual Degree Admission Committee will convene…" (risd.brown.edu)
      decidedInRegular: true,
      dependsOn:
        "The Dual Degree needs three yeses and this read covers one: Brown and RISD each decide on their own application ('only students who have been admitted to both Brown and RISD will be considered'), RISD with a portfolio that wasn't seen here, and then a joint committee chooses among those admitted to both. So this is only whether the Brown file supports the program, not an answer on it.",
      portfolio: {
        label: "RISD portfolio",
        note: "Every Dual Degree applicant sends a portfolio with the separate RISD application ('All applicants are required to submit a portfolio with their RISD application'); a Visual Art Supplement to Brown is 'encouraged, though not required'. RISD's faculty judge the work itself, which can't be seen here: only the student's description of it.",
        describe: "The portfolio you're sending RISD: the pieces (medium, scale, how they were made), what each shows, the ideas you keep returning to, and your training and practice",
      },
      note:
        "Five years, about half at each school, for 'students who wish to integrate studies in the liberal arts' with 'concentrated work in the fine arts'. The applicant applies to Brown and to RISD separately and sends both the same Dual Degree essay; 'each admission office will conduct a separate evaluation before joint consideration', and 'it is possible that a student could be admitted to RISD only, to Brown only, or to both Brown and RISD but not to the BRDD'. The essay asks how the student would 'integrate or synthesize content, approaches, and methods from these two distinct learning experiences' and contribute to a community committed 'to interdisciplinary work'. So it takes a file the College would admit on its own, a serious and sustained art or design practice, and a specific reason the two belong together for this student — two strong halves with a bridge between them, not an artist who also has good grades or a scholar who also draws. Not available with the PLME.",
      supplements: [
        { id: "brown_brdd", kind: "short_essay", maxWords: 650,
          prompt: "The Brown | RISD Dual Degree Program draws on the complementary strengths of Brown University and Rhode Island School of Design (RISD) to provide students with the opportunity to explore and engage with diverse spheres of academic and creative inquiry. Considering your understanding of the academic programs at Brown and RISD, describe how and why the specific blend of RISD's experimental, immersive art and design program and Brown's wide-ranging courses and curricula could constitute an optimal undergraduate education for you. Reflect on how you might integrate or synthesize content, approaches, and methods from these two distinct learning experiences. Additionally, how might you contribute to the Dual Degree community and its commitment to interdisciplinary work? (650 word limit)" },
      ] },
  ],
  // Brown's own words: the 2026–27 Open Curriculum prompt (President Paxson's 2025 Convocation Address), the Open
  // Curriculum page, the Preparing for Brown and Admission Process FAQs, and the dean's statements on the admitted
  // classes of 2029 and 2030. No tip follows from any of them: fit with the Open Curriculum is the FIT rating itself.
  institutionalValues: [
    "'There is something distinctive about Brown students. It is a blend of intellectual curiosity, creativity, and humility. A commitment to collaboration. An openness to new ideas and perspectives. A desire to make the world better. And it is resilience: the ability to recover and thrive after experiencing difficulties.'",
    "The Open Curriculum: no core and no distribution requirements — 'as the architect of their own education, Brown students are responsible for their own intellectual and creative development', which 'asks much of students'",
    "'Creative thinkers, intellectual risk-takers and entrepreneurial problem-solvers'; students 'exceptionally eager to learn and willing to accept academic challenges' who explore broadly as well as deeply",
    "'The most important consideration in the admission process is your high school performance and preparedness' — the grades, and 'how well you have mastered certain skills associated with learning': 'curiosity, problem-solving abilities, openness to different points of view, ability to express yourself orally and in writing, work ethic'",
    "'Individualized and contextual admission': 'what you have accomplished with the resources and opportunities available to you', and 'your potential to thrive within the unique offerings of Brown University'",
    "Collaboration and community: admitted students show 'a commitment to collaboration, the self-motivation to be architects of their own education and a desire to solve problems and make a difference in the world', and 'a deep interest in listening to and learning from one another'",
    "'Intelligent, highly motivated students from all walks of life… who represent different academic and extracurricular interests, and who bring a spectrum of ideologies to Brown' — 'there are no quotas of any kind'",
  ],
  weightingNote:
    "At Brown nearly every applicant has the record, so what separates files is whether the student already acts like the 'architect of their own education' the Open Curriculum needs — curiosity followed on their own initiative, across fields and with other people — and the person the essays show; the first Brown essay asks about exactly this.",
  personalStatementMaxWords: 650,
  // 2026–27, verbatim from admission.brown.edu/apply/how-apply ("Four essays are required for all first-year and
  // transfer applicants"). Brown's limits are 150–250 and 100–150 words; we record the maximum. The Open Curriculum
  // prompt is new wording this cycle. PLME's three essays and the Brown|RISD essay are on the programs above.
  supplements: [
    { id: "brown_open_curriculum", kind: "short_essay", maxWords: 250,
      prompt: "\"There is something distinctive about Brown students. It is a blend of intellectual curiosity, creativity, and humility. A commitment to collaboration. An openness to new ideas and perspectives. A desire to make the world better. And it is resilience: the ability to recover and thrive after experiencing difficulties.\" From President Christina Paxson's 2025 Convocation Address. How will you use these characteristics or others to shape your approach to the Open Curriculum? (150-250 words)" },
    { id: "brown_growing_up", kind: "short_essay", maxWords: 250,
      prompt: "Students entering Brown often find that making their home on College Hill naturally invites reflection on where they came from. Share how an aspect of your growing up has inspired or challenged you, and what unique contributions this might allow you to make to the Brown community. (150-250 words)" },
    { id: "brown_teach", kind: "short_essay", maxWords: 150,
      prompt: "If you could teach a class on any one thing, whether academic or otherwise, what would it be? (100-150 words)" },
    { id: "brown_joy", kind: "short_essay", maxWords: 150,
      prompt: "Brown students care deeply about their work and the world around them. Students find contentment, satisfaction, and meaning in daily interactions and major discoveries. Whether big or small, mundane or spectacular, tell us about something that brings you joy. (100-150 words)" },
  ],
  sources: [
    "https://admission.brown.edu/explore/brown-admission-numbers", // Class of 2030: applicants, admits, enrolled, PLME and Brown|RISD counts, score bands
    "https://oir.brown.edu/institutional-data/common-data-set", // a Tableau dashboard, not a PDF:
    "https://tableau.brown.edu/t/PublicContent/views/CommonDataSet/C-Admissions", // CDS 2025–26 section C (append .pdf to export): C1 by gender, C2, C5, C7, C9, C10, C21
    "https://www.brown.edu/news/2024-12-13/early-decision", // Class of 2029 ED: 907 admitted, 900 deferred, 3,120 denied, 90 QuestBridge
    "https://www.browndailyherald.com/article/2025/12/as-campus-works-to-heal-brown-admits-165-of-early-decision-applicants-to-class-of-2030",
    "https://www.browndailyherald.com/article/2026/03/brown-admits-5-35-of-applicants-to-class-of-2030",
    "https://www.browndailyherald.com/article/2025/03/brown-admits-565-of-applicants-to-class-of-2029",
    "https://www.browndailyherald.com/article/2023/10/test-scores-early-decision-legacy-a-deep-dive-into-the-class-of-2027s-applications", // first-year poll: who applies ED
    "https://www.browndailyherald.com/article/2023/03/brown-has-largest-acceptance-rate-gap-between-men-women-in-ivy-league", // gender: not encoded, see the research notes
    "https://www.browndailyherald.com/article/2016/11/brown-consistently-admits-male-applicants-at-higher-rate",
    "https://president.brown.edu/executive-summary-committee-on-admissions-policies", // 2024 review of ED, testing and family connections (PDF)
    "https://admission.brown.edu/apply/how-apply", // 2026–27 essays, PLME and Brown|RISD essays, testing in context
    "https://admission.brown.edu/first-year/early-decision",
    "https://admission.brown.edu/ask/early-decision", // "only when we are confident that we would offer them admission as a Regular Decision applicant"; deferral
    "https://admission.brown.edu/ask/admission-process", // what Brown looks for, legacy and employees, interest, interviews, no quotas
    "https://admission.brown.edu/ask/preparing-brown", // coursework
    "https://admission.brown.edu/ask/athletics",
    "https://admission.brown.edu/ask/special-programs", // PLME and Brown|RISD under Early Decision
    "https://admission.brown.edu/ask/supplementary-materials", // who reviews art and music portfolios
    "https://admission.brown.edu/first-year/supplementary-materials",
    "https://admission.brown.edu/first-year/standardized-tests",
    "https://admission.brown.edu/first-year/application-checklist", // letters; Sc.B. and PLME math/science letter
    "https://admission.brown.edu/first-year/selecting-degree-programs-academic-fields", // no quotas among concentrations
    "https://admission.brown.edu/first-year/video-introduction", // optional, not collected
    "https://www.brown.edu/academics/undergraduate/open-curriculum",
    "https://bulletin.brown.edu/the-college/concentrations/", // concentrations
    "https://admission.brown.edu/plme",
    "https://plme.med.brown.edu/admission-aid/application-process", // PLME Advisory Selection Board; still a College candidate; ED binding
    "https://plme.med.brown.edu/plme-faq", // no fixed course requirements; interest not tracked
    "https://admission.brown.edu/brown-risd",
    "https://risd.brown.edu/admissions/apply", // separate evaluations, mid-March committee, class of 15, possible outcomes
    "https://risd.brown.edu/admissions/frequently-asked-questions", // RISD portfolio required; Brown's Visual Art Supplement encouraged
  ],
};
