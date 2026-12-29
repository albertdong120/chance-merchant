import type { CollegeConfig } from "./index";

// Majors by college: every Boston program in the 2026–27 undergraduate catalog (catalog.northeastern.edu/undergraduate/,
// scraped Oct 18 2026: program pages titled with a bachelor's degree, or the PharmD, and "(Boston)"; Oakland-, New
// York- and London-only programs left out). A combined major is listed under the college that hosts it in the catalog
// (Computer Science and Design sits in Khoury). The real form may list it under both colleges: unverified. Applicants
// name ONE major or combined major ("apply to a major or a combined major housed in one of our seven undergraduate
// colleges"), or apply undeclared to the Explore Program. Re-scrape each cycle.
const KHOURY_MAJORS = [
  "Artificial Intelligence and Behavioral Neuroscience, BS", "Artificial Intelligence and Biochemistry, BS",
  "Artificial Intelligence and Biology, BS", "Artificial Intelligence and Business Administration, BS",
  "Artificial Intelligence and Chemistry, BS", "Artificial Intelligence and Communication Studies, BS",
  "Artificial Intelligence and Criminal Justice, BS", "Artificial Intelligence and Design, BS",
  "Artificial Intelligence and Ecology and Evolutionary Biology, BS", "Artificial Intelligence and Economics, BS",
  "Artificial Intelligence and Environmental and Sustainability Sciences, BS", "Artificial Intelligence and Health Science, BS",
  "Artificial Intelligence and International Affairs, BS", "Artificial Intelligence and Journalism, BS",
  "Artificial Intelligence and Linguistics, BS", "Artificial Intelligence and Mathematics, BS", "Artificial Intelligence and Philosophy, BS",
  "Artificial Intelligence and Physics, BS", "Artificial Intelligence and Psychology, BS", "Artificial Intelligence and Public Health, BS",
  "Artificial Intelligence and Sociology, BS", "Artificial Intelligence and Speech-Language Pathology and Audiology, BS",
  "Artificial Intelligence, BS", "Computer Science and Behavioral Neuroscience, BS", "Computer Science and Biology, BS",
  "Computer Science and Business Administration, BS", "Computer Science and Cognitive Psychology, BS",
  "Computer Science and Communication Studies, BS", "Computer Science and Criminal Justice, BS", "Computer Science and Design, BS",
  "Computer Science and Economics, BS", "Computer Science and English, BS",
  "Computer Science and Environmental and Sustainability Sciences, BS", "Computer Science and Game Development, BS",
  "Computer Science and Health Science, BS", "Computer Science and History, BS", "Computer Science and Journalism, BS",
  "Computer Science and Linguistics, BS", "Computer Science and Mathematics, BS", "Computer Science and Media Arts, BS",
  "Computer Science and Music with Concentration in Music Technology, BS", "Computer Science and Music, BS",
  "Computer Science and Philosophy, BS", "Computer Science and Physics, BS", "Computer Science and Political Science, BS",
  "Computer Science and Politics, Philosophy, and Economics, BS", "Computer Science and Public Health, BS",
  "Computer Science and Sociology, BS", "Computer Science and Speech-Language Pathology and Audiology, BS",
  "Computer Science and Theatre, BS", "Computer Science, BACS", "Computer Science, BSCS", "Computing and Law, BS",
  "Cybersecurity and Business Administration, BS", "Cybersecurity and Criminal Justice, BS", "Cybersecurity and Economics, BS",
  "Cybersecurity and History, BS", "Cybersecurity and Political Science, BS", "Cybersecurity, BS"
];
const ENGINEERING_MAJORS = [
  "Bioengineering and Behavioral Neuroscience, BSBioE", "Bioengineering and Biochemistry, BSBioE", "Bioengineering, BSBioE",
  "Chemical Engineering and Artificial Intelligence, BSChE", "Chemical Engineering and Biochemistry, BSChE",
  "Chemical Engineering and Bioengineering, BSChE", "Chemical Engineering and Computer Science, BSChE",
  "Chemical Engineering and Environmental Engineering, BSChE", "Chemical Engineering and Physics, BSChE", "Chemical Engineering, BSChE",
  "Civil Engineering and Architectural Studies, BSCE", "Civil Engineering and Business Administration, BSCE",
  "Civil Engineering and Computer Science, BSCE", "Civil Engineering, BSCE", "Computer Engineering and Computer Science, BSCmpE",
  "Computer Engineering and Physics, BSCmpE", "Computer Engineering, BSCmpE",
  "Electrical Engineering and Music with Concentration in Music Technology, BSEE", "Electrical Engineering and Physics, BSEE",
  "Electrical Engineering, BSEE", "Electrical and Computer Engineering, BSCmpE", "Electrical and Computer Engineering, BSEE",
  "Environmental Engineering and Artificial Intelligence, BSEnvE", "Environmental Engineering and Chemical Engineering, BSEnvE",
  "Environmental Engineering and Health Science, BSEnvE", "Environmental Engineering and Landscape Architecture, BSEnvE",
  "Environmental Engineering, BSEnvE", "Industrial Engineering and Business Administration, BSIE",
  "Industrial Engineering and Computer Science, BSIE", "Industrial Engineering, BSIE", "Mechanical Engineering and Bioengineering, BSME",
  "Mechanical Engineering and Computer Science, BSME", "Mechanical Engineering and Design, BSME", "Mechanical Engineering and History, BSME",
  "Mechanical Engineering and Physics, BSME", "Mechanical Engineering, BSME"
];
const BUSINESS_MAJORS = [
  "Business Administration and Communication Studies, BS", "Business Administration and Criminal Justice, BS",
  "Business Administration and Design, BS", "Business Administration and Law, BS", "Business Administration and Psychology, BS",
  "Business Administration and Public Health, BS", "Business Administration and Public Relations, BS", "Business Administration, BSBA",
  "International Business, BSIB", "Quantitative Finance, BS"
];
const BOUVE_MAJORS = [
  "Health Science and Business Administration, BS", "Health Science and Communication Studies, BS",
  "Health Science and Criminal Justice, BS", "Health Science and Law, BS", "Health Science and Psychology, BS",
  "Health Science and Sociology, BS", "Health Science and Spanish, BS", "Health Science, BS", "Nursing, BSN", "Pharmaceutical Sciences, BS",
  "Pharmacy, PharmD", "Public Health and Communication Studies, BA", "Public Health and Cultural Anthropology, BA",
  "Public Health and Journalism, BA", "Public Health and Law, BA", "Public Health and Sociology, BA", "Public Health, BA",
  "Speech-Language Pathology and Audiology and Behavioral Neuroscience, BS",
  "Speech-Language Pathology and Audiology and Human Services, BS", "Speech-Language Pathology and Audiology, BS"
];
const SCIENCE_MAJORS = [
  "Applied Physics, BS", "Behavioral Neuroscience and Design, BS", "Behavioral Neuroscience and Philosophy, BS",
  "Behavioral Neuroscience, BS", "Biochemistry, BS", "Biology and English, BS", "Biology and International Business, BS",
  "Biology and Mathematics, BS", "Biology and Political Science, BS", "Biology and Public Health, BS", "Biology, BS",
  "Biomedical Physics, BS", "Cell and Molecular Biology, BS", "Chemistry, BS", "Ecology and Evolutionary Biology, BS",
  "Environmental Studies and History, BA", "Environmental Studies and International Affairs, BA", "Environmental Studies and Philosophy, BA",
  "Environmental Studies and Political Science, BA", "Environmental Studies, BA",
  "Environmental and Sustainability Sciences and Chemistry, BS", "Environmental and Sustainability Sciences and Economics, BS",
  "Environmental and Sustainability Sciences and Journalism, BS", "Environmental and Sustainability Sciences and Landscape Architecture, BS",
  "Environmental and Sustainability Sciences, BS", "Linguistics and Communication Studies, BA", "Linguistics and Cultural Anthropology, BS",
  "Linguistics and English, BA", "Linguistics and Psychology, BS", "Linguistics and Speech-Language Pathology and Audiology, BS",
  "Linguistics, BS", "Marine Biology, BS", "Marine Biology, BS with Three Seas", "Mathematics and Business Administration, BS",
  "Mathematics and Philosophy, BS", "Mathematics and Physics, BS", "Mathematics and Political Science, BS", "Mathematics and Psychology, BS",
  "Mathematics and Sociology, BS", "Mathematics, BA", "Mathematics, BS", "Physics and Music with Concentration in Music Technology, BS",
  "Physics and Philosophy, BS", "Physics, BS", "Psychology and Design, BS", "Psychology and Music, BS", "Psychology and Theatre, BS",
  "Psychology, BS"
];
const CAMD_MAJORS = [
  "Architectural Studies and Business Administration, BS", "Architectural Studies and Design, BS", "Architectural Studies, BS",
  "Architecture and English, BS", "Architecture, BS", "Art, BA", "Communication Studies and Design, BS",
  "Communication Studies and Sociology, BA", "Communication Studies and Speech-Language Pathology and Audiology, BS",
  "Communication Studies and Theatre, BA", "Communication Studies, BA", "Communication and Media Studies, BA", "Design and Mathematics, BS",
  "Design and Public Health, BS", "Design and Theatre, BS", "Design, BFA", "Film and Creative Media, BA", "Game Art and Animation, BFA",
  "Game Design and Music with Concentration in Music Technology, BS", "Game Design, BFA", "Journalism and Communication Studies, BA",
  "Journalism and Cultural Anthropology, BA", "Journalism and Design, BS", "Journalism and English, BA",
  "Journalism and International Affairs, BA", "Journalism and Political Science, BA", "Journalism and Sociology, BA", "Journalism, BA",
  "Landscape Architecture, BLA", "Media Arts and Communication Studies, BA", "Media Arts, BFA", "Media and Screen Studies and History, BA",
  "Media and Screen Studies and Journalism, BA", "Media and Screen Studies and Media Arts, BA",
  "Media and Screen Studies and Philosophy, BA", "Media and Screen Studies and Political Science, BA",
  "Media and Screen Studies and Sociology, BA", "Media and Screen Studies and Theatre, BA", "Media and Screen Studies and Theatre, BS",
  "Media and Screen Studies, BA", "Music and Business Administration with Concentration in Music Industry, BS",
  "Music and Communication Studies with Concentration in Music Industry, BS", "Music with Concentration in Music Industry, BS",
  "Music with Concentration in Music Technology, BS", "Music, BA", "Performance and Extended Realities, BS", "Public Relations, BA",
  "Studio Art, BFA", "Theatre and Journalism, BA", "Theatre, BA", "Theatre, BS"
];
const CSSH_MAJORS = [
  "Africana Studies and Criminal Justice, BA", "Africana Studies and English, BA", "Africana Studies and Human Services, BA",
  "Africana Studies and Journalism, BA", "Africana Studies and Media and Screen Studies, BA", "Africana Studies and Political Science, BA",
  "Africana Studies, BA", "American Sign Language and Human Services, BS", "American Sign Language and Linguistics, BS",
  "American Sign Language and Psychology, BS", "American Sign Language and Theatre, BS",
  "American Sign Language\u2014English Interpreting, BS", "Criminal Justice and Journalism, BS", "Criminal Justice and Philosophy, BS",
  "Criminal Justice and Political Science, BS", "Criminal Justice and Psychology, BS", "Criminal Justice and Public Health, BS",
  "Criminal Justice and Sociology, BS", "Criminology and Criminal Justice, BS", "Cultural Anthropology and Health Science, BS",
  "Cultural Anthropology and Philosophy, BA", "Cultural Anthropology and Religious Studies, BA", "Cultural Anthropology and Theatre, BA",
  "Cultural Anthropology, BA", "Cultural Anthropology, BS", "Economics and Business Administration, BS",
  "Economics and Criminal Justice, BS", "Economics and Human Services, BS", "Economics and International Business, BS",
  "Economics and Journalism, BS", "Economics and Mathematics, BS", "Economics and Philosophy, BS", "Economics and Psychology, BS",
  "Economics, BA", "Economics, BS", "English and Communication Studies, BA", "English and Criminal Justice, BA",
  "English and Cultural Anthropology, BA", "English and Design, BA", "English and Philosophy, BA", "English and Political Science, BA",
  "English and Theatre, BA", "English, BA", "Global Asian Studies, BA", "Health Humanities and Health Science, BS",
  "Health Humanities and Public Health, BA", "History and Asian Studies, BA", "History and Criminal Justice, BA",
  "History and Cultural Anthropology, BA", "History and Economics, BA", "History and Economics, BS", "History and English, BA",
  "History and Linguistics, BS", "History and Philosophy, BA", "History and Political Science, BA", "History and Religious Studies, BA",
  "History, BA", "History, BS", "History, Culture, and Law, BA", "Human Services and Communication Studies, BA",
  "Human Services and Criminal Justice, BS", "Human Services and International Affairs, BA", "Human Services and Psychology, BS",
  "Human Services and Public Health, BA", "Human Services and Sociology, BA", "Human Services and Sociology, BS", "Human Services, BA",
  "Human Services, BS", "International Affairs and Criminal Justice, BA", "International Affairs and Cultural Anthropology, BA",
  "International Affairs and Economics, BA", "International Affairs and History, BA", "International Affairs and International Business, BS",
  "International Affairs and Religious Studies, BA", "International Affairs, BA", "Jewish Studies and Religion, BA", "Philosophy, BA",
  "Philosophy, BS", "Political Science and Business Administration, BS", "Political Science and Communication Studies, BA",
  "Political Science and Communication Studies, BS", "Political Science and Economics, BA", "Political Science and Economics, BS",
  "Political Science and Human Services, BA", "Political Science and Human Services, BS", "Political Science and International Affairs, BA",
  "Political Science and Philosophy, BA", "Political Science and Philosophy, BS", "Political Science, BA", "Political Science, BS",
  "Politics, Philosophy, and Economics and Business Administration, BS", "Politics, Philosophy, and Economics, BS",
  "Religious Studies and Africana Studies, BA", "Religious Studies, BA", "Sociology and Cultural Anthropology, BA",
  "Sociology and Cultural Anthropology, BS", "Sociology and Environmental Studies, BA", "Sociology and International Affairs, BA",
  "Sociology and Philosophy, BA", "Sociology and Political Science, BA", "Sociology and Religious Studies, BA", "Sociology, BA",
  "Sociology, BS", "Spanish and International Affairs, BA", "Spanish and Linguistics, BA", "Spanish and Public Health, BA", "Spanish, BA"
];

