import type { CollegeConfig } from "./index";

// Majors by school: admissions.duke.edu/academic-possibilities ("Majors, Minors & Certificates", Oct 2026), keeping
// the entries marked B.A., B.S., B.S.E. or Co-major. Verify each cycle. That page lists Theater Studies, Visual
// Arts, Visual & Media Studies, Cinematic Arts and Creative Writing as minors only, so they aren't here; recheck
// against the Trinity catalog. The application asks for "preliminary academic interests" and we couldn't see the
// Common App drop-down, so three choices and majors-only are assumptions (see application_requirements.md).
const TRINITY_MAJORS = [
  "Undecided",
  "African & African American Studies", "Art History", "Asian & Middle Eastern Studies", "Biology", "Biophysics",
  "Brazilian & Global Portuguese", "Chemistry", "Classical Civilization", "Classical Languages", "Computer Science",
  "Cultural Anthropology", "Dance", "Earth & Climate Sciences", "Economics", "English", "Environmental Sciences",
  "Environmental Sciences & Policy", "Evolutionary Anthropology", "French & Francophone Studies",
  "Gender, Sexuality & Feminist Studies", "German", "Global Culture & Theory", "Global Health (co-major)", "History",
  "Interdepartmental Major", "International Comparative Studies", "Italian Studies", "Linguistics",
  "Marine Science & Conservation", "Mathematics", "Medieval & Renaissance Studies", "Music", "Neuroscience",
  "Philosophy", "Physics", "Political Science", "Program II (self-designed)", "Psychology", "Public Policy",
  "Religious Studies", "Romance Studies", "Russian", "Slavic & Eurasian Studies", "Sociology",
  "Spanish, Latin American, & Latino/a Studies", "Statistical Science",
];
const PRATT_MAJORS = [
  "Undecided",
  "Biomedical Engineering", "Civil Engineering", "Electrical & Computer Engineering", "Environmental Engineering",
  "IDEAS: Interdisciplinary Engineering & Applied Science", "Mechanical Engineering",
];

// Duke's course guidance for every applicant (admissions.duke.edu/apply, 2026–27).
const COURSES =
  "Duke asks applicants to 'enroll in the best available and most challenging courses': four years of English and at least three each of mathematics, natural sciences, world language and social studies, five academic courses a year, and 'advanced-level work in as many areas as reasonable, regardless of your intended major' (AP or IB for some students, honors, accelerated or college courses for others).";

// "We want to emphasize that the following questions are optional. We invite you to answer one of the three if
// you believe that doing so will add something meaningful that is not already addressed elsewhere in your
// application. (250 word limit)" The note in each prompt is ours.
const OPTIONAL = "(Optional: Duke invites you to answer at most one of its three optional questions, only if it adds something not already in your application; 250 words.) ";

