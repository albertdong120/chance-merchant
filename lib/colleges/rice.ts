import type { CollegeConfig } from "./index";

// Majors by school: Rice's 2026–27 General Announcements, every "Bachelor of … Degree with a Major in …" grouped by the
// school that owns the department (ga.rice.edu/programs-study/departments-programs, Oct 2026), with concentrations and
// BA/BS variants merged. The application asks for "up to three specific academic areas of interest (majors, minors,
// pre-professional tracks)"; we couldn't see the Common App drop-down, so minors and tracks are left out and whether
// "Undecided" is offered is unverified (students declare a major by the second semester of sophomore year, so it is safe).
const BUSINESS_MAJORS = ["Undecided", "Business"];
const ENGINEERING_MAJORS = [
  "Undecided",
  "Artificial Intelligence", "Bioengineering", "Chemical Engineering", "Civil Engineering", "Computational and Applied Mathematics",
  "Computer Science", "Electrical and Computer Engineering", "Environmental Engineering", "Materials Science and NanoEngineering",
  "Mechanical Engineering", "Operations Research", "Statistics",
];
const HUMANITIES_MAJORS = [
  "Undecided",
  "Ancient Mediterranean Civilizations", "Art", "Art History", "Asian Studies", "Classical Studies", "English", "European Studies",
  "French Studies", "German Studies", "History", "Latin American and Latinx Studies", "Media Studies",
  "Medieval and Early Modern Studies", "Philosophy", "Religion", "Spanish and Portuguese", "Study of Women, Gender, and Sexuality",
];
const NATURAL_SCIENCES_MAJORS = [
  "Undecided",
  "Astronomy", "Astrophysics", "Biosciences", "Chemical Physics", "Chemistry", "Earth, Environmental and Planetary Sciences",
  "Environmental Science", "Mathematics", "Neuroscience", "Physics", "Public Health Sciences", "Sports Medicine and Exercise Physiology",
];
const SOCIAL_SCIENCES_MAJORS = [
  "Undecided",
  "Anthropology", "Cognitive Sciences", "Economics", "Global Affairs", "Linguistics", "Managerial Economics and Organizational Sciences",
  "Mathematical Economic Analysis", "Political Science", "Psychology", "Social Policy Analysis", "Sociology", "Sport Analytics",
  "Sport Management",
];
// The BA in Architecture leads into the BArch; the catalog's non-professional BA in Architectural Studies isn't an entry major.
const ARCHITECTURE_MAJORS = ["Architecture"];
// The catalog's BMus majors and the BA in Music. Which of them take first-year applicants isn't stated on the pages we could read.
const MUSIC_MAJORS = [
  "Bassoon Performance", "Cello Performance", "Clarinet Performance", "Composition", "Double Bass Performance", "Flute Performance",
  "Harp Performance", "Horn Performance", "Music (BA)", "Music History", "Music Theory", "Oboe Performance", "Orchestral Conducting",
  "Organ Performance", "Percussion Performance", "Piano Performance", "Trombone Performance", "Trumpet Performance", "Tuba Performance",
  "Viola Performance", "Violin Performance", "Vocal Performance",
];

// Rice's stated minimum for every applicant (first-year applicants page, "Course Requirements").
const UNITS_16 =
  "Rice's minimum preparation for every applicant is 16 units: 4 of English, 2 of social studies, 3 of mathematics, 2 of laboratory science, 2 of one foreign language and 3 more; it 'seeks students who demonstrate intellectual vitality through their course selection and their grade performance'.";
const STEM_MINIMUM =
  "Rice: 'At a minimum, the natural science and engineering divisions require trigonometry or precalculus, and both chemistry and physics. Students may substitute a second year of chemistry or biology for physics.' That is a floor, not the level of the pool: admitted students have usually taken the most advanced mathematics and science their school offers.";

