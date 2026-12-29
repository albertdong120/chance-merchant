import type { CollegeConfig } from "./index";

export const MIT: CollegeConfig = {
  id: "mit",
  name: "Massachusetts Institute of Technology",
  location: "Cambridge, MA",
  // Class of 2030 (The Tech, Mar 2026): 1,299 admits from 28,349 applicants. Class of 2029
  // (official stats page): 1,334 of 29,281 (4.6%), incl. 10 off the waitlist.
  admitRate: 0.046,
  admitRateNote:
    "Class of 2030: 1,299 admits from 28,349 applicants (≈4.6%), per The Tech; MIT's stats page still shows the Class of 2029 (1,334 of 29,281, ≈4.6%). US applicants ≈5.4%, international ≈2.0%.",
  earlyRoundName: "Early Action",
  // Class of 2030 EA: 655 of 11,883 (5.5%); 7,738 deferred (65%), 2,703 rejected (23%).
  earlyAdmitRate: 0.055,
  // EA: Class of 2030 (655 of 11,883 admitted, ≈65% deferred). RA: ≈2.4% of the combined regular pool admitted;
  // waitlist 561 offered of 29,281 applicants (Class of 2029).
  outcomeShares: { regular: { admit: 0.024, middle: 0.019 }, early: { admit: 0.055, middle: 0.65 } },
  roundPolicy: {
    early:
      "MIT's Early Action is non-binding and non-restrictive, and MIT says there is no difference in review or criteria between EA and Regular Action — no advantage either way beyond hearing earlier. Give NO boost for applying early. The higher EA admit rate (≈5.5% vs ≈2.5% for new RA applicants) reflects a self-selected pool, not an easier bar. MIT defers most early applicants it doesn't admit (Class of 2030: ≈65% deferred, ≈23% rejected) and rereads them 'anew' in Regular Action, where only ≈2–3% of deferred applicants are eventually admitted. Defer is the normal outcome for any academically ready, plausible file that isn't an admit now; Reject is for files that are clearly not ready for MIT's math/science core or clearly not competitive (a denied EA applicant can't reapply in RA).",
    regular:
      "Regular Action is MIT's main round, where deferred EA applicants are reread alongside new applicants (≈2.4% of that combined pool admitted). Applying RA is neither a plus nor a minus. The waitlist is an unranked yield buffer and almost no one comes off it (0–32 a year recently; 10 of 561 for the Class of 2029): Waitlist is for files that were strong in committee and admit-worthy but lost out on room, not a soft reject.",
  },
  // Class of 2029 enrolled (CDS 2025–26, C9). MIT reports no GPA data.
  sat: { p25: 1520, p50: 1550, p75: 1570 },
  act: { p25: 34, p50: 35, p75: 35 },
  mathSection: { sat: { p25: 780, p75: 800 }, act: { p25: 34, p75: 36 } },
  testPolicy:
    "SAT or ACT required (reinstated from the Class of 2027). MIT singles out the math section, and doesn't weigh scores beyond the point where preparedness is established — a perfect score isn't preferred.",
  testRequired: true,
  // MIT's application asks for one "course of interest" from a drop-down; students are admitted
  // to the Institute and declare at the end of first year. Choice doesn't affect admission.
  majorChoices: 1,
  requiredRecommenders: { counselor: 1, teacher: 2 }, // two teachers + the Secondary School Report
  recommenderNote:
    "MIT recommends one teacher in math or science and one in humanities, social science or a language (not a hard requirement). The counselor's Secondary School Report is required; a counselor letter is optional, and one optional supplemental letter is allowed (most admits don't send one). A research mentor's letter goes through the Research Supplement.",
  acceptsArtsPortfolio: true, // music/theater and visual art/architecture via SlideRoom (no creative-writing portfolio)
  artsPortfolioKinds: ["music", "theater", "visual_art", "architecture"],
  extraPortfolios: ["maker", "research"],
  activitySlots: 4, // "There is only enough space to list four things"
  jobsSeparate: true, // "another section on the MIT application where you can describe any jobs you've had"
  hookPolicy:
    "MIT does NOT consider legacy or alumni relations (Common Data Set: Not Considered), and demonstrated interest is not considered. MIT is Division III with no athletic slots or likely letters: a coach's support is a modest plus weighed with the rest of the file, under the same academic bar. First-gen/low-income changes how every achievement should be read (MIT weighs economic, geographic and educational background). Sibling attendance is noted but not weighted.",
  hookLabels: {
    legacy: null, // not considered at MIT
    facultyStaffChild: null, // MIT says it doesn't consider alumni/relations; no published faculty-child preference
    recruitedAthlete: "Supported by an MIT coach (Division III)",
  },
  // MIT has never published reader scales. These are OUR reconstruction from what MIT
  // staff have said publicly: a two-axis read (academic readiness as a threshold, then
  // personal "match"), the eight "What we look for" values, and CDS 2025–26 factor
  // weights (character the only Very Important factor). Calibrated to MIT's numbers:
  // ≈4.6% admitted, EA ≈65% deferred, waitlist ≈0. See research_notes/MIT admissions reader model/.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "MIT doesn't publish its reader scales. These ratings are our reconstruction from MIT admissions officers' public statements and MIT's published data, not MIT's own card.",
    ratings: [
      { id: "ACAD", label: "Academic readiness", max: 5,
        description: "A THRESHOLD for MIT's required core (two semesters of calculus and of calculus-based physics for every major; MIT has no remedial math). Weigh math and science above all: the hardest math/science track available, grades in it, and the math section score. 1 = far past the core: college-level math/physics beyond calculus done well, top national/international academic results (USAMO/IMO-level, an IPhO/IOI team) or original scholarship — rare; 2 = clearly ready and strong: the most rigorous math and science available including calculus and physics, top grades, SAT Math ≈780+ / ACT Math 35+ — typical of admits; 3 = ready, with small gaps (a missing physics course, SAT Math ≈740–770, a B in a core math/science class); 4 = questionable preparation for the calculus/physics core (no calculus by graduation where it was available, SAT Math under ≈720, uneven math/science grades); 5 = not ready. Both 2 and 3 clear the bar — beyond readiness MIT says scores don't matter, so a 1 needs evidence beyond tests and grades. Read in context: a student whose school offers no calculus is not marked down for that." },
      { id: "INIT", label: "Initiative & hands-on creativity", max: 5,
        description: "What the student does on their own, beyond requirements, for its own sake: building, research, self-teaching, starting things, taking risks. STEM and making count most, but intensity in anything (music, writing, a job, a community project) counts — MIT says 'choose quality over quantity'. 1 = rare: work that experts would recognize at a national level — USAMO/MOP, RSI, an ISEF grand award or Regeneron STS finalist, a maker project MIT faculty would call remarkable; 2 = substantial self-driven projects or research with real results (AIME qualifier, a regional/state science fair winner, a built product or tool people use, a serious independent project); 3 = solid involvement and some initiative, mostly within existing structures; 4 = little beyond class; 5 = none. Don't require competitions or research — most admits have neither — and read access in context. Activities done to look good for MIT ('applying sideways' in reverse) don't earn a high rating." },
      { id: "MATCH", label: "Match & character", max: 5,
        description: "The match between the student and MIT, which MIT says drives selection; character is the only 'Very Important' factor on MIT's Common Data Set. Collaboration over competition; kindness and responsibility to the communities they're part of ('be nice'); risk-taking and not being afraid to fail; alignment with MIT's mission (using science and technology to make the world better — 'tutoring a single kid in math changes the world'); hands-on, curious, excited about doing; balance and fun ('MIT is NOT all about work'). Mostly from the short responses, activities and likely letters. 1 = exceptional, would visibly improve the lives of classmates — very rare; 2 = strong, specific evidence of several match qualities (≈ admits); 3+ = clearly positive but like many strong applicants; 3 = generally positive, few specific signals; 4 = little match evidence, or a solitary, résumé-driven file; 5 = concerns. Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 5,
        description: "Holistic rating — how this file would fare in MIT's committees, where about a dozen people discuss every admit by consensus. 1 = a clear admit: ready, with match and initiative that stand out even among admits — always admitted; 2 = a strong case in committee: ready with real match and initiative signals (2+ is usually admitted, 2 about half the time, 2- usually not); 3 = highly qualified and like most of the pool — MIT turns down far more qualified applicants than it admits (3+ = a strong file but like many others; rarely admitted); 4 = academically qualified but little sign of match or initiative; 5 = not ready for MIT's core." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "The decision follows OVR (Overall). ACAD 4 or worse → Reject whatever else is in the file. Overall 1 or 2+ → Accept. Overall 2 → Accept if INIT or MATCH is a 1; otherwise Defer (EA) / Waitlist (RA). Overall 2- → Defer (EA) / Waitlist (RA). Overall 3+ to 3- → Defer in EA (MIT defers most plausible files) and Reject in RA. Overall 4 or worse → Reject. In Regular Action a generic application makes Overall 2 a Waitlist and Overall 2- a Reject. There is no golden ticket: MIT has turned down students with remarkable single achievements, so no one item makes an Accept on its own — Accept needs readiness plus strong match. Accept is scarce (≈4–5% of applicants); most excellent, fully qualified files are not admitted. We don't see the alumni interview; a missing interview is never held against the student.",
    decide: (c) => {
      if (!c.le("ACAD", "3-")) return c.R;
      if (c.le("OVR", "2+")) return c.A;
      if (c.le("OVR", "2")) return (c.one("INIT") || c.one("MATCH")) && !c.generic ? c.A : c.M;
      if (c.le("OVR", "2-")) return c.generic ? c.R : c.M;
      return c.round === "early" && c.le("OVR", "3-") ? c.M : c.R;
    },
  },
  // Undergraduate SB programs (catalog.mit.edu/degree-charts), labelled with MIT's Course numbers.
  // Verify each cycle against the catalog. STS is second-major only, so it's left out.
  majors: [
    "Undecided",
    "Course 1 — Civil and Environmental Engineering",
    "Course 1-12 — Climate System Science and Engineering",
    "Course 2 — Mechanical Engineering",
    "Course 2-A — Engineering (Mechanical, flexible)",
    "Course 2-OE — Mechanical and Ocean Engineering",
    "Course 3 — Materials Science and Engineering",
    "Course 3-C — Archaeology and Materials",
    "Course 4 — Architecture",
    "Course 4-B — Art and Design",
    "Course 5 — Chemistry",
    "Course 5-7 — Chemistry and Biology",
    "Course 6-3 — Computer Science and Engineering",
    "Course 6-4 — Artificial Intelligence and Decision Making",
    "Course 6-5 — Electrical Engineering with Computing",
    "Course 6-7 — Computer Science and Molecular Biology",
    "Course 6-9 — Computation and Cognition",
    "Course 6-14 — Computer Science, Economics, and Data Science",
    "Course 7 — Biology",
    "Course 8 — Physics",
    "Course 9 — Brain and Cognitive Sciences",
    "Course 10 — Chemical Engineering",
    "Course 10-B — Chemical-Biological Engineering",
    "Course 11 — Planning",
    "Course 11-6 — Urban Science and Planning with Computer Science",
    "Course 12 — Earth, Atmospheric, and Planetary Sciences",
    "Course 14-1 — Economics",
    "Course 14-2 — Mathematical Economics",
    "Course 15-1 — Management",
    "Course 15-2 — Business Analytics",
    "Course 15-3 — Finance",
    "Course 16 — Aerospace Engineering",
    "Course 17 — Political Science",
    "Course 18 — Mathematics",
    "Course 18-C — Mathematics with Computer Science",
    "Course 20 — Biological Engineering",
    "Course 21 — Humanities",
    "Course 21A — Anthropology",
    "Course 21E — Humanities and Engineering",
    "Course 21S — Humanities and Science",
    "Course 21G — Global Studies and Languages",
    "Course 21H — History",
    "Course 21L — Literature",
    "Course 21M — Music",
    "Course 21T — Theater Arts",
    "Course 21W — Writing",
    "Course 22 — Nuclear Science and Engineering",
    "Course 24-1 — Philosophy",
    "Course 24-2 — Linguistics and Philosophy",
    "CMS — Comparative Media Studies",
  ],
  // "What we look for" (mitadmissions.org/apply/process/what-we-look-for), condensed.
  institutionalValues: [
    "The match between the applicant and the Institute drives selection — grades and scores show preparedness, but match decides",
    "Alignment with MIT's mission: using science and technology to make the world better, at any scale ('tutoring a single kid in math changes the world')",
    "Collaborative and cooperative spirit — the core of the community; people who help each other, not lone competitors",
    "Initiative and risk-taking — seizing opportunities, taking challenging coursework, not only planning to succeed but not afraid to fail",
    "Hands-on creativity — excited about doing and building, not only thinking (mens et manus)",
    "Intensity, curiosity and excitement — quality over quantity; doing things for their own sake, not to get in",
    "Balance between work and play — MIT is not all about work",
    "Character and responsibility to the communities you're part of",
  ],
  weightingNote:
    "Match runs through all three: collaboration, initiative and risk-taking, and hands-on creativity pursued for its own sake. At MIT strong math/science preparation is the gate, and match decides among the many who clear it.",
  personalStatementMaxWords: null,
  // 2026–27 MIT application (mitadmissions.org/apply/firstyear/essays-activities-academics), verbatim
  // except the field-of-study note ("Applicants select from a drop-down list"), adapted to our form.
  // Essays "approximately 100–200 words each"; short responses "40 to 50 words each". MIT enforces limits.
  supplements: [
    { id: "mit_field", kind: "short_essay", maxWords: 200, prompt: "What field of study appeals to you the most right now? (Pick it as your field of study above.) Reflect on what has led you to this interest." },
    { id: "mit_path", kind: "short_essay", maxWords: 200, prompt: "While some reach their goals following well-trodden paths, others blaze their own trails achieving the unexpected. In what ways have you done something different than what was expected in your educational journey?" },
    { id: "mit_problems", kind: "short_essay", maxWords: 200, prompt: "How have your personal and academic experiences influenced the types of problems you would want to tackle with an MIT education and the impact you aim to make on your community?" },
    { id: "mit_challenge", kind: "short_essay", maxWords: 200, prompt: "How did you manage a situation or challenge that you didn't expect? What did you learn from it?" },
    { id: "mit_fun", kind: "short_answer", maxWords: 50, prompt: "What do you do just for fun?" },
    { id: "mit_admire", kind: "short_answer", maxWords: 50, prompt: "Who is someone you admire, whether you know them personally or look up to them from afar? Tell us why." },
    { id: "mit_topic", kind: "short_answer", maxWords: 50, prompt: "What's a topic, academic or non-academic, that you could talk about for hours?" },
    { id: "mit_generalist", kind: "short_answer", maxWords: 50, prompt: "MIT values both \"generalists\" with varied interests and \"specialists\" who focus deeply on one or a few passions. Which do you think best describes you, and why?" },
  ],
  sources: [
    "https://mitadmissions.org/apply/firstyear/essays-activities-academics/",
    "https://mitadmissions.org/apply/process/what-we-look-for/",
    "https://mitadmissions.org/apply/process/selection/",
    "https://mitadmissions.org/apply/process/stats/",
    "https://ir.mit.edu/projects/2025-26-common-data-set/",
    "https://mitadmissions.org/apply/firstyear/letters-of-recommendation/",
    "https://mitadmissions.org/apply/firstyear/portfolios-additional-material/",
    "https://mitadmissions.org/blogs/entry/we-are-reinstating-our-sat-act-requirement-for-future-admissions-cycles/",
    "https://mitadmissions.org/blogs/entry/applying_sideways/",
    "https://mitadmissions.org/help/faq/legacy/",
    "https://mitadmissions.org/help/faq/early-action-ea-regular-action-ra/",
    "https://production.thetech.com/2025/12/18/class-of-2030-ea",
    "https://www.thetech.com/2026/03/19/class-of-2030-rd",
    "https://catalog.mit.edu/degree-charts/",
  ],
};