// Combined majors hosted outside CAMD that include a CAMD field: CAMD encourages a portfolio from "all students
// applying for CAMD majors and combined majors". The match is ours (by field name).
const CAMD_FIELD = /Design|Media Arts|Game|Music|Theatre|Architect|\bArt\b|Journalism|Communication Studies|Media and Screen|Public Relations|Film|Performance/;
const CAMD_PORTFOLIO = {
  label: "CAMD creative portfolio",
  note: "Northeastern: 'Students applying to the College of Arts, Media and Design are encouraged to submit a portfolio', uploaded to the Application Status Check after applying; 'Please only submit one portfolio. Additional submissions will not be reviewed.' It is encouraged, never required, so a file without one is complete.",
  describe: "Describe the work in your portfolio: the pieces, the media, how you made them and what they show about you.",
  optional: true,
};
const camdPortfolio = (majors: string[]) => ({ ...CAMD_PORTFOLIO, majors: majors.filter((m) => CAMD_FIELD.test(m)) });

// The decisions. "Accept" is admission to Boston in the fall, the only offer Northeastern's admit rate counts.
const OAKLAND = "Oakland campus";
const NYC = "New York City Scholars";
const LONDON = "London Scholars";
const NUIN = "N.U.in";
const PROGRAMS = [OAKLAND, NYC, LONDON, NUIN];

