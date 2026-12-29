import type { CollegeConfig, SupplementPrompt } from "./index";

// Majors by college: admissions.berkeley.edu/academics/academic-programs-majors (scraped 13 Oct 2026). The page nests
// concentrations under majors and the scrape flattened them, so the split between major and concentration below is
// our reading of it: verify inside the UC application each cycle. "Undeclared" options are open to first-year
// applicants only. The application takes a primary major and an alternate, but "UC Berkeley only guarantees the
// review of the primary major" and "it is possible, and likely, that applicants are not reviewed for an alternate
// major" (application tips page), so one major is asked for here.
const LS_MAJORS = [
  "Undeclared – Arts and Humanities", "Undeclared – Biological Sciences", "Undeclared – Interdisciplinary Studies",
  "Undeclared – Mathematical and Physical Sciences", "Undeclared – Social Sciences",
  "African American Studies", "American Studies", "Analytics (Operations Research and Management Science)", "Ancient Greek and Roman Studies",
  "Anthropology", "Applied Mathematics", "Art, History of", "Art, Practice of", "Asian American and Asian Diaspora Studies",
  "Astrophysics", "Celtic Studies", "Chemistry", "Chicanx Latinx Studies", "Chinese Language and Culture", "Cognitive Science",
  "Comparative Literature", "Dance and Performance Studies", "Dutch Studies", "Earth and Planetary Science", "East Asian Humanities",
  "East Asian Religion, Thought, and Culture", "Economics", "Educational Sciences", "English", "Ethnic Studies", "Film and Media",
  "French", "Gender and Women's Studies", "Geography", "German", "Global Studies", "Greek and Latin", "History",
  "Integrative Biology", "Interdisciplinary Studies", "Italian Studies", "Japanese Language and Culture", "Korean Language and Culture",
  "Legal Studies", "Linguistics", "Mathematics", "Media Studies", "Middle Eastern Languages and Culture", "Molecular and Cell Biology",
  "Music", "Native American Studies", "Neuroscience", "Philosophy", "Physics", "Political Economy", "Political Science", "Psychology",
  "Public Health", "Rhetoric", "Scandinavian", "Slavic", "Social Welfare", "Sociology", "South and Southeast Asian Studies",
  "Spanish and Portuguese", "Theater and Performance Studies",
];
// The same page; M.E.T. takes Aerospace, Bioengineering, Civil, EECS, Industrial Engineering and Operations Research,
// Materials Science, Mechanical and Undeclared Engineering (the page's M.E.T. list).
const ENGINEERING_MAJORS = [
  "Undeclared Engineering",
  "Aerospace Engineering", "Bioengineering", "Civil Engineering", "Electrical and Computer Engineering",
  "Electrical Engineering & Computer Sciences", "Energy Engineering", "Engineering Mathematics and Statistics", "Engineering Physics",
  "Environmental Engineering Science", "Environmental Engineering", "Industrial Engineering and Operations Research",
  "Materials Science and Engineering", "Mechanical Engineering", "Nuclear Engineering",
];
const RAUSSER_MAJORS = [
  "Undeclared",
  "Conservation and Resource Studies", "Ecosystem Management and Forestry", "Environmental Economics and Policy", "Environmental Sciences",
  "Genetics and Plant Biology", "Microbial Biology", "Molecular Environmental Biology", "Nutrition & Metabolic Biology", "Society and Environment",
];

// Admit rates by college: Berkeley's Office of Planning and Analysis, "UG Admissions" dashboard
// (public.tableau.com/app/profile/opaucb/viz/UGAdmissions/ExecSummary; the view exports as .csv), freshman
// entrants, academic year 2025–26 (the fall 2025 class, the newest there). 2024–25 in brackets in each note.
// The dashboard gives rates, not counts. They are a year older than the overall rate below (fall 2026), which fell
// from 11.4% to 10.5%, so each is a little high for this cycle. No admitted GPA is published by college.
const rate = (r25: string, r24: string) => `fall 2025 freshman admit rate ${r25} (${r24} the year before), from Berkeley's Office of Planning and Analysis; fall 2026 by college isn't out`;

// The university's overall rate for the year the college rates are from (CDS 2025–26 C1: 14,524 of 126,864).
const FALL_2025 = 0.114;

// The colleges whose rates sit at about half the university's or less: an Overall 2 is not enough there (readerRubric.decide).
const BERKELEY_MOST_SELECTIVE = ["haas", "engineering", "cdss", "ced"];
// Rausser admits at about 1.7 times the university's rate.
const BERKELEY_MOST_OPEN = ["rausser"];

