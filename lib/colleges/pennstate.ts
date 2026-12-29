import type { CollegeConfig } from "./index";

// Majors by college: the Undergraduate Bulletin's college pages (bulletins.psu.edu/undergraduate/colleges/, read
// Oct 13 2026), names and degrees as written there. Those pages list every baccalaureate major a college owns,
// including a few offered only at other campuses or online: NOT yet checked major by major against University
// Park. Verify each cycle. Entrance to a major happens after admission (see each college's note).
const AGSCI_MAJORS = [
  "Undecided",
  "Agribusiness Management, B.S.", "Agricultural and Biorenewable Systems Management, B.S.", "Agricultural and Extension Education, B.S.",
  "Agricultural Science, B.S.", "Animal Science, B.S.", "Community, Environment, and Development, B.S.", "Environmental Resource Management, B.S.",
  "Food Science, B.S.", "Forest Ecosystems, B.S.", "Immunology and Infectious Disease, B.S.", "Landscape Contracting, B.S.",
  "Pharmacology and Toxicology, B.S.", "Plant Sciences, B.S.", "Turfgrass Science, B.S.", "Veterinary and Biomedical Sciences, B.S.",
  "Wildlife and Fisheries Science, B.S.",
];
const THEATRE_PRESCREEN = ["Acting, B.F.A.", "Musical Theatre, B.F.A.", "Theatre, B.F.A."];
const MUSIC_AUDITION = ["Music Education, B.M.E.", "Music Technology, B.M.", "Music, B.A.", "Music, B.M.", "Musical Arts, B.M.A."];
const ARTS_MAJORS = [
  "Undecided",
  "Acting, B.F.A.", "Architecture, B.Arch.", "Architecture, B.S.", "Art Education, B.S.", "Art History, B.A.", "Art, B.A.", "Art, B.F.A.",
  "Digital Arts and Media Design, B.Des.", "Digital Multimedia Design, B.Des.", "Graphic Design, B.Des.", "Integrative Arts, B.A.",
  "Landscape Architecture, B.L.A.", "Music Education, B.M.E.", "Music Technology, B.M.", "Music, B.A.", "Music, B.M.", "Musical Arts, B.M.A.",
  "Musical Theatre, B.F.A.", "Professional Photography, B.Des.", "Theatre, B.A.", "Theatre, B.F.A.",
];
const COMM_MAJORS = [
  "Undecided",
  "Advertising/Public Relations, B.A.", "Digital Journalism and Media, B.A.", "Film Production, B.A.", "Journalism, B.A.", "Media Studies, B.A.",
  "Strategic Communications, B.A.", "Telecommunications and Media Industries, B.A.",
];
const EMS_MAJORS = [
  "Undecided",
  "Earth Science and Policy, B.S.", "Earth Sciences, B.S.", "Energy and Sustainability Policy, B.A.", "Energy and Sustainability Policy, B.S.",
  "Energy Business and Finance, B.S.", "Energy Engineering, B.S.", "Environmental Systems Engineering, B.S.", "Geobiology, B.S.", "Geography, B.A.",
  "Geography, B.S.", "Geosciences, B.A.", "Geosciences, B.S.", "Materials Science and Engineering, B.S.", "Meteorology and Atmospheric Science, B.S.",
  "Mining Engineering, B.S.", "Petroleum and Natural Gas Engineering, B.S.", "Sustainability, Society, and Environmental Geography, B.A.",
];
// "Premedical-Medical, B.S." is left out: it is the B.S./M.D. program below.
const SCIENCE_MAJORS = [
  "Undecided",
  "Astronomy and Astrophysics, B.S.", "Biochemistry and Molecular Biology, B.S.", "Biology, B.S.", "Biotechnology, B.S.", "Chemistry, B.S.",
  "Data Sciences, B.S.", "Forensic Science, B.S.", "Integrative Science, B.S.", "Mathematics, B.A.", "Mathematics, B.S.", "Microbiology, B.S.",
  "Neurobiology, B.S.", "Physics, B.S.", "Planetary Science and Astronomy, B.S.", "Premedicine, B.S.", "Science, B.S./Business Administration, M.B.A.",
  "Statistics, B.S.",
];
const EDUCATION_MAJORS = [
  "Undecided",
  "Education and Public Policy, B.S.", "Elementary and Early Childhood Education, B.S.", "Elementary and Kindergarten Education, B.S.",
  "Middle Level Education, B.S.", "Rehabilitation and Human Services, B.S.", "Secondary Education, B.S.", "Special Education, B.S.",
  "Workforce Education and Development, B.S.", "World Languages (K-12) Education, B.S.",
];
const ENGINEERING_MAJORS = [
  "Undecided",
  "Aerospace Engineering, B.S.", "Architectural Engineering, B.A.E.", "Artificial Intelligence Engineering, B.S.", "Biological Engineering, B.S.",
  "Biomedical Engineering, B.S.", "Chemical Engineering, B.S.", "Civil Engineering, B.S.", "Computer Engineering, B.S.", "Computer Science, B.S.",
  "Data Sciences, B.S.", "Electrical Engineering Technology, B.S.", "Electrical Engineering, B.S.", "Electro-Mechanical Engineering Technology, B.S.",
  "Engineering Science, B.S.", "Engineering, B.S.", "Environmental Engineering, B.S.", "Industrial Engineering, B.S.", "Mechanical Engineering, B.S.",
  "Nuclear Engineering, B.S.", "Surveying Engineering, B.S.",
];
const HHD_MAJORS = [
  "Undecided",
  "Biobehavioral Health, B.S.", "Communication Sciences and Disorders, B.S.", "Health Policy and Administration, B.S.", "Hospitality Management, B.S.",
  "Human Development and Family Studies, B.S.", "Kinesiology, B.S.", "Nutritional Sciences, B.S.", "Public Health, B.S.",
  "Recreation, Park, and Tourism Management, B.S.", "Systems Neuroscience, B.S.",
];
const IST_MAJORS = [
  "Undecided",
  "Artificial Intelligence Methods and Applications, B.S.", "Cybersecurity Analytics and Operations, B.S.", "Data Sciences, B.S.",
  "Enterprise Technology Integration, B.S.", "Human-Centered Design and Development, B.S.", "Information Sciences and Technology, B.S.",
  "Information Technology Ethics and Compliance, B.S.", "Security and Risk Analysis, B.S.",
];
const LIBERAL_ARTS_MAJORS = [
  "Undecided",
  "African American Studies, B.A.", "African and African American Studies, B.A.", "African and African American Studies, B.S.", "African Studies, B.A.",
  "Anthropological Science, B.S.", "Anthropology, B.A.", "Applied Linguistics, B.A.", "Asian Studies, B.A.", "Brain and Behavioral Neuroscience, B.S.",
  "Chinese, B.A.", "Classics and Ancient Mediterranean Studies, B.A.", "Communication Arts and Sciences, B.A.", "Communication Arts and Sciences, B.S.",
  "Comparative Literature, B.A.", "Criminology, B.A.", "Criminology, B.S.", "Economics, B.A.", "Economics, B.S.", "English, B.A.",
  "French and Francophone Studies, B.A.", "French and Francophone Studies, B.S.", "German, B.A.", "German, B.S.",
  "Global and International Studies, B.A.", "Global and International Studies, B.S.", "History, B.A.", "Integrated Social Sciences, B.S.",
  "International Politics, B.A.", "Italian, B.A.", "Italian, B.S.", "Japanese, B.A.", "Jewish Studies, B.A.", "Korean, B.A.",
  "Labor and Human Resources, B.A.", "Labor and Human Resources, B.S.", "Latin American Studies, B.A.", "Law and Society, B.A.", "Linguistics, B.A.",
  "Medieval Studies, B.A.", "Middle East Studies, B.A.", "Multidisciplinary Studies, B.A.", "Organizational and Professional Communication, B.A.",
  "Organizational and Professional Communication, B.S.", "Organizational Leadership, B.A.", "Organizational Leadership, B.S.", "Philosophy, B.A.",
  "Philosophy, B.S.", "Political Science, B.A.", "Political Science, B.S.", "Psychology, B.A.", "Psychology, B.S.", "Russian, B.A.",
  "Social Data Analytics, B.S.", "Sociology, B.A.", "Sociology, B.S.", "Spanish, B.A.", "Spanish, B.S.",
  "Women's, Gender, and Sexuality Studies, B.A.", "Women's, Gender, and Sexuality Studies, B.S.",
];
const SMEAL_MAJORS = [
  "Undecided",
  "Accounting, B.S.", "Actuarial Science, B.S.", "Business Analytics and Information Systems, B.S.", "Corporate Innovation and Entrepreneurship, B.S.",
  "Finance, B.S.", "Management, B.S.", "Marketing, B.S.", "Real Estate, B.S.", "Risk Management, B.S.", "Supply Chain and Information Systems, B.S.",
];

