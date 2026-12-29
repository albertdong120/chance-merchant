import type { CollegeConfig } from "./index";

// What every binding plan shares. UChicago publishes no round-level numbers (CDS C21 is blank in all five
// editions), so the size of the ED plus is unpublished; the evidence for it is in
// research_notes/UChicago admissions reader model/stats_and_values.md §2.
const BINDING =
  "It is binding: an admitted student must withdraw every other application. UChicago says every plan gets 'the same careful review', and it publishes no admit rate for any round, so the size of any Early Decision advantage is unpublished. The evidence that binding plans help is indirect but consistent: half of surveyed first-years in ED's first year came through ED, the one Regular Decision rate ever reported was 4% against 7.2% overall (Class of 2022), and UChicago's ≈88% yield is the highest of its peers. So treat a binding plan as a real but modest plus: about half a rating step at the margin, so a file that would be on the edge in Regular Decision (a Waitlist there) can be admitted. It never lifts a file that isn't competitive, and much of any early-round gap is a stronger, more committed pool.";

export const UCHICAGO: CollegeConfig = {
  id: "uchicago",
  name: "The University of Chicago",
  location: "Chicago, IL",
  // CDS C1 (data.uchicago.edu/common-data-set): Fall 2025 (Class of 2029) 45,533 / 2,039 / 1,786 enrolled; Fall 2024
  // 43,612 / 1,955; Fall 2023 38,631 / 1,849; Fall 2022 37,500 / 2,039; Fall 2021 37,974 / 2,460. The admissions
  // class profile shows the same Class of 2029 counts. Class of 2030 is unpublished until the CDS 2026–27 (≈Aug 2027).
  admitRate: 0.045,
  admitRateNote:
    "Class of 2029: 2,039 admits from 45,533 applicants (≈4.5%); Class of 2028: 1,955 of 43,612 (≈4.5%), down from ≈6.5% for the Class of 2025. UChicago publishes no figures by round (Early Action, Early Decision I/II and Regular Decision counts and waitlist counts are all blank on its Common Data Set), and nothing yet for the Class of 2030.",
  // Only a fallback label: the form and the readers use the names in earlyRounds.
  earlyRoundName: "Early Action or Early Decision",
  earlyAdmitRate: null, // no early round's rate has ever been published
  roundPolicy: {
    early:
      "UChicago has several early plans and they are not alike: Early Action is non-binding, while Early Decision I, Early Decision II and Summer Student Early Notification are binding. UChicago publishes no deferred/denied split for any of them, so don't assume a default outcome: decide from the file.",
    regular:
      "Regular Decision is neither a plus nor a minus; it's the baseline the binding plans are measured against, and the most competitive round: the only rate UChicago's dean has ever given for it was 4% when the overall rate was 7.2% (Class of 2022), and the overall rate is now ≈4.5%. Deferred early applicants are reread here and very few are admitted (0.5% for the Class of 2022). UChicago's waitlist isn't ranked and its counts are unpublished; UChicago tells waitlisted students their application 'is a strong one'. So Waitlist is for admit-worthy files that lost out on room, not a soft reject.",
  },
  // The form lists the plans in this order after Regular Decision. Outcomes per plan: research notes,
  // application_requirements.md (ED II issues no deferral).
  earlyRounds: [
    { id: "ea", name: "Early Action", admitRate: null,
      policy:
        "This is Early Action: non-binding and not restrictive (the student may apply early elsewhere and has until May 1). Give NO boost for applying Early Action: it carries no commitment, and nothing published shows it sharing the Early Decision plus. Reject files that aren't competitive. Defer only a competitive file that is still undecided, and know what a deferral means here: deferred applicants are reread in Regular Decision, where very few are admitted (0.5% for the Class of 2022), unless they switch to binding Early Decision II, which UChicago allows until January 15. So Defer is not a soft reject and not encouragement.",
      decisions: ["Accept", "Defer", "Reject"] },
    { id: "ed1", name: "Early Decision I", admitRate: null,
      policy: `This is Early Decision I. ${BINDING} Reject files that aren't competitive; Defer only a competitive file that is still undecided. A deferred applicant is released from the commitment and reread in Regular Decision, where very few are admitted, or may switch to Early Decision II. (Applicants from Chicago Public Schools can get an ED I decision within three weeks through CPS Early Notification; it is read the same way.)`,
      decisions: ["Accept", "Defer", "Reject"] },
    { id: "ed2", name: "Early Decision II", admitRate: null,
      policy: `This is Early Decision II (January deadline, decision in mid-February). ${BINDING} Early Decision II has no deferral: UChicago admits, denies or waitlists. Its pool includes applicants deferred from UChicago's Early Action who chose to commit, and applicants turned down in an early round elsewhere. Waitlist is for an admit-worthy file there was no room for; Reject files that aren't competitive.`,
      decisions: ["Accept", "Waitlist", "Reject"] },
    // "ED0" to students. UChicago doesn't list this track's possible outcomes; we use ED I's because it runs "under
    // the Early Decision I plan" (summer.uchicago.edu/pre-college/admitted-students/ssen/).
    { id: "ssen", name: "Summer Student Early Notification (ED I, UChicago summer students)", admitRate: null,
      policy: `This is Summer Student Early Notification ("ED0"): Early Decision I for students who attended a UChicago Pre-College Summer Session program, applying by October 15 for a decision within three weeks. ${BINDING} UChicago says the track's only benefit is the earlier decision, so give it exactly the Early Decision plus and nothing more: attending the summer program is an activity to be read like any other, not a hook. Reject files that aren't competitive; Defer only a competitive file that is still undecided.`,
      decisions: ["Accept", "Defer", "Reject"] },
  ],
  // CDS 2025–26 C9 (Fall 2025 enrolled): SAT 1500/1540/1560, ACT 34/35/35; Math 760–790. Only 57% sent an SAT and
  // 25% an ACT, and under No Harm only helpful scores are used, so these are the scores that helped, not the class.
  sat: { p25: 1500, p50: 1540, p75: 1560 },
  act: { p25: 34, p50: 35, p75: 35 },
  testPolicy:
    "Test-optional with a 'No Harm' policy: a submitted SAT or ACT 'will only be used in review if it will positively affect an applicant's chance of admission', and scores that would hurt 'will not be considered'. UChicago superscores both tests and accepts self-reported scores. Applying without a score is not a disadvantage.",
  testRequired: false,
  noHarmTesting: true,
  // UNVERIFIED: we couldn't confirm how many academic interests UChicago's questions ask for, so this is our Common
  // App default. No major is chosen at admission ("Common Year"); students declare by the end of their second year.
  majorChoices: 3,
  // College Catalog 2026–27, "List of Majors" (collegecatalog.uchicago.edu/thecollege/programsofstudy/). Verify each cycle.
  majors: [
    "Undecided",
    "Anthropology", "Archaeology", "Art History", "Astrophysics", "Biological Chemistry", "Biological Sciences", "Chemistry",
    "Cinema and Media Studies", "Classical Studies", "Climate and Sustainable Growth", "Cognitive Science",
    "Comparative Human Development", "Comparative Literature", "Computational and Applied Mathematics", "Computer Science",
    "Creative Writing", "Data Science", "East Asian Languages and Civilizations", "Economics", "English Language and Literature",
    "Environmental Science", "Environment, Geography, and Urbanization", "Fundamentals: Issues and Texts",
    "Gender and Sexuality Studies", "Geophysical Sciences", "Germanic Studies", "Global Studies", "History",
    "History, Philosophy, and Social Studies of Science and Medicine", "Human Rights", "Inquiry and Research in the Humanities",
    "Jewish Studies", "Latin American and Caribbean Studies", "Law, Letters, and Society", "Linguistics", "Mathematics",
    "Media Arts and Design", "Medieval Studies", "Middle Eastern Studies", "Molecular Engineering", "Music", "Neuroscience",
    "Philosophy", "Physics", "Political Science", "Psychology", "Public Policy Studies", "Race, Diaspora, and Indigeneity",
    "Religious Studies", "Romance Languages and Literatures", "Russian and East European Studies", "Sociology",
    "South Asian Languages and Civilizations", "Statistics", "Theater and Performance Studies", "Visual Arts",
  ],
  // Two teacher letters are required; the counselor sends the School Report, but a counselor LETTER isn't required (FAQ).
  requiredRecommenders: { teacher: 2 },
  recommenderNote:
    "UChicago requires two recommendations 'from teachers who have taught you in an academic subject' (math, science, history or social studies, English, a foreign language, or another course with substantial reading, writing or discussion), ideally someone who 'best knows your academic personality', not necessarily the teacher who gave the best grade. A counselor letter isn't officially required but is read if sent. One supplemental letter (a coach, employer, adviser) is allowed and not expected.",
  // "Optional Art, Creative, Research, or Other Supplements" — one page lets students upload creative work or research.
  acceptsArtsPortfolio: true,
  extraPortfolios: ["research"],
  hookLabels: {
    legacy: "Legacy at UChicago (parent attended)",
    recruitedAthlete: "Supported by a UChicago coach (Division III)",
  },
  hookPolicy:
    "UChicago is NCAA Division III with no athletic scholarships, and it publishes nothing about how coach support is used: treat a coach's support as a modest plus weighed with the rest of the file, under the same academic bar, not as a hook. Alumni relation is 'Considered' on UChicago's Common Data Set: a modest plus, never decisive, and nothing shows it counting more in Early Decision. Children of faculty/staff: a modest plus at most. First-gen/low-income changes how every achievement should be read (first generation is 'Considered'). The Odyssey and First Phoenix scholarships are awarded after admission on need and family circumstances; they are aid, not an admission preference, and neither is QuestBridge. Demonstrated interest is 'Not Considered', and UChicago says 'We do not make decisions based on whether or not a student has visited or engaged with our programming': read nothing in the file as interest or its absence, apart from the commitment of a binding plan. UChicago holds no interviews, and its optional video profile is never held against a student who doesn't send one (we don't collect it). Sibling attendance is noted but not weighted.",
  // No UChicago reader card has been published or leaked (consultant accounts of "Academic 1–6 / Personal A–E /
  // Intellectual W–Z" are unverified and unused). These scales are OUR reconstruction: Yale's reconstructed shape
  // plus MIND and FIT, one for each of UChicago's two supplement essays, weighted the way its CDS C7 weights them
  // (essay, rigor, recs, activities, talent, character Very Important; GPA, rank and scores only Considered).
  // Calibrated to ≈4.5% overall and the round evidence. See research_notes/UChicago admissions reader model/rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "UChicago has never published its reader ratings. These scales, and how they map to a decision, are our reconstruction from what UChicago's admissions office says it looks for and its Common Data Set, not UChicago's own card. UChicago also publishes no results by round, so how much a binding plan helps is our estimate.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 4,
        description: "Readiness for the College's work, read 'specifically within the high school they attend'. Rigor is the only academic factor UChicago rates 'Very Important'; GPA, class rank and test scores are just 'Considered'. UChicago looks 'primarily to see that you have challenged yourself productively in your course selection and done well in those courses', and requires no specific courses. 1 = rare (top of the pool): top grades in the most demanding program available AND academic work recognized beyond school (olympiad-level results, research with results, college-level work done well); 2 = clears UChicago's bar: near-top grades in a demanding program — typical of admits (2+ near the top of that range); 3 = below UChicago's typical range: some B's in core subjects or less than the most demanding program available — competitive only with strong context, a hook or a clear spike; 4 = readiness in question. Test scores follow UChicago's No Harm policy: a score can only help (SAT ≈1500+ / ACT 34+ supports a 2; ≈1550+ / 35+ supports the top of the range), and a missing score or one that wouldn't help is never a reason for a lower rating — rate from the transcript and rigor. A student is never marked down for a course their school doesn't offer." },
      { id: "EC", label: "Activities & talent", max: 4,
        description: "What the student does outside class. Extracurricular activities and talent are both 'Very Important' at UChicago, which asks 'not because [we] have any specific expectation or preference for how you spend your time, but to see what's meaningful, worthwhile, or interesting to you': clubs, jobs, family responsibilities and interests pursued alone all count. 1 = distinctive: national-level achievement or real impact beyond the school — rare; 2 = sustained depth with leadership or impact at school or regional level, or substantial work/family responsibility — typical of admits (2+ for clear impact beyond the school); 3 = solid participation with few distinctive signals; 4 = little involvement (not a negative if work, family obligations or a long commute take the time — say so)." },
      { id: "MIND", label: "Intellectual engagement", max: 4, fromEssays: true,
        description: "How the student thinks: curiosity pursued for its own sake, and the voice, originality and willingness to 'take a little risk' that UChicago's extended essay is built to show. UChicago says the essay lets readers 'evaluate how students will navigate' unfamiliar problems and 'reveal[s] much about the qualities of mind of our students'; it 'values and celebrates novel ways of thinking and solving problems' and looks for 'an inclination to ask good questions'. The application essay is 'Very Important'. 1 = an unmistakable mind: ideas pursued well beyond any requirement (independent reading, research, writing, building arguments or things) AND writing that is original and alive — playful or serious, but the student's own; 2 = clear, specific evidence of real curiosity and a distinct voice — typical of admits; 3 = capable and diligent but conventional: achievement without visible curiosity, or safe, generic writing; 4 = little sign of interest in ideas. Polished is not the same as interesting, and an odd or funny answer is not a risk to be marked down. Without essays, rate from activities, coursework choices and intended fields on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "FIT", label: "Fit with the College", max: 4, fromEssays: true,
        description: "Why UChicago in particular: UChicago's one required question asks how it would 'satisfy your desire for a particular kind of learning, community, and future', 'with some specificity'. The College means the Core (small discussion classes on primary texts for the first third of the degree), a culture of argument and free expression, and 'dialogue across different perspectives and disciplines'. 1 = an obvious, specific home: the student's record already looks like the College (reads and argues across fields, wants the Core rather than tolerating it) and the essay names concrete things and why they matter to this student; 2 = a clear, informed case — typical of admits; 3 = generic or prestige-driven: answers that could be sent to any selective university, or a narrowly pre-professional case that ignores the Core; 4 = a mismatch with what the College is. Demonstrated interest (visits, emails, events) is NOT considered and is not fit. Without essays, rate from the intended fields and activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "PERS", label: "Personal", max: 4,
        description: "Character and personal qualities, 'Very Important' at UChicago, which wants each applicant to 'show us who you are in your own voice' and reads them as 'multi-faceted individuals rather than one-dimensional students'. Look for integrity, generosity toward others, resilience, openness to changing one's mind, and what the student gives to the people around them. 1 = exceptional, specific evidence across essays, activities and likely letters; 2 = clear, specific evidence — typical of admits; 3 = positive but generic or thin; 4 = real concerns. Without essays, rate from activities and context on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 4,
        description: "The reader's overall recommendation, against UChicago's pool. 1 = a standout admit anywhere; 2+ = a strong admit case; 2 = admit-worthy and competitive — the decision turns on MIND, FIT and the plan; 2- = strong but like many others; 3+ = a good file that isn't competitive here; 3 = clearly below; 4 = weak. Academics alone never earn better than 2-: UChicago rates the essay, activities, talent and character above GPA and scores." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "Calibrate to UChicago's pool: ≈4.5% admitted, the same band as Harvard, Yale and MIT, from applicants who are nearly all academically excellent. The decision follows OVR, read with MIND and FIT. 'MIND/FIT carries' below means: MIND or FIT is a 1 and the other is 2 or better (not 2-). Regular Decision and Early Action (no boost in either): Overall 1 or 2+ → Accept. Overall 2 → Accept if MIND/FIT carries and something sets the file apart (or there is a hook or need); otherwise Waitlist (Regular Decision) or Defer (Early Action). So a MIND 1 does not carry a generic or prestige-driven 'Why UChicago' (FIT 2- or worse) in these plans: nothing else tells UChicago that the student wants this College rather than any selective one. Overall 2- → Waitlist / Defer. Overall 3+ or worse → Reject. The binding plans (Early Decision I, Early Decision II, Summer Student Early Notification) add about half a step, and the commitment itself answers part of 'why here': Overall 2 → Accept; Overall 2- → Accept if MIND/FIT carries, otherwise Defer (Early Decision I, Summer Student Early Notification) or Waitlist (Early Decision II, which has no deferral); Overall 3+ or worse → Reject. In Regular Decision a generic application makes Overall 2 a Waitlist and Overall 2- a Reject. Defer and Waitlist are for files that are genuinely competitive, never a soft reject. Accept needs more than the absence of weaknesses: most excellent files are not admitted, and at UChicago what separates them is how the student thinks and why this College, not a higher score.",
    decide: (c) => {
      const carries = (c.one("MIND") && c.le("FIT", "2")) || (c.one("FIT") && c.le("MIND", "2"));
      if (c.le("OVR", "2+")) return c.A;
      if (!c.le("OVR", "2-")) return c.R;
      if (c.round === "early" && c.earlyRound !== "ea") return c.le("OVR", "2") || carries ? c.A : c.M;
      if (c.le("OVR", "2")) return carries && (c.distinct || c.tip) && !c.generic ? c.A : c.M;
      return c.generic ? c.R : c.M;
    },
  },
  institutionalValues: [
    "'At UChicago, you are more than your GPA or test score': no one piece of information 'alone determines whether you would be a good fit for the College' — 'show us who you are in your own voice'",
    "A 'contextual review': every applicant is read 'specifically within the high school they attend', and 'you would never be at a disadvantage… for not having pursued an opportunity that was not available to you'",
    "'Qualities of mind': UChicago 'values and celebrates novel ways of thinking and solving problems'; its essay questions 'can be approached with utter seriousness, complete fancy, or something in between' — 'Be original, creative, thought provoking… take a little risk, and have fun!'",
    "An education that is 'a lifelong dialogue across different perspectives and disciplines, an inclination to ask good questions and seek out knowledge, and a willingness to change perspectives after encountering new ideas'",
    "The Core: small, Socratic discussion classes on primary texts across the humanities, social sciences and sciences, for the first third of every student's degree — fit means wanting it",
    "Free expression is 'an essential element of the educational experience'",
    "Activities are read for 'what's meaningful, worthwhile, or interesting to you' — jobs, family responsibilities and interests pursued alone count as much as clubs and titles",
    "Applicants 'united by a compelling interest in learning and the power of ideas'",
  ],
  weightingNote:
    "At UChicago the essays carry more of the read than at its peers: the application essay is 'Very Important' on its Common Data Set while GPA, class rank and test scores are only 'Considered'. The extended essay shows how the student thinks and the 'Why UChicago' answer whether they want this College (the Core, argument, ideas for their own sake); activities are read for genuine curiosity rather than titles.",
  personalStatementMaxWords: 650,
  // 2026–27 UChicago Supplement, verbatim from collegeadmissions.uchicago.edu/apply/essay/ (read Oct 9, 2026). UChicago
  // sets no word limits: maxWords are its upper benchmarks ("500-700 words for the extended essay and 300-600 words
  // for the 'Why UChicago?' essay… by no means requirements"). The extended essay is choose-one, so a pick-one question
  // records which prompt; "Inspired by…" attributions are in the research notes.
  supplements: [
    { id: "uchicago_why", kind: "short_essay", maxWords: 600,
      prompt: "How does the University of Chicago, as you know it now, satisfy your desire for a particular kind of learning, community, and future? Please address with some specificity your own wishes and how they relate to UChicago. (No strict limit; UChicago suggests about 300–600 words.)" },
    { id: "uchicago_extended_prompt", kind: "short_answer", maxWords: 10, optionsFor: "uchicago_extended",
      options: [
        "1. How do thoughts eat?",
        "2. An artistic practice applied to a problem (James Webb origami)",
        "3. Your own mixed metaphor",
        "4. A new Olympic event for an everyday activity",
        "5. Mistaken Identity of Acronym (MIA)",
        "6. A past UChicago prompt, or a question of my own",
      ],
      prompt: "The extended essay is required and you choose one of six prompts (listed under the essay below). Select the extended essay prompt you answered." },
    { id: "uchicago_extended", kind: "short_essay", maxWords: 700,
      prompt: "Extended essay — answer the ONE prompt you selected above. (1) Food for thought: How do thoughts eat? (2) The James Webb Space Telescope, launched in 2021, utilized origami-inspired techniques to compactly store and deploy its sunshield in space. Choose an artistic practice and use its principles to propose an elegant solution to a problem. (3) Sometimes metaphors get mixed up. For one reason or another, one could say, “we'll burn that bridge when we get there” or “the world is your china shop”. Make up your own mixed metaphor. Explain how it could make sense, be understood, or even applied. (4) The Olympics have long celebrated the pinnacle of human athletic achievement. But what if they expanded to honor the mundane? Imagine a new Olympic event built around an everyday activity like speed dishwashing or competitive grocery bagging. How is it scored, officiated, and judged? Why is it a worthy addition? (5) AI: Allen Iverson. NASA, or the North American Saxophone Alliance. Share a potentially confounding, comedic, or captivating example of MIA (Mistaken Identity of Acronym) and tell us its backstory. (6) And, as always… the classic choose your own adventure option! In the spirit of adventurous inquiry, choose one of our past prompts (or create a question of your own). Be original, creative, thought provoking. Draw on your best qualities as a writer, thinker, visionary, social critic, sage, citizen of the world, or future citizen of the University of Chicago; take a little risk, and have fun! — If you chose (6), start your essay with the prompt you are answering. (No strict limit; UChicago suggests about 500–700 words.)" },
  ],
  sources: [
    "https://data.uchicago.edu/common-data-set/", // index of all five editions
    "https://data.uchicago.edu/files/2026/08/CDS_2025-2026_to_publish-1.pdf", // C1, C7, C9, C10 (C2 and C21 blank)
    "https://data.uchicago.edu/files/2025/08/CDS_2024-2025_to_publish.pdf",
    "https://data.uchicago.edu/files/2024/06/UChicago_CDS_2023-24.pdf",
    "https://data.uchicago.edu/files/2024/06/UChicago_CDS_2022-23.pdf",
    "https://data.uchicago.edu/files/2022/10/UChicago_CDS_2021-22.pdf", // level of interest was still "Considered"
    "https://collegeadmissions.uchicago.edu/apply/class-profile/",
    "https://collegeadmissions.uchicago.edu/apply/application/", // the four plans, dates, plan changes
    "https://collegeadmissions.uchicago.edu/apply/application/required-materials/", // No Harm testing, teachers, transcript in context
    "https://collegeadmissions.uchicago.edu/apply/application/optional-materials/", // video profile, supplements
    "https://collegeadmissions.uchicago.edu/apply/essay/", // 2026–27 prompts
    "https://collegeadmissions.uchicago.edu/apply/uchicago-admissions-faq/", // word benchmarks, counselor letter, interviews
    "https://collegeadmissions.uchicago.edu/what-decisions-mean/", // waitlist, "we do not make decisions based on… visited"
    "https://collegeadmissions.uchicago.edu/academics/academic-principles/", // the Core, free expression
    "https://collegeadmissions.uchicago.edu/apply/preparing/",
    "https://collegeadmissions.uchicago.edu/apply/application/first-generation/",
    "https://collegeadmissions.uchicago.edu/apply/application/questbridge/",
    "https://collegeadmissions.uchicago.edu/apply/application/chicago-public-schools/", // CPS Early Notification
    "https://summer.uchicago.edu/pre-college/admitted-students/ssen/", // Summer Student Early Notification ("ED0")
    "http://collegecatalog.uchicago.edu/thecollege/programsofstudy/", // List of Majors, 2026–27
    "https://news.uchicago.edu/story/unique-uchicago-essay-questions-spark-students-creativity", // what the essays are for
    "https://chicagomaroon.com/25875/news/university-chicagos-acceptance-rate-plummets-7-2-c/", // RD 4%, deferred 0.5% (Class of 2022)
    "https://chicagomaroon.com/25254/news/class-2021-numbers/", // survey: half via ED
    "https://chicagomaroon.com/39053/news/university-releases-common-data-set-for-first-time-shedding-light-on-admissions-process/",
    "https://chicagomaroon.com/43910/data/three-years-later-what-have-we-learned-from-the-uchicago-common-data-set/",
    "https://chicagomaroon.com/53303/news/uchicago-enrolled-more-male-fewer-black-undergraduates-last-year/",
    "https://chicagomaroon.com/51541/viewpoints/editorial/ed0-makes-admissions-less-equitable-and-less-transparent/",
    "https://chicagomaroon.com/48296/news/uchicago-sued-in-class-action-over-early-decision-admissions-practices/",
    "https://athletics.uchicago.edu/sports/2023/6/12/recruiting-prospective-student-athletes.aspx", // Division III
  ],
};
