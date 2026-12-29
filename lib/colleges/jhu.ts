import type { CollegeConfig } from "./index";

// Majors: apply.jhu.edu/academics/majors-minors-programs (Oct 2026), every entry marked "Major". That page doesn't
// say which school awards each one, so the split follows the Whiting School's catalogue (e-catalogue.jhu.edu/
// engineering: its bachelor's programs); everything else is Krieger's. Engineering Mechanics is in the catalogue
// but not on the admissions list, so it isn't here. "Undecided" and two choices are assumptions: Hopkins' pages
// speak of a first-choice and a second-choice major, and we couldn't see the application's own drop-down.
const KRIEGER_MAJORS = [
  "Undecided",
  "Africana Studies", "Anthropology", "Archaeology", "Behavioral Biology", "Biology", "Biophysics", "Chemistry", "Classics",
  "Cognitive Science", "Critical Diaspora Studies", "Earth and Planetary Sciences", "East Asian Studies", "Economics", "English",
  "Environmental Science", "Environmental Studies", "Film and Media Studies", "French", "German", "History", "History of Art",
  "History of Science, Medicine, and Technology", "Interdisciplinary Studies", "International Studies", "Italian",
  "Latin American, Caribbean, and Latinx Studies", "Mathematics", "Medicine, Science, and the Humanities",
  "Molecular and Cellular Biology", "Moral and Political Economy", "Natural Sciences", "Near Eastern Studies", "Neuroscience",
  "Philosophy", "Physics", "Political Science", "Psychology", "Public Health Studies", "Romance Languages", "Sociology", "Spanish",
  "Writing Seminars",
];
// Biomedical Engineering is left out on purpose: it is the one major decided at admission, so it is chosen as the
// program below, never from this list.
const WHITING_MAJORS = [
  "Undecided",
  "Applied Mathematics and Statistics", "Chemical and Biomolecular Engineering", "Civil Engineering", "Computer Engineering",
  "Computer Science", "Electrical Engineering", "Environmental Engineering", "General Engineering",
  "Materials Science and Engineering", "Mechanical Engineering", "Systems Engineering",
];

// Hopkins' course guidance for every applicant (Preparing for College page and the FAQ, 2026–27).
const COURSES =
  "Hopkins 'does not require any specific courses' and has 'no preference for any type of curriculum or school'; it recommends 'the most rigorous curriculum that is available to them within their high school', five core academic courses a year, and generally four years each of English, mathematics, laboratory science and social science (the FAQ adds foreign language).";

// What both Early Decision rounds share. See research_notes/JHU admissions reader model/stats_and_values.md §2.
const ED_SHARED =
  "Johns Hopkins has two binding Early Decision rounds (ED I, due Nov 1; ED II, due Jan 2): an admitted student must enroll and withdraw every other application. Hopkins says of the two that 'the only difference between Early Decision I and II is that Early Decision II gives you more time to work on your application materials', and it tells applicants that 'historically, we admit the majority of our class through Early Decision rounds… if your heart is set on Hopkins, you should consider applying Early Decision'. The numbers agree: for the Class of 2029 the two ED rounds admitted 793 of about 7,560 applicants (≈10.5%) against 1,732 of 41,549 in Regular Decision (≈4.2%), and those 793 are about three-fifths of a first-year class of 1,297. Hopkins enrolls under half of the students it admits overall (about 45%, the lowest yield of the universities we model) and roughly a quarter of those it admits in Regular Decision, so a committed applicant matters to it. Part of the gap is the pool: recruited athletes commit early (our inference; Hopkins publishes no breakdown of its early admits). So for an unhooked file treat binding ED as a real plus at the margin: about half a rating step on the OVERALL rating (our estimate from those numbers; Hopkins publishes no size) — a file that would be on the edge in Regular Decision (a Waitlist there) can be admitted. Never raise the ACADEMIC CHARACTER rating for the round, and ED never lifts a file that isn't competitive. A denial is final for the year: a denied ED applicant can't reapply in ED II or Regular Decision.";

