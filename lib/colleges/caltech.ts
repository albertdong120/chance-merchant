import type { CollegeConfig } from "./index";

// Each Scientific Drive prompt carries this note: Caltech asks for two of the three (200 words each). The note is ours.
const DRIVE = "(Scientific Drive: answer two of the three Scientific Drive prompts; max 200 words each.) How does STEM come alive in your life through learning, pursuing, or making? Caltech faculty review applications, so feel free to get technical in your response! ";

export const CALTECH: CollegeConfig = {
  id: "caltech",
  name: "California Institute of Technology",
  location: "Pasadena, CA",
  // CDS 2025–26 C1 (Class of 2029): 428 admits from 11,285 applicants, 248 enrolled. Class of 2030:
  // 11,404 applicants and 247 enrolled (class profile, Jul 2026); "428" offers announced in March 2026,
  // not yet confirmed as the total, so the rate stays the CDS one. Re-check with CDS 2026–27 (≈Aug 2027).
  admitRate: 0.038,
  admitRateNote:
    "Class of 2029: 428 admits from 11,285 applicants (≈3.8%) for a class of about 245, per the Common Data Set. Class of 2028: 356 of 13,856 (≈2.6%, the last test-blind year). Class of 2030: 11,404 applicants; Caltech announced 428 offers.",
  earlyRoundName: "Restrictive Early Action",
  // Caltech publishes no early counts for any class (CDS C22 has none; no news release gives them).
  earlyAdmitRate: null,
  // CDS, Class of 2029: 428 of 11,285 admitted, 263 offered a waitlist place. No early split is published, so
  // nothing is set for REA.
  outcomeShares: { regular: { admit: 0.038, middle: 0.023 } },
  roundPolicy: {
    early:
      "Caltech's Restrictive Early Action is non-binding (the student may not apply early to other private US colleges). Caltech says it gives no advantage: its admit rate 'is under 5% for both Early Action and Regular Decision and the difference in admit rates is negligible', it 'reserves most of our admissions offers for Regular Decision', and students should not 'feel compelled to apply REA to improve your chances'. Give NO boost for applying early. Caltech publishes no early counts, but it says how it uses the outcomes: it is 'very judicious with our deferment offers, only choosing this option for students we are very interested in learning more about', and defers only 'a select few'. So Reject is the normal outcome for an early file that isn't an admit now, including strong, fully prepared ones; Defer is only for a genuinely competitive file the committee still wants to weigh against the Regular Decision pool, not a soft reject. A denied early applicant can't reapply in Regular Decision that cycle; a deferred one is later either admitted or denied, never waitlisted.",
    regular:
      "Regular Decision is Caltech's main round: 'the majority of students admitted to Caltech will have applied in Regular Decision'. Applying RD is neither a plus nor a minus. The waitlist is unranked and usually admits almost no one (0 of 213, 41 of 206 and 1 of 263 offered a place in the last three classes): Waitlist is for admit-worthy files that lost out on room in a class of about 245, not a soft reject.",
  },
  // CDS 2025–26 C9 (Class of 2029, the first test-required class since 2020). The composite row is BLANK
  // (Caltech doesn't use a composite), so `sat` is the section percentiles summed: reading & writing
  // 760/760/780 + math 790/790/800. An approximation; see the research notes.
  sat: { p25: 1550, p50: 1550, p75: 1580 },
  act: { p25: 35, p50: 35, p75: 36 },
  mathSection: { sat: { p25: 790, p75: 800 }, act: { p25: 35, p75: 36 } },
  // The bucket rule, new for 2026–27 (standardized-tests and standardized-testing-buckets pages).
  testNote:
    "Caltech doesn't consider a composite and its readers don't see most scores: each section shows as a bucket. 780–800 on a SAT section (ACT 35–36) is Bucket A and 750–770 (ACT 33–34) is Bucket B, with the exact score hidden; Caltech's own data found the difference in students' Caltech grades between the two 'relatively small', so treat both as clearing the testing bar and don't rank scores inside or between them, whatever the percentile lines above say. Below 750 on SAT Math (ACT Math under 33) the score itself is shown and Caltech found a sizable difference: the file then needs 'very clear, additional evidence' of math and science readiness. Reading and writing is a concern only below 700 (ACT English under 33). Caltech says a perfect score is not expected and that it admits a handful of students under 750 each year.",
  testPolicy:
    "SAT or ACT required (reinstated in 2024 after four test-blind classes), superscored. Caltech looks at each section, not the composite, and shows readers a bucket instead of the score: 780–800 (ACT 35–36) and 750–770 (ACT 33–34) both hide the exact number; a section under 750 (ACT 33) is shown. There is no cut-off and a perfect score isn't expected.",
  testRequired: true,
  // "If you had to choose an area of interest or two today, what would you choose?" — no obligation; options are declared
  // at the end of first year.
  majorChoices: 2,
  // Two teacher letters; the counselor sends the School Report (a counselor letter is optional), so only the teachers are required here.
  requiredRecommenders: { teacher: 2 },
  recommenderNote:
    "Caltech requires two teacher letters from the last two years of high school: one from a STEM teacher (math, 'calculus or beyond preferred', physics, chemistry or biology) and one from a humanities or social-science teacher (English, history, government or economics) who can comment on your writing. Faculty read applications and 'want to know about your performance in our core courses'. International students with no humanities course in their last two years may send a second STEM teacher. One extra letter is welcome if it adds a significantly different view (a mentor, coach or employer), and a research submission needs its own letter from the research site.",
  // The "Non-STEM Portfolio" takes art, music, dance, theater, writing; it is read as part of the file, not by an arts faculty.
  acceptsArtsPortfolio: true,
  extraPortfolios: ["maker", "research"],
  // Caltech's own names and process (supplemental-materials, portfolio and research pages). No dedicated maker
  // reviewers are described, unlike MIT; faculty read the most competitive files.
  extraPortfolioInfo: {
    maker: {
      label: "STEM Portfolio",
      summary: "the student's own projects; read with the rest of the file",
      check: "I’m submitting a STEM Portfolio (engineering, coding or maker projects, posters, notebooks, research that wasn’t done in a lab…)",
      linkHint: "GitHub, a project page, a video…",
      review:
        "At Caltech a STEM Portfolio is an optional set of the student's own work (coding and engineering projects, homemade inventions, robotics, hand-made tools, schematics, notebooks, research posters, and research done in a class, a summer program or independently). It has no separate review team: it is read with the rest of the file, and Caltech faculty read the most competitive files, so technical detail is welcome. Caltech says 'we want to know about your connection and motivations to your project - not just the end result', asks what the student's own role was in group work, and says three intentional items 'stand out more than ten submissions dumped into a folder'. Judge depth, the student's own part and what the process shows about how they work.",
    },
    research: {
      label: "Research paper or publication",
      summary: "research in a university or research lab under a senior researcher",
      check: "I’m submitting a Research paper or publication (lab research under a senior researcher, with a letter from the research site)",
      review:
        "At Caltech a research submission is only for work done with a laboratory in a university or research-affiliated organization, working closely with or reporting to a senior researcher, that led to a paper (published, submitted or in preparation). It comes with a description of the student's involvement and role and a required letter from the research site that 'must speak to your specific contributions'. Judge the student's own contribution, the question and methods, and whether the supervisor is likely to confirm the student drove their part.",
    },
    weight:
      "Caltech says supplemental materials are 'completely optional', 'considered as part of the broader application' and 'not required to prove scientific interest or potential', and that 'many applicants are admitted without' them (about 42% of a recent admitted class sent research). Strong work is real added evidence of scientific drive; an ordinary submission adds little; not sending one is never a gap.",
  },
  hookPolicy:
    "Caltech does NOT consider legacy or alumni relations, demonstrated interest or interviews (Common Data Set: Not Considered). It has no interview, so nothing about one is ever held against the student. Athletics is NOT a hook here: Caltech is Division III, and in 2024 its faculty voted to phase out the preference coaches' recruits had been getting, so that athletics counts with 'a comparable weight' to 'any other extracurricular activities' and admission rests on 'academic merit and excellence'. Read a sport, and a coach's interest, as you would any other serious commitment (the discipline and time it shows) and add no further plus. First-gen/low-income changes how every achievement should be read: Caltech says 'limited access to opportunities does not equate to limited capacity', but context 'does not replace the need to demonstrate the academic preparation required'. Sibling attendance is noted but not weighted.",
  hookLabels: {
    legacy: null, // CDS C7: Not Considered
    facultyStaffChild: null, // no published preference
    recruitedAthlete: "Recruited by a Caltech coach (Division III; counted like any other activity)",
  },
  // Caltech has never published reader scales and none has surfaced. These are OUR reconstruction, built on the
  // three qualities Caltech names (Capacity for Caltech Rigor, Scholarly Character, Scientific Drive) and its
  // stated order: readiness is established first, then the rest decides. Calibrated to ≈3.8% admitted, an early
  // round that denies most non-admits and a waitlist that usually admits no one.
  // See research_notes/Caltech admissions reader model/.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Caltech doesn't publish its reader scales. These ratings are our reconstruction from the three qualities Caltech says it looks for and from its published data, not Caltech's own card.",
    ratings: [
      { id: "ACAD", label: "Capacity for Caltech rigor", max: 5,
        description: "A THRESHOLD: Caltech says students 'must first demonstrate that they are prepared', and that meeting the standard 'does not guarantee admission. It establishes that a student can be seriously considered'. Every student takes the same core (math, physics, chemistry, biology) whatever their option, so weigh math and science above all. Caltech REQUIRES four years of math including a year of calculus, a year of physics and a year of chemistry (biology recommended); where a course wasn't available or couldn't be scheduled, the only substitutes are an AP 5, an IB 6–7 or a Schoolhouse.world certification in that subject, with 'no exceptions'. Test sections are read as buckets: 780–800 (ACT 35–36) and 750–770 (ACT 33–34) both clear the bar and are not ranked against each other; a math section under 750 (ACT 33) needs clear other evidence of readiness. 1 = far past the core: college-level math or physics beyond calculus done well, top national or international academic results, or original scholarship — rare; 2 = clearly ready and strong: the hardest math and science available including calculus, physics and chemistry, top grades in them, math in bucket A or B — typical of admits; 3 = ready, with a small gap (a B in a core math or science course, one requirement met by a substitute, a thinner record of mastery); 4 = readiness in question (math section under 750 without other strong evidence, uneven math and science grades, or calculus, physics or chemistry missing with no accepted substitute); 5 = not ready. Both 2 and 3 clear the bar. Past it, Caltech says admission 'is not determined simply by increasingly polished academic credentials or small differences in grades, test scores, coursework, or awards', so a 1 needs evidence beyond grades and scores. Read in context: 'limited access to opportunities does not equate to limited capacity', and a student whose school doesn't offer a course is not marked down when they met the requirement another way; but 'simply taking advanced coursework is not the same as demonstrating a deep understanding'." },
      { id: "DRIVE", label: "Scientific drive", max: 5,
        description: "Caltech's 'relentless and purposeful pursuit of questions, problems, and discovery': what the student chooses to pursue in science, math and engineering when no one requires it. Self-directed exploration, building, experimenting, coding, repairing, research, returning to a question over time. Caltech says 'what matters is not the number of STEM activities listed' but 'the depth of a student's engagement, the choices they made within the opportunities available to them'; it is 'more than participation in STEM extracurriculars for résumé building'. From the activities, honors, the Scientific Drive essays and any portfolio or research. 1 = rare: work experts would recognize at a national level (a research result a faculty reader would call real, an olympiad team or national camp, a top national science-fair award), or an equally remarkable self-made body of work; 2 = substantial self-driven projects or research with real results and clear depth, sustained over years; 3+ = clearly strong but like many in this pool; 3 = solid STEM involvement, mostly inside existing structures (classes, clubs, programs), some initiative; 4 = little beyond coursework; 5 = none. Don't require research or competitions — most admits submit no research — and read access in context: rebuilding a tractor, self-teaching, or solving a local problem counts as much as a lab. Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "CHAR", label: "Scholarly character", max: 5,
        description: "Caltech's 'integrity, resilience, and generosity in the pursuit of learning': 'who are you when learning becomes difficult?' Staying engaged through setbacks and uncertainty; working independently and knowing 'when and how to seek help'; collaborating constructively; sharing knowledge generously; making 'the learning environment stronger for the people around them' ('Caltech students do not learn in isolation'). Character is 'Very Important' on Caltech's Common Data Set. Mostly from the Scholarly Character essay, the community question, the activities (teaching, tutoring, mentoring, team roles, family and work responsibilities) and the likely letters. 1 = exceptional and specific: a student who would visibly raise the people learning beside them — very rare; 2 = strong, specific evidence of several of these qualities (≈ admits); 3+ = clearly positive but like many strong applicants; 3 = generally positive, few specific signals; 4 = little evidence, or a solitary, credential-driven file; 5 = concerns about integrity or how the student treats others. Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 5,
        description: "Holistic rating — how this file would fare at Caltech, where admissions officers read every file, faculty read the most competitive ones ('every student admitted to Caltech receives a positive review from a professor') and a committee of officers and faculty decides by 'collective judgment'. 1 = a clear admit: ready, with scientific drive and scholarly character that stand out even among admits — always admitted; 2 = a file a faculty reader would back in committee: ready, with real, specific drive and character (2+ is usually admitted, 2 about half the time, 2- usually not); 3 = fully prepared and like most of this pool — Caltech turns down far more prepared applicants than it admits (3+ = a strong file but like many others; rarely admitted); 4 = academically prepared but little sign of drive or character beyond coursework; 5 = not ready for Caltech's core." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "The decision follows OVR (Overall). ACAD 4 or worse → Reject whatever else is in the file; if calculus, physics or chemistry is missing with no accepted substitute, say so plainly, because Caltech allows no exceptions. Overall 1 or 2+ → Accept. Overall 2 → Accept if DRIVE or CHAR is a 1; otherwise Defer (REA) / Waitlist (RD). Overall 2- → Defer (REA) / Waitlist (RD). Overall 3+ or worse → Reject in both rounds: Caltech defers only 'a select few' early applicants, so a strong file that is like many others is denied early, not deferred. In Regular Decision a generic application makes Overall 2 a Waitlist and Overall 2- a Reject. No single item makes an Accept: Caltech says 'no single grade, test score, course, essay, activity, award, or recommendation determines an admission decision', and past the readiness bar it does not choose by 'small differences in grades, test scores, coursework, or awards'. Accept is scarce (≈4% of applicants for about 245 places, in a pool where nearly everyone is prepared); most excellent, fully qualified files are not admitted. Caltech has no interview; nothing about one is held against the student.",
    decide: (c) => {
      if (!c.le("ACAD", "3-")) return c.R;
      if (c.le("OVR", "2+")) return c.A;
      if (c.le("OVR", "2")) return (c.one("DRIVE") || c.one("CHAR")) && !c.generic ? c.A : c.M;
      if (c.le("OVR", "2-")) return c.generic ? c.R : c.M;
      return c.R;
    },
  },
  // Options (Caltech's word for majors) from admissions.caltech.edu/why-caltech/academics/majors-minors, then the
  // minor-only fields, then "Other" (the prompt confirms an 'other' choice). The application asks for an area of
  // interest, not a major, and its drop-down is only visible inside the Common App: UNVERIFIED against the live list.
  majors: [
    "Undecided",
    "Applied and Computational Mathematics",
    "Applied Physics",
    "Astrophysics",
    "Bioengineering",
    "Biology",
    "Business, Economics, and Management",
    "Chemical Engineering",
    "Chemistry",
    "Computation and Neural Systems",
    "Computer Science",
    "Economics",
    "Electrical Engineering",
    "Engineering and Applied Science",
    "English",
    "Environmental Science and Engineering",
    "Environmental Science and Engineering (Chemistry)",
    "Environmental Science and Engineering (Physics)",
    "Geological and Planetary Sciences",
    "History",
    "History and Philosophy of Science",
    "Information and Data Sciences",
    "Interdisciplinary Studies Program",
    "Materials Science",
    "Mathematics",
    "Mechanical Engineering",
    "Philosophy",
    "Physics",
    "Political Science",
    // offered only as minors
    "Aerospace",
    "Control and Dynamical Systems",
    "Neurobiology",
    "Structural Mechanics",
    "Visual Culture",
    "Other",
  ],
  // "What We Look For" and "How We Review" (admissions.caltech.edu), condensed, in Caltech's words.
  institutionalValues: [
    "Three qualities: 'Capacity for Caltech Rigor', 'Scholarly Character' and 'Scientific Drive' — 'not a checklist', and 'there is no single model of a successful Caltech applicant'",
    "Capacity for Caltech Rigor: 'readiness to thrive in the pace, depth, and intensity of Caltech's academic environment', with 'demonstrated mastery of calculus, chemistry, and physics'; 'simply taking advanced coursework is not the same as demonstrating a deep understanding'",
    "Readiness comes first and then stops deciding: once it is shown, 'admission is not determined simply by increasingly polished academic credentials or small differences in grades, test scores, coursework, or awards'",
    "Scientific Drive: 'relentless and purposeful pursuit of questions, problems, and discovery' — self-directed exploration, 'building, experimenting, designing, investigating, or creating', returning to a question over time; depth, not 'the number of STEM activities', and not 'résumé building'",
    "Scholarly Character: 'integrity, resilience, and generosity in the pursuit of learning' — staying engaged through setbacks, knowing 'when and how to seek help', collaborating, and making 'the learning environment stronger for the people around them'",
    "Caltech calls itself 'an unapologetic STEM institution' and looks for 'ellipses', not well-rounded students: 'outsized passion for science, engineering and math'; faculty read the most competitive files, so technical depth is welcome",
    "Context: 'limited access to opportunities does not equate to limited capacity' — research, building machines, repairing devices, self-teaching and work on a farm or in a family all count; but context 'does not replace the need to demonstrate the academic preparation required'",
    "'No one thing will get you into Caltech. But everything about you may': 'a sense of joy in discovery', and what the student would bring to a small, collaborative community",
  ],
  weightingNote:
    "At Caltech the heaviest parts are read for scientific drive (what the student pursues in STEM unprompted, and how deeply) and scholarly character (how they learn when it gets hard, and what they give the people learning beside them). Mastery of calculus, physics and chemistry is the gate; drive and character decide among the many who clear it.",
  personalStatementMaxWords: 650, // Common App or QuestBridge; Caltech states no preference between them
  // Fall 2027 Caltech-specific questions (admissions.caltech.edu/apply/first-year-applicants/supplemental-application-essays),
  // verbatim except: "Option 1 --" written with a dash, the interest prompt's pointer to our majors picker, the choose-one / choose-two notes in parentheses,
  // and the limits moved into the prompt text. The optional question has no stated limit; 200 is our choice.
  supplements: [
    { id: "caltech_interest", kind: "short_essay", maxWords: 200, prompt: "Caltech has a rigorous core curriculum and students don't declare a major until the end of their first year. However, some students arrive knowing which academic fields and areas already most excite them, or which novel fields and areas they most want to explore. If you had to choose an area of interest or two today, what would you choose? (Pick them as your majors above; you are under no obligation to follow this choice if admitted.) Why did you choose your proposed area of interest? If you selected 'other', what topics are you interested in pursuing? (150–200 words)" },
    { id: "caltech_character", kind: "short_essay", maxWords: 200, prompt: "Scholarly Character: How do you learn when there is no easy answer? Caltech's learning environment asks students to work through difficulty, collaborate around hard ideas, and contribute to one another's understanding. Choose ONE of the following prompts and say which. Option 1 — COLLABORATION: STEM as shared learning. Tell us about a time your learning in STEM was shaped by another person or group — either because you needed help, offered help, changed your thinking through collaboration, or contributed to someone else's understanding. What did that experience teach you about learning and working with others? Option 2 — PROCESS: The thought behind the outcome. Tell us about a time your approach to a STEM problem, concept, or project mattered as much as the outcome. How did you work through uncertainty or persist creatively in tackling the problem? What would you still defend about your process, regardless of the outcome?" },
    { id: "caltech_drive_learning", kind: "short_essay", maxWords: 200, prompt: `${DRIVE}Option 1 — LEARNING: STEM as a never-ending rabbit hole. Regardless of your STEM interest listed above, take this opportunity to nerd out and talk to us about whatever STEM rabbit hole you have found yourself falling into. Be as specific or broad as you would like.` },
    { id: "caltech_drive_pursuing", kind: "short_essay", maxWords: 200, prompt: `${DRIVE}Option 2 — PURSUING: STEM as sustained intellectual engagement. Tell us about a STEM question, problem, idea, or project that has held your attention over time. What drew you to it, how have you pursued it, and what do you still want to understand?` },
    { id: "caltech_drive_making", kind: "short_essay", maxWords: 200, prompt: `${DRIVE}Option 3 — MAKING: STEM as creation. Tell us about something you created, tested, repaired, modeled, coded, built, or redesigned. What problem were you trying to solve and what did the process reveal to you?` },
    { id: "caltech_community", kind: "short_essay", maxWords: 150, prompt: "Caltech students bring more than academic ability to the communities they join. What is something you would be excited to do, share, teach, make, start, or contribute as part of the Caltech community? (100–150 words)" },
    { id: "caltech_context", kind: "short_essay", maxWords: 200, prompt: "(Optional.) Caltech cares about context. Is there anything about your academic preparation, coursework, school context, or learning experiences that would help us better understand your readiness for Caltech?" },
  ],
  sources: [
    "https://www.admissions.caltech.edu/apply/what-we-look-for",
    "https://www.admissions.caltech.edu/apply/what-we-look-for/how-we-review",
    "https://www.admissions.caltech.edu/apply/what-we-look-for/faculty-the-admissions-process",
    "https://www.admissions.caltech.edu/apply/what-we-look-for/class-profile", // an image; Class of 2030, as of Jul 29, 2026
    "https://www.admissions.caltech.edu/apply/first-year-applicants/deadlines", // REA rules, outcomes and the "no advantage" statements
    "https://www.admissions.caltech.edu/apply/first-year-applicants/standardized-tests",
    "https://www.admissions.caltech.edu/apply/first-year-applicants/standardized-tests/standardized-testing-buckets",
    "https://www.admissions.caltech.edu/apply/first-year-applicants/academic-requirements-for-first-year-applicants",
    "https://www.admissions.caltech.edu/apply/preparing-for-caltech/demonstrating-stem-preparedness",
    "https://www.admissions.caltech.edu/apply/first-year-applicants/application-requirements",
    "https://www.admissions.caltech.edu/apply/first-year-applicants/letters-of-recommendation",
    "https://www.admissions.caltech.edu/apply/first-year-applicants/supplemental-application-essays",
    "https://www.admissions.caltech.edu/apply/first-year-applicants/supplemental-materials",
    "https://www.admissions.caltech.edu/apply/first-year-applicants/supplemental-materials/portfolio",
    "https://www.admissions.caltech.edu/apply/first-year-applicants/supplemental-materials/research-papers-and-publications",
    "https://www.admissions.caltech.edu/apply/preparing-for-caltech/general-advice",
    "https://www.admissions.caltech.edu/why-caltech/academics/majors-minors",
    "https://iro.caltech.edu/documents/35129/Caltech_CDS_2025-26_August_2026.pdf", // C1, C2, C7, C9, C22
    "https://iro.caltech.edu/documents/31491/Caltech_CDS_2024-2025_May_2025.pdf",
    "https://finance.caltech.edu/documents/28573/cds_2024.pdf", // CDS 2023–24
    "https://studentaffairs.caltech.edu/news/caltech-offers-admission-to-the-incoming-class-of-2030",
    "https://www.pma.caltech.edu/news/incoming-class-50-percent-female", // gender: recruiting, no selection policy stated
    "https://tech.caltech.edu/2024/10/08/ug-admissions-athletics/", // athletics preference phased out (The California Tech)
    "https://tech.caltech.edu/2024/11/athletics-admissions-recap/",
  ],
};
