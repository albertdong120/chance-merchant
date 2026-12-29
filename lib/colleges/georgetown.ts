import type { CollegeConfig } from "./index";

// Majors: the 2025–26 Undergraduate Bulletin's program list (bulletin.georgetown.edu/programs, read 11 Oct 2026), bachelor's
// degrees only, AB/BS variants merged. Left out of the College's list: Public Policy (its own entry below), Interdisciplinary
// Studies (self-designed after enrolling), the two Bachelor of Liberal Arts degrees, and the two joint business degrees
// (Business & Global Affairs; International Business, Language & Culture), whose entry route we couldn't confirm.
// We couldn't see the application form itself, so which schools ask for a major is read from the essay prompts:
// the College asks for a tentative one, Health for one of its three; SFS and McDonough majors are declared later (none asked here).
const ENV = "Environment & Sustainability";
const COLLEGE_MAJORS = [
  "Undecided",
  "American Musical Cultures", "American Studies", "Anthropology", "Arabic", "Art", "Art History", "Biochemistry", "Biological Physics",
  "Biology", "Biology of Global Health", "Black Studies", "Chemistry", "Chinese", "Classics", "Computer Science",
  "Computer Science, Ethics & Society", "Disability Studies", "East Asian Languages & Cultures", "Economics", "English", ENV,
  "Environmental Biology", "French & Francophone Studies", "German", "Global & Comparative Literature", "Global Medieval Studies",
  "Government", "History", "Italian", "Japanese", "Justice & Peace Studies", "Korean", "Linguistics", "Mathematics", "Neurobiology",
  "Philosophy", "Physics", "Political Economy", "Portuguese", "Psychology", "Russian", "Sociology", "Spanish",
  "Spanish & Portuguese Studies", "Studio Art", "Theater & Performance Studies", "Theology & Religious Studies", "Women's & Gender Studies",
];
const HEALTH_MAJORS = ["Global Health", "Health Care Management & Policy", "Human Science"];

// Georgetown's stated preparation for every applicant ("Preparing for Georgetown").
const BASE_PREP =
  "Georgetown expects every applicant 'to have completed four years of English, a minimum of two years of social studies, language study, and mathematics, and one year of natural science'; that is a floor, not the level of the pool.";

// Per-school rates. Georgetown has published results by school only for Early Action, through The Hoya (Classes of 2028
// and 2029). Each rate below is the school's two-year pooled early rate scaled to the overall rate:
// pooled EA rate × (0.13 overall ÷ 0.1068 pooled EA for all schools, 1,798 of 16,838).
//   McDonough 293/3,172 = 9.24% → 11.2%;  College 949/9,150 = 10.37% → 12.6%;  SFS 362/3,103 = 11.67% → 14.2%;
//   Health 136/1,028 = 13.23% → 16.1%;  Nursing 58/396 = 14.65% → 17.8%.
// Nothing is published for public policy (McCourt), so it has no rate and calibrates to the university's.
// See research_notes/Georgetown admissions reader model/stats_and_values.md §1.
const EST = "our estimate from Georgetown's Early Action results by school (Classes of 2028 and 2029), scaled to the overall rate; Georgetown publishes no overall or Regular Decision figure by school";