// The eight Personal Insight Questions, verbatim from
// admission.universityofcalifornia.edu/how-to-apply/applying-as-a-freshman/personal-insight-questions.html (13 Oct
// 2026; the page carries no cycle label, and 2026–27 guides list the same eight: secondary). "You will have 8
// questions to choose from. You must respond to only 4 of the 8 questions. Each response is limited to a maximum
// of 350 words." They go to every UC campus the student applies to, so none of them is about Berkeley.
const PIQS: string[] = [
  "Describe an example of your leadership experience in which you have positively influenced others, helped resolve disputes or contributed to group efforts over time.",
  "Every person has a creative side, and it can be expressed in many ways: problem solving, original and innovative thinking, and artistically, to name a few. Describe how you express your creative side.",
  "What would you say is your greatest talent or skill? How have you developed and demonstrated that talent over time?",
  "Describe how you have taken advantage of a significant educational opportunity or worked to overcome an educational barrier you have faced.",
  "Describe the most significant challenge you have faced and the steps you have taken to overcome this challenge. How has this challenge affected your academic achievement?",
  "Think about an academic subject that inspires you. Describe how you have furthered this interest inside and/or outside of the classroom.",
  "What have you done to make your school or your community a better place?",
  "Beyond what has already been shared in your application, what do you believe makes you a strong candidate for admissions to the University of California?",
];
const PIQ_PROMPTS: SupplementPrompt[] = PIQS.map((prompt, i) => ({ id: `berkeley_piq_${i + 1}`, kind: "short_essay", prompt, maxWords: 350, group: "piq" }));

