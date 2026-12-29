import type { CollegeConfig } from "./index";

// Majors by first-year entry school: academics.pitt.edu/undergraduate-programs (majors with their offering
// school, Oct 2026) plus the schools' own pages (Business Analytics: business.pitt.edu; the SCI joint majors:
// sci.pitt.edu). Verify each cycle. Health and Rehabilitation Sciences, Pharmacy, Education, Social Work and
// Public and International Affairs don't admit first-years: those students start in Dietrich and move later.
const DIETRICH_MAJORS = [
  "Undecided",
  "Actuarial Mathematics", "Africana Studies", "Africana Studies–English", "Anthropology", "Applied Mathematics", "Arabic", "Architectural Studies",
  "Architecture", "Astronomy", "Biochemistry", "Biological Sciences", "Chemistry", "Chinese", "Classics",
  "Communication: Rhetoric and Communication", "Computational Biology", "Computational Social Science", "Data Science",
  "Digital Narrative and Interactive Design", "Ecology and Evolution", "Economics", "Economics–Statistics",
  "English Literature", "English Writing", "Environmental Science", "Environmental Studies", "Film and Media Studies",
  "French", "Gender, Sexuality, and Women's Studies", "Geology", "German", "History", "History and Philosophy of Science",
  "History of Art and Architecture", "Italian", "Italian Studies", "Japanese", "Law, Criminal Justice, and Society",
  "Linguistics", "Mathematical Biology", "Mathematics", "Mathematics–Economics", "Microbiology", "Molecular Biology",
  "Museum Studies", "Music", "Neuroscience", "Philosophy", "Physics", "Physics and Astronomy",
  "Physics and Quantum Computing", "Political Science", "Politics and Philosophy", "Psychology",
  "Public and Professional Writing", "Religious Studies", "Russian", "Sociology", "Spanish", "Statistics", "Studio Arts",
  "Theatre Arts", "Urban Planning and Geographic Analysis", "Urban Studies",
  // paths that start in Dietrich and move to another Pitt school later (see the Dietrich note)
  "Pre-Education", "Pre-Health and Rehabilitation Sciences", "Pre-Pharmacy", "Pre-Social Work",
];
// "All students are admitted to the First Year Engineering Program as undecided engineering majors" and pick a
// department after the common first year (engineering.pitt.edu/first-year/advising/choosing-a-major), so the
// choice here is an interest, not a commitment. Nine majors are on the academics page; recheck the full list.
const SWANSON_MAJORS = [
  "Undecided",
  "Bioengineering", "Chemical Engineering", "Civil Engineering", "Computer Engineering", "Electrical Engineering",
  "Engineering Science", "Industrial Engineering", "Materials Science and Engineering", "Mechanical Engineering",
];
const BUSINESS_MAJORS = [
  "Undecided",
  "Accounting", "Business Analytics", "Business Information Systems", "Finance", "Global Management",
  "Human Resources Management", "Marketing", "Supply Chain Management",
];
const SCI_MAJORS = [
  "Undecided",
  "Computer Science", "Information Science", "Data Science", "Computational Biology", "Computational Social Science",
  "Digital Narrative and Interactive Design", "Physics and Quantum Computing",
];

// Admitted middle 50% by school: admissions.pitt.edu/first-year-student/class-profile (Fall 2025 admits,
// "the middle 50 percent of students offered admission"). GPAs there are WEIGHTED. Pitt publishes no admit
// rate by school, so none is set: the schools differ in their admitted ranges, not in a known rate.
const profile = (sat: string, act: string, gpa: string, optional: string) =>
  `Admitted students (Fall 2025, middle 50%): weighted GPA ${gpa}; SAT ${sat} and ACT ${act} among those who sent scores; ${optional} of admits applied without scores.`;

// schools whose admitted ranges sit above Pitt's overall: a personal strength alone doesn't carry Overall 3 there (readerRubric.decide)
const PITT_HIGHER_RANGE = ["swanson", "sci", "nursing"];