export const JHU: CollegeConfig = {
  id: "jhu",
  name: "Johns Hopkins University",
  location: "Baltimore, MD",
  // Class of 2029 (Fall 2025), Homewood (Krieger + Whiting): 49,112 applicants (apply.jhu.edu/fast-facts) and 2,525
  // admits on decision day (793 ED + 1,732 RD, News-Letter Apr 2025) = 5.1%. The Common Data Set 2025–26 counts the
  // Peabody Conservatory too and the waitlist: 3,072 of 50,259 (6.1%), 1,378 enrolled. CDS rates: 7.5% (Fall 2023,
  // 2,923/38,893), 6.4% (Fall 2024, 2,954/45,895), 6.1%. Class of 2030: 2,795 admitted on decision day (553 ED I +
  // 260 ED II + 1,982 RD); the applicant count isn't published yet, so there is no rate. Update from Fast Facts and
  // the CDS 2026–27.
  admitRate: 0.051,
  admitRateNote:
    "Class of 2029: 2,525 admits from 49,112 applicants on decision day (≈5.1%; Early Decision I and II 793 of ≈7,560, ≈10.5%; Regular Decision 1,732 of 41,549, ≈4.2%); ≈6.1% after the waitlist on the Common Data Set, which also counts the Peabody Conservatory (3,072 of 50,259). Down from ≈7.5% for the Class of 2027. Class of 2030: 2,795 admitted (553 ED I, 260 ED II, 1,982 Regular Decision); applicants not yet published. Hopkins publishes nothing by school or major.",
  earlyRoundName: "Early Decision",
  // Combined ED I + ED II: 793 admits (News-Letter) of 49,112 − 41,549 = 7,563 applicants (derived). The CDS C21
  // figure, which includes Peabody's own early round, is 835 of 7,639 (10.9%); Fall 2024: 825 of 7,028 (11.7%);
  // Fall 2023: 853 of 6,266 (13.6%). Hopkins has never published applicants for ED I and ED II separately.
  earlyAdmitRate: 0.105,
  // RD: Class of 2029 (1,732 of 41,549); waitlist 2,058 offered of 50,259 (CDS). No deferred/denied split is
  // published for either ED round, so nothing is set for them.
  outcomeShares: { regular: { admit: 0.042, middle: 0.041 } },
  earlyRounds: [
    { id: "ed1", name: "Early Decision I", admitRate: null,
      policy:
        "This is Early Decision I, the larger round by admits (Class of 2030: 553 admitted in ED I, 260 in ED II; applicants by round aren't published). Recruited athletes mostly commit in this round (our inference), so the unhooked rate is lower than the round's. ED I issues Accept, Defer or Reject. Hopkins publishes no count of deferred or denied applicants and describes deferral as something it does 'in some cases… so that we can review their application in the context of our broader applicant pool' — so there is no default between them: Defer a competitive file that the full pool or senior-year grades would settle, Reject a file that isn't competitive, and never use Defer as a soft reject. A deferred applicant is reviewed again in Regular Decision." },
    { id: "ed2", name: "Early Decision II", admitRate: null,
      decisions: ["Accept", "Waitlist", "Reject"],
      policy:
        "This is Early Decision II, read after ED I has filled a large part of the class. Hopkins says it is the same plan with a later deadline, and no separate numbers are published for it, so the same half-step plus applies and no more. Hopkins does not defer ED II applications: the outcomes are Accept, Waitlist or Reject. Waitlist here is for an admit-worthy file there was no room for — a waitlisted applicant is no longer bound — and Reject is the outcome for any file that isn't competitive." },
  ],
  roundPolicy: {
    early: ED_SHARED,
    regular:
      "Regular Decision fills roughly two-fifths of the class from about five-sixths of the applicants: ≈4.2% admitted for the Class of 2029 (1,732 of 41,549), with deferred ED I applicants reconsidered alongside. Applying RD is neither a plus nor a minus; it's the baseline the ED plus is measured against. Most students admitted here hold offers from other top universities (only about a quarter enroll), so this pool is as strong as any, and its submitted scores are the highest of the universities we model. The waitlist is unranked and its use swings from year to year: 107 admitted of 2,058 offered a place for Fall 2025, 30 of 2,374 for Fall 2024, 71 of 2,478 for Fall 2023. So Waitlist is for admit-worthy files that lost out on room, not a soft reject, and not for files that aren't competitive.",
  },
  // CDS 2025–26 C9 (Fall 2025 enrolled, a test-optional year): SAT 1530/1550/1565 (EBRW 750–780, Math 780–800), ACT
  // 35/35/35, from the 57% who sent an SAT and the 20% who sent an ACT. Fast Facts gives Homewood's SAT as 1530–1570.
  // Fall 2026 is the first test-required class; expect the ranges to widen in the CDS 2026–27.
  sat: { p25: 1530, p50: 1550, p75: 1565 },
  act: { p25: 35, p50: 35, p75: 35 },
  testPolicy:
    "Required: 'Johns Hopkins University requires first-year applicants to submit SAT (Math and Evidence-Based Reading and Writing sections) or ACT (Math, Reading, and English sections) scores to be considered for admission' (reinstated from fall 2026 entry). Scores 'serve as an additional component' read 'alongside your transcripts, AP or IB scores, if any, and the rigor of your courses within the context of your school curriculum'; there is no minimum. Hopkins superscores and accepts self-reported scores. AP exams and the ACT Science and Writing sections aren't required 'but can add value'. The published middle 50% comes from a test-optional year (57% sent an SAT, 20% an ACT), so it overstates the class.",
  testRequired: true,
  // Majors come from the school of the first-choice major (see undergradSchools / majorsFor); this list is Krieger's.
  majorChoices: 2,
  majors: KRIEGER_MAJORS,
  requiredRecommenders: { counselor: 1, teacher: 2 },
  recommenderNote:
    "Hopkins requires a counselor recommendation (part of the secondary school report) and two teacher evaluations 'from teachers of two different academic subjects who can provide insight into you and your work'. Additional recommendations are optional.",
  // No arts supplement and no research supplement: optional "additional materials" (extra recommendations, a
  // Schoolhouse portfolio, a resume; the FAQ adds "pictures of art, research abstracts") go in the applicant portal
  // with no stated review process, so nothing is offered on our form. Peabody auditions are a separate application.
  acceptsArtsPortfolio: false,
  // Legacy: 'legacy has no bearing on the admissions process' (FAQ); CDS C7 alumni relation Not Considered. Faculty
  // and staff children: nothing published, so hidden as well. Athletics: 24 varsity teams, men's and women's
  // lacrosse in Division I, the other 22 in Division III.
  hookLabels: {
    legacy: null,
    facultyStaffChild: null,
    recruitedAthlete: "Recruited by a Hopkins coach (Division I lacrosse, or a Division III varsity team)",
  },
  hookPolicy:
    "Legacy is not considered at Johns Hopkins: it ended the preference in 2014 (announced in 2020) and says 'legacy has no bearing on the admissions process' (alumni relation is 'Not Considered' on its Common Data Set) — ignore any family tie to Hopkins. It publishes nothing on children of faculty or staff: don't weight it. Athletics: Hopkins fields 24 varsity teams, 22 in NCAA Division III and two, men's and women's lacrosse, in Division I. It says 'athletes go through the same application process as all other undergraduate applicants' and that coaches 'are not authorized to offer admission, and they cannot guarantee or ensure admissions for any student', and it publishes nothing on how coach support is weighed. So read the sport from the activities list: a recruited Division I lacrosse player is a real hook, as at other Division I programs (our inference); a Division III coach's support is a modest plus for a file that already clears the academic bar, never a reason to admit one that doesn't. First-generation is 'Considered' and first-gen/low-income changes how every achievement should be read (21% of the Class of 2029 are first-generation and 31% of undergraduates are first-generation or limited-income; Hopkins is a QuestBridge partner, which is a route in, not a separate preference). Its free-tuition promise for families earning up to $200,000 is financial aid and doesn't enter the decision. Geographical residence is 'Considered' and state residency is not: where the student lives is context, not a tip. Demonstrated interest is not tracked ('your level of engagement during the admissions process does not influence our decisions'), and attending a Hopkins summer program 'does not give an advantage': nothing in the file should be read as interest or its absence, except that binding ED is a commitment. Hopkins offers no interviews, so nothing is missing there. Sibling attendance is noted but not weighted.",
  // Hopkins has never published reader scales and none has surfaced in litigation or reporting. The three rating
  // NAMES are the three things Hopkins says it considers (What We Look For; FAQ: 'we look for academic character,
  // impact and initiative, and overall match across your application materials'). The 1–4 scales, the support and
  // overall ratings, every anchor and the decision mapping are OUR reconstruction (Yale/Vanderbilt shape), calibrated
  // to ≈5% overall, ≈4.2% RD, ≈10.5% ED. See research_notes/JHU admissions reader model/rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Johns Hopkins has never published its reader scales. Three of these ratings are named after the three things it says it considers (academic character, impact and initiative, overall match); the scales, their anchors, the support and overall ratings and how they map to a decision are our reconstruction from Hopkins' own statements and admissions data, not Hopkins' guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic character", max: 4,
        description: "Hopkins' academic character: 'how you pursue your academics, contribute to the learning environment, and engage with your interests beyond the classroom', found 'in your transcripts, activities list, recommendations, and test scores'. Rigor, class rank, GPA and test scores are all 'Very Important' on its Common Data Set. Two things are read together: the record, and whether the student takes learning further than the classroom asks (independent projects, research, extra courses, competitions — 'self-motivation and how you channel your curiosity'). 1 = rare (top of the pool): top of the class in the most demanding program available AND academic work that goes well beyond school, recognized or with results, with SAT ≈1560+ / ACT 36; 2 = clears Hopkins' bar: nearly all A's in the most demanding program available, top few percent of the class, SAT ≈1530+ / ACT 35, and real evidence of pursuing an interest beyond coursework — typical of admits (essentially every enrolled student with a rank is in the top tenth and two-thirds have a 4.0 unweighted GPA; 2+ near the top of that range); 3 = below Hopkins' typical range: several B's in core subjects, less than the most demanding program available, or SAT ≈1450–1520 / ACT 32–34 — competitive only with strong context, a hook or a clear spike; 4 = readiness in question. Excellent grades and scores with no sign of engagement beyond the classroom are a 2 at best, never a 1. The coursework should fit the intended field (see the school note: Hopkins states no engineering prerequisites, so judge an engineering file on mathematics and science through the highest level the school offers). Read in context: a student isn't marked down for courses their school doesn't offer, and Hopkins has no preference between AP and IB or public and private. 'High school students are not required to have research experience', so its absence is not a weakness. The round never changes this rating." },
      { id: "IMPACT", label: "Impact & initiative", max: 4,
        description: "Hopkins' impact and initiative: 'the roles and impact you've had in clubs, organizations, jobs and internships, or within your own family and community', found 'in your activities list, recommendations, and essays'. Extracurricular activities, talent, character, volunteer work and work experience are all 'Important' on its Common Data Set. Hopkins values 'quality over quantity', has 'no preference for what type of things you're involved in', and says 'it's not about the title you hold but the difference you're making'. 1 = distinctive: national-level achievement or real, demonstrable impact beyond the school, begun or driven by the student — rare; 2 = sustained commitment with clear impact or initiative at school or community level, or substantial work or family responsibility carried over years — typical of admits (2+ for impact beyond the school); 3 = solid participation with few signs of initiative or of a difference made; 4 = little involvement (not a negative if work, family obligations or a long commute take the time — say so; Hopkins counts caring for a family member or holding a job as part of a strong application)." },
      { id: "MATCH", label: "Overall match", max: 4,
        description: "Hopkins' overall match: 'your values, goals, and how they align with the opportunities available at Hopkins', and 'how we believe you'd grow and contribute to the university community', found 'in your supplemental essay, personal statement, and overall application'. The supplemental essay asks how the student engages across differences, and Hopkins says what it reads for there: 'thoughtfulness, genuine reflection, and authentic growth' — the process, not a win or a resolution ('you don't need to be the hero of the story'). Hopkins asks no 'why Hopkins' essay and doesn't track interest, so never mark a file down for not naming Hopkins programs. 1 = a specific, reflective person whose way of working with others and whose goals plainly fit a collaborative research university, shown concretely — rare; 2 = clear, specific evidence of character, openness to other views and goals that Hopkins serves well — typical of admits; 3 = positive but generic: competent essays that could describe many applicants, or goals with no visible connection to how the student has spent their time; 4 = real concerns (closed, dismissive of others, or a file at odds with itself). Without essays, rate from the activities and intended field on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 4,
        description: "Our overall rating: the whole file weighed as Hopkins describes its review ('we consider many different aspects of your experience, academic achievement, involvements, and personal qualities when deciding if you're a match for Hopkins'), in context ('we take your personal context—as well as your school's—into account'). 1 = a standout admit in any round; 2+ = a strong admit case; 2 = admit-worthy and competitive — the decision turns on the round and on what is distinctive; 2- = strong but like many others in this pool; 3+ = a good file that isn't competitive here; 3 = clearly below; 4 = weak." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "Calibrate to Hopkins' pool. About 5% are admitted overall on decision day and about 6% after the waitlist; ≈4.2% in Regular Decision and ≈10.5% in binding Early Decision. That places it between Vanderbilt and Northwestern overall: its Regular Decision round is stricter than Northwestern's or Cornell's and a little less strict than Duke's or Vanderbilt's, and its Early Decision rate is about half Northwestern's or Cornell's and close to Vanderbilt's. Its enrolled students' scores are the highest of the universities we model (middle 50% SAT 1530–1565, ACT 35), so the academic bar is as high as anywhere; its yield (≈45%) is the lowest, which is why it fills about three-fifths of the class in Early Decision. The decision follows OVR. ACAD 3 or worse without a hook or need is a Reject in every round. Regular Decision: Overall 1 or 2+ → Accept. Overall 2 → Accept with ACAD 1, IMPACT 1, MATCH 1 or a hook or need; otherwise Waitlist. Overall 2- → Waitlist if ACAD is 2 or better (not 2-), otherwise Reject. Overall 3+ or worse → Reject. Early Decision adds about half a step: Overall 1, 2+ or 2 → Accept. Overall 2- → Defer in ED I, Waitlist in ED II (which has no deferral), in both only if ACAD is 2 or better; otherwise Reject. Overall 3+ or worse → Reject. In Regular Decision a generic application makes Overall 2 a Waitlist and Overall 2- a Reject. Accept needs more than the absence of weaknesses: top grades and scores describe nearly every applicant here, and most of them are denied. What separates files is evidence of a student who goes after ideas on their own and has made a difference somewhere.",
    decide: (c) => {
      if (!c.le("ACAD", "2-") && !c.tip) return c.R;
      if (c.le("OVR", "2+")) return c.A;
      if (c.round === "early") return c.le("OVR", "2") ? c.A : c.le("OVR", "2-") && c.le("ACAD", "2") ? c.M : c.R;
      if (c.le("OVR", "2")) return (["ACAD", "IMPACT", "MATCH"].some(c.one) || c.tip) && !c.generic ? c.A : c.M;
      return c.le("OVR", "2-") && c.le("ACAD", "2") && !c.generic ? c.M : c.R;
    },
  },
  // Hopkins: 'When you applied to Hopkins, you applied to the full university, and not to a specific school or major
  // (except in the case of biomedical engineering)' (FAQ, admitted students). So the two schools are only where the
  // first-choice major sits: no per-school admitRate or decisionGuide, and nothing is published by school.
  placementLabel: "School of your first-choice major",
  placementNote:
    "Johns Hopkins admits students to the full university, not to a school or a major: 'Upon matriculating, you can choose any major you're interested in pursuing across the Krieger School of Arts & Sciences and Whiting School of Engineering. You are not bound to the major you listed on your application.' The one exception is Biomedical Engineering, which is decided at admission. So the school shown here is only where the student's intended major sits: it sets the bar no higher or lower, and the intended major is read as a direction that should make sense with the coursework and activities, not as a commitment.",
  undergradSchools: [
    { id: "krieger", name: "the Krieger School of Arts & Sciences",
      note: `Hopkins' school of the humanities, natural sciences and social sciences; about two-thirds of each class plan to study here (68% of the Class of 2030's early admits). Students may declare any major in the spring of their first year. ${COURSES} 'A broad base of courses will best prepare you for the liberal arts foundation at Hopkins.' There is no pre-medicine major on Hopkins' list; an interest in medicine is read through the science coursework and what the student has actually done.`,
      majors: KRIEGER_MAJORS,
      majorChoices: 2,
      supplements: [] },
    { id: "whiting", name: "the Whiting School of Engineering",
      note: `Hopkins' engineering school; about one-third of each class plan to study here. It awards the engineering degrees and also Computer Science and Applied Mathematics and Statistics. ${COURSES} Hopkins states no extra coursework requirement for engineering applicants — 'if admitted to Hopkins, you'll have the opportunity to take required math courses, including calculus, if your major requires it' — so the absence of a particular course is not a gate. Read readiness for engineering as strong mathematics and laboratory science through the highest level the high school offers (our reading, not a stated requirement), and look for evidence of building, designing or computing outside class. Biomedical Engineering is not chosen here: it is decided at admission.`,
      majors: WHITING_MAJORS,
      majorChoices: 2,
      supplements: [] },
  ],
  // apply.jhu.edu/academics/special-programs/biomedical-engineering and the requirements page (2026–27). No admit
  // rate, class size or applicant count for BME is published by Hopkins; consultant figures exist and are unverified.
  programs: [
    { id: "bme", name: "Biomedical Engineering", short: "BME",
      degrees: "B.S. in Biomedical Engineering (Whiting School of Engineering)",
      size: "size and admit rate not published",
      alternateSchools: ["whiting", "krieger"],
      major: {
        name: "Biomedical Engineering",
        ifNotAdmitted:
          "A student admitted to Johns Hopkins without the Biomedical Engineering major may choose any other major in the Whiting School of Engineering or the Krieger School of Arts & Sciences; one admitted that way in Early Decision may instead decline, and is then released from the Early Decision agreement. The major can't be entered later, in the second year or by transfer.",
      },
      note:
        "Hopkins BME is 'the nation's first and top-ranked training program in the field'. The applicant names it as first-choice major, with no separate application or essay, and 'students are admitted specifically into the BME major based on evaluation of credentials and space available. Students can be admitted to Hopkins without being admitted to the BME major' — the answer comes with the admission decision, in a separate letter from the Whiting School. Chances 'depend on the competitiveness of the overall and BME applicant pools'. The program is built on 'project-based learning, research experiences, design opportunities, clinical exposure', solving 'real-world engineering problems from your first day'. Hopkins publishes no criteria beyond 'credentials', so read it (our reading) as the top of the engineering pool: the strongest mathematics and science the school offers, at the top of the class, and real evidence of interest in engineering applied to medicine or biology — design or build projects, laboratory or computational work, something made or measured — rather than a general interest in medicine. No Hopkins-specific essay is asked for BME, so never mark the file down for lacking one.",
      supplements: [] },
  ],
  // Hopkins' own words: What We Look For, Preparing for College, the FAQ and its Hopkins Insider article on the
  // 2026–27 essay. Research: Hopkins calls itself 'America's first research university' and says 80% of
  // undergraduates have a research experience, but also that applicants 'are not required to have research
  // experience' — a value, not a decision tip.
  institutionalValues: [
    "Three things: 'we look for academic character, impact and initiative, and overall match across your application materials'",
    "Academic character: 'how you pursue your academics, contribute to the learning environment, and engage with your interests beyond the classroom' — 'how do you engage in your classes? Do you work well with others? How have you applied what you've learned outside the classroom?'",
    "Impact and initiative: 'the roles and impact you've had in clubs, organizations, jobs and internships, or within your own family and community'; 'quality over quantity'; 'it's not about the title you hold but the difference you're making'",
    "Overall match: 'your values, goals, and how they align with the opportunities available at Hopkins' and how 'you'd grow and contribute to the university community'",
    "'Students who are energized by new ideas, dig deeper into topics that matter to them, and are making an impact in the communities they call home'",
    "America's first research university: pursuing an interest beyond the course load — 'research, internships, or taking extra classes' — 'demonstrates self-motivation and how you channel your curiosity', though 'high school students are not required to have research experience'",
    "Engaging across differences: 'community depends on bridge builders who can listen to differing perspectives, challenge their own assumptions, or work together toward shared goals'; in the essay, 'thoughtfulness, genuine reflection, and authentic growth'",
    "Context: 'we take your personal context—as well as your school's—into account. This helps us see what opportunities are available to you and how you've made the most of them'; family and financial responsibilities 'still contribute to a strong application'",
  ],
  weightingNote:
    "At Johns Hopkins nearly every applicant has the grades and scores, so what separates files is academic character beyond the transcript (an interest the student has pursued on their own, in or out of a lab), the difference they have actually made somewhere, and essays that show reflection and openness to people who think differently.",
  personalStatementMaxWords: 650,
  supplements: [
    // apply.jhu.edu/how-to-apply/application-deadlines-requirements ("2026–2027 Supplemental Essay Prompt") and the
    // Hopkins Insider article of 3 Aug 2026, verbatim. New this cycle.
    { id: "jhu_essay", kind: "short_essay", maxWords: 350,
      prompt: "At Johns Hopkins, community is built through dialogue, collaboration, and a willingness to engage across differences. Whether on campus or in the broader world, community depends on bridge builders who can listen to differing perspectives, challenge their own assumptions, or work together toward shared goals. Drawing on your own experiences, what have you learned about engaging across differences and how has it shaped the way you think about building bridges, enhancing community, and working with others? (350-word limit)" },
  ],
  // The one essay is about engaging across differences, not about Hopkins, and interest isn't tracked.
  noWhyUsEssay: true,
  sources: [
    "https://apply.jhu.edu/how-to-apply/application-deadlines-requirements/", // 2026–27 deadlines, checklist, essay prompt, BME, letters, additional materials
    "https://apply.jhu.edu/how-to-apply/application-deadlines-requirements/early-decision/", // ED I vs ED II outcomes, deferral, denial is final
    "https://apply.jhu.edu/how-to-apply/application-deadlines-requirements/standardized-testing/", // testing required, superscoring, use of scores
    "https://apply.jhu.edu/how-to-apply/what-we-look-for/", // academic character, impact & initiative, overall match
    "https://apply.jhu.edu/college-planning-guide/preparing-for-college/", // coursework, enrichment, research not required
    "https://apply.jhu.edu/frequently-asked-questions/", // legacy, interest, interviews, majority through ED, applying to the full university, waitlist
    "https://apply.jhu.edu/hopkins-insider/advice-for-crafting-your-supplemental-essay/", // what the essay is read for (3 Aug 2026)
    "https://apply.jhu.edu/academics/special-programs/biomedical-engineering", // BME decided at admission; ED release
    "https://apply.jhu.edu/academics/majors-minors-programs/", // majors
    "https://e-catalogue.jhu.edu/engineering/full-time-residential-programs/degree-programs/", // which majors are Whiting's
    "https://apply.jhu.edu/fast-facts/", // Class of 2029: 49,112 applicants, 1,297 enrolled, first-gen 21%
    "https://apply.jhu.edu/prospective-athletes/", // 24 teams, lacrosse Division I, coaches can't offer admission
    "https://apply.jhu.edu/how-to-apply/questbridge-students/",
    "https://apply.jhu.edu/peabody-double-degree/", // separate applications and decisions (not modelled)
    "https://oira.jhu.edu/wp-content/uploads/2025-2026-CDS-Johns-Hopkins-University-v2.pdf", // C1, C2, C7, C8, C9, C10, C21 (blocks scripted downloads; read from a mirror of the same PDF)
    "https://www.collegedata.fyi/schools/johns-hopkins", // mirrors of the CDS PDFs for 2021–22 to 2025–26
    "https://www.jhunewsletter.com/article/2026/02/hopkins-welcomes-813-students-to-the-class-of-2030-through-early-decision-rounds", // 553 ED I + 260 ED II; 68% Krieger
    "https://hub.jhu.edu/2026/03/18/johns-hopkins-class-of-2030-regular-decision/", // 1,982 RD admits (blocks scripted downloads; read through search excerpts)
    "https://imagine.jhu.edu/blog/2025/04/06/1732-applicants-offered-admission-in-the-regular-decision-round/", // Class of 2029: 1,732 of 41,549 RD; 793 ED (News-Letter reprint, read through a search excerpt)
    "https://president.jhu.edu/writings/2020/01/18/the-atlantic-why-we-ended-legacy-admissions-at-johns-hopkins", // legacy ended
    "https://provost.jhu.edu/wp-content/uploads/2024/08/Issue_Summary-Standardized_Testing.pdf", // testing reinstated for fall 2026
  ],
};