export const DUKE: CollegeConfig = {
  id: "duke",
  name: "Duke University",
  location: "Durham, NC",
  // Class of 2030 (The Chronicle, Dec 2025 and Mar 2026): 847 ED admits of 6,159 (13.8%; 116 of them QuestBridge
  // matches) + 2,083 RD admits of 55,776 (3.7%) = 2,930 of 61,935 (4.7%). Class of 2029: 4.8% on decision day
  // (849 + 1,953); final 5.2% with waitlist admits (CDS 2025–26 C1: 2,910 of 55,541 completed applications;
  // 1,749 enrolled, yield 60%). Duke leaves CDS C21 (ED counts) and the C2 waitlist counts blank.
  admitRate: 0.047,
  admitRateNote:
    "Class of 2030: 2,930 admits from 61,935 applicants (≈4.7%; Early Decision 847 of 6,159, ≈13.8%; Regular Decision 2,083 of 55,776, ≈3.7%). Class of 2029: ≈4.8% on decision day, 5.2% after the waitlist. Duke says of Trinity and Pratt that 'it is not easier or harder to be admitted to one program or another' and has never published applicants by school.",
  earlyRoundName: "Early Decision",
  earlyAdmitRate: 0.138,
  // RD: Class of 2030 (2,083 of 55,776); Duke leaves the waitlist counts blank, so the waitlist is taken to be as
  // large as the admitted group. ED: 847 of 6,159 admitted; the deferred share is from the Class of 2022 split
  // (21% admitted, 22% deferred, 57% denied), hence estimated.
  outcomeShares: { regular: { admit: 0.037, middle: 0.037, estimated: true }, early: { admit: 0.138, middle: 0.24, estimated: true } },
  roundPolicy: {
    // The boost: Duke's own FAQ sentence plus the gap; its size (half a step) is our estimate. The default early
    // outcome: the only published split is the Class of 2022's (4,090 applied, 875 admitted, 882 deferred, so
    // ≈73% of non-admits denied). See research_notes/Duke admissions reader model/stats_and_values.md §2.
    early:
      "Duke's Early Decision is binding: an admitted student must enroll. Unlike the non-binding early rounds at Harvard, Stanford, MIT and Yale, binding ED is a real plus here, and Duke says so: 'Applying early decision has an advantage in the admissions process.' ED admitted ≈13.8% for the Class of 2030 (847 of 6,159) against ≈3.7% in Regular Decision, and fills about half the entering class. Duke enrolls only ≈60% of the students it admits, so a committed applicant matters to it. Part of the gap is the pool, though: 116 of the 847 early admits were QuestBridge Match scholars, recruited athletes commit early, and most legacy applicants apply ED. So for an unhooked file treat ED as about half a rating step at the margin: a file that would be on the edge in Regular Decision (a Waitlist there) can be admitted in ED; ED never lifts a file that isn't competitive, and the academic bar is the same in both rounds. Duke gives most early applicants a final answer (the last split it published, for the Class of 2022: about 21% admitted, 22% deferred, 57% denied), so Reject is the normal outcome for any file that isn't competitive; use Defer for a competitive file that is still undecided — where senior grades or the full pool would settle it — not as a soft reject. A deferral at Duke is a live outcome: 220 deferred applicants were admitted in Regular Decision for the Class of 2029.",
    regular:
      "Regular Decision fills about half the class from about nine-tenths of the applicants: ≈3.7% admitted (Class of 2030: 2,083 of 55,776), among the lowest round rates anywhere, and most of those admitted hold offers from other top universities. Deferred Early Decision applicants are reconsidered alongside. Applying RD is neither a plus nor a minus; it's the baseline the ED plus is measured against. Duke publishes no waitlist counts; the evidence there is points to roughly 90–110 students a year admitted from it: Waitlist is for admit-worthy files that lost out on room, not a soft reject.",
  },
  // CDS 2025–26 C9 (Fall 2025 enrolled): SAT 1510/1550/1570 (Math 770/790/790), ACT 34/35/35, from the 48% who
  // sent an SAT and the 27% who sent an ACT, so these describe submitters and overstate the class.
  sat: { p25: 1510, p50: 1550, p75: 1570 },
  act: { p25: 34, p50: 35, p75: 35 },
  testPolicy:
    "Test-optional for 2026–27: 'Students who apply without SAT or ACT scores this year will not be at a disadvantage in our consideration of their applications', and 'choosing not to have SAT or ACT scores considered will not impact your admissions decision'. Scores that are sent are considered (test scores are 'Considered' on Duke's Common Data Set, below the transcript, letters and activities), superscored, and no longer given a numerical reader rating. A file without scores is read on the transcript and must not be marked down for it.",
  testRequired: false,
  // Unverified: the application asks for "preliminary academic interests"; three is our assumption. Majors come
  // from the chosen school (see undergradSchools / majorsFor); this top-level list is Trinity's.
  majorChoices: 3,
  majors: TRINITY_MAJORS,
  requiredRecommenders: { counselor: 1, teacher: 2 },
  recommenderNote:
    "Duke requires three letters: one from your school counselor and two from teachers 'who have taught you in major academic courses (English, mathematics, social studies, sciences, world languages), preferably within the last two years of secondary school'. One optional personal recommendation (an employer, mentor or anyone who knows you well) is accepted.",
  // "You may submit one (1) optional arts supplement to be evaluated by a Duke University faculty member in that
  // program or department" (cinematic arts, dance, music, photography, theater, visual arts). No research or
  // maker supplement: "Duke does not accept resumes, research abstracts, and media files."
  acceptsArtsPortfolio: true,
  artsPortfolioKinds: ["film", "dance", "music", "theater", "visual_art"], // cinematic arts, dance, music, photography, theater, visual arts
  // Legacy: CDS "Considered"; the interim dean describes ≈100 places (≈6% of the class) for children of alumni who
  // stay involved with the university. Faculty/staff children: no evidence of a preference, so hidden.
  hookLabels: { legacy: "Legacy at Duke (parent attended)", facultyStaffChild: null },
  hookPolicy:
    "Recruited athletes (ACC, Division I) are a strong hook. Legacy is 'Considered' on Duke's Common Data Set: Duke describes about 100 places a year (roughly 6% of the class) going to children of alumni who have stayed involved with the university, and most legacy applicants apply Early Decision — a moderate plus at the margin, never decisive, and more in ED than in Regular Decision. First-gen/low-income changes how every achievement should be read (first generation is 'Considered'; 14% of the Class of 2029 are first-generation and 22% Pell-eligible, and Duke is a QuestBridge partner). Coming from North or South Carolina is something Duke says it values (state residency is 'Considered') but no selection advantage has been published: note it, don't rate it. 'Demonstrated interest' is, in Duke's words, 'not a plus factor in our process': visits and contacts never count, and what Duke looks for instead is 'demonstrated knowledge' in the Why Duke essay. Alumni interviews are optional, offered to only some applicants, and 'not being offered an interview does not affect your chances of admission'; this file has none, so nothing is missing there. Answering none of the optional essays is not a negative. Sibling attendance is noted but not weighted.",
  // The four rated categories, the 1–5 scale and the sum are Duke's, as its dean described them to The Chronicle
  // in Feb 2024 (six categories summed to 30 before; essays and test scores no longer rated). NOT published: which
  // end is strongest (we read 5 as strongest), whether the four are still summed, any anchor, any cut-off. The
  // anchors, the holistic rating HOL and the decision mapping are ours, calibrated to ≈4.7% overall, ≈3.7% RD,
  // ≈13.8% ED with ED denying most non-admits. See research_notes/Duke admissions reader model/rating_model.md.
  readerRubric: {
    best: "high",
    modifiers: "none",
    total: { label: "Total of the three categories rated here", of: ["CURR", "GRADES", "EC"] },
    note: "Duke's dean has said its readers rate four categories from 1 to 5 (curriculum, grades, recommendations and extracurriculars), that essays and test scores stopped getting a number in 2024, and that the categories used to be added into one score. Duke hasn't published which end of the scale is strongest (we read 5 as strongest), what earns each number, or whether the four are still added up. Recommendations aren't rated here, because the letters can't be read: the total is of the other three, out of 15. Those anchors, the holistic read and how they map to a decision are ours, not Duke's.",
    ratings: [
      { id: "CURR", label: "Curriculum strength", max: 5,
        description: "The strength of the student's curriculum, judged against what their school offers ('the courses you've taken from what's available to you'). Rigor is 'Very Important' on Duke's Common Data Set. 5 = the most demanding programme the school offers, with advanced work (AP, IB, honors or college courses) across English, mathematics, science, world language and social studies through senior year, five academic courses a year — common among serious applicants here; 4 = most demanding in most areas, with one or two lighter choices; 3 = a solid college-prep programme with some advanced work, noticeably short of the hardest track available; 2 = little advanced work where it was offered; 1 = below a college-prep programme. The share of offered APs taken is not the measure; the hardest track in the core subjects is. A student isn't marked down for courses their school doesn't offer. The coursework should fit the chosen school (see the school note: Pratt requires calculus and strongly recommends physics; a Pratt file without calculus can't be above 3)." },
      { id: "GRADES", label: "Grades in academic courses", max: 5,
        description: "Academic performance: 'individual grades in academic courses, overall GPA, and class rank (when available)'. GPA is 'Very Important' and class rank 'Important' on Duke's Common Data Set. 5 = essentially all A's in academic courses, at or near the top of the class — common among serious applicants here; 4 = mostly A's with a few B's; 3 = a mix of A's and B's, or a clear dip; 2 = B's and below in core subjects; 1 = readiness in question. Read the trend and the context (illness, family circumstances, a school change). Test scores are not part of this rating: Duke no longer rates them, and a file without scores is rated on the transcript alone and never marked down for it." },
      { id: "EC", label: "Extracurricular activities", max: 5,
        description: "Activities, work, family responsibilities, research, service and creative work ('Very Important', with talent). Duke likes 'well-rounded and well-lopsided students who will make an impact on our campus and in our community' and is 'more interested in seeing sustained commitment rather than a long list'. 5 = distinctive: national-level achievement or real impact beyond the school, sustained over years — rare; 4 = sustained commitment with leadership or clear impact at school or regional level, or substantial work or family responsibility — typical of admits; 3 = solid participation with few distinctive signals; 2 = light or scattered involvement; 1 = very little (not a negative if work, family obligations or a long commute take the time — say so)." },
      { id: "HOL", label: "Holistic read", max: 5,
        description: "Our own rating for what Duke now reads without a number: the essays ('insight into who the unique person is'; 'content and insight matter more than style'), character and personal qualities ('Very Important'), a submitted test score, and how well the student and Duke match ('ambition and curiosity, talent and persistence, energy and humanity'; students who 'make things better and treat others well'). It answers Duke's distinction between a competitive applicant and a compelling one. 5 = compelling: a specific, memorable person whom Duke would clearly be different for having — rare, a few percent of applicants; 4 = admit-worthy: clear, specific evidence of character and of a real match with Duke — common among competitive files; 3 = positive but like many others: competent, generic, or could be sent to any university; 2 = thin or prestige-driven; 1 = real concerns. Without essays, rate from activities and the chosen school on the no-essay assumption (essays typical of the pool: neutral). Answering none of the optional essays is not a negative, and a missing interview or test score is never one." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "Calibrate to Duke's pool: ≈4.7% admitted overall, ≈3.7% in Regular Decision and ≈13.8% in binding Early Decision. That is the same band as Harvard, Yale, Princeton and Penn, with submitted scores as high as Stanford's and MIT's (SAT median 1550), and stricter than Northwestern or Cornell; the decision is the same for Trinity and Pratt ('it is not easier or harder to be admitted to one program or another'). Use the ratings the way Duke's dean describes them: the rated categories are 'a partial but useful way' of 'identifying competitive applicants', and 'many, many more factors' decide. So first the total of CURR + GRADES + EC (out of 15; these thresholds are our calibration, Duke publishes none): 13 or more = competitive; 11–12 = competitive only with HOL 5 or a hook or need; 10 or less = not competitive → Reject. Most competitive applicants are denied, so the total never earns an Accept by itself; the decision then follows HOL, and HOL 1–2 is always Reject. Regular Decision: HOL 5 → Accept. HOL 4 → Accept with EC 5, or a total of 14–15 and something that sets the file apart, or a hook or need; otherwise Waitlist. HOL 3 → Waitlist with a total of 14–15, otherwise Reject. Early Decision adds about half a step: HOL 5 → Accept. HOL 4 → Accept with EC 4 or better; otherwise Defer. HOL 3 → Defer with a total of 14–15, otherwise Reject. In Regular Decision a generic application makes HOL 4 a Waitlist and HOL 3 a Reject. Accept needs more than the absence of weaknesses: strong numbers make an applicant competitive, not compelling.",
    decide: (c) => {
      const [t, h] = [c.total ?? 0, c.n("HOL")];
      if (!(t >= 13 || (t >= 11 && (h === 5 || c.tip))) || h <= 2) return c.R;
      if (h === 5) return c.A;
      if (c.round === "early") return h === 4 ? (c.n("EC") >= 4 ? c.A : c.M) : t >= 14 ? c.M : c.R;
      if (h === 4) return (c.n("EC") === 5 || (t >= 14 && c.distinct) || c.tip) && !c.generic ? c.A : c.M;
      return t >= 14 && !c.generic ? c.M : c.R;
    },
  },
  // "When you apply to Duke, you must apply to either the Trinity College of Arts & Sciences or the Pratt School
  // of Engineering… It is not easier or harder to be admitted to one program or another" (FAQ), so no per-school
  // admitRate or decisionGuide. Admits by school are published (Class of 2030 ED: 674 Trinity / 173 Pratt);
  // applicants by school never are.
  undergradSchools: [
    { id: "trinity", name: "Trinity College of Arts & Sciences",
      note: `Duke's liberal arts college and its larger school (about four-fifths of each class): the arts, humanities, natural sciences and social sciences; 'every Duke undergraduate student takes classes in Trinity College'. Students list preliminary academic interests and declare a major later, so read the interests as a direction, not a commitment. ${COURSES} Duke offers no pre-medicine, pre-business or pre-law majors.`,
      majors: TRINITY_MAJORS,
      majorChoices: 3,
      supplements: [] },
    { id: "pratt", name: "the Pratt School of Engineering",
      note: `Engineering (about one-fifth of each class): biomedical, civil, electrical and computer, environmental and mechanical engineering, and the interdisciplinary IDEAS degree; Duke describes its engineers as learning 'to solve problems by combining all the best knowledge of every academic discipline'. ${COURSES} 'For students applying to the Pratt School of Engineering, we require coursework in calculus and strongly recommend physics.' Duke says Pratt is neither easier nor harder to enter than Trinity; what differs is that the calculus must be there and physics should be, and that the file should show real interest in engineering (building, research, competitions, advanced math and science).`,
      majors: PRATT_MAJORS,
      majorChoices: 3,
      recommenderNote: "Pratt School of Engineering: 'at least one recommendation should be from a math or science teacher.'",
      supplements: [] },
  ],
  // Duke's own words: admissions.duke.edu/what-we-look-for and /apply; the essay line is Guttentag in The
  // Chronicle (Feb 2024); the last bullet is the interim dean to the Arts & Sciences Council (Apr 2026) — a stated
  // priority with no published mechanism for first-years, so it is a value here and not a decision tip.
  institutionalValues: [
    "'We're looking for students ready to respond to those opportunities intelligently, creatively, and enthusiastically. We like ambition and curiosity, talent and persistence, energy and humanity'",
    "'We think about what you have accomplished within the context of your opportunities and challenges'",
    "Five primary factors: the rigor of the academic program, grades in academic courses, the letters of recommendation, extracurricular activities, and 'the quality of thought and expression in the application essay'",
    "'Students who demonstrate intellectual strengths, a love of learning, a sense of imagination and open-mindedness, and a commitment to their communities; we seek students who make things better and treat others well'",
    "'Well-rounded and well-lopsided students who will make an impact on our campus and in our community': 'sustained commitment rather than a long list'",
    "Essays are read for the person, not the prose: 'insight into who the unique person is whose application we're reading'; 'content and insight matter more than style'",
    "'Demonstrated knowledge' of Duke, shown in the application itself, rather than demonstrated interest",
    "A genuine, demonstrated interest in the arts and humanities, or in climate, sustainability and civil and environmental engineering, is something Duke's admissions office says it is looking for; a listed major without the record behind it is not",
  ],
  weightingNote:
    "At Duke the numbers (curriculum, grades, letters, activities) show whether a file is competitive; what decides is whether it is compelling: sustained commitment with real impact, essays that show a specific person, and a Why Duke answer that shows knowledge of Duke rather than interest in it.",
  personalStatementMaxWords: 650,
  // Duke 2026–27 short essays, verbatim (admissions.duke.edu/apply, "the 2026-27 application cycle"): two required
  // and one optional chosen from three, 250 words each. The titles before the optional prompts are Duke's.
  supplements: [
    { id: "duke_why", kind: "short_essay", maxWords: 250,
      prompt: "What is your impression of Duke as a university and community, and why do you believe it is a good match for your goals, values, and interests? If there is something specific that attracts you to our academic offerings in Trinity College of Arts and Sciences or the Pratt School of Engineering, or to our co-curricular opportunities, feel free to include that, too." },
    { id: "duke_community", kind: "short_essay", maxWords: 250,
      prompt: "We all belong to communities defined by place, faith, family, culture, interests or shared experience. Tell us about a community that has shaped who you are, any way it has set you apart, and what you've learned from being part of it that you hope to bring to Duke." },
    { id: "duke_viewpoints", kind: "short_essay", maxWords: 250,
      prompt: `${OPTIONAL}Viewpoints and experiences: We believe a wide range of viewpoints and experiences is essential to maintaining Duke's vibrant living and learning community. Please share anything in this context that might help us better understand you and your potential contributions to Duke.` },
    { id: "duke_disagreement", kind: "short_essay", maxWords: 250,
      prompt: `${OPTIONAL}Difference of opinion: Meaningful dialogue often involves respectful disagreement. Provide an example of a difference of opinion you've had with someone you care about. What did you learn from it?` },
    { id: "duke_excited", kind: "short_essay", maxWords: 250,
      prompt: `${OPTIONAL}Something you are excited about: What's the last thing that you've been really excited about?` },
  ],
  sources: [
    "https://admissions.duke.edu/apply/", // 2026–27 requirements, prompts, testing, letters, interviews, arts supplement, Pratt coursework
    "https://admissions.duke.edu/what-we-look-for/", // "five primary factors", mission
    "https://admissions.duke.edu/resources/", // FAQ: ED advantage, Trinity vs Pratt "not easier or harder", demonstrated knowledge
    "https://admissions.duke.edu/academic-possibilities/", // majors by degree
    "https://admissions.duke.edu/wp-content/uploads/2025/12/2029ClassProfile.pdf", // Class of 2029 profile
    "https://ir.provost.duke.edu/sites/default/files/CDS_PDF_2025-2026-20260622-website-published-version.pdf", // C1, C7, C8, C9 (C2 counts and C21 blank)
    "https://provost.duke.edu/sites/default/files/CDS%202021-22%20FINAL_2.pdf", // 88 admitted from the waitlist, Fall 2021
    "https://www.dukechronicle.com/article/2024/02/duke-university-undergraduate-admissions-changes-numerical-rating-standardized-testing-essays-covid-test-optional-ai-generated-college-consultants", // the reader ratings
    "https://www.insidehighered.com/news/quick-takes/2024/02/21/duke-stops-assigning-numeric-values-essays-test-scores",
    "https://yourcollegeboundkid.com/2025/02/05/interview-217-christoph-guttentag-on-understanding-how-duke-makes-admissions-decisions/", // show notes only: 1–5 rubric, competitive vs compelling
    "https://dukechronicle.com/article/duke-university-early-decision-admissions-numbers-class-of-2030-20251218",
    "https://today.duke.edu/2025/12/duke-announces-first-members-class-2030",
    "https://dukechronicle.com/article/duke-university-regular-decision-class-of-2030-acceptance-rate-3-percent-admits-students-20260331",
    "https://www.dukechronicle.com/article/2024/12/duke-university-early-decision-class-of-2029-12-8-percent-acceptance-rate-increased-applications-admitted-north-carolina-questbridge",
    "https://www.dukechronicle.com/article/2025/03/duke-university-regular-decision-results-class-of-2029-record-low-3-67-percent-acceptance-rate-total-4-8-percent", // 220 deferred applicants admitted in RD; Trinity/Pratt RD admits
    "https://www.dukechronicle.com/article/2025/04/duke-university-admissions-over-time-early-decision-regular-decision-admits-declining-acceptance-rate-more-applications", // trend since 2000
    "https://today.duke.edu/2017/12/duke-accepts-875-early-decision-applicants", // the last published deferral count (Class of 2022)
    "https://dukechronicle.com/article/duke-chronicle-admissions-officers-discuss-enrollment-targets-challenges-in-arts-and-sciences-council-diversity-artificial-intelligence-transfers-academics-20260410", // legacy ≈100 places; field priorities
    "https://www.dukechronicle.com/article/duke-university-first-year-survey-students-paths-to-duke-class-of-2029-application-process-regular-early-decision-20260420", // waitlist and deferral shares, legacies in ED
  ],
};