export const BERKELEY: CollegeConfig = {
  id: "berkeley",
  name: "University of California, Berkeley",
  location: "Berkeley, CA",
  // Fall 2026 (preliminary; "admission offers as of June 17, 2026"): UC Office of the President fact-sheet tables.
  // Admits, table 1a of the admissions fact sheet: California 9,445, other U.S. 3,155, international 1,367, total
  // 13,967. Applicants, table 1a of the applications tables: 76,201 / 31,707 / 25,220, total 133,128. Berkeley's own
  // profile page (an estimate "as of 8/2026") has 13,992 of 133,157 and rounds to 11%. Fall 2025, Common Data Set
  // 2025–26 C1: 14,524 of 126,864 (11.4%), 6,687 enrolled.
  admitRate: 0.105,
  admitRateNote:
    "Fall 2026, preliminary: 13,967 first-year offers from 133,128 applicants (≈10.5%), by the UC Office of the President's count as of 17 June 2026. Fall 2025: 14,524 of 126,864 (≈11.4%), 6,687 enrolled. Berkeley admits by college, and the colleges differ about 3.5-fold (≈5% at Haas to ≈18% at Rausser, fall 2025).",
  // No early round: CDS C21 (Early Decision) and C22 (Early Action) are both "N". One filing period for every UC
  // campus: the application opens August 1 and is submitted October 1 – November 30 (Berkeley's first-year policy
  // page, updated June 2026; the fall 2026 cycle closed December 1, 2025).
  earlyRoundName: null,
  earlyAdmitRate: null,
  regularRoundName: "the UC application's single round",
  // Waitlist, CDS 2025–26 C2 (fall 2025): 9,102 offered, 6,479 accepted, 0 admitted ("Updated May 2026"), unranked.
  // Fall 2024 and 2023 (26 and 1,191 admitted) are from consultant summaries of the CDS: unverified here.
  // 9,102 / 126,864 = 7.2% of the pool; the fall 2026 count comes with the next CDS, hence `estimated`.
  outcomeShares: { regular: { admit: 0.105, middle: 0.072, estimated: true } },
  roundPolicy: {
    regular:
      "The University of California has one application and one round: no Early Decision and no Early Action. The UC application opens August 1 and is submitted between October 1 and November 30; first-year decisions come by the end of March. Timing inside the filing period has no effect, so give no boost or penalty for it. Every UC campus a student applies to reads the same application 'simultaneously, yet independently', and Berkeley can't see where else the student applied. Berkeley 'does not conduct interviews', and level of interest is 'Not Considered' on its Common Data Set. The waitlist is 'for first-year applicants who were not offered admission due to space limitations'; it 'is not ranked', and nobody was admitted from it for fall 2025 (9,102 offered a place, 6,479 accepted, 0 admitted), so Waitlist is for a file Berkeley would admit if it had room, and in most years it ends as a denial. A share of College of Letters and Science admits are placed in the Fall Program for First Semester (their first fall taught in a separate cohort); that is an offer of admission, not a lesser decision, and nothing in a file predicts it.",
  },
  // Test-blind ("test-free"). First-year policy page: "UC Berkeley is test-free, which means we will not use SAT/ACT
  // test scores in any part of our application process"; scores sent anyway are used "for placement or subject
  // credit purposes" after admission. CDS 2025–26 C8: "Not considered for admission, even if submitted", and C9 is
  // blank, so there are no ranges to give (`sat` / `act` are left out).
  testBlind: true,
  testPolicy:
    "Berkeley is test-free: 'we will not use SAT/ACT test scores in any part of our application process.' A score sent anyway is used only for placement or credit after admission. AP and IB exam results are different: Berkeley reads them, with grades and course rigor, as academic indicators.",
  testRequired: false,
  // The UC GPA: admission.universityofcalifornia.edu/admission-requirements/first-year-requirements/gpa-requirement.html.
  // Berkeley publishes the admitted middle 50% unweighted (3.90–4.00) and weighted (4.36–4.72) for fall 2026
  // (student-profile page); a 4.72 can't be a capped GPA, so the weighted figure is the fully weighted one (our
  // inference). CDS 2025–26 C11 (enrolled, 4.0 scale): 39.8% at 4.0, 50.1% at 3.75–3.99, 8.1% at 3.50–3.74.
  ucGpa: {
    note: "The UC GPA counts only A–G (college-preparatory) courses taken from the summer after 9th grade through the summer after 11th, with plus and minus signs ignored. Unweighted is the plain 4.0 average; 'weighted and capped' adds one point per semester of UC-approved honors, AP, IB or college course, to a maximum of 8 semesters; 'fully weighted' adds them all. For students outside California only AP and IB courses earn the extra point. The minimum is 3.0 for California residents and 3.4 for everyone else. Berkeley's admitted students (fall 2026, middle 50%): 3.90–4.00 unweighted and 4.36–4.72 weighted.",
  },
  academicsRead: "primary",
  // Residency: the UC Office of the President's fall 2026 counts above; the rates are our arithmetic.
  // California 9,445 / 76,201 = 12.4%; other U.S. 3,155 / 31,707 = 9.95%; international 1,367 / 25,220 = 5.4%.
  // CDS C7 lists state residency as "Considered". UC policy: nonresidents must "compare favorably" with the
  // California residents admitted to the same campus (Academic Senate, BOARS; quoted from a search summary of
  // the 2017 report, not read in full). In the 2004 cycle, the only one with published cut-offs, a read score of 2.5
  // "almost guaranteed Californians regular fall admission" while "out-of-state and foreign applicants had to
  // score 2.25 or better" (Hout report, 2005).
  residency: {
    state: "California",
    codes: ["CA", "Calif.", "Calif"],
    note: "Berkeley is a public university with a first duty to California: state residency is 'Considered' on its Common Data Set, UC policy is that applicants from outside California must 'compare favorably' with the Californians admitted to the same campus, and the minimum UC GPA is 3.0 for residents and 3.4 for everyone else. Read the file to the same criteria whatever the residency; the difference is how much room there is.",
    groups: {
      resident: { label: "a California resident", admitRate: 0.124, note: "9,445 of 76,201 California applicants were admitted for fall 2026 (preliminary)" },
      domestic: { label: "an out-of-state U.S. applicant", admitRate: 0.1, note: "3,155 of 31,707 applicants from other U.S. states were admitted for fall 2026 (preliminary)" },
      international: { label: "an international applicant", admitRate: 0.054, note: "1,367 of 25,220 international applicants were admitted for fall 2026 (preliminary), about half the overall rate" },
    },
  },
  majorChoices: 1,
  majors: LS_MAJORS,
  // No letters in the UC application. First-year policy page: "Select applicants to UC Berkeley are invited to
  // submit two letters of recommendation. Submission is voluntary and not required for full consideration", "at
  // least one letter should be written by a teacher or instructor in a core academic subject", and unsolicited
  // letters aren't accepted. Invitations go out October – early December, after filing, and nobody can know in
  // advance who gets one, so it isn't modelled: see the research notes.
  requiredRecommenders: {},
  noLetters: {
    note: "The UC application has no letters of recommendation. After filing, Berkeley invites some applicants to send two (voluntary, 'not required for full consideration') and accepts none from anyone else, so a file without letters is the normal file here.",
  },
  // Selection page: art portfolios, résumés and similar materials "are not considered".
  acceptsArtsPortfolio: false,
  // UC application, Activities & Awards: up to 20 entries in six categories, 60-character names and 350-character
  // descriptions (UC counselor-conference slides, 2023: "All in the details"). Our form keeps the Common App's 10
  // activities and 5 honors, which fit inside 20.
  activitiesForm: {
    note: "the UC application has one Activities & Awards list of up to 20 entries in six categories: award or honor, educational preparation program, extracurricular activity, other coursework, volunteering or community service, and work experience; the activities and honors below are that list.",
    formNote:
      "The UC application has a single Activities & Awards list: up to 20 entries in six categories (award or honor, educational preparation program, extracurricular activity, other coursework, volunteering, work experience), each with a 350-character description. Here it is your 10 activities and 5 honors, the same ones your other schools see.",
  },
  // Legacy: alumni relation is "Not Considered" on the CDS, and UC ended legacy preferences in 1998 (the governor's
  // office, quoted in news reports of the 2024 state law: secondary). Nothing is published on employees'
  // children, so that box is hidden too. Cal has played in the Atlantic Coast Conference since August 2024
  // (secondary: coverage of the university's announcement).
  hookLabels: { legacy: null, facultyStaffChild: null, recruitedAthlete: "Recruited by a Cal coach (ACC, Division I)" },
  hookPolicy:
    "No preference of any kind for race, sex, ethnicity or national origin: California's Proposition 209 forbids it in public education, and Berkeley says 'race, ethnicity, gender, and religion are excluded from the criteria'. So never give a tip for gender or background, in any field. Alumni relation is 'Not Considered', and so are interviews (none are held), level of interest, class rank and geography. A recruited athlete (ACC, Division I) is a real hook, read under 'special talents'; Berkeley publishes nothing on its size, so it never carries a file that isn't academically admissible. First generation is 'Considered', and Berkeley reads every achievement against opportunity: parents' education, family income, work and family obligations, the school's resources and 'other indicators of support available in the home' change how the record should be read, in the applicant's favor when they did a lot with little. That is context for the ratings, not a separate tip. Sibling attendance is noted but not weighted.",
  // The chair's order of weight, from CDS 2025–26 C7: Very Important = rigor, GPA, essay; Important =
  // extracurricular activities, character, volunteer work, work experience; Considered = recommendations (none
  // here), talent, first generation, state residency; Not Considered = class rank, interview, alumni relation,
  // geography, religion, interest. (C7 also ticks test scores "Considered" with a note about SAT Subject Tests,
  // which no longer exist; C8 says the SAT and ACT are not considered.)
  weighting: {
    heaviest:
      "the academic record: the UC GPA, the rigor and number of A–G, honors, AP, IB and college courses, the senior-year program and the pattern of grades over time, all 'relative to the educational opportunities available' in the student's school (rigor and GPA are both 'Very Important'). The personal insight questions when provided (also 'Very Important').",
    medium:
      "what the student has done outside class and what it shows about them: extracurricular activities, character and personal qualities, volunteer work and paid work (all 'Important'); achievement in the light of the student's circumstances.",
    lightest:
      "special talents and first-generation status (both 'Considered'). Not part of the read at all: SAT and ACT scores, letters of recommendation, class rank as the school reports it, interviews, interest in Berkeley, alumni ties.",
  },
  shortResponseNote:
    "The UC application has no personal statement. The student answers four of eight Personal Insight Questions, 350 words each, sent to every UC campus they apply to, so none of them is about Berkeley. Berkeley says they show 'who you are as a student, as a learner, and as a community member', and that 'the application is the only information we will have to assess your strengths' (it holds no interviews and takes no letters). Judge what each answer says about the student, not polish",
  // Berkeley has never published its current reader scale. What is public: the Hout report (Academic Senate, May
  // 2005, on the 2004 cycle): each of two readers "assigns a unitary score of 1, 2, 2.5, 3, 3.5, 4, or 5 … a score
  // of 1 is best", the two are averaged, a third reads if they differ by more than 1.0, and "a score of 4 means
  // 'UC-qualified but not Berkeley-qualified'". Rothstein (California Policy Lab, 2017) on the 2015–16 cycles:
  // two readers, "a three-point scale – Yes, Possible, or No". So the single holistic score is real but twenty
  // years old, the newer scale is coarser, and the current one is unknown. READ is that single score on the 2004
  // scale (its half points written with + and −); ACAD and PERS are OURS, added so the report can say what the
  // holistic score rests on. Anchors and the decision mapping are ours. See rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Berkeley's readers give each file one holistic score, not separate ratings. The 1–5 scale here is the one described for the 2004 cycle in a faculty report (Hout, 2005); by 2015–16 readers were scoring Yes / Possible / No, and Berkeley hasn't published its current scale. The Academic and Personal ratings, every anchor and the way the score maps to a decision are our reconstruction, not Berkeley's guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 5,
        description: "The academic record in context: the heaviest part of Berkeley's read. Use the UC GPA when the file has one (A–G courses, 10th and 11th grade); a GPA labelled as the school's own is only an approximation of it. Rate against Berkeley's ADMITTED students (fall 2026 middle 50%: 3.90–4.00 unweighted, 4.36–4.72 weighted; four in ten enrolled students had a 4.0), in the context of the student's school: 'your level of achievement in those courses relative to other UC applicants at your school'. 1 = the very top of the pool: all or nearly all A's in the most demanding program available, a strong senior year, and academic work beyond the classroom (college courses, top AP/IB results, research or olympiad-level work); 2 = inside the admitted range: about 3.9+ unweighted with the hardest courses the school offers in the core subjects (2+ at the top of it); 3 = a strong record just under the range, or inside it with lighter rigor than the school offered (about 3.75–3.9 unweighted): like many applicants who are denied; 4 = clearly under the range (about 3.5–3.75) or a thin program: UC-qualified but not competitive here; 5 = below the UC minimum (3.0 for California residents, 3.4 for others) or missing A–G requirements. SAT and ACT scores are never part of this rating. A rising trend ('we look favorably on academic improvement') lifts it about half a step. For Engineering, Chemistry and Computing, Data Science, and Society the mathematics and science record should be the strongest part. A student isn't marked down for courses their school doesn't offer." },
      { id: "PERS", label: "Personal", max: 4,
        description: "Personal qualities and what the student has done: 'leadership ability, character, motivation, insight, tenacity', 'exemplary, sustained achievement in any field of intellectual or creative endeavor', activities, employment and volunteer service, read against opportunity ('how fully the applicant has taken advantage of those opportunities') and, for hardship, 'the maturity, determination and insight with which the applicant has responded'. 1 = stands out in Berkeley's pool: sustained achievement or responsibility at a level few applicants reach (state or national recognition, something built that lasted, a demanding job or family role carried for years) and answers, where provided, that show the person behind it; 2 = clear, sustained commitment with real responsibility or impact: typical of admitted students; 3 = solid involvement without much depth or initiative: like most applicants; 4 = little evidence of engagement, or concerns about character. Little activity is not a negative if work, family obligations or a long commute take the time: say so. Without the personal insight questions, rate from the activities on the no-essay assumption (answers typical of the pool: neutral)." },
      { id: "READ", label: "Holistic read score", max: 5,
        description: "The one score a Berkeley reader gives the whole file, for the college applied to: 'no one piece of information is weighted more heavily over another', but in practice the academic record leads and the personal side moves it. It follows ACAD first, moved by up to a step by PERS and context. 1 = a clear admit to this college; 2 = a strong file at admitted level (2+ = admitted at most colleges; 2- = on the edge); 3 = competitive and fully qualified, like most of the applicants Berkeley turns away; 4 = 'UC-qualified but not Berkeley-qualified'; 5 = not UC-eligible. Most of this pool is a 3 or a 4: about one applicant in ten is admitted, so 2 or better is scarce." },
    ],
    decisions: { regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "The decision follows READ, with two things that change how far a score goes: the college applied to, and residency. The colleges are in three groups: most selective (Haas, Engineering, Computing, Data Science, and Society, and Environmental Design, which admit at about half the university's rate or less), baseline (Letters and Science, Chemistry) and most open (Rausser, at about 1.7 times the university's rate). An international applicant is read one group stricter, because international applicants are admitted at about half the overall rate; there is no group stricter than 'most selective', so an international applicant to those colleges is admitted only with READ 1, or READ 2+ with ACAD 1 and a hook or something that sets the file apart. READ 1 (with any sign) → Accept. READ 2+ → Accept at the baseline and most open colleges; at the most selective ones Accept only with ACAD 1, a hook or something that sets the file apart, otherwise Waitlist. READ 2 → at the most open college Accept if ACAD is 2+ or better; at the baseline colleges Accept if ACAD is 1 and the applicant is a California resident, has a hook, or has something that sets the file apart; at the most selective colleges Accept only with ACAD 1 and a hook; otherwise Waitlist. READ 2- → Waitlist. READ 3+ → Waitlist at the baseline and most open colleges, Reject at the most selective. READ 3 or worse → Reject. Berkeley asks no 'why Berkeley' question and doesn't consider interest, so a generic application changes nothing. Calibrate to the numbers: about 10 in 100 applicants are admitted and about 7 are offered the waitlist, most applicants are qualified, and Reject is the normal outcome for a strong file.",
    decide: (c) => {
      // 0 = most open, 1 = baseline, 2 = most selective; an international applicant is read one group stricter
      const level = (BERKELEY_MOST_OPEN.includes(c.school) ? 0 : BERKELEY_MOST_SELECTIVE.includes(c.school) ? 2 : 1) + (c.residency === "international" ? 1 : 0);
      if (c.one("READ")) return c.A;
      if (c.le("READ", "2+")) return level <= 1 || (level === 2 ? c.one("ACAD") || c.tip || c.distinct : c.one("ACAD") && (c.tip || c.distinct)) ? c.A : c.M;
      if (c.le("READ", "2")) {
        if (level === 0) return c.le("ACAD", "2+") ? c.A : c.M;
        if (level === 1) return c.one("ACAD") && (c.residency === "resident" || c.tip || c.distinct) ? c.A : c.M;
        return level === 2 && c.one("ACAD") && c.tip ? c.A : c.M;
      }
      if (c.le("READ", "2-")) return c.M;
      if (c.le("READ", "3+")) return level <= 1 ? c.M : c.R;
      return c.R;
    },
  },
  // Berkeley admits into a college ("Due to student demand, selectivity varies among colleges"), and the student
  // applies to a major inside it. "Six colleges and one school."
  undergradSchools: [
    { id: "ls", name: "the College of Letters and Science",
      admitRate: 0.139, admitRateOf: FALL_2025, admitRateNote: rate("13.9%", "14.6%"),
      note: "Berkeley's largest college: the arts and humanities, biological sciences, mathematical and physical sciences, social sciences and interdisciplinary studies. Students are admitted to the college, not to a department, and may apply undeclared in one of the five divisions; most declare a major later. Five majors are 'high-demand' (Art Practice; Operations Research and Management Science, listed as Analytics; Political Economy; Public Health; Social Welfare): a first-year who selects one on the application and is admitted to the college 'will be guaranteed a spot in the major', while others get one later chance through a review with 'extremely limited' places. Berkeley doesn't say that choosing a high-demand major changes the admission decision, so it doesn't here. Computer Science, Data Science and Statistics are no longer in this college (they are in the College of Computing, Data Science, and Society).",
      decisionGuide:
        "Letters and Science is a baseline college in the rule above. An Accept here can come as a place in the Fall Program for First Semester, which Berkeley assigns to a share of the college's admits; it is the same offer of admission, so don't predict it, and mention it only as a possibility.",
      majors: LS_MAJORS,
      supplements: [] },
    { id: "engineering", name: "the College of Engineering",
      admitRate: 0.068, admitRateOf: FALL_2025, admitRateNote: rate("6.8%", "7.3%"),
      note: "Students are admitted directly to an engineering major, or to Undeclared Engineering ('we recommend that applicants select a major if you know for sure your intended major'), and changing into the college or between its most sought-after majors later is hard. Readers should look for the strongest record the school allows in mathematics and science (calculus, physics and chemistry where offered) and for things the student has built, programmed or investigated. Electrical Engineering & Computer Sciences is in this college; the Computer Science major is in the College of Computing, Data Science, and Society.",
      majors: ENGINEERING_MAJORS,
      supplements: [] },
    { id: "chemistry", name: "the College of Chemistry",
      admitRate: 0.121, admitRateOf: FALL_2025, admitRateNote: rate("12.1%", "11.4%"),
      note: "Chemistry, Chemical Biology and Chemical Engineering, admitted directly to the major. Readers should look for a strong record in chemistry, mathematics and physics, and for laboratory or research experience where the student had access to it.",
      majors: ["Chemical Biology", "Chemical Engineering", "Chemistry"],
      supplements: [] },
    { id: "rausser", name: "the Rausser College of Natural Resources",
      admitRate: 0.181, admitRateOf: FALL_2025, admitRateNote: rate("18.1%", "16.6%"),
      note: "The biological, social and economic sides of natural resources and the environment, from Molecular Environmental Biology and Nutrition to Environmental Economics and Policy and Society and Environment; students may apply undeclared. Its higher rate comes from a smaller, self-selected pool, not a lower academic bar: a file that fits what the college studies (environmental or biological interests shown in what the student has done) reads best here.",
      majors: RAUSSER_MAJORS,
      supplements: [] },
    { id: "ced", name: "the College of Environmental Design",
      admitRate: 0.084, admitRateOf: FALL_2025, admitRateNote: rate("8.4%", "7.7%"),
      note: "Architecture, Landscape Architecture, Sustainable Environmental Design and Urban Studies. No portfolio is asked for or considered at admission (Berkeley: art portfolios 'are not considered'), so the read rests on the record and on what the student has done that points at design, the built environment or cities.",
      majors: ["Architecture", "Landscape Architecture", "Sustainable Environmental Design", "Urban Studies"],
      supplements: [] },
    { id: "haas", name: "the Haas School of Business (Spieker Undergraduate Business Program)",
      admitRate: 0.052, admitRateOf: FALL_2025, admitRateNote: rate("5.2%", "3.9%"),
      note: "The four-year Spieker Undergraduate Business Program, open to first-year applicants since fall 2024 (one major, Business Administration, so none is asked). Haas says 'the most important aspect of your application will be a well-rounded academic profile', that business activities are 'not required but are recommended', and that 'there are no requirements or specific high-school classes mandated'. Applicants also complete a Haas supplement (an essay and a recorded video interview) after filing, which isn't collected here: the read is from the UC application alone. There is no fallback: 'If you're not admitted to the business major… you will not be admitted to UC Berkeley', and Haas programs aren't reviewed as an alternate major.",
      decisionGuide:
        "Haas is the most selective college at Berkeley and has no fallback into another college. The Haas supplement (an essay and a video interview) wasn't seen: say so in the caveats.",
      supplements: [] },
    { id: "cdss", name: "the College of Computing, Data Science, and Society",
      admitRate: 0.073, admitRateOf: FALL_2025, admitRateNote: rate("7.3%", "4.4%"),
      note: "Berkeley's newest college: Computer Science, Data Science and Statistics, admitted directly to the major. Readers should look for the strongest mathematics the school offers and for computing or data work the student did on their own (projects, competitions, research, teaching others). The rate here has moved a lot in two years (4.4% for fall 2024, 7.3% for fall 2025).",
      majors: ["Computer Science", "Data Science", "Statistics"],
      supplements: [] },
  ],
  // Programs a first-year applies to on the UC application. Both leave the student in review for a college if the
  // program says no, so both are `addOn` (the college's decision stands whatever the program says).
  // Not modelled: the Robinson Life Science, Business, and Entrepreneurship Program (applied to in the sophomore
  // year, not at admission); the dual degrees with Sciences Po and the University of Hong Kong (not researched).
  programs: [
    { id: "met", short: "M.E.T.",
      name: "Management, Entrepreneurship, & Technology Program (M.E.T.)",
      degrees: "two Bachelor of Science degrees, one from the College of Engineering and one from the Haas School of Business",
      size: "size not published by the program",
      alternateSchools: ["engineering"],
      addOn: {
        ifNotAdmitted:
          "Berkeley: students who select an M.E.T. major 'but are not accepted to the program will be considered for admission to the Engineering major'. So a student can be admitted to the College of Engineering without M.E.T.",
      },
      note: "M.E.T. is open to first-year applicants only, in these engineering tracks: Aerospace, Bioengineering, Civil, Electrical Engineering & Computer Sciences, Industrial Engineering and Operations Research, Materials Science, Mechanical, and Undeclared Engineering. It looks for an engineering file that the College of Engineering would admit AND a real reason to add business: things the student has started, led or sold, not an interest in business in general. Applicants also record a video essay, which isn't collected here. A student who doesn't complete the M.E.T. supplement is still 'fully' considered by the College of Engineering.",
      // met.berkeley.edu/admissions/supplemental-essay-prompts (2026 cycle; due December 14, 2026)
      supplements: [
        { id: "berkeley_met_essay", kind: "short_essay", maxWords: 350,
          prompt: "Share with us the world you come from (for example, your family, school, community, city, or town). What unique experiences from your world motivated you to apply to this business and engineering dual degree program?" },
      ],
    },
    { id: "gmp", short: "GMP",
      name: "Global Management Program (GMP)",
      degrees: "Bachelor of Science in Business Administration with a concentration in global management (Haas School of Business)",
      size: "size not published by the program",
      alternateSchools: ["ls"],
      addOn: {
        ifNotAdmitted:
          "Haas: if you're not admitted to the Global Management Program, 'you will be considered for admission to UC Berkeley as an undeclared major in the College of Letters & Science'.",
      },
      note: "A Haas business degree with a semester abroad (in Cape Town from fall 2025) and a language and global-studies component, open to first-year applicants only. Haas says students with an 'exploratory, open mindset and keen interest in international business thrive' in it. The Haas supplement (an essay and a video interview) isn't collected here. If the program says no, the student is read for the College of Letters and Science as undeclared, whatever major is shown.",
      supplements: [],
    },
  ],
  placementLabel: "College or program",
  // Berkeley's five criteria (first-year applicants page), UC's comprehensive-review factors and the selection page.
  institutionalValues: [
    "Holistic review: 'no one piece of information is weighted more heavily over another', and the criteria 'carry no pre-assigned weights'",
    "The full record of achievement in college-preparatory work: grades, the rigor and number of A–G, honors, AP, IB and college courses, 'your pattern of grades over time', the planned senior year, and 'your level of achievement in those courses relative to other UC applicants at your school'",
    "Personal qualities: 'leadership ability, character, motivation, insight, tenacity'",
    "Likely contributions to the intellectual and cultural vitality of the campus, including a broad range of intellectual interests and diversity in personal background and experience",
    "'Exemplary, sustained achievement in any field of intellectual or creative endeavor', plus activities, leadership, employment and volunteer service; and achievement in academic enrichment programs, by time, depth and rigor",
    "Achievement is read against opportunity: 'how fully the applicant has taken advantage of those opportunities', and for hardship 'the maturity, determination and insight with which the applicant has responded to and/or overcome them'",
    "'Since UC Berkeley is a competitive campus, satisfying the minimum requirements is often not enough.' 'Not being admitted to UC Berkeley is not a reflection on a student's academic ability to succeed in college'",
    "'Race, ethnicity, gender, and religion are excluded from the criteria'; SAT and ACT scores, interviews, alumni ties and interest in Berkeley play no part",
  ],
  weightingNote:
    "At Berkeley the record in the context of the student's own school carries the read, and the personal insight questions and activities decide between the many applicants whose records are equally strong; the file is read for the college the student chose.",
  // The UC application has no personal statement: the Common App essay stays saved for other schools and is never shown here.
  personalStatementMaxWords: null,
  supplementGroups: [
    { id: "piq", label: "Personal Insight Questions", answer: 4, note: "'You must respond to only 4 of the 8 questions. Each response is limited to a maximum of 350 words.' All eight count equally; pick the four that say the most about you." },
  ],
  supplements: PIQ_PROMPTS,
  // The PIQs go to every UC campus and none asks about Berkeley; interest is Not Considered.
  noWhyUsEssay: true,
  sources: [
    "https://www.ucop.edu/institutional-research-academic-planning/_files/factsheets/2026/admissions-fact-sheet-data-tables.pdf", // fall 2026 admits by campus and residency (preliminary, 17 June 2026); Proposition 209 statement
    "https://www.ucop.edu/institutional-research-academic-planning/_files/factsheets/2026/table-1a-undergraduate-application-summary-counts.pdf", // fall 2026 applicants by campus and residency
    "https://admissions.berkeley.edu/apply-to-berkeley/student-profile/", // 13,992 of 133,157; admitted GPA middle 50%
    "https://docs.google.com/spreadsheets/d/1INsGFH6MhaO-MFMBZ1Dngcn84FeN-hc0BLS0-v8TL_k/", // Common Data Set 2025–26 (from opa.berkeley.edu/campus-data/common-data-set): C1, C2, C7, C8, C11, C21–C22
    "https://public.tableau.com/app/profile/opaucb/viz/UGAdmissions/ExecSummary", // Office of Planning and Analysis: admit rate by college and year (append .csv to /views/UGAdmissions/ExecSummary)
    "https://admissions.berkeley.edu/apply-to-berkeley/first-year-applicants-uc-berkeley/", // requirements, the five criteria, context, "excluded from the criteria"
    "https://admissions.berkeley.edu/apply-to-berkeley/first-year-applicants-uc-berkeley/first-year-policy-changes/", // test-free, invited letters, filing dates (updated June 2026)
    "https://admissions.berkeley.edu/apply-to-berkeley/application-resources/selection-process/", // holistic review; portfolios not considered; selectivity varies among colleges
    "https://admissions.berkeley.edu/apply-to-berkeley/application-resources/application-tips/", // primary vs alternate major; M.E.T. fallback; no interviews
    "https://admissions.berkeley.edu/decision-guide/", // fall 2026 decisions: waitlist, Fall Program for First Semester, appeals
    "https://admissions.berkeley.edu/academics/academic-programs-majors/", // majors by college
    "https://admissions.berkeley.edu/academics/ls-high-demand-major/", // the guarantee for first-years who select a high-demand major
    "https://ls.berkeley.edu/ls-high-demand-majors-first-year-students", // the five high-demand majors (list updated July 2, 2024)
    "https://admission.universityofcalifornia.edu/how-to-apply/applying-as-a-freshman/personal-insight-questions.html", // the eight PIQs
    "https://admission.universityofcalifornia.edu/admission-requirements/first-year-requirements/gpa-requirement.html", // the UC GPA
    "https://admission.universityofcalifornia.edu/how-to-apply/applying-as-a-first-year/how-applications-are-reviewed.html", // the 13 comprehensive-review factors
    "https://admission.universityofcalifornia.edu/counselors/_files/documents/2023-counselor-conference/remediated-pdfs/all-in-the-details_maximizing-the-activities-and-awards-section-remediated-pdf.pdf", // Activities & Awards: 20 entries, six categories
    "https://academic-senate.berkeley.edu/sites/default/files/hout_report_2005.pdf", // the read score, 2004 cycle
    "https://www.capolicylab.org/wp-content/uploads/2017/07/Recommendation-Letters-UC-Berkeley-July-11-2017.pdf", // Yes / Possible / No, two readers; the letters pilot
    "https://haas.berkeley.edu/undergrad/admissions/application-process/high-school-students", // Spieker, GMP, M.E.T. for high-school seniors
    "https://haas.berkeley.edu/undergrad/admissions/faq/", // no fallback from Spieker; GMP → L&S undeclared; the video interview
    "https://met.berkeley.edu/admissions/supplemental-essay-prompts", // the M.E.T. essay (350 words) and video
    "https://www.dailycal.org/news/campus/uc-berkeley-ends-freshman-study-abroad-program-global-edge/article_afcc50f8-7b33-4368-93b1-e949b9b41302.html", // Global Edge ended (last cohort December 2025); read as a search summary
  ],
};