// The campuses an applicant can name as the alternate choice this cycle: psu.edu/admission/undergraduate/explore/campuses
// (Oct 2026). The seven campuses closing after spring 2027 are no longer listed. Verify each cycle.
const ALTERNATE_CAMPUSES = [
  "Penn State Abington", "Penn State Altoona", "Penn State Beaver", "Penn State Behrend", "Penn State Berks", "Penn State Brandywine",
  "Penn State Greater Allegheny", "Penn State Harrisburg", "Penn State Hazleton", "Penn State Lehigh Valley", "Penn State Schuylkill", "Penn State Scranton",
];

// Penn State's "Category 1" colleges (more high school mathematics required; the math record is read more closely).
const MATH_NOTE =
  "One of the colleges for which Penn State requires more high school mathematics (statistics doesn't count toward it) and reads the mathematics record more closely: look for strong grades through precalculus at least, and calculus where the school offers it.";

// The one college Penn State names as more competitive because enrollment is limited and admission is direct to the major.
const PENNSTATE_LIMITED = ["nursing"];

const SUMMER = "Summer session";
const ALTERNATE = "Alternate campus";

export const PENNSTATE: CollegeConfig = {
  id: "pennstate",
  name: "Penn State (University Park)",
  location: "University Park, PA",
  // Common Data Set 2025–26, C1, UNIVERSITY PARK only (each Penn State campus files its own CDS): Fall 2025
  // 106,547 applicants, 58,952 admitted, 9,148 enrolled. Fall 2024: 88,478 / 53,579 / 9,169. Fall 2023:
  // 85,957 / 46,605 / 9,040. C1 includes students who start in the summer session. Fall 2026 isn't out.
  admitRate: 0.553,
  admitRateNote:
    "Fall 2025, University Park campus only: 58,952 admits from 106,547 applicants (≈55.3%), 9,148 enrolled; the count includes students offered a summer-session start. Fall 2024: 53,579 of 88,478 (≈60.6%); Fall 2023: 46,605 of 85,957 (≈54.2%). More than half of applicants are admitted: most qualified applicants get an offer, and many of the rest are offered another Penn State campus.",
  earlyRoundName: "Early Action",
  // Penn State stopped reporting Early Action counts after the CDS 2023–24 (Fall 2023: 25,053 of 35,642, 70.3%),
  // so no current early rate is set.
  earlyAdmitRate: null,
  regularRoundName: "Rolling review (after November 1)",
  roundPolicy: {
    early:
      "Early Action at Penn State is non-binding and not restrictive: a complete application by November 1 gets a decision by December 24, and 'Early Action does not bind the student in any way'. An Early Action applicant is admitted (to the first-choice campus, to the summer session at University Park if they asked for it, or to their alternate-choice campus), deferred, or denied. A deferral moves the file into the rolling review with an answer by the end of January; Penn State says it 'is a decision' that does not hurt the applicant's chances. Penn State says early applicants are among the first considered, when it has 'more flexibility in our decisions', and that admission becomes more competitive as the year goes on. The one year of counts it published (Fall 2023) agrees: about 70% of Early Action applicants were admitted to University Park against about 43% of everyone else, though the early pool is probably the stronger one, so the two effects can't be separated. Read that as a modest advantage at the edge only: a borderline file that would be held or offered the summer session later in the year is admitted in Early Action. It never lifts a file that is below University Park's range. Penn State publishes no deferred or denied share, so don't assume one. Auditioned and portfolio majors and the B.S./M.D. program run on their own timelines and don't get a December answer.",
    regular:
      "After November 1 Penn State reviews applications on a rolling basis, and 'options will become more competitive for admission, particularly at the University Park campus'; the application stays open until late July. An applicant is admitted (to the first-choice campus, to the summer session at University Park if they asked for it, or to their alternate-choice campus), waitlisted, or denied. Space at University Park is the constraint, so a borderline file that would be admitted in Early Action is here offered the summer session, or waitlisted. The waitlist is for University Park only and small (Fall 2025: 2,109 offered a place, 1,153 accepted, 46 admitted; Fall 2024: 1,818 / 1,248 / 654), with an answer by May 15: it means a file Penn State would admit if space allows, not a soft reject. Penn State gives no number for how much later applications are disadvantaged within the rolling review, so read the file as one completed in late fall.",
  },
  // CDS 2025–26 C9, University Park, ENROLLED Fall 2025 (only 28.6% sent an SAT and 5.0% an ACT). Penn State's
  // admitted middle 50% (psu.edu/resources/first-year-students/eligibility) is a chart we couldn't read: replace
  // the comparison in the ACAD anchor with it when it has been read in a browser.
  sat: { p25: 1280, p50: 1340, p75: 1410 },
  act: { p25: 28, p50: 30, p75: 32 },
  testNote:
    "Penn State uses 'a student's highest combined score from one single test date' and 'does not utilize a superscore'. The middle 50% used here (SAT 1280–1410, ACT 28–32) is for enrolled University Park students, of whom fewer than a third sent an SAT, so it describes score-senders, not the class.",
  testPolicy:
    "Test-optional: 'submitting scores is not required for your application'. Applicants choose whether scores are considered; without them Penn State reads the grades, the performance in honors, AP and IB courses, and the personal statement and activities if given. If sent, the highest total from a single test date is used (no superscore). No end date for the policy is published for this cycle. (The Accelerated Premedical-Medical Program still requires a score.)",
  testRequired: false,
  majorChoices: 1,
  majors: LIBERAL_ARTS_MAJORS,
  // Letters aren't asked for or used: steps-to-apply ("does not require letters of recommendation") and CDS C7
  // (Recommendations: Not Considered).
  requiredRecommenders: {},
  noLetters: {
    note: "Penn State 'does not require letters of recommendation for admission to the University' and doesn't use them in its review (recommendations are 'Not Considered' on its Common Data Set). Only separate applications such as the Schreyer Honors College's ask for them.",
  },
  // No optional arts supplement is described for applicants outside the majors that require a prescreen, an
  // audition or creative work (those are `portfolios` on the College of Arts and Architecture).
  acceptsArtsPortfolio: false,
  // Alumni relation: Not Considered since the CDS 2024–25 (it was Considered in 2023–24). Nothing is published on
  // children of faculty or staff, so that box is hidden too.
  hookLabels: { legacy: null, facultyStaffChild: null, recruitedAthlete: "Recruited by a Penn State coach (Big Ten, Division I)" },
  hookPolicy:
    "Penn State's Common Data Set marks alumni relation, first generation, level of interest, interviews, work, volunteering, extracurricular activities and character all 'Not Considered' in the general admission decision, so none of them is a tip here and legacy means nothing. First-generation or low-income background still changes how the academic record should be read (what the school offered, what the student carried outside class): that is context, not a boost. State residency and geographical residence are 'Considered': Pennsylvania residents were admitted to University Park a few points more often than other U.S. applicants (56.7% against 53.3%, Fall 2025) and international applicants more often than either (64.8%), with no policy published, so don't move a decision for residency. Talent/ability is 'Considered': a recruited athlete (Big Ten, Division I) is a plus for an academically admissible file. Penn State publishes nothing on how athletes are admitted, so that is our reading, and it never carries a file that is below University Park's range. No interviews are held. Sibling attendance is noted but not weighted.",
  poolTier: "broad",
  // The chair's order of weight. CDS C7 (University Park): Very Important = academic GPA only; Important = rigor;
  // Considered = test scores, talent, geography, state residency; everything else Not Considered. Penn State's
  // review page: "The most important piece of our review is your academic record". The "approximately two-thirds"
  // figure is from Penn State campus admission pages (Berks, Altoona), read as search excerpts only: recheck.
  weighting: {
    heaviest:
      "the academic record for grades 9–11: the grades first (academic GPA is the only factor Penn State rates 'Very Important', and its campus admission pages say the GPA 'accounts for approximately two-thirds' of the decision), then the courses and their levels ('Important'). Penn State: 'The most important piece of our review is your academic record'.",
    medium:
      "how demanding the program was for what the school offered, the mathematics record for the colleges that need it, and a test score if one was sent ('Considered'; Penn State lists scores, the curriculum and the intended major among what makes up the rest of the decision).",
    lightest:
      "the personal statement and the activities list. Both are optional, both are 'Not Considered' in the general decision on Penn State's Common Data Set, and Penn State says only that they 'may' be additional factors: they can explain a record or settle a file that is right on the edge, and they never outweigh the grades. Class rank isn't considered. A missing score, statement or activities list is normal and never a negative.",
  },
  essayNote:
    "The personal statement is optional at Penn State and it asks no question of its own: 'we will accept your Common App Essay as your Penn State Personal Statement'. The essay is 'Not Considered' in the general decision on Penn State's Common Data Set; Penn State 'strongly' encourages one from applicants who don't send scores and lists it among the additional factors a review 'may' include. So a file without one is normal and never a weakness, and one that explains the record can help at the edge.",
  // shc.psu.edu/admissions/first-year. A separate application (November 15) with its own essay, short answers and
  // two letters, none of which our form collects.
  honorsCollege: {
    name: "the Schreyer Honors College",
    note: "Schreyer has its own application, due November 15 and decided separately in mid to late February: one essay of up to 800 words, nine short answers and two letters of recommendation, read and rated by a selection committee. None of that is in this file, so judge only what is: 'your course load and academic rigor in high school are the most important pieces of information we review', then what the student has done outside class (Schreyer asks about activities, leadership and recognitions). Schreyer does NOT use test scores ('We do not use standardized test scores in our evaluation'), so never raise or lower the outlook for a score. About 300 first-year Scholars enter each year out of roughly 9,100 University Park first-years, so it is highly selective. Assume the student applies on time, and say in the reason that the Schreyer essays and letters weren't seen. A student offered both Schreyer and the Accelerated Premedical-Medical Program can accept only one.",
  },
  // Penn State has never published a reader card or rating scale. These scales are OUR reconstruction from the
  // CDS C7 weights (GPA first, rigor second, almost nothing else), Penn State's description of its review and the
  // enrolled GPA distribution, calibrated to ≈55% admitted. See research_notes/Penn State admissions reader model/rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Penn State has never published reader ratings. These scales, and how they map to a decision, are our reconstruction from Penn State's Common Data Set for University Park and what its admissions office says it looks for, not Penn State's guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 5,
        description: "Grades and the level of the courses in grades 9–11: nearly the whole of Penn State's read (academic GPA 'Very Important', rigor 'Important'). Rate against students admitted to UNIVERSITY PARK, never against a highly selective college. Guide to the GPA (ours, from the enrolled class: average 3.67 on a 4.0 scale; 46% at 3.75 or above, 29% at 3.50–3.74, 16% at 3.25–3.49, 8% below 3.25): 1 = top of the pool: nearly all A's (about 3.9+ unweighted) in the most demanding program the school offers; 2 = a typical University Park admit: mostly A's with some B's (about 3.6–3.9) in a college-prep program with honors or AP/IB courses where offered (2+ near the top of that); 3 = the lower edge of what University Park admits: A's and B's (about 3.3–3.6), or a higher GPA with a light program; 4 = below University Park's range but ready for college work (about 3.0–3.3): the range Penn State's other campuses admit; 5 = readiness in question. A rising trend lifts the rating about half a step and a falling one lowers it. With a weighted GPA, read it together with the number of honors/AP/IB courses. A file with no test score is rated on grades and courses alone, with no penalty: more than two-thirds of enrolled students sent none. A score well above the range, if sent, is a small plus and one well below it a small minus. For the colleges that need more mathematics (see the college note), weak mathematics lowers the rating. Read in context: a student isn't marked down for courses their school doesn't offer." },
      { id: "PERS", label: "Personal", max: 4, secondary: true,
        description: "What the student does outside class and what the personal statement shows, if there is one. Penn State's Common Data Set marks activities, character, work, volunteering and the essay 'Not Considered' in the general decision, so this rating describes the file and does not decide it: it can settle a file that is exactly on the edge and nothing more. Talent/ability is 'Considered'. 1 = stands out: sustained commitment with real responsibility or achievement (state- or national-level recognition, a serious job or family role carried for years); 2 = clear, sustained involvement or responsibility — typical of admits; 3 = light or scattered involvement; 4 = real concerns about character or conduct. Little activity is not a negative if work, family obligations or a long commute take the time — say so. Without essays, rate from the activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 5,
        description: "The reader's overall recommendation for the fall semester at University Park, against Penn State's pool. It follows ACAD, moved by at most one + or − step by context, a sent test score, talent or (only for a file right on the edge) PERS and the personal statement. 1 = an outstanding admit; 2 = a clear admit; 3 = admissible: a solid file at or near the edge of what University Park admits in the fall (3+ leaning admit, 3- leaning not); 4 = not competitive for University Park but admissible to Penn State; 5 = not admissible." },
    ],
    decisions: {
      early: ["Accept", SUMMER, "Defer", ALTERNATE, "Reject"],
      regular: ["Accept", SUMMER, "Waitlist", ALTERNATE, "Reject"],
    },
    alternativeOffers: [
      { decision: SUMMER,
        note: "Admission to University Park starting in the summer session instead of the fall. Penn State: 'Admission to this session is slightly less competitive than fall admission', and for a student admitted this way 'it is mandatory to attend the summer session'. It is only offered to an applicant who said on the application that they would start in the summer.",
        ask: { id: "summer", kind: "optIn", label: "I would start in the summer session at University Park if offered",
          note: "Penn State asks this on the application. Summer admission is “slightly less competitive than fall admission”, but if you are admitted for the summer, starting then is mandatory." },
        // an offer of admission to University Park, which is what Schreyer's own sentence requires ("depends on receiving an offer of admission from Penn State")
        honors: true },
      { decision: ALTERNATE,
        note: "Admission to the alternate-choice campus the applicant named, under Penn State's 2+2 plan: the student starts there and can finish 'by completing two years at that campus and their final two years at another campus', usually University Park, with no new application; entrance-to-major requirements are the same wherever the student starts. 'Most Penn State students start at a Commonwealth Campus.'",
        ask: { id: "campus", kind: "pick", label: "Alternate-choice campus", options: ALTERNATE_CAMPUSES, required: true,
          note: "Penn State requires a first-choice and an alternate-choice campus. If University Park can't offer you a place, you may be admitted to this one." },
        // first-year Scholars "can begin their program of study at any Penn State campus" (a campus page, secondary)
        honors: true },
    ],
    decisionGuide:
      "Calibrate to Penn State's numbers: about 55% of applicants to University Park are admitted there, so Accept is the normal outcome for a file inside University Park's range and needs nothing distinctive. The decision follows OVR; '2 or better' never includes 2-. Overall 1, 2 (with any sign) or 3+ → Accept. Overall 3 → Accept when ACAD is 2 or better; otherwise Accept in Early Action, and in the rolling review Summer session if the student asked for a summer start, or Waitlist if not. Overall 3- → Summer session if the student asked for it; otherwise Defer in Early Action and Alternate campus in the rolling review. Overall 4 → Alternate campus. Overall 5 → Reject. If no alternate campus was named, Alternate campus becomes Reject. Summer session and Alternate campus are offers of admission to Penn State, not denials: use Overall 5 only when the record doesn't show readiness for college work at Penn State. Don't hold a solid file back for lacking honors, research, activities or an essay: Penn State decides on the academic record.",
    decide: (c) => {
      const summer = c.open(SUMMER) ? SUMMER : null;
      const alternate = c.open(ALTERNATE) ? ALTERNATE : c.R;
      if (c.le("OVR", "3+")) return c.A;
      if (c.le("OVR", "3")) {
        if (c.le("ACAD", "2") || (c.round === "early" && !PENNSTATE_LIMITED.includes(c.school))) return c.A;
        return summer ?? c.M;
      }
      if (c.le("OVR", "3-")) return summer ?? (c.round === "early" ? c.M : alternate);
      return c.le("OVR", "4-") ? alternate : c.R;
    },
  },
  placementLabel: "College",
  placementNote:
    "Penn State 'typically reviews applications for admissibility to the chosen campus, rather than a particular program', and says that changing the major 'typically does not change your admission decision'. So the college and major below say what the student is preparing for, and the file is read for University Park as a whole; the exceptions are named in the college's own note.",
  // The University Park academic colleges and the Division of Undergraduate Studies (bulletins.psu.edu). No rate or
  // admitted range by college is published, so none is set and there is ONE calibration.
  undergradSchools: [
    { id: "agsci", name: "the College of Agricultural Sciences",
      note: "Agriculture, food, the environment, animal and plant sciences and their business and policy sides. Laboratory science preparation (biology and chemistry) fits most of its majors.",
      majors: AGSCI_MAJORS, supplements: [] },
    { id: "arts", name: "the College of Arts and Architecture",
      note: "Architecture and landscape architecture, visual arts and design, music, theatre. 'Most majors are fall only, direct admit', and several add a step beyond the academic review (a prescreen, an audition or evidence of creative work); Penn State names Architecture among the programs that are more competitive because enrollment is limited. The academic record is still read as for any University Park applicant.",
      decisionGuide:
        "For a major that requires a prescreen, an audition or creative work, the decision also depends on that review, which nobody here saw: it was judged from the student's description only. Say so in the caveats.",
      majors: ARTS_MAJORS,
      portfolios: [
        { majors: THEATRE_PRESCREEN, label: "School of Theatre prescreen",
          note: "Penn State requires a prescreen for the Acting, Musical Theatre and Theatre B.F.A. programs, reviewed by the School of Theatre's faculty; these majors run outside the Early Action timeline.",
          describe: "Describe your prescreen: the pieces or materials you prepared, your training, and productions or work you have done." },
        { majors: MUSIC_AUDITION, label: "School of Music audition",
          note: "Penn State requires a School of Music audition for its music degrees, heard by the school's faculty; these majors run outside the Early Action timeline.",
          describe: "Describe your audition: instrument or voice, repertoire, years of study and teachers, ensembles, competitions and performances." },
        { majors: ["Graphic Design, B.Des."], label: "Graphic Design: evidence of creative work",
          note: "Penn State asks Graphic Design applicants for 'Evidence of Creative Work', reviewed by the program's faculty; the major runs outside the Early Action timeline.",
          describe: "Describe the creative work you would submit: the pieces, the media, and how you made them." },
      ],
      supplements: [] },
    { id: "comm", name: "the Donald P. Bellisario College of Communications",
      note: "Journalism, film production, media studies, telecommunications, and advertising and public relations. Students enter the college and declare a major later; Advertising/Public Relations has a grade-point requirement for entrance to the major, which is not part of this decision.",
      majors: COMM_MAJORS, supplements: [] },
    { id: "ems", name: "the College of Earth and Mineral Sciences",
      note: `Earth and atmospheric sciences, geography, energy and materials, including several engineering majors. ${MATH_NOTE}`,
      majors: EMS_MAJORS, supplements: [] },
    { id: "education", name: "the College of Education",
      note: "Teacher preparation from early childhood through secondary and special education, plus education policy, rehabilitation and human services, and workforce education. Work with children or in schools fits what the college is for.",
      majors: EDUCATION_MAJORS, supplements: [] },
    { id: "engineering", name: "the College of Engineering",
      note: `First-year students enter in pre-major status and apply for a major after their first year or two, at that major's minimum grade-point average (3.20 for Mechanical Engineering, for students entering in 2026–27), so the major named here is an intention and entrance to it is not part of this decision. ${MATH_NOTE} Physics and chemistry matter too.`,
      majors: ENGINEERING_MAJORS, supplements: [] },
    { id: "hhd", name: "the College of Health and Human Development",
      note: "Health, nutrition, kinesiology, human development, communication sciences and disorders, hospitality, and recreation and tourism. Professional Golf Management (an option in Recreation, Park, and Tourism Management) also asks for a verified golf handicap of 12 or lower, which is not collected here.",
      majors: HHD_MAJORS, supplements: [] },
    { id: "ist", name: "the College of Information Sciences and Technology",
      note: `Information sciences, cybersecurity, data sciences, human-centered design and applied artificial intelligence. Each major has entrance-to-major requirements met after admission, which are not part of this decision. ${MATH_NOTE} Programming or computing work outside class fits the college.`,
      majors: IST_MAJORS, supplements: [] },
    { id: "liberalarts", name: "the College of the Liberal Arts",
      note: "The humanities, languages and social sciences, from economics, political science and psychology to criminology and the language and area studies programs. Four years of English and a world language carried beyond the two required years fit the college.",
      majors: LIBERAL_ARTS_MAJORS, supplements: [] },
    { id: "nursing", name: "the Nese College of Nursing",
      decisionGuide:
        "Nursing is the one college Penn State names as more competitive because enrollment is limited, and first-year admission is direct to the major. So Early Action gives no edge here: Overall 3 → Accept only when ACAD is 2 or better (which here needs strong biology, chemistry and mathematics); otherwise Summer session if the student asked for it, or Defer / Waitlist. An offer at the alternate campus may be for a different major: nursing students 'must start and remain at the campus of admission all four years', and not every campus offers it; say so in the caveats.",
      note: "Direct admission to the Bachelor of Science in Nursing for first-year students (one major, so none is asked). University Park takes nursing students at first-year entry only, they 'must start and remain at the campus of admission all four years', and they spend a full academic year at Penn State Health Milton S. Hershey Medical Center. Readers should look for strong grades in biology, chemistry and mathematics. Evidence of interest in patient care (volunteering, a health-care job, caregiving) fits the college, though Penn State doesn't weigh activities in the decision.",
      supplements: [] },
    { id: "science", name: "the Eberly College of Science",
      note: `The life, physical and mathematical sciences, statistics, and the four-year Premedicine major. Students enter in pre-major status and must meet their major's entrance requirements by the spring of the second year, which is not part of this decision. ${MATH_NOTE} Chemistry and physics matter too.`,
      majors: SCIENCE_MAJORS, supplements: [] },
    { id: "smeal", name: "the Smeal College of Business",
      note: `First-year students are admitted to the college in pre-major status: 'All Smeal majors are under Administrative Enrollment Controls', so entrance to a major is decided later on college grades and is not part of this decision. The major named here is an intention. ${MATH_NOTE}`,
      majors: SMEAL_MAJORS, supplements: [] },
    { id: "dus", name: "the Division of Undergraduate Studies",
      note: "For students who apply undecided: 'the academic home for students exploring multiple academic programs', which enrolls nearly a quarter of new first-year students. They choose a college and major within the first two years (one asks for no major). Applying undecided is ordinary here and is never a weakness.",
      supplements: [] },
  ],
  // science.psu.edu/interdisciplinary-programs/premed-med-bsmd (admission requirements and FAQ, fall 2027 cycle).
  programs: [
    { id: "pmm", name: "Accelerated Premedical-Medical Program (B.S./M.D.)", short: "B.S./M.D.",
      degrees: "B.S. from Penn State in three years + M.D. from Sidney Kimmel Medical College at Thomas Jefferson University in four",
      size: "about 25 students enter each year",
      alternateSchools: ["science"],
      note: "Applied for on the Penn State application by choosing the Accelerated Premedical-Medical major, by October 13 of senior year. An SAT of at least 1470 or an ACT of at least 32 from a single test date is required to be considered; last cycle's interview pool had SAT scores of 1510–1600, and previously accepted students averaged 1570 or 36. It asks for a strong GPA in rigorous coursework, a one-page résumé and answers to the medical college's questions (not collected here), and uses no letters. A file below the score minimum is not considered for the program: answer false. Review runs in stages: an initial review, a small group of finalists, then interviews at the medical college in January, with offers in mid-February. There is no waiting list. Look for sustained, first-hand exposure to medicine and service alongside a record at the very top of Penn State's pool.",
      addOn: {
        ifNotAdmitted:
          "An applicant who isn't selected may be 'offered either admission to the 4-year Premedicine program' in the Eberly College of Science or asked to request another major; the four-year Premedicine major is a separate path to medical school.",
      },
      dependsOn:
        "The program's answer depends on an interview at Sidney Kimmel Medical College in January and on the Penn State–Jefferson Joint Admissions Committee, neither of which this read can see.",
      testing: {
        required: true,
        policy: "The Accelerated Premedical-Medical Program requires the SAT or ACT: at least 1470 or 32 from a single test date ('SAT or ACT scores are mandatory for consideration'), although Penn State is otherwise test-optional.",
      },
      noEarly:
        "The Accelerated Premedical-Medical Program has its own October 13 deadline and is reviewed in the rolling round, with offers in mid-February: choose the rolling review, not Early Action.",
      supplements: [] },
  ],
  // Penn State's own words: psu.edu/resources/first-year-students/application-review, /steps-to-apply, /2plus2plan,
  // the first-year FAQ and the CDS C7 free-text line.
  institutionalValues: [
    "The record decides: 'The most important piece of our review is your academic record' — 'the academic courses, grades, and levels of those courses for years 9-11'",
    "'Admission to Penn State is based on academic credentials and is competitive'",
    "No cut-offs: 'Penn State does not have a minimum GPA or standardized test score used for admission'",
    "'Additional factors may include an audition, a portfolio review, the personal statement, and the activities list'",
    "Admission is to a campus: 'Penn State typically reviews applications for admissibility to the chosen campus, rather than a particular program'",
    "One university in many places: 'you can start most of our academic programs at any campus', and the 2+2 plan lets a student 'start your studies at one campus and then transition to another campus that offers your major'",
    "Test-optional: applicants choose whether scores are considered, and 'Students admitted without scores never need to submit them'",
  ],
  weightingNote:
    "At Penn State the grades and the level of the courses carry the decision: a student whose record sits inside University Park's range is normally admitted there, one a little under it is offered the summer session or another campus, and nothing outside the record moves a file that isn't already on the edge.",
  // Common App essay limit; Penn State states no prompt or limit of its own.
  personalStatementMaxWords: 650,
  // No supplemental essay and no "why Penn State" question.
  supplements: [],
  sources: [
    "https://opair.psu.edu/institutional-research/projects/cds", // every campus's CDS by year
    "https://opair.psu.edu/files/2026/09/CDS_2025_2026_UniversityPark_v3.pdf", // CDS 2025–26, University Park: C1 (with residency), C2, C5, C7, C8, C9–C12, C21–C22
    "https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/d/114442/files/2026/06/UniversityPark_CDS_2025_2026.pdf", // the copy actually read (June posting)
    "https://opair.psu.edu/files/2025/06/CDS_2024_2025_UniversityPark_v2.pdf", // Fall 2024: 53,579 / 88,478; waitlist 654 admitted
    "https://opair.psu.edu/files/2024/10/CDS_2023-2024_UniversityPark_Final1.pdf", // Fall 2023: Early Action 25,053 / 35,642 (the last year reported); alumni relation still Considered
    "https://www.psu.edu/resources/first-year-students/application-review", // what is reviewed; the decisions in each round
    "https://www.psu.edu/resources/first-year-students/deadlines", // November 1; rolling afterwards
    "https://www.psu.edu/resources/faq/early-action", // non-binding; December 24; deferral
    "https://www.psu.edu/resources/faq/first-year-students", // campus, not program; summer session; alternate campus; waitlist
    "https://www.psu.edu/resources/faq/test-optional",
    "https://psu.edu/resources/first-year-students/steps-to-apply", // MyPennState or Common App, STARS, optional statement and activities, no letters, single-sitting scores
    "https://www.psu.edu/resources/first-year-students/requirements", // units; majors with a prescreen, audition or creative work
    "https://www.psu.edu/resources/first-year-students/eligibility", // admitted middle 50% (a chart: not read)
    "https://www.psu.edu/resources/first-year-students/2plus2plan",
    "https://www.psu.edu/admission/undergraduate/explore/campuses", // the campuses offered this cycle
    "https://berks.psu.edu/node/553", // "approximately two-thirds" (a campus page; read as a search excerpt only)
    "https://www.psu.edu/news/administration/story/senate-extends-test-optional-admissions-2026-while-further-considering-policy",
    "https://bulletins.psu.edu/undergraduate/colleges/", // majors by college; pre-major and enrollment-control statements
    "https://www.nursing.psu.edu/undergraduate/general-bsn/", // direct admission; start and remain at the campus of admission
    "https://advising.engr.psu.edu/advising/entrance-to-major/new-reenrolling-summer-2020-or-later.aspx", // engineering pre-major
    "https://science.psu.edu/interdisciplinary-programs/premed-med-bsmd/admission-requirements", // B.S./M.D.: October 13, 1470/32, stages
    "https://science.psu.edu/interdisciplinary-programs/premed-med-bsmd/frequently-asked-questions", // not selected: Premedicine; one of PMM or Schreyer
    "https://shc.psu.edu/admissions/first-year", // Schreyer: separate application, November 15, no test scores
    "https://www.spotlightpa.org/statecollege/2025/05/penn-state-commonwealth-campus-closure-vote/", // seven campuses closing after spring 2027 (secondary)
  ],
};