// What both Early Decision rounds share. See research_notes/Rice admissions reader model/stats_and_values.md §1 and §4.
const ED_SHARED =
  "Rice has two binding Early Decision rounds (ED I, due Nov 1; ED II, due Jan 4): 'a binding decision plan designed for students who have selected Rice as their first choice', and an admitted student must withdraw every other application. Asked whether chances are better in Early Decision, Rice answers 'Not necessarily.' Half the class enrolls through ED (629 of 1,263 for the Class of 2029, including about 100 QuestBridge matches), but the rates are far closer to Regular Decision's than at other binding-ED universities: ED I admitted 13.2% and ED II 6% for the Class of 2029, against about 7% in Regular Decision. Never raise the ACADEMIC rating for the round, and ED never lifts a file that isn't competitive. There are three outcomes: admit, defer ('Deferred applicants are considered with the Regular Decision pool', released from the commitment) and deny (final for the year: 'Denied applicants will not be considered with Regular Decision pool'). Rice publishes no count of deferred or denied applicants, so neither is the default: Defer a file that is competitive and well matched but not an admit now, Reject one that isn't competitive (that split is our rule, not Rice's).";

export const RICE: CollegeConfig = {
  id: "rice",
  name: "Rice University",
  location: "Houston, TX",
  // Class of 2030: 2,984 of 38,603 as of the March 25 RD release (Rice Thresher, 8 Apr 2026, from the VP for enrollment).
  // Class of 2029 (CDS 2025–26 C1): 2,948 of 36,791 (8.0%), 1,263 enrolled; Class of 2028: 2,597 of 32,473 (8.0%).
  // Update from the CDS 2026–27 (posted ≈Aug–Oct 2027).
  admitRate: 0.077,
  admitRateNote:
    "Class of 2030: 2,984 admits from 38,603 applications (≈7.7%). Class of 2029: 2,948 of 36,791 (≈8.0%), of whom 1,263 enrolled (yield ≈43%, the lowest of the universities we model); Early Decision 647 of 5,748 (≈11.3%, both rounds and QuestBridge matches), Regular Decision ≈7% by subtraction. Rice publishes nothing by school of study.",
  earlyRoundName: "Early Decision",
  // CDS 2025–26 C21: 647 of 5,748, both rounds together (it evidently includes ≈100 QuestBridge matches).
  earlyAdmitRate: 0.113,
  // RD, Class of 2029, derived from the CDS: (2,948 − 647 ED − 66 waitlist) of (36,791 − 5,748) = 2,235 of 31,043 admitted;
  // 3,196 offered the waitlist (C2), of whom 66 were admitted. No early entry: Rice publishes no deferred/denied split.
  outcomeShares: { regular: { admit: 0.072, middle: 0.103 } },
  earlyRounds: [
    { id: "ed1", name: "Early Decision I", admitRate: 0.132,
      policy:
        "This is Early Decision I. It admitted 13.2% for the Class of 2029, under twice the Regular Decision rate (at Vanderbilt, Penn, Duke and Northwestern the early rate is three to four times the regular one), and recruited Division I athletes are concentrated here, so the unhooked rate is lower still. Treat ED I as a small plus at the margin only, well under the half step that binding ED earns at those universities: a file that is admit-worthy and clearly matched to Rice and its school of study, and would be a Waitlist in Regular Decision for want of anything distinctive, can be admitted. The size is our reading of the two rates; Rice states none." },
    { id: "ed2", name: "Early Decision II", admitRate: 0.06,
      policy:
        "This is Early Decision II, added for the Class of 2029, when it admitted 6% of 2,513 applicants: below the Regular Decision rate, after about a third of the class had been admitted in ED I and through QuestBridge. Give NO plus for the round: read the file exactly as in Regular Decision, with Defer in place of Waitlist." },
  ],
  roundPolicy: {
    early: ED_SHARED,
    regular:
      "Regular Decision admits about 7% (Class of 2029: about 2,235 of 31,000 before the waitlist, by subtraction from Rice's Common Data Set; Rice publishes no figure), for the half of the class not filled in Early Decision, with deferred ED applicants reconsidered alongside. Applying RD is neither a plus nor a minus. This is a higher regular rate than at any of the ≈4–5% universities and close to Cornell's and Northwestern's, because Rice's yield is low (≈43%) and its Early Decision rate modest, so read it as you would theirs. The waitlist is larger than the admitted group (3,196 offers, about a tenth of the pool) and few come off it (66 for the Class of 2029, 122 the year before; 'from zero students to around 150'); it is not ranked. So Waitlist is the usual outcome for an admit-worthy file with nothing that sets it apart, not a soft reject for files that aren't competitive.",
  },
  // CDS 2025–26 C9 (Fall 2025 enrolled): SAT 1510/1540/1560 (EBRW 740–770, Math 760–800), ACT 34/35/36.
  // 59% sent the SAT and 24% the ACT, so the ranges are submitters only.
  sat: { p25: 1510, p50: 1540, p75: 1560 },
  act: { p25: 34, p50: 35, p75: 36 },
  testPolicy:
    "SAT or ACT recommended, not required: 'Rice recommends that degree-seeking first-year and transfer applicants submit SAT or ACT test scores if available. Students who are unable or prefer not to submit test scores will still be given full consideration in the admission review selection process.' A submitted score is read ('one factor of many'; Rice's Common Data Set rates scores Very Important) and superscored; once sent it can't be withdrawn. The published ranges come from the students who sent one (59% an SAT, 24% an ACT).",
  testRequired: false,
  // Majors are asked per school of study (see undergradSchools / majorsFor); this top-level list is Humanities and Arts'.
  majorChoices: 3,
  majors: HUMANITIES_MAJORS,
  // "Candidates must submit letters of recommendation from their counselor and two teachers."
  requiredRecommenders: { counselor: 1, teacher: 2 },
  recommenderNote:
    "Rice requires a counselor letter and two teacher letters. Both teachers 'should be from teachers of core academic subjects, and ideally one recommendation would relate to the applicant's intended area of study'; Rice prefers teachers who taught you for a full course. Supplemental letters are allowed but 'not required or expected'.",
  // The only optional arts material Rice describes is the Department of Art portfolio (Humanities and Arts), so the
  // optional portfolio is switched on for that school only; Architecture's and Music's are required (portfolios).
  acceptsArtsPortfolio: false,
  artsPortfolioKinds: ["visual_art"],
  hookLabels: { legacy: "Alumni relative at Rice (legacy)", recruitedAthlete: "Recruited athlete (Division I, American Conference)" },
  hookPolicy:
    "Recruited athletes: Rice has 15 NCAA Division I teams in the American Conference; Rice publishes nothing on how recruits are read, so treat it as at other Division I universities, a strong hook (our reading). Alumni relation is 'Considered' on Rice's Common Data Set and its president has called legacy 'a very minor factor in our admissions': at most a small tip between two otherwise equal files, never a reason to admit, in any round. Rice publishes nothing on children of faculty or staff: note it, don't weight it. First generation is 'Considered', and first-gen/low-income changes how every achievement should be read (Rice is need-blind for domestic applicants and evaluates each student 'within the context of their school and personal environment'). Geography and state residency are 'Considered', but Texans are not admitted at a higher rate than other domestic applicants: where the student lives is context, not a tip. Level of interest is 'Considered': read it from what the supplement says about Rice ('do your research, be genuine and share what specific aspects of Rice excite you') and from a binding ED application; campus visits, events and the optional interview are not collected here, so their absence is never held against the student (Rice: 'our inability to match you with an interviewer will not impact your admission decision'). No field of study, and no group within a field, gets a tip. Sibling attendance is noted but not weighted.",
  // Rice has never published reader scales and none has surfaced elsewhere. The four ratings follow its own description
  // of Committee-Based Evaluation (one officer on the academic components, one on the personal components, both
  // assessing alignment to the academic areas chosen and knowledge of Rice); the 1–4 scales, anchors and decision
  // mapping are OUR reconstruction (Vanderbilt's shape), calibrated to ≈7.7% overall, ≈7% RD with a waitlist of ≈10% of
  // the pool, ED I 13.2% and ED II 6%. See research_notes/Rice admissions reader model/rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Rice has never published its reader scales. These four ratings follow its description of how two admission officers read each file (one the academic components, one the personal components, both looking at fit with the chosen areas of study and knowledge of Rice); the scales, their anchors and how they map to a decision are our reconstruction from Rice's statements and admissions data, not Rice's guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 4,
        description: "The academic officer's read: 'transcripts, school profiles and letters of recommendation', i.e. rigor, grades, standing in the class and test scores if sent, in the context of the school. Rigor, class rank and GPA are 'Very Important' on Rice's Common Data Set, and Rice is 'careful not to emphasize any single academic metric'. Scores are recommended, not required, and a file without one gets 'full consideration': never mark a file down for having no score; read rigor and grades instead. 1 = rare (top of the pool): top of the class in the most demanding program available AND academic work recognized beyond school (olympiad-level results, research with results), with SAT ≈1560+ / ACT 36 if sent; 2 = clears Rice's bar: top few percent of the class (or the equivalent where the school doesn't rank), nearly all A's in the most demanding courses offered and, if sent, SAT ≈1510+ / ACT 34+ — typical of admits (90% of enrolled students with a rank are in the top tenth; 2+ near the top of that range); 3 = below Rice's typical range: several B's in core subjects, outside the top tenth, clearly less than the most demanding program available, or a submitted SAT ≈1400–1500 / ACT 31–33 — competitive only with strong context, a hook or a clear spike; 4 = readiness in question. The coursework should fit the school of study (see the school note: natural sciences and engineering require precalculus or trigonometry, chemistry and physics at a minimum; missing one that the high school offered costs about half a step). Read in context: a student isn't marked down for courses their school doesn't offer. The round never changes this rating." },
      { id: "PERS", label: "Personal", max: 4,
        description: "The personal officer's read: 'activities, honors and awards, essays and any additional elements of the application' — extracurricular activities, talent and character are all 'Very Important', and Rice looks for 'strong promise of leadership and interest in bettering their communities' and 'contributions to their communities within the context of their life experiences'. 1 = distinctive: national-level achievement or real impact beyond the school, and exceptional evidence of character and of what the student would bring to a residential college — rare; 2 = sustained involvement with real leadership or impact at school or regional level, or substantial work or family responsibility, and clear, specific evidence of character — typical of admits (2+ for impact beyond the school); 3 = solid participation with few distinctive signals, or character that reads as positive but generic; 4 = little involvement (not a negative if work, family obligations or a long commute take the time — say so) or real concerns. Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "FIT", label: "Fit with Rice and the school of study", max: 4, fromEssays: true,
        description: "What Rice says both officers assess besides the strength of the file: 'articulation and alignment to their academic areas of interests, and knowledge of the Rice undergraduate experience'. Applicants are 'assessed on their preparedness and alignment to the majors they selected', and Rice's schools 'are looking for different strengths and qualities'. Read it from the coursework and activities against the school of study and areas chosen, the 150-word answer on those areas and the 150-word answer on what appeals about Rice. 1 = an obvious match: what the student has already done points at the chosen areas, and the Rice answer could only be this student's about Rice, tying the residential colleges, a program, research or Houston to that work instead of naming them — uncommon, and never earned by preparation alone; 2 = a clear, prepared case for the school and areas, and a Rice answer that shows real knowledge — typical of admits; 3 = generic or thin: little in the file connects to the areas chosen, the interests sit more naturally in another Rice school, or the Rice answer could be sent anywhere; 4 = mismatch (e.g. engineering without the mathematics and physics, music without serious training). Without essays, rate from coursework and activities on the no-essay assumption (essays typical of the pool: neutral) and never mark down for visits, events or an interview that can't be seen here." },
      { id: "OVR", label: "Overall", max: 4,
        description: "Our overall rating of the file in Rice's pool, weighing everything ('we are careful not to weigh any one section over the rest'). 1 = a standout admit in any round; 2+ = a strong admit case; 2 = admit-worthy and competitive — the decision turns on fit, on something distinctive and on the round; 2- = strong but like many others in this pool; 3+ = a good file that isn't competitive here; 3 = clearly below; 4 = weak." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "Calibrate to Rice's pool. Its overall rate (≈7.7%) is Northwestern's, and its Regular Decision rate (≈7%) is higher than at any of the ≈4–5% universities and close to Cornell's, with the lowest yield we model (≈43%); its submitted scores and top-tenth share (90%) are at Vanderbilt's level. So a strong unhooked file that is a Waitlist at a ≈4% university can be an Accept here, but most excellent files are still denied. The decision follows OVR, read with FIT and the round. ACAD 3+ or worse without a hook or need is a Reject in every round. Regular Decision: Overall 1 or 2+ → Accept. Overall 2 → Accept with a 1 in ACAD, PERS or FIT, or a hook or need; otherwise Waitlist. Overall 2- → Waitlist if FIT is 2 or better (not 2-), otherwise Reject. Overall 3+ or worse → Reject. Early Decision I: Overall 1 or 2+ → Accept. Overall 2 → Accept if FIT is 2 or better (not 2-), otherwise Defer. Overall 2- → Defer if FIT is 2 or better (not 2-), otherwise Reject. Overall 3+ or worse → Reject. Early Decision II: the Regular Decision rule, with Defer in place of Waitlist. In Regular Decision a generic application makes Overall 2 a Waitlist and Overall 2- a Reject. Accept needs more than the absence of weaknesses: strong grades, scores and leadership describe most applicants here.",
    decide: (c) => {
      if (c.school === "music" && !c.portfolioReady) return c.R;
      if (!c.le("ACAD", "2-") && !c.tip) return c.R;
      if (c.le("OVR", "2+")) return c.A;
      const matched = c.le("FIT", "2");
      if (!c.le("OVR", "2")) return c.le("OVR", "2-") && matched && !c.generic ? c.M : c.R;
      if (c.round === "early" && c.earlyRound === "ed1") return matched ? c.A : c.M;
      return (["ACAD", "PERS", "FIT"].some(c.one) || c.tip) && !c.generic ? c.A : c.M;
    },
  },
  // Rice asks every applicant for ONE of seven schools of study and reads the file against it, but (outside
  // Architecture and Music) admits to the university: no admit rate, profile or criteria are published by school, so
  // none is set and every school calibrates to the university's numbers. Consultant per-school rates are unverified.
  // School names as rice.edu/academics lists them (Oct 2026): Virani Undergraduate School of Business, George R. Brown School of
  // Engineering and Computing, Wiess School of Natural Sciences; the application calls them business, engineering and computing, natural sciences.
  placementLabel: "School of study",
  placementNote:
    "Rice asks every applicant to 'specify which one of our seven academic schools is their primary intended area of study' and up to three areas of interest; 'Our academic schools are looking for different strengths and qualities in applicants', and applicants are 'assessed on their preparedness and alignment to the majors they selected'. So read the file against the school and areas chosen. But outside Architecture and Music the choice isn't binding ('you may change your mind as to your school of study or your major at any time'; majors are declared in the sophomore year and about half of students have more than one), and Rice publishes no admit rate by school: hold every school to the same standard. Architecture and Music are different: a student 'must be admitted to the music or architecture schools'.",
  undergradSchools: [
    { id: "architecture", name: "the School of Architecture",
      note: `A small professional program: a Bachelor of Arts in Architecture leading into the Bachelor of Architecture. Unlike Rice's other schools, a student 'must be admitted to' Architecture, as an entering student or later by application. Every applicant 'must submit a portfolio of creative work', which 'should demonstrate creative potential and is not expected to be architectural in focus nor professional in quality', and answers two more essays on why architecture, why Rice Architecture in particular, and a building, place or city that shaped their understanding of the field. ${UNITS_16}`,
      majors: ARCHITECTURE_MAJORS,
      decisionGuide:
        "The School of Architecture's portfolio is required and can't be seen here: only the student's description of it is available. Rice says it 'is not expected to be architectural in focus nor professional in quality', so judge only whether the description shows real creative work (drawing, painting, photography, models, making). If it doesn't (your \"portfolioReady\" answer is false), an Accept becomes the middle outcome; a described portfolio is never a reason to admit by itself. Say in the caveats that the decision is conditional on the portfolio.",
      portfolios: [
        { label: "Architecture portfolio",
          note: "Every School of Architecture applicant must submit a portfolio of creative work: one PDF of up to 10 pages after a title page, each work captioned with title, media, year and setting. It 'should demonstrate creative potential and is not expected to be architectural in focus nor professional in quality. It may include examples of sketches, paintings, photography, models, etc. Architectural or design work may be included, but examples of mechanical or computer drafting are discouraged.' It can't be seen here, so the read rests on the description.",
          describe: "What is in your portfolio: the pieces, their media and years, where you made them (on your own, an art class, an architecture summer program) and what they show about how you see and make things" },
      ],
      supplements: [
        // First-year applicants page, "Architecture Essay Prompts", verbatim (2026–27).
        { id: "rice_arch_why", kind: "short_essay", maxWords: 250,
          prompt: "Why are you determined to study architecture? Please explain your motivation and describe how your past experiences have led you to apply to the Rice School of Architecture in particular. Have you had an opportunity outside of school—such as an internship, building project, architecture summer program or other experience—that strengthened your interest in the field? If so, please describe how the experience further compels you to pursue a career in architecture." },
        { id: "rice_arch_place", kind: "short_essay", maxWords: 250,
          prompt: "Describe a building, place, or city that you have encountered and found especially compelling. What specifically captured your attention, and why? In your response, reflect on how this experience has shaped your understanding of architecture and the built environment." },
      ] },
    { id: "business", name: "the Virani Undergraduate School of Business",
      note: `Rice's undergraduate business school, offering the Business major (a Bachelor of Arts with a concentration in finance, management or marketing), one of the seven schools of study an applicant can name. Rice has published no separate coursework expectation, admit rate or criteria for it: the university's standard applies, read as preparation for and real interest in business (quantitative coursework, and activities that show initiative with organizations, money or people). ${UNITS_16}`,
      majors: BUSINESS_MAJORS,
      majorChoices: 3,
      supplements: [] },
    { id: "engineering", name: "the George R. Brown School of Engineering and Computing",
      note: `Engineering, computer science, statistics, operations research, applied mathematics and artificial intelligence. ${STEM_MINIMUM} ${UNITS_16}`,
      majors: ENGINEERING_MAJORS,
      majorChoices: 3,
      supplements: [] },
    { id: "humanities", name: "the School of Humanities and Arts",
      note: `Languages and literatures, history, philosophy, religion, art and art history, media studies and the interdisciplinary humanities majors. Applicants interested in the Department of Art 'may submit a portfolio of creative work' (optional; it 'is not expected to be professional in quality'). ${UNITS_16}`,
      majors: HUMANITIES_MAJORS,
      majorChoices: 3,
      acceptsArtsPortfolio: true,
      supplements: [] },
    { id: "music", name: "the Shepherd School of Music",
      note: `A conservatory-level music school inside the university: Bachelor of Music degrees in performance (orchestral instruments, piano, organ, harp, voice), composition, music history, music theory and conducting, and a Bachelor of Arts in Music. Unlike Rice's other schools, a student 'must be admitted to' the music school. Every applicant files a preliminary submission (which 'includes a prescreening audition or requirement') or audition profile form by December 1 and must 'select Music as the academic school on their Rice application to be considered for a live audition'. 'Admitted students must pursue the music program for at least one year before changing schools.' ${UNITS_16}`,
      majors: MUSIC_MAJORS,
      noEarly: "The Shepherd School of Music does not admit through Early Decision I or II: apply in Regular Decision (all music materials are due December 1).",
      decisionGuide:
        "The Shepherd School's prescreening and live audition decide whether a file is musically admissible, and neither can be heard here: only the student's description of their training, repertoire and results is available. Give the decision the academic and personal read supports IF the audition goes as the description suggests, and say in the caveats that it is conditional on the audition and on room in that studio. Unless the description shows serious, sustained training at the level a selective music school expects (years of private study, advanced solo repertoire for the instrument, competitive ensembles, festivals or competition results), your \"portfolioReady\" answer is false and the decision is Reject whatever the academic strength. The academic bar still applies: a strong audition doesn't rescue ACAD 3+ or worse without a hook or need.",
      portfolios: [
        { label: "Shepherd School prescreening and audition",
          note: "Every Shepherd School applicant submits a preliminary submission (a prescreening recording or requirement for their area) or an audition profile form by December 1, and those who pass are considered for a live audition, which is what the music decision rests on. It can't be heard here, so the read rests on the description of the training, repertoire, teachers, ensembles and results.",
          describe: "Your instrument, voice or area and years of private study, your teacher(s), the repertoire on your prescreening and for the audition, ensembles and chairs, festivals, competitions and results" },
      ],
      supplements: [] },
    { id: "natural_sciences", name: "the Wiess School of Natural Sciences",
      note: `Biosciences, chemistry, physics and astronomy, mathematics, neuroscience, earth and environmental science, sports medicine and public health. ${STEM_MINIMUM} ${UNITS_16}`,
      majors: NATURAL_SCIENCES_MAJORS,
      majorChoices: 3,
      supplements: [] },
    { id: "social_sciences", name: "the School of Social Sciences",
      note: `Economics, political science, psychology, sociology, anthropology, linguistics, cognitive sciences, global affairs, social policy analysis and sport management. Rice has published no separate coursework expectation for it. ${UNITS_16}`,
      majors: SOCIAL_SCIENCES_MAJORS,
      majorChoices: 3,
      supplements: [] },
  ],
  // Rice's own words: Application Philosophy, class profile, first-year applicants page and the supplement prompts.
  institutionalValues: [
    "A contextual, holistic review: 'We holistically evaluate the breadth of students' accomplishments, interests and contributions to their communities within the context of their life experiences'",
    "No single metric: 'We are careful not to emphasize any single academic metric, such as class rank, grade point average or test scores'",
    "'Intellectual vitality through their course selection and their grade performance'; 'academic prowess'",
    "'Strong promise of leadership and interest in bettering their communities'",
    "Alignment with the areas chosen: applicants are 'assessed on their preparedness and alignment to the majors they selected', and each file is read for 'articulation and alignment to their academic areas of interests'",
    "Knowing Rice: 'knowledge of the Rice undergraduate experience' — 'do your research, be genuine and share what specific aspects of Rice excite you'",
    "The residential college system, 'at the heart of Rice student life and… heavily influenced by the particular cultural traditions and unique life experiences each student brings': what a student would share with and add to a small, mixed community",
    "A 'diverse community of learning and discovery that produces leaders and change agents', and students who 'challeng[e] the status quo, both inside and outside the classroom'",
  ],
  weightingNote:
    "At Rice two officers read each file together for its strength, for 'articulation and alignment to their academic areas of interests' and for 'knowledge of the Rice undergraduate experience', so what runs through the activities and essays is whether they point at the school of study chosen and whether the student knows what Rice is — the residential colleges above all — and what they would bring to it.",
  personalStatementMaxWords: 650,
  supplements: [
    // admission.rice.edu/apply/first-year-domestic-applicants, "Essay Prompts (2026-2027)", verbatim (Oct 2026).
    // "the academic areas you selected above" = the school of study and majors picked above on our form.
    { id: "rice_academic", kind: "short_essay", maxWords: 150,
      prompt: "Please explain what draws you to the academic areas you selected above and how you hope to explore them at Rice University." },
    { id: "rice_why", kind: "short_essay", maxWords: 150,
      prompt: "Based upon your exploration of Rice University, what elements of the Rice experience appeal to you?" },
    // Rice's prompt 3 offers two questions, 500 words each, answer one; combined here into one choose-one prompt.
    { id: "rice_community", kind: "short_essay", maxWords: 500,
      prompt: "Please respond to one of the following prompts to explore how you will contribute to the Rice community. Choose ONE and say which. (1) The Residential College System is at the heart of Rice student life and is heavily influenced by the particular cultural traditions and unique life experiences each student brings. What life experiences and/or unique perspectives are you looking forward to sharing with fellow Owls in the residential college system? (2) Rice is strengthened by its diverse community of learning and discovery that produces leaders and change agents across the spectrum of human endeavor. What perspectives shaped by your background, experiences, upbringing, and/or cultural identity inspire you to join our community of change agents at Rice?" },
    // "The Box": Rice asks for an image, with no caption. We can't see images, so the form takes an optional description
    // (the 60-word limit is ours) and `unseen` tells readers how Rice uses it: not at all in the evaluation.
    { id: "rice_box", kind: "short_answer", maxWords: 60,
      prompt: "The Rice Box: \"The Box gives you the opportunity to present us with an image that shares something about yourself, your interests or what is meaningful to you.\" Rice asks for a two-dimensional image; describe yours here in a sentence or two.",
      unseen: "Rice says of The Box: 'This image is not used for evaluative purposes in the application, but allows you to put your stamp on the application about who you are aside from what you have achieved.' So it must not raise or lower any rating or the decision, and a missing or plain one means nothing." },
  ],
  sources: [
    "https://ideas.rice.edu/reporting-analytics/common-data-set/", // CDS index
    "https://ideas.rice.edu/wp-content/uploads/2026/10/CDS_2025-26_WEBSITE_Updated_10-7-2026.pdf", // C1, C2, C7, C8, C9, C10, C21 (Class of 2029)
    "https://ideas.rice.edu/wp-content/uploads/2025/10/CDS_2024-25_WEBSITE.pdf", // Class of 2028: C1, C2, C21
    "https://admission.rice.edu/apply/first-year-domestic-applicants", // rounds, prompts, The Box, testing, letters, interviews, Architecture, Music, Art
    "https://admission.rice.edu/apply/application-philosophy", // Committee-Based Evaluation, schools of study, knowledge of Rice
    "https://admission.rice.edu/frequently-asked-questions", // "Not necessarily", majors, waitlist
    "https://admission.rice.edu/apply/class-profile", // Class of 2029 profile
    "https://ga.rice.edu/undergraduate-students/academic-policies-procedures/admission/", // General Announcements: admission, merit scholarships
    "https://ga.rice.edu/programs-study/departments-programs/", // majors by school (2026–27)
    "https://music.rice.edu/admissions/undergraduate/undergraduate-application", // Shepherd: Dec 1, preliminary submission, no ED
    "https://www.rice.edu/academics", // the schools' official names
    "https://admission.rice.edu/life-rice/athletics", // 15 Division I teams, American Conference
    "https://admission.rice.edu/academics/unconventional-owls",
    "https://news.rice.edu/news/2024/rice-announces-updates-application-processes", // ED II added, testing recommended (Jun 2024)
    "https://news.rice.edu/news/2025/joy-surprise-and-tears-rice-welcomes-record-early-decision-class-2030-0", // 447 ED I admits, 128 QuestBridge
    "https://ricethresher.org/article/rice-admits-7-7-of-applicants-to-the-class-of-2030-20260408",
    "https://www.ricethresher.org/article/2025/02/6-of-students-admitted-in-first-ever-ed-ii-round", // ED II 6% of 2,513; ED I 13.2%
    "https://ricethresher.org/article/2022/08/rice-baylor-program-ends-after-34-years", // Rice/Baylor Medical Scholars ended
    "https://www.naicu.edu/news-events/headline-news/2023/07/round-up-legacy-admissions-targeted-following-race-conscious-admissions-decision/", // president on legacy (secondary; Washington Post, Jul 2023)
  ],
};