export const PITT: CollegeConfig = {
  id: "pitt",
  name: "University of Pittsburgh",
  location: "Pittsburgh, PA",
  // Common Data Set 2025–26, C1 (Pittsburgh campus, Fall 2025): 64,724 applicants (27,732 men + 36,992 women),
  // 38,477 admitted (15,646 + 22,831), 5,876 enrolled. CDS 2024–25 (Fall 2024): 60,898 / 35,372 / 4,596.
  // Pitt doesn't fill in C1's in-state / out-of-state rows. Fall 2026 numbers aren't out (The Pitt News,
  // Aug 31 2026, estimates a first-year class of ≈5,200, down from the record 5,870).
  admitRate: 0.594,
  admitRateNote:
    "Fall 2025 (Pittsburgh campus): 38,477 admits from 64,724 applicants (≈59.4%), 5,876 enrolled. Fall 2024: 35,372 of 60,898 (≈58.1%). Roughly ten times the admit rate of the most selective private universities: most qualified applicants are admitted.",
  // No early round: CDS C21 (Early Decision) and C22 (Early Action) are both "No". Admission is rolling.
  earlyRoundName: null,
  earlyAdmitRate: null,
  regularRoundName: "Rolling admission",
  roundPolicy: {
    regular:
      "Pitt has no Early Decision, Early Action or Regular Decision. Admission is rolling: 'there's no set deadline', applications are reviewed and decided 'throughout the year', and a decision typically comes about 8–10 weeks after the file is complete. Pitt's own advice is that 'submitting your application sooner can increase your chances for admission', and files complete by December 1 are automatically considered for academic scholarships and get priority for the Frederick Honors College. Pitt publishes no number for how much earlier helps, so don't apply a boost or a penalty for timing: read the file as one completed in the fall, and treat timing only as a reason space can run out later in the cycle. Space on the Pittsburgh campus is the real constraint (Pitt enrolled a record 5,870 first-years in Fall 2025 and expects about 5,200 in Fall 2026), which is why Pitt uses a waitlist and its Options Program: an applicant who is admissible to Pitt but not admitted to Pittsburgh is reviewed for the regional campuses (Johnstown, Greensburg, Bradford, Titusville) and may be offered a place there. The waitlist is unranked and its yield swings widely (Fall 2025: 6,245 offered, 3,198 accepted, 84 admitted; Fall 2024: 9,657 offered, 4,338 accepted, 3,754 admitted), so Waitlist means a file Pitt would admit if space allows, not a soft reject.",
  },
  // CDS 2025–26 C9 (enrolled Fall 2025; only 40.3% sent the SAT and 8.3% the ACT): Pitt left the SAT composite
  // row blank, so these are the SECTION quartiles added together (EBRW 650/690/720 + Math 630/680/730), which
  // slightly understates the spread. They match the class profile's admitted ranges (1280–1440 at Dietrich to
  // 1320–1470 at Swanson). ACT composite 29/32/33 is as reported.
  sat: { p25: 1280, p50: 1370, p75: 1450 },
  act: { p25: 29, p50: 32, p75: 33 },
  testPolicy:
    "Test-optional for first-year applicants through Fall 2028. Pitt says 'applying test-optional to Pitt will not impact your likelihood of acceptance, financial aid or scholarships awarded' and that 'those who submit test scores and those who apply test-optional receive equal consideration'; without scores it puts more weight on coursework and grades, activities and the personal statement, which is then required. If sent, Pitt uses the highest ACT composite and the SAT superscore. Scores are 'Considered' on Pitt's Common Data Set. (The Medicine, Dental Medicine and Physician Assistant guaranteed-admission programs still need scores.)",
  testRequired: false,
  // Pitt asks for the first-year entry school; majors come from it (see undergradSchools / majorsFor).
  majorChoices: 1,
  majors: DIETRICH_MAJORS,
  // Nothing is required: Common App lists "No letter of recommendation required" for Pitt, and recommendations
  // are only "Considered" on the CDS.
  requiredRecommenders: {},
  recommenderNote:
    "Pitt doesn't require recommendation letters (they are 'Considered' on its Common Data Set). Its admissions director has said 'we will take letters of recommendation', and that they help most when 'they're telling us something that we're not already seeing on a student's transcript', from 'someone who knows the student fairly well': 'a teacher, employer, someone who leads your church or religious institution' (2020).",
  // No arts supplement is described on Pitt's first-year pages; recheck (Music and Studio Arts are open majors).
  acceptsArtsPortfolio: false,
  // Alumni relation is "Not Considered" on the CDS. Nothing Pitt publishes says children of faculty or staff
  // are treated differently, so that box is hidden too rather than given a made-up weight.
  hookLabels: { legacy: null, facultyStaffChild: null, recruitedAthlete: "Recruited by a Pitt coach (ACC, Division I)" },
  hookPolicy:
    "Alumni relation is 'Not Considered' on Pitt's Common Data Set, so legacy means nothing here. A recruited athlete (ACC, Division I) is a plus, read under talent/ability, which is 'Important'; Pitt publishes nothing on how large it is, so don't treat it as decisive for a file that isn't academically admissible. First generation is 'Considered', and first-gen or low-income background changes how every achievement should be read. State residency and geography are 'Considered', but Pitt doesn't publish in-state and out-of-state admit numbers, so Pennsylvania residency is at most a tie-breaker, not a boost. Volunteer work, work experience and character are 'Important': Pitt says a job 'to finance their education or to pay bills in the household' or 'taking care of siblings' is 'as important and as impressive as being captain of a soccer team'. Level of interest is 'Important' on the CDS, but nothing in this file measures it (visits, events, contact), so never read its absence as a negative. Interviews are 'Not Considered' and none are held. Sibling attendance is noted but not weighted.",
  poolTier: "broad",
  // The chair's order of weight, from the CDS C7 table: Very Important = rigor, GPA, essay; Important =
  // talent, character, volunteer work, work experience (and interest, which we can't see); Considered = class
  // rank, test scores, recommendations, extracurricular activities, first generation, residency.
  weighting: {
    heaviest:
      "the academic record: grades and the rigor of the courses in the context of what the school offered, the grade trend, and 'a solid senior year curriculum' (rigor and GPA are both 'Very Important' on Pitt's Common Data Set). The personal statement when one is provided (also 'Very Important').",
    medium:
      "character and personal qualities, talent, volunteer work and paid work or family responsibilities (all 'Important'); context and hardship; preparation for the chosen school.",
    lightest:
      "the length or prestige of the activities list, class rank, test scores and recommendations (all only 'Considered'). A missing score or missing letters are normal here and never a negative. A score well below the chosen school's range, if sent, is a small minus; a strong one is a small plus.",
  },
  essayNote:
    "The essay is optional for many Pitt applicants and Pitt asks no question of its own: 'Applicants are welcome to submit anything that helps tell their story', as the Pitt personal statement or the Common App essay ('we do not prefer one over the other'). It is required for applicants without test scores and for scholarship and Frederick Honors College consideration, and Pitt rates the essay 'Very Important' when it has one. So a file without an essay is normal and never a weakness; a good one is a real plus, and it is where a student can explain circumstances.",
  // Frederick Honors College: frederickhonors.pitt.edu/admissions/first-year-admissions and admissions.pitt.edu/honors.
  honorsCollege: {
    name: "the Frederick Honors College",
    note: "Students indicate interest on the Pitt application; there are 'no minimum academic requirements for consideration', but admission is 'highly competitive'. 'A candidate's entire admissions portfolio is carefully reviewed': weighted GPA, rigor and strength of the high school curriculum, SAT/ACT scores if sent, class rank if reported, extracurricular activities and the quality of the essay (an essay is required for consideration). Pitt describes the average student as having a 1450–1500 SAT and/or 34 ACT and a 3.80 unweighted GPA, and about 700 first-years enter each fall out of a class of roughly 5,200–5,900. Test-optional applicants are eligible. Files complete by December 1 get priority and hear after their Pitt acceptance, no later than March 1; later files are considered only if places remain. Assume a file completed by December 1 with interest indicated.",
  },
  // Pitt has never published a reader card or rating scale. These scales are OUR reconstruction from the CDS C7
  // weights (rigor, GPA and essay first), Pitt's own description of its review and the Fall 2025 admitted
  // ranges by school, calibrated to ≈59% admitted. See research_notes/Pitt admissions reader model/rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Pitt has never published reader ratings. These scales, and how they map to a decision, are our reconstruction from Pitt's Common Data Set, its admitted-student profile and what its admissions office says it looks for, not Pitt's guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 5,
        description: "Grades and rigor in context: the main part of Pitt's read (both 'Very Important'). Rate against PITT's admitted students at the chosen school (see the school note for its admitted GPA and score ranges), never against a highly selective college. Pitt's published GPAs are weighted; with an unweighted GPA, read it together with the number of honors/AP/IB courses. 1 = top of Pitt's pool: nearly all A's in the most demanding program available (about 3.9+ unweighted), with strong scores if sent (SAT ≈1450+ / ACT 33+): honors-college level; 2 = solidly inside the admitted middle 50% for the chosen school: mostly A's with some B's (about 3.6–3.9 unweighted) in a college-prep program with honors or AP/IB courses where offered — a typical admit (2+ near the top of that range); 3 = around the lower edge of the admitted range: A's and B's (about 3.3–3.6 unweighted), lighter rigor, a weak senior schedule, or grades that are fine for Pitt generally but under the chosen school's range; 4 = below what the Pittsburgh campus usually admits but ready for college work (about 3.0–3.3 unweighted): the regional-campus range; 5 = readiness in question. A rising trend lifts the rating about half a step and a falling one lowers it. A file with no test score is rated on grades and rigor alone, with no penalty: more than half of Pitt's admits apply without scores. The coursework should cover what the chosen school asks for (see the school note). Read in context: a student isn't marked down for courses their school doesn't offer." },
      { id: "PERS", label: "Personal", max: 4,
        description: "Character and what the student does outside class: Pitt rates character, talent, volunteer work and work experience 'Important' and the essay 'Very Important' when there is one; the activities list itself is only 'Considered'. Pitt's director: 'one activity that really meant something' matters more than a long list, and 'experience doesn't have to be starting a club or being class president'. 1 = stands out in Pitt's pool: sustained commitment with real responsibility, impact or achievement (leadership that changed something, state- or national-level recognition, a serious job or family role carried for years), and an essay, if provided, that shows it; 2 = clear, sustained involvement or responsibility: a few activities kept up over years, a steady job, real family duties, or service — typical of admits; 3 = light or scattered involvement with little evidence of commitment; 4 = real concerns about character or conduct. Little activity is not a negative if work, family obligations or a long commute take the time — say so. Without essays, rate from the activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 5,
        description: "The reader's overall recommendation for the chosen school on the Pittsburgh campus, against Pitt's pool. It follows ACAD first, moved up or down by about half a step by PERS, context and the essay. 1 = an outstanding admit, competitive for the honors college and scholarships; 2 = a clear admit; 3 = admissible: a solid file at or near the edge of the admitted range (3+ leaning admit, 3- leaning not); 4 = not competitive for Pittsburgh but admissible to the University of Pittsburgh system; 5 = not admissible." },
    ],
    decisions: { regular: ["Accept", "Waitlist", "Regional campus", "Reject"] },
    // the Options Program: an offer nobody asks for on the application, so there is no `ask`
    alternativeOffers: [{ decision: "Regional campus", note: "Pitt's Options Program: an offer of admission at a regional campus (Johnstown, Greensburg, Bradford or Titusville) for an admissible applicant Pittsburgh has no room for." }],
    decisionGuide:
      "Calibrate to Pitt's numbers: about 59% of applicants are admitted to the Pittsburgh campus, so Accept is the normal outcome for a file inside Pitt's admitted range, and it needs nothing distinctive. The decision follows OVR; '2 or better' never includes 2-. Overall 1, 2 (with any sign) or 3+ → Accept. Overall 3 → Accept when ACAD is 2 or better, or PERS is 2 or better (a clear personal strength with real context); otherwise Waitlist. Overall 3- → Waitlist if ACAD is 3 or better (inside the admitted range but thin for the chosen school); Regional campus if it is under that. Overall 4 → Regional campus: Pitt's Options Program offers a regional campus (Johnstown, Greensburg, Bradford or Titusville) to applicants 'whose academic profile suggests they could benefit' from Pitt but who aren't admitted to Pittsburgh. Overall 5 → Reject. 'Regional campus' is an offer of admission to Pitt at another campus, not a denial; use Overall 5 only when the record doesn't show readiness for college work at Pitt. Don't hold a solid file back for lacking national honors, research or a spike.",
    decide: (c) => {
      const [waitlist, regional] = [c.decisions[1], c.decisions[2]];
      if (c.le("OVR", "3+")) return c.A;
      if (c.le("OVR", "3")) return c.le("ACAD", "2") || (!PITT_HIGHER_RANGE.includes(c.school) && c.le("PERS", "2")) ? c.A : waitlist;
      if (c.le("OVR", "3-")) return c.le("ACAD", "3") ? waitlist : regional;
      return c.le("OVR", "4-") ? regional : c.R;
    },
  },
  // First-year entry schools: undergradstudies.pitt.edu/about/about-undergraduate-programs-pitt. Pitt asks no
  // school-specific essay. Prerequisites: Nursing from nursing.pitt.edu/admissions/high-school; Pitt's general
  // units from CDS C5 (required: 4 English, 3 math, 3 science, 2 foreign language; recommended 4/4/4/3).
  undergradSchools: [
    { id: "dietrich", name: "the Dietrich School of Arts and Sciences",
      note: `Pitt's largest school: the humanities, natural sciences and social sciences, and the starting point for students heading to schools that don't admit first-years (Education, Health and Rehabilitation Sciences, Pharmacy, Social Work, Public and International Affairs), who take prerequisites here and apply to those schools later. Students can enter undecided. ${profile("1280–1440", "29–33", "3.74–4.34", "60.5%")} Pitt's general preparation: 4 years of English, 3–4 of mathematics, 3–4 of laboratory science, 2–3 of one foreign language, and 'a solid senior year curriculum'.`,
      majors: DIETRICH_MAJORS,
      supplements: [] },
    { id: "swanson", name: "the Swanson School of Engineering",
      decisionGuide:
        "Swanson's admitted range sits higher than Pitt's overall (weighted GPA 3.97–4.46; SAT 1320–1470, and most admits send scores). Overall 3 → Accept only when ACAD is 2 or better (which here needs a strong math and science record); otherwise Waitlist. A file below Swanson's range that is fine for Pitt generally is a Waitlist or Regional campus here, not an Accept: rate ACAD and OVR against Swanson's range.",
      note: `Every student is admitted to the First-Year Engineering Program as an undecided engineering major and chooses a department after a common first year of calculus, physics, chemistry and two engineering courses, so the major named here is an interest. Readers should look for strong grades in the most advanced math and science available (through precalculus at least; calculus, chemistry and physics where offered), since the first semester starts with calculus. ${profile("1320–1470", "30–34", "3.97–4.46", "36.8%")}`,
      majors: SWANSON_MAJORS,
      supplements: [] },
    { id: "business", name: "the School of Business (Pitt Business)",
      note: `Direct admission to the Bachelor of Science in Business Administration; students choose among eight majors after starting. Solid mathematics preparation matters (the first-year curriculum includes calculus-based quantitative courses). ${profile("1290–1390", "29–32", "3.82–4.34", "60.3%")}`,
      majors: BUSINESS_MAJORS,
      supplements: [] },
    { id: "sci", name: "the School of Computing and Information",
      decisionGuide:
        "SCI's admitted scores run higher than Pitt's overall and most admits send them (SAT 1310–1450, Math 670–740). Overall 3 → Accept only when ACAD is 2 or better (which here needs strong mathematics); otherwise Waitlist.",
      note: `Computer Science, Information Science, Data Science and joint majors with Dietrich (Computational Biology, Computational Social Science, Digital Narrative and Interactive Design, Physics and Quantum Computing). Readers should look for strong mathematics (the admitted SAT Math middle 50% is 670–740) and any programming or computing work. ${profile("1310–1450", "30–34", "3.68–4.36", "35.5%")}`,
      majors: SCI_MAJORS,
      supplements: [] },
    { id: "nursing", name: "the School of Nursing",
      decisionGuide:
        "Nursing has the highest admitted GPA range at Pitt (weighted 4.10–4.44). Overall 3 → Waitlist unless ACAD is 2 or better (which here needs the required chemistry, biology and mathematics). Rate ACAD and OVR against Nursing's range.",
      note: `Direct admission to the Bachelor of Science in Nursing (one major, so none is asked). The School of Nursing requires 4 units of English, 4 of mathematics (through at least precalculus), 3 of social studies, 3 of laboratory science including chemistry and biology, and 5 academic electives (two units of a foreign language highly recommended; statistics, anatomy and physiology, genetics or a computer class if offered). Evidence of interest in patient care (volunteering, a health-care job, caregiving) fits what the school is for. ${profile("1310–1420", "29–32", "4.10–4.44", "64.9%")}`,
      supplements: [] },
    { id: "publichealth", name: "the School of Public Health",
      note: `Direct admission to the Bachelor of Science in Public Health (one major, so none is asked), a four-year program across the core public health disciplines that includes 120 hours of service; 234 first-years entered in Fall 2025. Service, community work and an interest in health beyond clinical medicine fit the program. ${profile("1200–1410", "27–33", "3.63–4.25", "65.7%")}`,
      supplements: [] },
  ],
  // Pitt's own words: admissions.pitt.edu/first-year-student, /test-optional, /personal-statement, and the
  // admissions director in Pittwire (Aug 10 2020).
  institutionalValues: [
    "Holistic review that starts with the record: 'Every university application receives a holistic review by taking traditional measures of academic achievement into account, while also looking for what makes you unique and a good fit to attend college at Pitt'",
    "Coursework and grades come first: 'grade trends, curriculum rigor, and Honors, AP, IB, or post-secondary courses', and 'a solid senior year curriculum'",
    "'A comprehensive individual review': admission isn't based on one factor, and applicants with and without test scores 'receive equal consideration'",
    "Depth over a long list: 'one activity that really meant something'. 'Experience doesn't have to be starting a club or being class president'",
    "Work and family count: 'taking care of siblings' or 'going to work to finance their education or to pay bills in the household' is 'as important and as impressive as being captain of a soccer team'",
    "The personal statement is the student's chance 'to communicate directly with the Admissions Committee': 'anything that helps tell their story', including 'extenuating circumstances'",
    "You apply to one first-year entry school (Arts and Sciences, Engineering, Business, Computing and Information, Nursing or Public Health), and the file is read for that school",
  ],
  weightingNote:
    "At Pitt the transcript carries the decision: a student whose grades and course rigor sit inside the chosen school's admitted range is normally admitted, and character, work, service and the essay move files at the edges rather than deciding the ones in the middle.",
  // Common App essay limit; Pitt's own personal statement has no stated limit and no prompt.
  personalStatementMaxWords: 650,
  // Pitt asks no supplemental essay: the personal statement is its only writing.
  supplements: [],
  sources: [
    "https://www.ir.pitt.edu/sites/default/files/2026-06/2025-2026%20Pittsburgh%20Common%20Data%20Set.pdf", // CDS 2025–26: C1, C2, C5, C7, C9–C12, C16–C17, C21–C22
    "https://www.ir.pitt.edu/sites/default/files/assets/2024-2025%20CDS%20Pittsburgh.pdf", // CDS 2024–25: C1, C2 (waitlist 3,754 admitted), C7
    "https://admissions.pitt.edu/first-year-student/", // rolling, holistic review, Dec 1, STARS, test-optional through Fall 2028
    "https://admissions.pitt.edu/first-year-student/class-profile/", // admitted middle 50% by school, Fall 2025
    "https://admissions.pitt.edu/update/", // 8–10 week turnaround; essay required when test-optional
    "https://admissions.pitt.edu/application-tips/", // "Submitting your application sooner can increase your chances for admission"
    "https://admissions.pitt.edu/test-optional/",
    "https://admissions.pitt.edu/?p=8271", // "Applying test-optional": "will not impact your likelihood of acceptance"
    "https://admissions.pitt.edu/personal-statement/",
    "https://admissions.pitt.edu/?p=765", // wait list: "not a numerical waitlist"
    "https://www.johnstown.pitt.edu/node/844", // the Options Program (regional campus offers)
    "https://admissions.pitt.edu/honors/",
    "https://www.frederickhonors.pitt.edu/admissions/first-year-admissions", // average 1450–1500 / 34 / 3.80 UW; ≈700 a year
    "https://admissions.pitt.edu/guaranteed-admissions-programs/", // not modelled; see the research notes
    "https://financialaid.pitt.edu/types-of-aid/scholarships/", // not modelled; Dec 1, notified late Oct – Mar 1
    "https://www.commonapp.org/explore/university-pittsburgh/", // no essay or recommendation required
    "https://www.pittwire.pitt.edu/pittwire/features-articles/test-optional-admissions-expanded-to-most-programs-fall", // Kane and Ehlis on letters and activities (2020)
    "https://www.undergradstudies.pitt.edu/about/about-undergraduate-programs-pitt", // the six first-year admitting schools
    "https://academics.pitt.edu/undergraduate-programs", // majors by school
    "https://www.engineering.pitt.edu/first-year/advising/choosing-a-major/", // all engineers admitted undecided
    "https://www.nursing.pitt.edu/admissions/high-school", // nursing units
    "https://www.publichealth.pitt.edu/news/undergrads-embrace-public-health-pitt", // BSPH; 234 first-years
    "https://www.utimes.pitt.edu/news/nearly-1300-more-first", // record class of 5,870 (Oct 3 2025)
    "https://pittnews.com/article/202556/news/pitt-changes-housing-guarantee-for-first-year-students/", // Fall 2026 class ≈5,200 (estimate)
  ],
};