export const GEORGETOWN: CollegeConfig = {
  id: "georgetown",
  name: "Georgetown University",
  location: "Washington, DC",
  // Class of 2030: 13% of "over 26,900" on decision day (The Hoya, 7 Apr 2026, from the dean's email); no counts released.
  // Class of 2029 (CDS 2025–26 C1): 3,618 of 26,822 (13.5%) after 356 waitlist admits; 12.2% on decision day; 1,589 enrolled.
  // Update from the CDS 2026–27 (oads.georgetown.edu/commondataset).
  admitRate: 0.13,
  admitRateNote:
    "Class of 2030: 13% of more than 26,900 applicants on decision day (counts not released). Class of 2029: 3,618 of 26,822 (≈13.5%) once 356 waitlist admits are counted, of whom 1,589 enrolled (yield ≈44%); Early Action 917 of 8,254 (≈11.1%). The highest admit rate of the selective universities we model.",
  earlyRoundName: "Early Action",
  // Class of 2029: 917 of 8,254 (The Hoya, 17 Jan 2025). Class of 2030 early numbers were not released.
  earlyAdmitRate: 0.111,
  // Early (Class of 2029): 917 admitted, the other 7,337 deferred, nobody denied (Georgetown's stated policy; the code
  // sets the deferred share to everyone not admitted because the round has two outcomes).
  // Regular (Class of 2029, derived): the spring review holds 18,568 new applications + 7,337 deferred = 25,905 files;
  // 3,618 − 917 early − 356 waitlist = 2,345 admitted (9.1%); 2,672 offered the waitlist (CDS C2; 10.3%).
  outcomeShares: { regular: { admit: 0.091, middle: 0.103 }, early: { admit: 0.111, middle: 0.889 } },
  roundPolicy: {
    early:
      "Georgetown's Early Action is non-binding (reply by May 1) with one restriction: an Early Action applicant 'may not apply to any binding Early Decision programs', but may apply to other non-binding Early Action programs. Give NO boost for applying early. Georgetown: 'There is no statistical advantage in applying Early Action, as both our Early Action and Regular Decision pools will have roughly the same acceptance rate', and it 'generally uses the overall acceptance rate from the year before as the acceptance rate at Early Action'; the dean: 'we will not favor early action, because we think the pool is slightly balanced toward the more successful, more affluent students who are ready earlier'. Early Action admitted 11.1% for the Class of 2029 (917 of 8,254) and 10.3% the year before, below the overall rate. Early admission 'is offered to a limited number of students, those whom the Admissions Committee is certain they would offer admission based on information from freshman, sophomore and junior years only', so admit early only a file that would be a clear admit in the spring on three years of record. Hooks do not act in this round: the dean has said that 'any extra attention, such as a recruited athlete or a legacy… would all always happen at the regular decision', so that early is 'an honors-on-entrance type of a pool'. There are only two outcomes. Nobody is denied: 'Georgetown does not deny students under our Early Action program. If a student is not admitted under EA, his or her application is automatically given a full second review during Regular Decision.' So every file that isn't an Accept is a Defer, however weak, and a Defer says only that the file wasn't a certain admit on three years of record. Georgetown says that 'typically, about 15 percent of the candidates deferred from Early Action are successful during the spring review' (undated). A deferred applicant is then free to apply elsewhere, including binding programs.",
    regular:
      "Regular Decision is the spring review: new applicants and every deferred Early Action applicant together ('Deferred Early Action candidates are given the same full and fair consideration as Regular Decision candidates'). Applying in this round is neither a plus nor a minus. About 9% of the files in that review were admitted for the Class of 2029 (2,345 of about 25,900, by subtraction from Georgetown's Common Data Set and its early results; Georgetown publishes no figure for the round) and about 10% were offered the waitlist (2,672). Hooks that Georgetown acts on (a recruited athlete, a relative of alumni, faculty or staff, Pell eligibility and first generation) are weighed in this round. The waitlist is real: 356 of 2,672 offers ended in admission for the Class of 2029, about one in eight, and it is not ranked. So Waitlist is the usual outcome for an admit-worthy file that had nothing to set it apart, not a soft reject for a file that isn't competitive.",
  },
  // CDS 2025–26 C9 (Fall 2025 enrolled): SAT 1405/1480/1530 (EBRW 710–760, Math 700–780), ACT 32/34/35.
  // 78% sent the SAT and 32% the ACT: a score is required of everyone and Georgetown doesn't superscore, so these are
  // single-sitting scores from the whole class (see testNote).
  sat: { p25: 1405, p50: 1480, p75: 1530 },
  act: { p25: 32, p50: 34, p75: 35 },
  testNote:
    "Georgetown requires a score from every applicant and 'does not accept superscores': it reads one full sitting (SAT: only Evidence-Based Reading and Writing and Math; ACT: not the writing section). Its published middle 50% is therefore single-sitting scores from the whole class, and sits below the ranges of universities that superscore or are test optional for that reason, not because the pool is weaker. Georgetown also says 'the Committee on Admissions is far more concerned with school record, academic program, and rank in class than with test scores. There are no cut-off scores.' So a score inside the range is unremarkable and one somewhat below it is a small point, not a gate.",
  testPolicy:
    "SAT or ACT required: 'Georgetown requires submission of at least one full SAT or ACT and does not accept superscores.' Enter your best single sitting, not a superscore. You no longer have to send every sitting ('Georgetown only requires submission of scores from one full SAT or ACT examination'). AP scores are 'highly recommended', and the ACT science section too if you plan to study the sciences.",
  testRequired: true,
  // Majors are asked per school (see undergradSchools / majorsFor); this top-level list is the College's.
  majorChoices: 1,
  majors: COLLEGE_MAJORS,
  // "All applicants must submit two letters of recommendation: one from a school counselor and one from a teacher."
  requiredRecommenders: { counselor: 1, teacher: 1 },
  recommenderNote:
    "Georgetown requires a counselor letter and one teacher letter and 'welcomes a second (optional) teacher recommendation'. Teacher letters 'should come from instructors who have taught the student in a core academic subject (English, math, science, social studies/history, or world language), preferably within the last two years of high school'. Other letters are accepted; Georgetown asks you to consider whether each adds a new perspective.",
  // "those with an exemplary talent in the performing arts that they wish to pursue on campus are able to submit an additional
  // supplement… All performing arts materials are reviewed by the Department of Performing Arts" (first-year applicants page).
  // The department's pages cover music, dance and theater; it makes no admission decision. No visual-art, research or maker supplement.
  acceptsArtsPortfolio: true,
  artsPortfolioKinds: ["music", "dance", "theater"],
  hookLabels: {
    legacy: "Relative of a Georgetown graduate (legacy)",
    facultyStaffChild: "Relative of Georgetown faculty or staff",
    recruitedAthlete: "Recruited athlete (Division I: Big East; football in the Patriot League)",
  },
  hookPolicy:
    "Hooks are weighed in Regular Decision only: Georgetown's dean has said that 'any extra attention, such as a recruited athlete or a legacy' is given 'at the regular decision', and Georgetown does not consider legacy status for Early Action applicants. In Early Action note a hook and give it no weight. Recruited athletes: Georgetown competes in NCAA Division I (the Big East; football in the Patriot League) and publishes nothing on how recruits are read, so treat it as at other Division I universities, a strong hook (our reading). Legacy and university families: Georgetown 'has given extra care and attention when reviewing the applications of students who are relatives of faculty, staff or alumni. This legacy consideration is one of many factors in complex admissions decisions, though not determinative', and it kept the practice after a 2025 review; alumni relation is 'Considered' on its Common Data Set. Treat either as a moderate plus between files of similar strength, never a reason to admit a file that isn't competitive. First generation is 'Considered', and since 2024 Georgetown considers 'students' Pell eligibility as part of its comprehensive admissions process': first-gen/low-income changes how every achievement should be read and counts as a need Georgetown acts on. The Georgetown Scholars Program supports those students after they enroll; it is not an admission preference. Geography is 'Considered' and the dean has spoken of attention to rural students, but no mechanism is published: note it, don't weight it. Religious affiliation is 'Not Considered': never credit or discount a file for the student's faith or lack of one. Demonstrated interest is 'Not Considered': never use visits, contact or events. The alumni interview is 'Important' to Georgetown and required of applicants who are assigned one, but interviews aren't collected here: a missing interview is never held against the student, and nothing may be assumed about how one went. Sibling attendance is noted, not weighted.",
  // Georgetown has never published reader scales. The one account of its scoring is ABC News Nightline's visit (dateline
  // 1 Feb 2003): officers decide most files; the uncertain ones go to committees of four (a faculty member, a dean, a
  // student, an admissions officer) who each give ONE holistic number on a 10-point scale, within two points of each
  // other, and the sums are ranked. That is a single number with no published anchors, 23 years old, so it can't be a
  // card. The five ratings below are OUR reconstruction (Cornell's shape) from Georgetown's statements and its CDS
  // weights, calibrated to ≈13% overall, Early Action ≈11% with every non-admit deferred, and a spring review that
  // admits ≈9% of its files and waitlists ≈10%. See research_notes/Georgetown admissions reader model/rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Georgetown has never published its reader scales. The one public account of its scoring (a 2003 television report) describes committee members each giving a single number out of 10, with no definitions. These five ratings, their scales and how they map to a decision are our reconstruction from Georgetown's own statements and admissions data, not Georgetown's guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 4,
        description: "'The central part of any application to Georgetown is the student's academic record': 'the quality of students' work, rigor of their academic curriculum, and final grades earned throughout secondary school'. Rigor, class rank and GPA are 'Very Important' on Georgetown's Common Data Set, and the committee 'is far more concerned with school record, academic program, and rank in class than with test scores. There are no cut-off scores.' Read the coursework against the chosen school (mathematics for business; four years of mathematics and three of science for nursing, health and the sciences; a language for foreign service and language majors), and never mark a student down for courses their school doesn't offer. In Early Action only the record through junior year counts. 1 = rare (top of the pool): top of the class in the most demanding program available AND academic work recognized beyond school, with a single-sitting SAT ≈1540+ / ACT 35+; 2 = clears Georgetown's bar: top ≈5% of the class (students admitted early have 'ranked in the top 4% of their high school class') or the equivalent where the school doesn't rank, nearly all A's in the most demanding courses offered, SAT ≈1450+ / ACT 33+ in one sitting (2+ for 1500+ / 34+ with the strongest program; 2- for the top tenth or SAT ≈1400–1450 / ACT 32 with an otherwise strong record) — typical of admits; 3 = a good record that is below the pool: outside the top tenth, a lighter program than the school offers, several B's, or scores well under 1400 / 31 with nothing in the record to offset them (3+ when it is close); 4 = clearly below what Georgetown admits." },
      { id: "EC", label: "Activities and commitment", max: 4,
        description: "What the student has done outside class: Georgetown seeks 'commitment to school and community', and asks every applicant about 'the school or summer activity in which you have been most involved'. Extracurricular activities are 'Important' on its Common Data Set and talent/ability 'Very Important'; work and volunteer service are 'Considered'. 1 = achievement or impact at national or international level, or leadership that changed something well beyond the school — rare; 2 = sustained commitment with real leadership or results at school, regional or state level, or substantial work or family responsibility carried over years — typical of admits (2+ for recognition beyond the state); 3 = solid participation without much depth, leadership or result; 4 = little involvement. A short list is not a negative if work, family obligations or a long commute take the time — say so." },
      { id: "PERS", label: "Personal qualities", max: 4,
        description: "Character and personal qualities are 'Very Important' on Georgetown's Common Data Set, with the essay and recommendations. Georgetown's dean: 'It's the personality things. Does this person come alive to me? Does this person have curiosity?' Read it from what the file shows of intellectual curiosity, care for other people, service that goes beyond hours logged, how the student handles people who think differently (the subject of one of Georgetown's essays) and what they would add to a residential community. Georgetown's Jesuit vocabulary (care for the whole person, people for others) describes what it values, not a creed: religious affiliation is 'Not Considered', so never credit or discount faith. 1 = exceptional and specific evidence across the file, of the kind a committee remembers — rare; 2 = clear, specific evidence of character and curiosity — typical of admits; 3 = positive but generic; 4 = little evidence, or something that raises a concern. Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral). Letters and the interview can't be read: never cite them." },
      { id: "FIT", label: "Fit with the chosen school", max: 4, fromEssays: true,
        description: "Georgetown admits into one school and asks each applicant a 500-word essay about it: the 'interest in studying in the College', 'primary motivations for studying' public policy, international affairs, business or environment and sustainability 'at Georgetown University', or 'the factors that have influenced your interest' in nursing or health care. Read whether the coursework, activities and that essay make a prepared, specific case for the school chosen: a language and a real engagement with the world for Foreign Service; quantitative preparation and initiative for McDonough; science, mathematics and contact with patients or care for Nursing; science and a health question the student has pursued for Health; public service and evidence with data or policy for public policy; a tentative major that fits the record for the College. 1 = an obvious match: the record already points at the school and the case could only be about this school at Georgetown — uncommon; 2 = a clear, prepared case — typical of admits (2+ when the preparation is unusually deep); 3 = general interest that the record only partly supports, or a case that would fit any university (2- / 3+ between); 4 = no visible connection, or the school's stated preparation is missing. Without essays, rate from coursework and activities on the no-essay assumption (the essay typical of the pool: neutral); demonstrated interest is 'Not Considered', so visits and contact never count." },
      { id: "OVR", label: "Overall", max: 4,
        description: "Our overall rating of the file in Georgetown's pool for the chosen school, weighing everything. 1 = a standout admit in either round; 2+ = a strong admit case; 2 = admit-worthy and competitive — the decision turns on fit and, in Early Action, on whether the file is a certain admit; 2- = strong but like many others in this pool; 3+ = a good file that isn't competitive here; 3 = clearly below; 4 = weak." },
    ],
    // Early Action issues two decisions: nobody is denied (see roundPolicy.early).
    decisions: { early: ["Accept", "Defer"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "Calibrate to Georgetown's pool. It admits about 13% overall, the highest rate of the selective universities modelled here: three times the rate at Harvard, Stanford, Yale or MIT, and above Cornell's and Carnegie Mellon's, with a yield of ≈44% and 87% of its class from the top tenth. So a strong unhooked file with a real case for its school, which would be waitlisted or denied at a ≈4% university, is often an admit here; most applicants are still denied. The decision follows OVR, read with FIT, ACAD and the round; 'FIT 2 or better' never includes 2-. Regular Decision: ACAD 3+ or worse without a hook or need → Reject. Overall 1 or 2+ → Accept. Overall 2 → Accept when FIT is 2 or better, otherwise Waitlist. Overall 2- → Waitlist when FIT is 2 or better, otherwise Reject. Overall 3+ or worse → Reject. A generic application makes Overall 2 a Waitlist and Overall 2- a Reject. Early Action has two outcomes, Accept and Defer, and hooks don't count in it: Overall 1 or 2+ with ACAD 2- or better → Accept. Overall 2 → Accept only with ACAD 2- or better, FIT 2 or better and a 1 in ACAD, EC, PERS or FIT (a certain admit on three years of record); otherwise Defer. Everything else → Defer, never Reject: Georgetown denies no one in Early Action. Accept still needs more than the absence of weaknesses.",
    decide: (c) => {
      const early = c.round === "early";
      const tip = c.tip && !early; // hooks are weighed in the spring review only
      const fit2 = c.le("FIT", "2");
      if (!c.le("ACAD", "2-") && !tip) return early ? c.M : c.R;
      if (c.le("OVR", "2+")) return c.A;
      if (early) return c.le("OVR", "2") && fit2 && ["ACAD", "EC", "PERS", "FIT"].some(c.one) ? c.A : c.M;
      if (c.le("OVR", "2")) return fit2 && !c.generic ? c.A : c.M;
      return c.le("OVR", "2-") && fit2 && !c.generic ? c.M : c.R;
    },
  },
  // "Applicants are required to apply directly to one of Georgetown's six undergraduate schools" and are "considered only
  // for that program". Names as uadmissions.georgetown.edu/apply lists them (Oct 2026).
  undergradSchools: [
    { id: "college", name: "the College of Arts & Sciences",
      note: `Georgetown's 'oldest and largest school', 'a rigorous foundation in the liberal arts and sciences', 'committed to the Jesuit traditions of an integrated education and of productive research in the natural sciences, humanities, social sciences, and fine arts'. Applicants name a tentative major, and those 'interested in the sciences, mathematics, or languages are encouraged to make specific reference to their choice of major'. Georgetown: 'Students who plan a major in mathematics or science should take four years of mathematics and at least three years of science during high school'; 'Students interested in languages or Linguistics are recommended to have a background in a modern foreign language or Latin.' The B.S. in Environment & Sustainability is a joint program of the College and the Earth Commons Institute with its own essay. ${BASE_PREP}`,
      majors: COLLEGE_MAJORS,
      admitRate: 0.126,
      admitRateEstimated: true,
      admitRateNote: `≈12.6%: ${EST}. Early Action: 480 of 4,396 (Class of 2029), 469 of 4,754 (Class of 2028).`,
      recommenderNote:
        "'Applicants to science, health, or mathematics programs should have at least one recommendation from a science or math teacher', and 'applicants to language programs should have at least one recommendation from a world language teacher'.",
      supplements: [
        // Application Requirements and Forms, "Georgetown Writing Supplement", Essay 2, verbatim (2026–27). Shown for every
        // College major except Environment & Sustainability (and before a major is picked: the "" entry).
        { id: "georgetown_college", kind: "short_essay", maxWords: 500, forMajors: ["", ...COLLEGE_MAJORS.filter((m) => m !== ENV)],
          prompt: "Founded in 1789, the Georgetown College of Arts & Sciences is committed to the Jesuit traditions of an integrated education and of productive research in the natural sciences, humanities, social sciences, and fine arts. Describe your interest in studying in the College of Arts & Sciences. Applicants interested in the sciences, mathematics, or languages are encouraged to make specific reference to their choice of major." },
        // "Applicants to the Earth Commons Institute": the joint College / Earth Commons program has its own Essay 2.
        { id: "georgetown_earth", kind: "short_essay", maxWords: 500, forMajors: [ENV],
          prompt: "Through this joint program between the College of Arts & Sciences and the Earth Commons Institute, you'll explore theories and practical skills in the classroom, in the field, and around the world, and put it all together to make a difference. Describe your primary motivations for studying environment and sustainability at Georgetown University to effect positive change in the world." },
      ] },
    { id: "sfs", name: "the Walsh School of Foreign Service",
      note: `'A world-leading institution dedicated to preparing the next generation of global leaders and diplomats', 'founded more than a century ago to prepare generations of leaders with the foundational skills to address global issues'; it awards the Bachelor of Science in Foreign Service, and its essay asks for 'primary motivations for studying international affairs' and 'a future in global service'. Georgetown: 'Students interested in the School of Foreign Service are recommended to have a background in a modern foreign language or Latin.' Majors (international politics, economics, history, culture and politics, regional studies, science and technology in international affairs, and others) are declared after admission, so no major is asked for. ${BASE_PREP}`,
      admitRate: 0.142,
      admitRateEstimated: true,
      admitRateNote: `≈14.2%: ${EST}. Early Action: 177 of 1,525 (Class of 2029), 185 of 1,578 (Class of 2028).`,
      supplements: [
        { id: "georgetown_sfs", kind: "short_essay", maxWords: 500,
          prompt: "Georgetown University's Walsh School of Foreign Service was founded more than a century ago to prepare generations of leaders with the foundational skills to address global issues. Describe your primary motivations for studying international affairs at Georgetown University and dedicating your undergraduate studies toward a future in global service." },
      ] },
    { id: "msb", name: "the McDonough School of Business",
      note: `McDonough 'prepares students for leadership in the global marketplace through a curriculum that emphasizes ethical decision-making and international business' and 'provides graduates with essential global, ethical, analytical, financial, and diverse perspectives on the economies of our nation and the world'. Georgetown: 'Students interested in business should complete a minimum of three years of math, through advanced algebra and trigonometry, as calculus is required of all students in the program. Two years of natural science are recommended.' Majors (accounting, finance, management, marketing, operations and analytics, and the international business majors) are declared after admission, so no major is asked for. The tightest of Georgetown's schools in the early results published. ${BASE_PREP}`,
      admitRate: 0.112,
      admitRateEstimated: true,
      admitRateNote: `≈11.2%: ${EST}. Early Action: 147 of 1,613 (Class of 2029), 146 of 1,559 (Class of 2028).`,
      recommenderNote: "'Applicants to the McDonough School of Business should have at least one recommendation from a math or social studies teacher.'",
      supplements: [
        { id: "georgetown_msb", kind: "short_essay", maxWords: 500,
          prompt: "Georgetown University's McDonough School of Business provides graduates with essential global, ethical, analytical, financial, and diverse perspectives on the economies of our nation and the world. Describe your primary motivations for studying business at Georgetown University." },
      ] },
    { id: "nursing", name: "the Berkley School of Nursing",
      note: `A direct-entry Bachelor of Science in Nursing: 'world class clinical training and hands-on experience in the heart of the nation's capital', 'committed to the formation of ethical, empathetic, and transformational nursing leaders'. Georgetown: 'Students applying to programs in Nursing or Health must take four years of mathematics and at least three years of science during high school'; its Bulletin adds that candidates 'must include one year each of biology and chemistry'. A file without that preparation is not competitive for this school. A small pool (about 200 early applicants a year), so its rate moves from year to year. ${BASE_PREP}`,
      majors: ["Nursing"],
      admitRate: 0.178,
      admitRateEstimated: true,
      admitRateNote: `≈17.8%: ${EST}. Early Action: 32 of 194 (Class of 2029), 26 of 202 (Class of 2028): a small pool, so the estimate is rough.`,
      recommenderNote: "'Applicants to science, health, or mathematics programs should have at least one recommendation from a science or math teacher.'",
      supplements: [
        { id: "georgetown_nursing", kind: "short_essay", maxWords: 500,
          prompt: "Georgetown University's Berkley School of Nursing is committed to the formation of ethical, empathetic, and transformational nursing leaders. Describe the factors that have influenced your interest in studying Nursing at Georgetown University." },
      ] },
    { id: "health", name: "the School of Health",
      note: `'The interdisciplinary study of human health, systems, and policy', 'founded to advance the health and well-being of people locally, nationally, and globally': three majors, Global Health, Health Care Management & Policy, and Human Science, and the essay asks the applicant to address the one they intend. Georgetown: 'Students applying to programs in Nursing or Health must take four years of mathematics and at least three years of science during high school'; its Bulletin adds that candidates 'must include one year each of biology and chemistry'. A file without that preparation is not competitive for this school. A small pool (about 500 early applicants a year), so its rate moves from year to year. ${BASE_PREP}`,
      majors: HEALTH_MAJORS,
      admitRate: 0.161,
      admitRateEstimated: true,
      admitRateNote: `≈16.1%: ${EST}. Early Action: 81 of 537 (Class of 2029), 55 of 491 (Class of 2028): a small pool, so the estimate is rough.`,
      recommenderNote: "'Applicants to science, health, or mathematics programs should have at least one recommendation from a science or math teacher.'",
      supplements: [
        // "your intended related major" = the major picked above on our form.
        { id: "georgetown_health", kind: "short_essay", maxWords: 500,
          prompt: "Georgetown University's School of Health was founded to advance the health and well-being of people locally, nationally, and globally through innovative research, the delivery of interdisciplinary education, and transformative engagement of communities. Describe the factors that influenced your interest in studying health care at Georgetown University, specifically addressing your intended related major: Global Health, Health Care Management & Policy, or Human Science." },
      ] },
    // The Joint Program in Public Policy (Bachelor of Arts in Public Policy), "jointly administered by the College of
    // Arts & Sciences and the McCourt School of Public Policy", open to classes entering from Fall 2023. Admissions lists
    // McCourt as one of the six schools and gives it its own essay; a first-year applicant joins "by selecting the option
    // on the first-year application". No results have been published for it, so it has no rate of its own.
    { id: "mccourt", name: "the McCourt School of Public Policy (Joint Program in Public Policy)",
      note: `The Joint Program in Public Policy, run by the McCourt School with the College of Arts & Sciences: a Bachelor of Arts in Public Policy that 'combines a liberal arts foundation with specialized training in data analysis and policy management', with the first two years on the Hilltop campus and the last two on the Capitol Campus downtown, 'immersed in the policy world'. Its essay asks for 'primary motivations for studying public policy' and 'a future related to public service'. Applications are read by the Office of Undergraduate Admissions like every other; Georgetown has published no results or separate coursework expectation for the program, so hold it to the College's standard, and look for quantitative preparation and real engagement with public questions. ${BASE_PREP}`,
      majors: ["Public Policy"],
      supplements: [
        { id: "georgetown_mccourt", kind: "short_essay", maxWords: 500,
          prompt: "For nearly 50 years, Georgetown University's McCourt School of Public Policy has equipped leaders and changemakers with the interdisciplinary skills to address local, national and global policy problems. Undergraduate public policy students at Georgetown will have the unique opportunity to live and study on two campuses, spending their first two years immersed on the Hilltop, before completing the second half of their time at Georgetown on the Capitol Campus, immersed in the policy world. Describe your primary motivations for studying public policy at Georgetown University and dedicating your undergraduate studies toward a future related to public service." },
      ] },
  ],
  // Georgetown's own words: "Preparing for Georgetown", the Undergraduate Bulletin, the Apply page, the Spirit of
  // Georgetown (Mission & Ministry) and the school essay prompts. These are values and essay themes: no mechanism was
  // found by which service, faith, an interest in Washington or a field changes a decision, so none is a decision tip.
  institutionalValues: [
    "Georgetown 'seeks to admit students who display strong academic achievement, intellectual curiosity, commitment to school and community, and a global outlook'",
    "The record first: 'The central part of any application to Georgetown is the student's academic record'; the committee 'is most interested in the quality of a student's work, general promise, and seriousness of purpose' and 'far more concerned with school record, academic program, and rank in class than with test scores'",
    "Cura personalis, 'care for the whole person': a curriculum 'rooted in the Jesuit tradition', and 'Educating the Whole Person' — the intellectual, artistic, social and moral development of each student together",
    "People for Others: being 'engaged in the struggle for justice to protect the needs of the most vulnerable'; service that is sustained and close to people counts for more than hours logged",
    "'Community in Diversity' and dialogue across difference: every applicant is asked about dealing with 'people who hold different viewpoints than our own' and what they learned",
    "A purpose for the school chosen: 'a future in global service' (Foreign Service), 'a future related to public service' (public policy), 'ethical, empathetic, and transformational nursing leaders', business with 'global, ethical' perspectives, 'to effect positive change in the world' (environment and sustainability)",
    "The dean's test: 'Does this person come alive to me? Does this person have curiosity?' — and a student for whom Georgetown would be 'more of a home… than just a place where you stop off and do your grades'",
    "Religious affiliation is 'Not Considered': the Jesuit values describe the kind of person and community Georgetown wants, not a creed, and students of every faith and of none are admitted on the same terms",
  ],
  weightingNote:
    "At Georgetown the file is read for one school, and the academic record is 'the central part': what runs through the activities and the four essays is whether the student has a prepared, specific purpose for that school (global service, public service, care for patients, business with an ethical and international outlook, the liberal arts and sciences), and whether curiosity, commitment to school and community and care for other people show in what they have actually done.",
  // Georgetown doesn't take the Common App personal statement: its own 650-word essay (georgetown_personal) replaces it,
  // on the Georgetown Application and in the Common App writing supplement alike.
  personalStatementMaxWords: null,
  supplements: [
    // uadmissions.georgetown.edu/apply/first-year-applicants/application-requirements-and-forms, "Georgetown Writing
    // Supplement", verbatim (2026–27, read 11 Oct 2026). Essay 2 is the school's own prompt (undergradSchools).
    { id: "georgetown_activity", kind: "short_essay", maxWords: 250,
      prompt: "Briefly discuss the significance to you of the school or summer activity in which you have been most involved." },
    { id: "georgetown_viewpoints", kind: "short_essay", maxWords: 250,
      prompt: "In all our lives, we interact with people who hold different viewpoints than our own. Describe such an event you experienced. What did you learn from the experience?" },
    // Georgetown adds: "If you believe that your Common App personal statement would fit with this prompt, you are welcome to use it here."
    { id: "georgetown_personal", kind: "short_essay", maxWords: 650,
      prompt: "As Georgetown is a diverse community, the Admissions Committee would like to know more about you in your own words. Please submit a brief personal or creative essay which you feel best describes you and reflects on your personal background and individual experiences, skills, and talents. (Georgetown doesn't read the Common App personal statement separately: if yours fits this prompt, you are welcome to use it here.)" },
  ],
  sources: [
    "https://oads.georgetown.edu/commondataset/", // CDS index
    "https://georgetown.box.com/s/0r8akn4cbm52zjkll6i7uttlb9k36px2", // CDS 2025–26: C1, C2, C7, C8, C9, C10 (Class of 2029)
    "https://uadmissions.georgetown.edu/apply/", // the six schools
    "https://uadmissions.georgetown.edu/apply/first-year-applicants/", // rounds, both applications, personal statement, interview, performing arts supplement
    "https://uadmissions.georgetown.edu/apply/first-year-applicants/application-requirements-and-forms/", // essays, letters, testing, interview
    "https://uadmissions.georgetown.edu/apply/first-year-applicants/how-to-prepare/", // what Georgetown seeks, coursework by school, no superscores
    "https://uadmissions.georgetown.edu/early-action-program/", // no advantage, nobody denied, 15% of deferred, the restriction
    "https://uadmissions.georgetown.edu/faq/faq-common-application/", // no preference between the applications
    "https://uadmissions.georgetown.edu/faq/faq-high-school-credits-and-tests/", // one full SAT or ACT, not every sitting
    "https://uadmissions.georgetown.edu/faq/faq-application-process/", // one school only
    "https://uadmissions.georgetown.edu/faq/faq-alumni-interview/",
    "https://uadmissions.georgetown.edu/faq/faq-application-materials/", // letters, performing arts supplement
    "https://bulletin.georgetown.edu/admissions/undergraduate-admissions/", // Committee on Admissions, Early Action, coursework, interview
    "https://bulletin.georgetown.edu/programs/", // majors (2025–26)
    "https://mccourt.georgetown.edu/joint-program-in-public-policy/frequently-asked-questions/", // how first-year applicants join the public policy program
    "https://www.georgetown.edu/news/georgetown-announces-new-undergraduate-admissions-processes/", // Common App pilot, testing, legacy, Pell (27 Mar 2025)
    "https://missionandministry.georgetown.edu/mission/spirit-of-georgetown/", // the Jesuit values in Georgetown's words
    "https://thehoya.com/news/gu-admits-13-of-applicants-to-class-of-2030/", // 7 Apr 2026
    "https://thehoya.com/news/developing-gu-admits-12-of-2029-applicants/", // 27 Mar 2025
    "https://thehoya.com/news/gu-early-action-admission-rate-increases-slightly-for-class-of-2029", // EA by school, 17 Jan 2025
    "https://thehoya.com/news/georgetown-admits-first-early-action-class-without-race-based-affirmative-action/", // EA by school and the dean on early action and hooks, 18 Jan 2024
    "https://abcnews.com/amp/Nightline/story?id=128422", // the committees and their 10-point scoring (dateline 1 Feb 2003; secondary, dated)
  ],
};
