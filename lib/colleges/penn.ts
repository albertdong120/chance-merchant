import type { CollegeConfig } from "./index";

// Penn Engineering's degree programs, from admissions.upenn.edu/academics/exploring-academics/majors-minors
// (2026–27). Penn asks for an intended major only from Penn Engineering applicants. Visual and
// Interactive Computing is left out on purpose: applicants reach it as a program (VIC below),
// with its own essay. Verify each cycle.
const SEAS_MAJORS = [
  "Undecided",
  "Artificial Intelligence",
  "Bioengineering",
  "Chemical and Biomolecular Engineering",
  "Computer Engineering",
  "Computer Science",
  "Electrical Engineering",
  "Materials Science and Engineering",
  "Mechanical Engineering and Applied Mechanics",
  "Biomedical Science (BAS)",
  "Computer Science (BAS)",
];

export const PENN: CollegeConfig = {
  id: "penn",
  name: "University of Pennsylvania",
  location: "Philadelphia, PA",
  // Penn has withheld its round-by-round results since 2022 and hasn't announced a Class of 2030
  // admit rate. Class of 2029 from the CDS 2025–26 (C1): 3,570 admits of 72,544 (4.9%; Penn
  // announced 3,530, before waitlist admits). Class of 2030: 61,264 applicants, 2,415 enrolled.
  admitRate: 0.049,
  admitRateNote:
    "Class of 2029: 3,570 admits from 72,544 applicants (≈4.9%, Penn's most selective year on record). Penn didn't publish a Class of 2030 admit rate (61,264 applicants, 2,415 enrolled, 52% of the class admitted Early Decision).",
  earlyRoundName: "Early Decision",
  // CDS 2025–26 C21 (Class of 2029): 1,266 admitted of 9,503 ED applicants (13.3%). Class of 2030 ED
  // (≈7,800 applicants) wasn't published.
  earlyAdmitRate: 0.133,
  // CDS, Class of 2029. RD ≈3.7%; waitlist 3,252 offered of 72,544 applicants. ED: 1,266 of 9,503 admitted; the
  // deferred share is from the last published split (Class of 2016: ≈74% of non-admits denied), hence estimated.
  outcomeShares: { regular: { admit: 0.037, middle: 0.045 }, early: { admit: 0.133, middle: 0.22, estimated: true } },
  roundPolicy: {
    early:
      "Penn's Early Decision is binding: an admitted student must enroll and withdraw every other application. Unlike the non-binding early rounds at Harvard, Stanford, MIT and Yale, binding ED is a real plus at Penn. ED fills about half the class (52% of the Class of 2030) and was admitted at ≈13.3% (Class of 2029: 1,266 of 9,503) against ≈3.7% in Regular Decision. Much of that gap is hooks, though: recruited athletes apply ED, and legacies were about 23% of ED admits (Class of 2023). So for an unhooked file treat ED as about half a rating step at the margin: a file that would be on the edge in Regular Decision (a Waitlist there) can be admitted in ED; ED never lifts a file that isn't competitive at Penn. Penn rejects most of the ED applicants it doesn't admit (last published, Class of 2016: ≈74% of non-admits denied, ≈26% deferred), and only deferred applicants are reconsidered in Regular Decision, where about 1 in 10 has been admitted. Reject is the normal outcome for any file that isn't competitive; use Defer only for a competitive file that is still undecided — where senior grades or the full pool would settle it — not as a soft reject. A deferred applicant is released from the binding commitment.",
    regular:
      "Regular Decision is Penn's main round for the half of the class not filled in ED: ≈3.7% admitted (Class of 2029: ≈2,300 admits from ≈63,000 RD applicants), with deferred ED applicants reconsidered alongside. Applying RD is neither a plus nor a minus; it's the baseline the ED plus is measured against. Penn keeps a large waitlist and admits few from it (Class of 2029: 3,252 offered, 2,566 accepted a place, 60 admitted): Waitlist is for admit-worthy files that lost out on room, not a soft reject.",
  },
  // Class of 2030 Incoming Class Profile (Sept 2026), the first test-required cycle since 2020:
  // middle 50% SAT 1440–1550, ACT 33–35. The p50s are estimates from the score bands (63% of SATs
  // were 1500+, 56% of ACTs 35–36). CDS 2025–26 C9 (Class of 2029, test-optional, ≈70% submitted):
  // EBRW 740/760/770, Math 770/790/800, ACT 34/35/35.
  sat: { p25: 1440, p50: 1520, p75: 1550 },
  act: { p25: 33, p50: 35, p75: 35 },
  testPolicy:
    "SAT or ACT required for 2026–27 (reinstated in 2025; Class of 2030 was the first test-required cycle since 2020), superscored, with a hardship waiver available in the application. There's no minimum score; Penn says testing is 'only a fraction of insight' into academic performance, and test scores are 'Considered' (not 'Very Important') on its Common Data Set.",
  testRequired: true,
  // Penn asks for an intended major only from Penn Engineering applicants (one choice); see
  // undergradSchools. This top-level list is that same Penn Engineering list.
  majorChoices: 1,
  majors: SEAS_MAJORS,
  // admissions.upenn.edu/how-to-apply/preparing-your-application/letters-of-recommendation
  requiredRecommenders: { counselor: 1, teacher: 1 },
  recommenderNote:
    "Penn requires a counselor letter and one letter from a teacher in a core subject (math, science, history, English or foreign language), ideally from junior or senior year and someone who knows you well — 'not necessarily the ones who gave you the best grade'. One more letter is optional: a second teacher (not in the same subject) or someone like a supervisor, mentor or coach who adds a perspective missing elsewhere. Penn reviews only one extra letter, and not sending one never hurts.",
  // Penn reviews portfolios only for VIC applicants (and architecture transfers); see the VIC program.
  acceptsArtsPortfolio: false,
  // Penn's own definition of a legacy: "either a child or grandchild of alumni" (What Penn Looks For)
  hookLabels: { legacy: "Legacy at Penn (parent or grandparent attended)" },
  hookPolicy:
    "Recruited athletes (Ivy League, Division I; about 10% of Penn students compete in varsity sports) are a strong hook. Legacy — a child or grandchild of Penn alumni — is 'Considered' on Penn's Common Data Set: a moderate plus, not decisive for an otherwise uncompetitive file. Legacies were about 23% of ED admits (Class of 2023), but Penn no longer tells legacies to apply ED, so don't add legacy weight for the round beyond the ED plus itself. Children of Penn faculty/staff are a moderate plus. First-gen/low-income changes how every achievement should be read (first generation is 'Considered'; 20% of the Class of 2030 are first-gen and ≈21% Pell-eligible). Demonstrated interest is 'Considered' at Penn, and binding ED is its clearest form; nothing else in the file should be read as interest or its absence. Sibling attendance is noted but not weighted. Penn has no interviews ('Not Considered'; alumni conversations ended in 2025–26), so nothing is missing there.",
  // Penn's own reader card, from the field definitions of Penn's student-records data warehouse
  // (provider.www.upenn.edu, undated; it still lists SAT Critical Reading, so before 2016): two
  // readers each give an Academic and a Non-Academic rating, "'1' is lowest; '9' is highest", and a
  // reader action (Admit / Unclear / Reject); there is also a 1–9 Academic Index computed from the
  // record (formula not public, so not modelled). The value anchors and the decision mapping are
  // OUR reconstruction, calibrated to ≈4.9% overall, ≈3.7% RD, ≈13% ED, ED rejecting most
  // non-admits, and ≈2% of the waitlist admitted. See research_notes/Penn admissions reader model/.
  readerRubric: {
    best: "high",
    modifiers: "none",
    note: "Penn's readers rate each file Academic and Non-Academic on 1–9 (9 highest), per Penn's own admissions-records documentation (pre-2016). What each value means and how the ratings map to a decision are our reconstruction from Penn's public statements and data, not Penn's own guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 9,
        description: "Penn's Academic rating: readiness for the academic challenges of the school or program applied to. Rigor and GPA are 'Very Important' on Penn's Common Data Set, class rank 'Important', test scores only 'Considered'. Penn asks: 'Are you taking advantage of rigorous courses available in your high school?' and 'Do your grades in core subject areas show you are prepared for the specific academic program you are applying for?' 9 = rare (≈1%): at the very top of a most-demanding program AND academic work recognized beyond school (national olympiad-level results, substantive research with results, original scholarship); 8 = top grades in the most rigorous program available and SAT ≈1500+ / ACT 34+ — typical of admits; 7 = excellent: near-top grades in a demanding program, SAT ≈1450–1490 / ACT 33 — clears Penn's bar; 6 = strong with gaps: some B's in core subjects, less than the most rigorous program available, or SAT ≈1400–1440 / ACT 31–32; 5 = solid college-prep record but below Penn's typical range; 4 or lower = readiness in question (uneven core grades, scores well below range). The coursework must fit the school applied to, as Penn states it: Penn Engineering wants physics and mathematics, particularly calculus; Wharton mathematics including calculus; Nursing the sciences, particularly chemistry and biology; the College a balanced, advanced curriculum. Missing those when the school offered them costs about a point. Read in context: Penn reviews each school's profile, and a student isn't marked down for courses their school doesn't offer." },
      { id: "NONACAD", label: "Non-Academic", max: 9,
        description: "Penn's Non-Academic rating: everything outside the transcript — activities, character, the essays, likely letters. Essay, recommendations and character are 'Very Important' at Penn; activities, talent, volunteer and paid work 'Important'. Penn reads activities for 'pursuit of knowledge, contribution, and purpose', says 'a well-rounded student can contribute just as much as a \"pointy\" focused student', and counts work and family responsibilities as much as clubs. 9 = singular: national or international distinction or impact AND exceptional character or contribution — very rare; 8 = a strong admit case: real impact or leadership beyond the school, specific evidence of contribution to others (Franklin's 'service to society'), a genuine voice and a precise case for this school or program — typical of admits; 7 = clearly strong: sustained leadership or contribution at school or regional level, good essays — competitive, like many strong applicants, most of whom aren't admitted; 6 = positive, solid involvement with few distinctive signals; 5 = generally positive but thin; 4 or lower = little involvement or concerns (low involvement is not a negative if work, family obligations or a long commute take the time — say so). Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral)." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "Penn's readers each recommend Admit, Unclear or Reject; here Unclear is Waitlist (RD) or Defer (ED). Anything with ACAD 6 or lower or NONACAD 6 or lower is Reject in both rounds. NONACAD 9 with ACAD 7+, or NONACAD 8 with ACAD 8+ → Accept in both rounds. The edge files are NONACAD 8 with ACAD 7, and NONACAD 7 with ACAD 8+: in Regular Decision they are Accept with a hook or need (a recruited athlete; first-gen/low-income with standout achievement) or something that sets the file apart for the chosen school or program, otherwise Waitlist; in Early Decision, which adds about half a step, they are Accept. NONACAD 7 with ACAD 7 → in Regular Decision Waitlist if something sets the file apart, otherwise Reject; in Early Decision Defer. In Regular Decision a generic application makes the edge files a Waitlist and NONACAD 7 with ACAD 7 a Reject. Accept is scarce (≈3.7% in RD, ≈13% in ED including hooked applicants); most excellent, fully qualified files are not admitted, and no single number decides a file.",
    decide: (c) => {
      const [a, n] = [c.n("ACAD"), c.n("NONACAD")];
      if (a <= 6 || n <= 6) return c.R;
      if (n === 9 || (n === 8 && a >= 8)) return c.A;
      const edge = (n === 8 && a === 7) || (n === 7 && a >= 8);
      if (c.round === "early") return edge ? c.A : c.M;
      if (edge) return (c.tip || c.distinct) && !c.generic ? c.A : c.M;
      return c.distinct && !c.generic ? c.M : c.R;
    },
  },
  undergradSchools: [
    { id: "college", name: "the College of Arts and Sciences",
      note: "Strong preparation in a balanced and advanced college preparatory curriculum; curiosity about the world and ways of thinking about it; interest in putting knowledge into practice to make the world a better place; interest in productive dialogue with people of different vantage points; willingness to struggle with difficult academic questions. No major is asked for — students declare at the end of sophomore year.",
      supplements: [
        { id: "penn_college", kind: "short_essay", maxWords: 200, prompt: "The College of Arts and Sciences is designed to foster discovery and connection. Describe something you are curious about—something you'd like to learn more about or find a new approach to—and how you might pursue that curiosity in the College." },
      ] },
    { id: "wharton", name: "the Wharton School",
      note: "An interest in business to fuel positive change to advance the world's economic and social well-being; demonstrated leadership; strong preparation in mathematics, including calculus. No major is asked for — Wharton students choose concentrations at Penn.",
      supplements: [
        { id: "penn_wharton", kind: "short_essay", maxWords: 200, prompt: "Wharton prepares its students to make an impact by applying business methods and economic theory to real-world problems, including economic, political, and social issues. Discuss a current issue of importance to you and how you hope a Wharton education would help you explore it." },
      ] },
    { id: "seas", name: "Penn Engineering (School of Engineering and Applied Science)",
      note: "An ability to innovate, design, and practically apply scientific discoveries; expressed reasons for pursuing an engineering education; strong preparation in physics and mathematics, particularly calculus. The only Penn school that asks for an intended major (students declare at the end of the first year).",
      majors: SEAS_MAJORS,
      supplements: [
        { id: "penn_seas", kind: "short_essay", maxWords: 200, prompt: "Penn Engineering prepares its students to become leaders in technology by combining a strong foundation in the natural sciences and mathematics with depth of study in focused disciplinary majors. Describe how you plan to pursue your engineering interests at Penn, particularly within the intended major you selected." },
      ] },
    { id: "nursing", name: "Penn Nursing (School of Nursing)",
      note: "A commitment to patient care and advanced practice nursing; a desire to explore issues in health care and research; strong preparation in the sciences, particularly chemistry and biology. Everyone earns a BSN, so no major is asked for.",
      supplements: [
        { id: "penn_nursing", kind: "short_essay", maxWords: 200, prompt: "Penn Nursing intends to meet the health needs of society in a global and multicultural world by preparing its students to impact healthcare by advancing science. Why are you applying to Nursing, where do you see yourself professionally in the future, and how will you contribute to our mission of promoting equity in healthcare?" },
      ] },
  ],
  // admissions.upenn.edu/academics/exploring-academics/specialized-degree-programs (2026–27). A program
  // applicant may name a single-degree school as a "secondary choice"; in ED they choose whether it is
  // reviewed in ED too or held for RD. Alternates are those named on each program's own pages
  // (Huntsman, LSM: College or Wharton; M&T: Wharton or Engineering); for NHCM, VIPER and VIC no page
  // we found restricts it, so all four schools are allowed. Vagelos MLS isn't applied to on the
  // application (admitted College students are invited), so it isn't listed.
  programs: [
    { id: "huntsman", short: "Huntsman",
      name: "Huntsman Program in International Studies and Business",
      degrees: "BA in International Studies (the College) + BS in Economics (Wharton)",
      size: "class size not published",
      alternateSchools: ["college", "wharton"],
      note: "A genuine interest in both business and international affairs; academically accomplished; leadership potential and a global perspective. Applicants choose one of eleven target languages and are 'expected to have achieved intermediate-level proficiency' in it (the program's FAQ says applicants 'typically demonstrate advanced language proficiency'), and every student spends a semester abroad where it's spoken. First-year entry only: no internal or external transfers.",
      supplements: [
        { id: "penn_huntsman_language", kind: "short_answer", maxWords: 1,
          options: ["Arabic", "Chinese (Mandarin)", "French", "German", "Hindi", "Italian", "Japanese", "Korean", "Portuguese", "Russian", "Spanish"],
          prompt: "Applicants to the Huntsman Program in International Studies and Business must choose one of eleven target languages. Please select your target language." },
        { id: "penn_huntsman_language_exp", kind: "short_essay", maxWords: 200, prompt: "Describe your experience with the target language you selected. You may wish to share the length of time you’ve studied or used this language, how you’ve learned it, the skills you’ve acquired, and/or the skills you still wish to develop. Please also explain why you are interested in studying this language and the region(s) of the world where it is spoken." },
        { id: "penn_huntsman_why", kind: "short_essay", maxWords: 400, prompt: "The Huntsman Program supports the development of globally-minded scholars who become engaged citizens, creative innovators, and ethical leaders in the public, private, and non-profit sectors in the United States and around the world. What draws you to a dual degree in international studies and business, and how would you use what you learn to address a global issue where these two domains intersect?" },
      ] },
    { id: "mt", short: "M&T",
      name: "Jerome Fisher Program in Management and Technology (M&T)",
      degrees: "BS in Economics (Wharton) + BSE or BAS (Penn Engineering)",
      size: "50–55 admitted a year from thousands of applicants",
      alternateSchools: ["wharton", "seas"],
      note: "'Extraordinary leadership, creativity, initiative, and teamwork in high school'; students who 'excelled academically in the most demanding classes, including physics and calculus'; meaningful extracurricular experiences. M&T's own essays ask how the student will use both engineering and business perspectives and what they created, designed, improved or built — builders with a business sense. M&T says applying 'does not diminish your chances overall for admission' to Penn.",
      supplements: [
        { id: "penn_mt_why", kind: "short_essay", maxWords: 400, prompt: "Explain how you will use the M&T program to pursue problems or opportunities that require both engineering and business perspectives." },
        { id: "penn_mt_built", kind: "short_essay", maxWords: 200, prompt: "Describe something you created, designed, improved, or built. What motivated you, and what did you learn from the process?" },
      ] },
    { id: "lsm", short: "LSM",
      name: "Roy and Diana Vagelos Program in Life Sciences and Management (LSM)",
      degrees: "BA in a life science (the College) + BS in Economics (Wharton)",
      size: "first-year cohort capped at 24",
      alternateSchools: ["college", "wharton"],
      note: "Reviewed by a committee of Penn admissions officers and the LSM program directors, looking for 'a good fit between the applicant and the program': strong academic and extracurricular achievement, especially in the sciences ('the most rigorous science and math courses available'), leadership potential, and genuine interest in connecting science and business. Research is welcome but not required; business experience is 'neither expected nor required'. LSM's essay asks for the ideas that draw the student to the intersection, not career plans.",
      supplements: [
        { id: "penn_lsm", kind: "short_essay", maxWords: 400, prompt: "The Vagelos Life Sciences & Management (LSM) program brings together two powerful modes of understanding—scientific inquiry and strategic thinking—to prepare students to engage thoughtfully and creatively with some of the most complex challenges of our time. What questions, problems, or opportunities would you hope to explore through LSM, and how might the integration of life sciences and management shape your approach to them? Focus on the ideas, values, or questions that draw you to this intersection, rather than how LSM might advance your career, and make sure this essay is distinct from your single-degree application." },
      ] },
    { id: "nhcm", short: "NHCM",
      name: "Nursing and Health Care Management (NHCM)",
      degrees: "BSN (Penn Nursing) + BS in Economics (Wharton)",
      size: "class size not published",
      alternateSchools: ["college", "wharton", "seas", "nursing"],
      note: "An interest in both nursing and health care management, with a clear idea of how the combination serves the student's goals. Both halves apply: Nursing looks for a commitment to patient care and preparation in chemistry and biology; Wharton for leadership and mathematics including calculus.",
      supplements: [
        { id: "penn_nhcm", kind: "short_essay", maxWords: 400, prompt: "Describe your interest in nursing and health care management, and how Penn's coordinated dual-degree program in nursing and business would help you meet your goals. Please ensure that this essay is distinct from your single-degree application, if applicable." },
      ] },
    { id: "viper", short: "VIPER",
      name: "Roy and Diana Vagelos Integrated Program in Energy Research (VIPER)",
      degrees: "BA in physics, chemistry, math or earth and environmental science (the College) + BSE in engineering (Penn Engineering)",
      size: "about 25–30 students per cohort",
      alternateSchools: ["college", "wharton", "seas", "nursing"],
      note: "'Successful VIPER candidates have strong academic backgrounds in STEM fields', shown through the most advanced math and science available (AP/IB where offered); applications are evaluated 'holistically' for 'fit and potential to excel in the program'. Prior research or energy experience is not required, but relevant experiences belong in the essay. Students do energy research in the summers.",
      supplements: [
        { id: "penn_viper_majors", kind: "short_essay", maxWords: 200, prompt: "VIPER students pursue dual degrees in science or math and engineering. Which major combination(s) interest you most right now and why? Your response to this prompt is not binding; students often shift majors as they learn more through the program. See available VIPER majors on our website." },
        { id: "penn_viper_why", kind: "short_essay", maxWords: 400, prompt: "Describe your interest in the VIPER program, including how any past experiences (academic, research, extracurricular, etc.) have shaped your interest in energy science and technology, and how you envision participation in VIPER fitting into your future goals." },
      ] },
    { id: "vic", short: "VIC",
      name: "BSE in Visual and Interactive Computing (VIC)",
      degrees: "BSE in Visual and Interactive Computing (Penn Engineering, with Weitzman School of Design electives; formerly Digital Media Design)",
      size: "class size not published",
      alternateSchools: ["college", "wharton", "seas", "nursing"],
      acceptsArtsPortfolio: true,
      note: "Computer science integrated with the creative arts (animation, interface design, games, VR). It's 'first and foremost an engineering degree', so Penn Engineering's preparation applies (physics and calculus). A portfolio is recommended — 5–12 pieces or up to 5 minutes of video showing visual creative ability (drawings, 3D or animation, games, apps, interfaces; not generative-AI output) — and Penn reviews portfolios only for VIC applicants.",
      supplements: [
        { id: "penn_vic", kind: "short_essay", maxWords: 400, prompt: "Discuss how your interests align with the Visual and Interactive Computing (VIC) program at the University of Pennsylvania." },
      ] },
  ],
  // "What Penn Looks For", the Activities and Writing pages and the Academics page (2026–27), condensed.
  institutionalValues: [
    "Students inspired to emulate Benjamin Franklin by being in 'service to society' — to their community, the city of Philadelphia, and the wider world",
    "'Open-minded and curious, inventive and practical, making connections across fields, imperfect but self-improving, and relentlessly focused on enhancing social good'",
    "Ready for Penn's academic challenges: taking advantage of the rigorous courses available, with core-subject grades that show preparation for the specific school or program applied to",
    "A comprehensive, whole-person review that 'doesn't favor any one component' and considers 'the entirety of your context' — 'there is no formula'",
    "Activities show how a student spends time and energy — pursuit of knowledge, contribution, and purpose; 'a well-rounded student can contribute just as much as a \"pointy\" focused student', and work and family responsibilities count",
    "Writing should be 'precise when explaining both why you are applying to Penn and why you have chosen to apply to that specific undergraduate school', and add what the rest of the application doesn't",
  ],
  weightingNote:
    "At Penn the heaviest parts are read through the chosen school or program: activities and essays should show why this school and how the student would contribute (Franklin's 'service to society'), and Penn says well-rounded and focused students contribute equally — a spike helps but isn't required.",
  personalStatementMaxWords: 650,
  // 2026–27 Penn short answers (admissions.upenn.edu/how-to-apply/preparing-your-application/writing),
  // verbatim. Every applicant answers these two; the school's own prompt (or the alternate school's,
  // for a program applicant) and any program essays come from undergradSchools/programs above.
  // Penn's limits are 50–200 / 50–400 words; we record the maximum.
  supplements: [
    { id: "penn_thanks", kind: "short_essay", maxWords: 200, prompt: "Write a short thank-you note to someone you have not yet thanked and would like to acknowledge. (We encourage you to share this note with that person, if possible, and reflect on the experience!)" },
    { id: "penn_community", kind: "short_essay", maxWords: 200, prompt: "How will you explore community at Penn? Consider how Penn will help shape your perspective, and how your experiences and perspective will help shape Penn." },
  ],
  sources: [
    "https://ira.upenn.edu/penn-numbers/common-data-set", // CDS 2025–26 (C1, C2, C7, C9, C21)
    "https://admissions.upenn.edu/how-to-apply/resources-programs/incoming-class-profile", // Class of 2030
    "https://www.thedp.com/article/2025/06/penn-admissions-rate-class-2029",
    "https://www.thedp.com/article/2025/12/penn-class-of-2030-early-decision-admissions-results",
    "https://www.thedp.com/article/2026/03/penn-regular-decision-2026-results-class-of-2030",
    "https://www.thedp.com/article/2018/12/upenn-early-decision-ed-admissions-release-class-of-2023-ivy-league", // legacy share of ED admits
    "https://thedp.com/article/2011/12/early_decision_admit_rate_drops_slightly", // last published ED deferrals
    "https://www.thedp.com/article/2012/02/early_decision_deferrals_remain_loyal_to_penn",
    "https://thedp.com/article/2023/03/penn-legacy-admissions-policy-changes-university",
    "https://admissions.upenn.edu/how-to-apply/first-year-applicants",
    "https://admissions.upenn.edu/how-to-apply/resources-programs/glossary", // deferral releases the ED commitment
    "https://admissions.upenn.edu/how-to-apply/preparing-your-application/testing",
    "https://admissions.upenn.edu/how-to-apply/preparing-your-application/writing",
    "https://admissions.upenn.edu/how-to-apply/preparing-your-application/high-school-preparation",
    "https://admissions.upenn.edu/how-to-apply/preparing-your-application/letters-of-recommendation",
    "https://admissions.upenn.edu/how-to-apply/preparing-your-application/activities",
    "https://admissions.upenn.edu/how-to-apply/preparing-your-application/supplementary-materials",
    "https://admissions.upenn.edu/how-to-apply/what-penn-looks-for",
    "https://admissions.upenn.edu/how-to-apply/first-year-applicants/student-athletes",
    "https://admissions.upenn.edu/academics/exploring-academics/majors-minors",
    "https://admissions.upenn.edu/academics/exploring-academics/specialized-degree-programs",
    "https://ask.admissions.upenn.edu/support/solutions/articles/157000361119-how-does-early-decision-work-for-coordinated-dual-degrees-cdds-can-i-apply-early-decision-to-a-cdd",
    "https://huntsman.upenn.edu/admissions/",
    "https://huntsman.upenn.edu/faq/",
    "https://fisher.wharton.upenn.edu/admissions/",
    "https://fisher.wharton.upenn.edu/admissions/faqs/",
    "https://lsm.upenn.edu/admissions/general-information",
    "https://lsm.upenn.edu/admissions/preparing-for-LSM",
    "https://www.viper.upenn.edu/admissions",
    "https://www.viper.upenn.edu/program/program-snapshot",
    "https://vagelosmls.sas.upenn.edu/faq/", // MLS: invited after admission, not applied to
    "https://provider.www.upenn.edu/computing/da/dw/student/srsadmission.e.html", // reader ratings 1–9
  ],
};