// What every early plan shares. Sources and arithmetic: research_notes/Northeastern admissions reader model/.
const EARLY_SHARED =
  "Northeastern has two binding Early Decision plans (ED I, due November 1; ED II, due January 1) and a non-binding Early Action plan (due November 1, answered by February 15). Every applicant, in every plan, is considered for every first-year program: Boston, Oakland, New York City Scholars, London Scholars and the N.U.in Program. An early applicant is admitted to one of them, deferred to Regular Decision (with the midyear report), or denied. Northeastern publishes no deferred or denied share for any plan.";

export const NORTHEASTERN: CollegeConfig = {
  id: "northeastern",
  name: "Northeastern University",
  location: "Boston, MA",
  // BOSTON FALL ADMITS ONLY: Northeastern divides "the number of students admitted to the Boston campus by the total
  // number of applicants" (its VP for communications, Huntington News, Aug 2025); the other first-year programs aren't
  // counted. Class of 2029 (Fall 2025): 5.6% of 105,092 (≈5,885, our arithmetic; the count is unpublished). CDS C1:
  // Fall 2024 5,133 / 98,425 (5.2%), Fall 2023 5,459 / 96,631 (5.6%), Fall 2022 6,191 / 91,000 (6.8%). Class of 2030:
  // 106,300 applicants, no rate yet (CDS 2025–26 not posted as of Oct 2026).
  admitRate: 0.056,
  admitRateNote:
    "Class of 2029: about 5.6% of 105,092 applicants admitted to Boston for the fall (5.2% for the Class of 2028: 5,133 of 98,425; 5.6% for 2027; 6.8% for 2026). The rate counts Boston only: about as many first-years again start in Oakland, as New York City or London Scholars or in the N.U.in Program (Fall 2026: 2,820 in Boston and about 3,170 in those programs), and their offers aren't published.",
  earlyRoundName: "Early Decision",
  // ED I + ED II together, Fall 2024 (CDS C21): 1,492 of 3,466. Early Action is never counted (C22 gives dates only).
  earlyAdmitRate: 0.43,
  // RD: everyone not admitted in ED, Fall 2024 (EA and RD together, by subtraction): 3,641 / 94,959 ≈ 3.8%. No waitlist
  // counts (CDS C2 blank), so the waitlist is taken to be as large as the admitted group; estimated. ED has no
  // deferred/denied split, so no early share. EA uses the same pooled rate (its own round has its entry below).
  outcomeShares: { regular: { admit: 0.038, middle: 0.038, estimated: true } },
  earlyRounds: [
    { id: "ed1", name: "Early Decision I", admitRate: null,
      policy:
        "This is Early Decision I, which binds — but only to the student's FIRST-ranked program: 'Early Decision applicants will be bound to enrolling if admitted to their top-choice enrollment program' (or to any program, for a student who chose 'open to all opportunities'); one admitted to a lower choice is released and has until May 1. Early Decision is where Northeastern fills its class: ED I and II together admitted 43% (1,492 of 3,466, Fall 2024; 39% and 33% the two years before) against about 3.8% of everyone else (Early Action and Regular Decision together), and Northeastern expects 'to enroll roughly half of our entering class through Early Decision', saying it 'accepted a higher percentage of students through Early Decision than any other round'. Part of that gap is the pool (students for whom Northeastern is the first choice) and recruited athletes, but it is the largest gap of any school we model, so treat binding ED as a real plus of about one rating step on OVERALL at the margin (the size is ours): an Overall 2 is an admission without needing anything more, and an Overall 2- is one with something that sets the file apart, otherwise the highest-ranked other program. Never raise the ACADEMIC rating for the round, and ED never lifts a file that isn't competitive. With no deferred/denied split published, Defer vs Reject below that is our rule: Defer for Overall 3+, Reject below it." },
    { id: "ed2", name: "Early Decision II", admitRate: null,
      policy:
        "This is Early Decision II, binding in the same way as ED I (only to the student's first-ranked program). Northeastern publishes ED I and ED II only together (43% admitted, Fall 2024) and says nothing that separates them, so the same plus applies: about one rating step on OVERALL at the margin (our size). Whether ED II defers or only admits, waitlists and denies isn't published; Northeastern lists Defer among every applicant's possible decisions, so Defer is used here as in ED I." },
    { id: "ea", name: "Early Action", admitRate: null,
      // EA's own counts are never published: the pooled EA + RD rate, as for Regular Decision (estimated).
      outcomeShares: { admit: 0.038, middle: 0.038, estimated: true },
      policy:
        "This is Early Action: non-binding and not restrictive, with an answer by February 15, only six weeks before Regular Decision. Northeastern never publishes Early Action counts; it says only that it 'accepted a higher percentage of students through Early Decision than any other round'. So give NO boost for applying Early Action: read the file exactly as in Regular Decision, with Defer where Regular Decision would waitlist. The pool split below is Early Action and Regular Decision together (Northeastern doesn't separate them)." },
  ],
  roundPolicy: {
    early: EARLY_SHARED,
    regular:
      "Regular Decision is neither a plus nor a minus. Everyone not admitted in Early Decision (Early Action and Regular Decision together) was admitted to Boston at about 3.8% (3,641 of 94,959, Fall 2024), as low as the ≈4% schools; the pool is enormous (over 100,000 applications) and includes many students for whom Northeastern is not a first choice, while about half the class has already come from Early Decision. Every applicant is still considered for every first-year program (Boston, Oakland, New York City Scholars, London Scholars, N.U.in), and those programs enroll about as many first-years as Boston, so a file one level below a Boston admit is usually offered one of them rather than waitlisted. Northeastern publishes no waitlist counts: Waitlist is for an admit-worthy file that lost out on room, not a soft reject.",
  },
  // CDS 2024–25 C9 (Fall 2024 enrolled, Boston): SAT 1450/1490/1520 (EBRW 710–760, Math 730–780), ACT 33/34/35. Only
  // 24% sent an SAT and 7% an ACT. Fall 2025: "The average two-part SAT for the Class of 2029 is 1480" (NGN).
  sat: { p25: 1450, p50: 1490, p75: 1520 },
  act: { p25: 33, p50: 34, p75: 35 },
  testPolicy:
    "Test-optional 'for the foreseeable future': 'Northeastern University is test-optional and does not require applicants to submit standardized testing', and 'If you choose to apply without standardized testing, you will not be penalized or disadvantaged.' Scores are superscored and can be self-reported. Only about a quarter of enrolled first-years sent a score, so the published ranges (SAT 1450–1520, ACT 33–35) describe that quarter.",
  testRequired: false,
  // One major or combined major, asked per college (majorsFor); this top-level list is Khoury's.
  majorChoices: 1,
  majors: KHOURY_MAJORS,
  // admissions.northeastern.edu/application-information/required-materials
  requiredRecommenders: { counselor: 1, teacher: 1 },
  recommenderNote:
    "Northeastern requires 'one teacher recommendation and one school counselor recommendation', and 'you may submit 1-2 additional recommendations'. It names no subject.",
  // Only the College of Arts, Media and Design invites a portfolio (a `portfolios` entry on CAMD and on the combined
  // majors that include a CAMD field); nothing else is reviewed.
  acceptsArtsPortfolio: false,
  // Alumni relation: Considered in CDS 2023–24, Not Considered in 2024–25 (a spokesperson said in Nov 2024 the
  // university "may consider an applicant's affiliations", about the Oakland campus): the newest CDS wins, so hidden;
  // recheck. Nothing is published on children of faculty or staff.
  hookLabels: { legacy: null, facultyStaffChild: null, recruitedAthlete: "Recruited athlete (Division I, CAA)" },
  hookPolicy:
    "A recruited athlete (Division I, Coastal Athletic Association; hockey in Hockey East) is a plus for an academically admissible file; Northeastern publishes nothing on how athletes are admitted, so that size is our reading and it never carries a file that isn't competitive. Alumni relation is 'Not Considered' on Northeastern's newest Common Data Set, so legacy means nothing here. First generation is 'Considered', and first-gen/low-income background changes how every achievement should be read. Geography is 'Considered' and state residency 'Not Considered': where the student lives is context, not a tip. Level of interest is 'Considered', but Northeastern asks no 'why Northeastern' question, offers no interviews and no class visits, so interest shows only through binding Early Decision and the program ranking; nothing else in the file is evidence of interest or its absence, and a missing visit is never a gap. Sibling attendance is noted but not weighted.",
  // The chair's order of weight, from CDS C7 (2024–25): Very Important = rigor, GPA, test scores, recommendations;
  // Important = activities, talent, character, volunteer work, work experience; Considered = class rank, the essay,
  // first generation, geography, interest. Nearly every enrolled student with a GPA has a 4.0 (86.8%).
  weighting: {
    heaviest:
      "the academic record (rigor and grades, both 'Very Important' on Northeastern's Common Data Set; a test score is also 'Very Important' when one is sent, and a missing one is never a disadvantage) and what the activities show: real work applied outside the classroom, initiative, depth and responsibility. Nearly every admit has top grades in a demanding program (86.8% of enrolled students reported a 4.0), so the record is first a bar that almost every competitive file clears; what separates files is what the student has done with it.",
    medium:
      "character, talent, volunteer work and work experience (all 'Important'), what the letters are likely to say (recommendations are 'Very Important', but nobody here can read them: their reader's effect applies), and context: what the school offered, and the family and work responsibilities the student carried.",
    lightest:
      "the personal essay ('Considered': Northeastern asks no supplement, so it is the only writing), class rank ('Considered'; only a fifth of students report one), and level of interest ('Considered', read only through binding Early Decision and the program ranking).",
  },
  // honors.northeastern.edu, catalog (university honors): chosen at admission from the same application, Boston only.
  honorsCollege: {
    name: "the John Martinson Honors Program",
    note: "'All applicants seeking freshman entry at Northeastern (for fall semester entry) are considered for admission into the John Martinson Honors Program and are notified of their selection in their letter of admission. There is no separate application.' Every round is considered. It is only for first-year students admitted to the Boston campus, and 'Students invited to the Honors Program are offered an Honors scholarship.' Northeastern publishes no criteria or cohort size, so judge it as a selection from the very top of Boston's admitted pool: the most demanding record available and something the student has done beyond it at an unusual level.",
  },
  // Northeastern has never published reader scales. These are OUR reconstruction (Yale/UVA shape, no FIT: Northeastern
  // asks no "why us" question) from the CDS C7 weights and what Northeastern says it looks for, calibrated to ≈5.6%
  // Boston admits, ≈3.8% outside ED, 43% in ED and about as many program offers again as Boston admits.
  // See research_notes/Northeastern admissions reader model/rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Northeastern has never published its reader scales. These scales, and how they map to a decision and to its first-year programs, are our reconstruction from Northeastern's Common Data Set and what its admissions office says it looks for, not Northeastern's guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 4,
        description: "The academic record in context: rigor and GPA (both 'Very Important' on Northeastern's Common Data Set), a test score if sent (also 'Very Important', but test-optional: a missing score is never a disadvantage, so read the courses and grades instead), class rank only where reported ('Considered'). 1 = rare (top of the pool): top of the class in the most demanding program available AND academic work recognized beyond school (olympiad-level results, research with results), with SAT ≈1520+ / ACT 35+ if sent; 2 = clears Northeastern's bar: nearly all A's in a demanding program (86.8% of enrolled students reported a 4.0) with honors/AP/IB courses where offered and, if sent, SAT ≈1450+ / ACT 33+ — typical of admits (2+ near the top of that range); 3 = below Northeastern's typical range: several B's in core subjects, less than the most demanding program available, or a submitted SAT ≈1350–1440 / ACT 30–32 — competitive only with strong context or a hook; 4 = readiness in question. The coursework must fit the college (see the college note): the College of Engineering requires physics, chemistry and precalculus ('must have taken'), so missing one the school offered makes ACAD 3 at best. Read in context: a student isn't marked down for courses their school doesn't offer. The round never changes this rating." },
      { id: "EC", label: "Extracurricular", max: 4,
        description: "What the student has done outside class: activities, talent, volunteer work and work experience, all 'Important' on Northeastern's Common Data Set. Northeastern is built on experiential learning (co-op, research, service learning), so weigh what the student has applied, built, run or worked at in the real world, and the responsibility they carried, above the number of activities. 1 = distinctive: national-level achievement, or real impact beyond the school (a venture, research or service with results, a serious job with responsibility) — rare; 2 = sustained involvement with real leadership, initiative or impact at school or regional level, or substantial work/family responsibility — typical of admits (2+ for impact beyond the school); 3 = solid participation with few distinctive signals; 4 = little involvement (not a negative if work, family obligations or a long commute take the time — say so)." },
      { id: "PERS", label: "Personal", max: 4,
        description: "Character and personal qualities ('Important'), read from the activities, the personal essay ('Considered'; Northeastern asks no supplement, so it is the only writing), the likely letters ('Very Important', not readable here: infer what they would corroborate) and context. Northeastern looks for students who learn by doing and are ready for a global first year: 'academic independence and an adventurous spirit' are the traits its N.U.in Program names. 1 = exceptional, specific evidence of character and initiative — rare; 2 = clear, specific evidence of maturity, independence and care for others — typical of admits; 3 = positive but generic; 4 = real concerns. Without essays, rate from the activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 4,
        description: "The reader's overall recommendation against Northeastern's pool for a Boston fall admission, weighing everything. 1 = a standout admit in any round; 2+ = a strong admit case; 2 = admit-worthy — whether it is Boston or another first-year program turns on the round and on something that sets the file apart; 2- = strong, but like many others in this pool: the level Northeastern usually meets with one of its other first-year programs; 3+ = a good file that isn't competitive here; 3 = clearly below; 4 = weak." },
    ],
    decisions: {
      early: ["Accept", ...PROGRAMS, "Defer", "Reject"],
      regular: ["Accept", ...PROGRAMS, "Waitlist", "Reject"],
    },
    alternativeOffers: [
      { decision: OAKLAND,
        note: "Admission to start at Northeastern University Oakland: 'All students who enroll at our Oakland campus will have the opportunity to directly transition' to Boston after the first year, or stay in the Bay Area to finish there. 920 first-years started in Oakland in Fall 2026." },
      { decision: NYC,
        note: "The New York City Scholars program: the first year at Northeastern University New York City (the Marymount Manhattan College campus), then Boston. 330 Scholars started in Fall 2026." },
      { decision: LONDON,
        note: "The London Scholars program: 'London Scholars students will spend their first year studying at Northeastern University London', then Boston. 790 Scholars started in Fall 2026." },
      { decision: NUIN,
        note: "The N.U.in Program: 'N.U.in students begin their studies as a cohort in a global location' (Fall 2026: Czech Republic, Germany, Greece, Ireland, Italy, Northern Ireland, Scotland, Spain), then Boston in January for the second semester. 'Admission into The N.U.in Program reflects a student's strong character and potential.' The largest of the programs: 1,130 students in Fall 2026." },
    ],
    offerRanking: {
      id: "programs",
      label: "First-year program preferences (ranked)",
      note: "Northeastern asks applicants to rank their top three first-year programs, or to say they are open to any. It is 'taken into account by the admissions committee', but 'all applicants are considered for every available avenue of admission', so the ranking never rules a program out. In Early Decision you are bound only if admitted to your first choice.",
      choices: [
        { value: "boston", label: "Northeastern University Boston" },
        { value: "oakland", label: "Northeastern University Oakland", decision: OAKLAND },
        { value: "nyc", label: "New York City Scholars", decision: NYC },
        { value: "london", label: "London Scholars", decision: LONDON },
        { value: "nuin", label: "The N.U.in Program", decision: NUIN },
      ],
      any: { value: "any", label: "Open to joining through any Northeastern program" },
      max: 3,
      // Our choice: the largest program by enrollment (Fall 2026: N.U.in 1,130, Oakland 920, London Scholars 790, NYC Scholars 330).
      fallback: NUIN,
      binding: {
        rounds: ["ed1", "ed2"],
        note: "This isn't the student's first-choice program, so the offer isn't binding: Northeastern releases an Early Decision applicant admitted to a lower-ranked program, who 'will be released from the ED commitment and have until May 1 to submit their deposit'.",
      },
    },
    decisionGuide:
      "Calibrate to Northeastern's pool: about 5.6% of applicants are admitted to Boston for the fall (about 3.8% outside Early Decision, 43% in Early Decision), and its other first-year programs (Oakland, New York City Scholars, London Scholars, N.U.in) take about as many students again. Those programs are offers of admission, not denials. 'The student's first choice' is the program they ranked first (Boston = Accept, also when they are open to any program); 'the next program' is the highest-ranked program other than Boston, or N.U.in when none is ranked. The decision follows OVR; '2 or better' never includes 2-. ACAD 3+ or worse without a hook or need → Reject in every round. Overall 1 or 2+ → the student's first choice. Early Decision (I or II), about one step more lenient: Overall 2 → the first choice; Overall 2- → the first choice if something sets the file apart, otherwise the next program; Overall 3+ → Defer; worse → Reject. Early Action and Regular Decision: Overall 2 → the first choice with a hook or need, or with EC or PERS at 1; otherwise the next program. Overall 2- → the next program if something sets the file apart or a hook or need applies; otherwise Defer (Early Action) or Waitlist (Regular Decision). Overall 3+ or worse → Reject. Strong grades and good activities describe nearly every applicant here, and most of them are denied.",
    decide: (c) => {
      if (!c.le("ACAD", "2-") && !c.tip) return c.R;
      if (c.le("OVR", "2+")) return c.first;
      if (c.round === "early" && c.earlyRound !== "ea") {
        if (c.le("OVR", "2")) return c.first;
        if (c.le("OVR", "2-")) return c.distinct ? c.first : c.alt;
        return c.le("OVR", "3+") ? c.M : c.R;
      }
      if (c.le("OVR", "2")) return c.tip || c.one("EC") || c.one("PERS") ? c.first : c.alt;
      if (c.le("OVR", "2-")) return c.distinct || c.tip ? c.alt : c.M;
      return c.R;
    },
  },
  placementLabel: "College",
  placementNote:
    "Applicants 'apply to a major or a combined major housed in one of our seven undergraduate colleges', or undeclared to the Explore Program, and are admitted to Northeastern with that major. Northeastern publishes no admission figures or separate criteria by college, so the college and major say what the student is preparing for and the file is read against Northeastern's pool as a whole (ONE calibration); the one stated course rule (Engineering) is in its note.",
  undergradSchools: [
    { id: "khoury", name: "the Khoury College of Computer Sciences",
      note: "Computer science, cybersecurity and artificial intelligence, and more than fifty combined majors that pair computing with another field (biology, business, design, journalism, law, music, philosophy…). Northeastern publishes no course rule for Khoury: mathematics through the highest level the school offers (calculus where available) and computing done outside class fit the college — our reading, not a stated requirement.",
      majors: KHOURY_MAJORS,
      portfolios: [camdPortfolio(KHOURY_MAJORS)],
      supplements: [] },
    { id: "coe", name: "the College of Engineering",
      note: "Bioengineering, chemical, civil and environmental, electrical and computer, mechanical and industrial engineering, and their combined majors. Northeastern: 'Applicants to the College of Engineering must have taken physics, chemistry, and precalculus', and the strongest applicants complete 'four years of all five major subjects'. The first year is shared across engineering majors, so the major can change during it.",
      majors: ENGINEERING_MAJORS,
      portfolios: [camdPortfolio(ENGINEERING_MAJORS)],
      supplements: [] },
    { id: "dmsb", name: "the D'Amore-McKim School of Business",
      note: "Business Administration (BSBA), International Business (BSIB), Quantitative Finance and combined majors with business. Northeastern publishes no course rule for the school: strong mathematics fits it, and Quantitative Finance needs it most — our reading.",
      majors: BUSINESS_MAJORS,
      portfolios: [camdPortfolio(BUSINESS_MAJORS)],
      supplements: [] },
    { id: "bouve", name: "the Bouvé College of Health Sciences",
      note: "Nursing (BSN), Pharmacy (a six-year PharmD entered directly from high school) and Pharmaceutical Sciences, Health Science, Public Health, Speech-Language Pathology and Audiology, and combined majors. Northeastern publishes no course rule for Bouvé: biology and chemistry fit Nursing and Pharmacy, and first-hand exposure to health care fits the college — our reading.",
      majors: BOUVE_MAJORS,
      portfolios: [camdPortfolio(BOUVE_MAJORS)],
      supplements: [] },
    { id: "cos", name: "the College of Science",
      note: "The life, physical, mathematical, environmental and behavioral sciences (biology, chemistry, physics, mathematics, marine biology with the Three Seas program, behavioral neuroscience, linguistics, psychology) and combined majors. Northeastern publishes no course rule for the college: laboratory sciences and mathematics as far as the school offers fit it — our reading.",
      majors: SCIENCE_MAJORS,
      portfolios: [camdPortfolio(SCIENCE_MAJORS)],
      supplements: [] },
    { id: "camd", name: "the College of Arts, Media and Design",
      note: "Architecture, art and design, communication studies, journalism, media and screen studies, music, theatre, game design and media arts, and combined majors. Northeastern: 'Students applying to the College of Arts, Media and Design are encouraged to submit a portfolio' (only one is reviewed); it is never required, so a file without one is complete.",
      majors: CAMD_MAJORS,
      portfolios: [{ ...CAMD_PORTFOLIO }],
      supplements: [] },
    { id: "cssh", name: "the College of Social Sciences and Humanities",
      note: "Economics, political science, international affairs, criminology and criminal justice, history, English, philosophy, human services, sociology, anthropology, languages and the humanities, with many combined majors. Northeastern publishes no course rule for the college: four years of English and a world language carried beyond the minimum fit it — our reading.",
      majors: CSSH_MAJORS,
      portfolios: [camdPortfolio(CSSH_MAJORS)],
      supplements: [] },
    { id: "explore", name: "the Explore Program (undeclared)",
      note: "For students who apply undeclared: 'Students admitted to all first-year enrollment programs may be undeclared majors', they get dedicated advising, and they are expected to declare by the end of the second year. Applying undeclared is ordinary here and is never a weakness; no major is asked.",
      supplements: [] },
  ],
  // Northeastern's own words: the FA26 "NU at a Glance" flyer, the enrollment-opportunities page, the N.U.in FAQ,
  // the first-year applicants page and the October 2026 enrollment news story.
  institutionalValues: [
    "Experiential learning: 'Northeastern built its reputation on experiential learning—allowing you to immediately apply the skills you learn in the classroom to the real world'",
    "Co-op: 'Gain a year or more of full-time professional work experience, explore different career paths, and build your resume—all before you graduate' (93% of the class of 2023–2024 took part)",
    "Research 'as early as your first year—not only in laboratory settings, but also across all industries and fields of study', and service learning that creates 'lasting impact both locally and globally'",
    "A global university: 'Chart a unique and enriching first year through Northeastern's growing global campus network as you start your journey to becoming a global citizen'; about half of first-years start outside Boston",
    "Combining fields: more than 230 combined majors 'integrate two distinct fields of study', and 30% of first-year students applied to one",
    "'Admission into The N.U.in Program reflects a student's strong character and potential': 'academic independence and an adventurous spirit'",
    "Every applicant is read for every program: 'All complete applications will be fully considered for admission to Northeastern for all enrollment opportunities'",
    "Test-optional: 'If you choose to apply without standardized testing, you will not be penalized or disadvantaged'",
  ],
  weightingNote:
    "At Northeastern, which asks no supplement, nearly every competitive applicant has the grades; what separates files is what the student has done with them — work, research, ventures and service applied in the real world, in the spirit of co-op — and whether they read as ready for an independent, often global first year.",
  // No question asks about Northeastern, so the fit reader never looks for a "why Northeastern".
  noWhyUsEssay: true,
  personalStatementMaxWords: 650,
  // No supplement: Northeastern's required-materials and first-year pages list none, and the 2024–25 and 2025–26
  // consultant guides agree (secondary). The 2026–27 Common App writing section itself wasn't seen.
  supplements: [],
  sources: [
    "https://uds.northeastern.edu/facts/common-data-set", // CDS index (newest posted: 2024–25)
    "http://uds.northeastern.edu/wp-content/uploads/2026/03/CDS-2024-25.pdf", // C1 (with residency), C2, C7, C9–C12, C21–C22
    "http://uds.northeastern.edu/wp-content/uploads/2026/03/CDS-2023-24.pdf",
    "http://uds.northeastern.edu/wp-content/uploads/2026/03/CDS-2022-23.pdf",
    "https://huntnewsnu.com/87735/campus/breaking-northeastern-acceptance-rate-rises-to-5-6-for-class-of-2029/", // 5.6%, Boston only
    "https://huntnewsnu.com/?p=83192", // applications, 5.2%, yield, program participation (Jan 2025)
    "https://news.northeastern.edu/2026/10/07/northeastern-enrollment-financial-aid-2026-27/", // Fall 2026 enrollment by campus and program
    "https://news.northeastern.edu/2025/10/31/enrollment-financial-aid-2025-26/", // Fall 2025 enrollment, SAT 1480, GPA 4.2
    "https://news.northeastern.edu/2026/02/24/applications-surge-2026",
    "https://admissions.northeastern.edu/application-information/admissions-deadlines-decisions", // plans, decisions, preferences
    "https://admissions.northeastern.edu/application-information/counselor-resources", // ED share, offers, testing, honors scholarship
    "https://admissions.northeastern.edu/application-information/frequently-asked-admissions-questions/", // ED binding to top choice, Engineering courses, CAMD portfolio
    "https://admissions.northeastern.edu/application-information/early-decision-benefits/",
    "https://admissions.northeastern.edu/application-information/required-materials/", // letters, testing, portfolio, no interviews
    "https://admissions.northeastern.edu/application-information/first-year-applicants/",
    "https://admissions.northeastern.edu/academics/enrollment-opportunities", // Signature Programs, campus-exclusive offerings
    "https://admissions.northeastern.edu/wp-content/uploads/2025/09/FA26-NU-at-a-Glance.pdf", // values in Northeastern's words; ~50% start outside Boston
    "https://undergraduate.northeastern.edu/explore/contact-us/join-the-explore-program", // rank top three program preferences; Explore
    "https://nuin.northeastern.edu/what-is-nuin/faqs", // N.U.in selection, locations, decisions final
    "https://catalog.northeastern.edu/undergraduate/", // majors by college (scraped)
    "https://catalog.northeastern.edu/undergraduate/admission/admission-policy-entrance-requirements/", // one major or combined major, or Explore
    "https://catalog.northeastern.edu/undergraduate/admission/university-honors/", // Martinson Honors: no separate application
    "https://coe.northeastern.edu/academics-experiential-learning/undergraduate-studies/undergraduate-admission-aid/", // physics, chemistry, precalculus
    "https://huntnewsnu.com/?p=81528", // legacy and the California ban (Nov 2024)
    "https://wgbh.org/news/education-news/2024-11-21/northeastern-university-sidesteps-californias-new-legacy-admissions-ban",
    "https://nuhuskies.com/news/2026/7/16/caa-announces-mens-basketball-conference-schedule.aspx", // CAA, Division I
    "https://www.koppelmangroup.com/blog/2025/8/27/how-to-write-the-northeastern-supplement-2025-2026", // no supplement (secondary)
  ],
};
