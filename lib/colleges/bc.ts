import type { CollegeConfig } from "./index";

// Majors by division: bc.edu/admission/majors-minors (Oct 2026), the "Majors" list under each division. Verify each
// cycle. Human-Centered Engineering is left out of Morrissey's list on purpose: it is the one major decided at
// admission, so it is chosen as the program below. Global Public Health and the Common Good stays on Morrissey's
// list as an interest (applicants apply to MCAS and apply to the program in the spring of the first year).
const MCAS_MAJORS = [
  "Undecided",
  "African and African Diaspora Studies", "Applied Physics", "Art History", "Biochemistry", "Biology", "Chemistry",
  "Classical Studies", "Communication", "Computer Science", "Economics", "English", "Environmental Geoscience",
  "Environmental Studies", "Film Studies", "French", "Geological Sciences", "German Studies",
  "Global Public Health and the Common Good", "Hispanic Studies", "History", "Independent", "International Studies",
  "Islamic Civilization and Societies", "Italian", "Linguistics", "Mathematics", "Music", "Neuroscience", "Philosophy",
  "Physics", "Political Science", "Psychology", "Russian", "Slavic Studies", "Sociology", "Studio Art", "Theatre", "Theology",
];
// Entrepreneurship is a co-concentration, not a major, so it isn't listed.
const CSOM_MAJORS = [
  "Undecided",
  "Accounting", "Accounting for Finance and Consulting", "Business Analytics", "Finance", "General Management",
  "Management and Leadership", "Marketing",
];
const LYNCH_MAJORS = [
  "Undecided",
  "American Heritages", "Applied Psychology and Human Development", "Elementary Education", "Mathematics/Computer Science",
  "Perspectives on Spanish America", "Secondary Education", "Transformative Educational Studies",
];

// BC's course guidance for every applicant (Apply page, "Curriculum Evaluation"; CDS 2024–25 C5 recommends four
// units each of English, mathematics, lab science, foreign language and social studies). No division publishes a
// high-school requirement of its own; the division notes below say what its first year needs, as our reading.
const COURSES =
  "Boston College 'looks for students who are in the most challenging courses available at their high schools. Our most competitive applicants tend to have a high school program with four years of the five main subjects: English, Math, Social Science, Natural Science, and Foreign Language. We do appreciate that high schools can offer a variety of programs and consider that in our application review.'";

// What both Early Decision rounds share. See research_notes/Boston College admissions reader model/stats_and_values.md §5.
const ED_SHARED =
  "Boston College has two binding Early Decision rounds (ED I, due November 1; ED II, due January 4): an admitted student must withdraw every other application and enroll. BC says they 'vary only in terms of the deadline to apply'. BC states plainly that ED helps: 'Is there an advantage/benefit to applying Early Decision? Yes… During the Early Decision rounds, roughly 30% of applicants were admitted, compared with an overall admit rate of 14%… Early Decision allows you to demonstrate your commitment to enroll at Boston College.' Against ≈10% in Regular Decision (Class of 2029, our arithmetic from BC's rounded figures; 33.4% in ED for the Class of 2028), ED admits about three times as often, and it fills about 60% of the class; BC's yield is only ≈43–45%, and it moved from Early Action to binding ED in 2019 to raise it. Part of the gap is the pool — BC calls it 'a small, but competitive pool of candidates', and recruited athletes usually commit early (our inference; BC publishes no breakdown of its early admits) — so for an unhooked file treat binding ED as a real plus at the margin: about half a rating step on the OVERALL rating (our size, the same as Cornell's and Penn's; BC gives none). A file that would be on the edge in Regular Decision (a Waitlist there) can be admitted. Never raise the ACADEMIC rating for the round, and ED never lifts a file that isn't competitive. Both rounds return Accept, Defer or Reject, and BC defines them itself: 'Highly competitive candidates not admitted through Early Decision will be deferred for additional consideration in our Regular Decision round. Candidates who would not be competitive in our Regular Decision process will be denied admission.' BC publishes no count of deferred or denied applicants, so there is no default between them: Defer a competitive file that senior grades or the full pool would settle, Reject one that isn't competitive, and never use Defer as a soft reject. A deferred applicant is reviewed in Regular Decision with the mid-year report. BC doesn't say whether a denied ED applicant may reapply in a later round; treat a denial as final for the year.";

export const BC: CollegeConfig = {
  id: "bc",
  name: "Boston College",
  location: "Chestnut Hill, MA",
  // Class of 2030 (Fall 2026): 41,898 applicants, 12.7% on decision day (BC News and The Heights, 9 Apr 2026; ≈5,321
  // admits, derived). The census figure after the waitlist: 5,636 of 41,923 (13.4%), 2,400 enrolled (bc.edu
  // admission-statistics, "2026 Annual Census Data"). Class of 2029: 12.6% on decision day, 5,497 of 39,686 (13.9%)
  // at the census. Class of 2028 (CDS 2024–25 C1): 5,632 of 34,779 (16.2%), 2,394 enrolled. The CDS 2025–26 isn't
  // posted yet (Oct 2026); re-derive the round shares when it is.
  admitRate: 0.127,
  admitRateNote:
    "Class of 2030: ≈12.7% of a record 41,898 applicants on decision day, 13.4% after the waitlist (5,636 of 41,923; 2,400 enrolled). Class of 2029: 12.6% on decision day, 13.9% after the waitlist (5,497 of 39,686). Class of 2028: 16.2% (5,632 of 34,779). Early Decision I and II together admit roughly 30% (Class of 2029: ≈1,500 of ≈5,000) against ≈10% in Regular Decision (our arithmetic). Boston College publishes nothing by division.",
  earlyRoundName: "Early Decision",
  // ED page: "approximately 5,000 students applied via Early Decision I or II… roughly 30% of applicants were
  // admitted" (2024–25 cycle, Class of 2029). CDS 2024–25 C21: 1,434 of 4,288 (33.4%), Class of 2028. The Class of
  // 2030 "29% of 4,934" is consultant-only (unverified) and not used. ED I and ED II are never reported separately.
  earlyAdmitRate: 0.3,
  // RD admit: Class of 2029, ≈5,000 decision-day admits − ≈1,500 ED, of ≈34,700 non-ED applicants ≈ 10.1% (derived
  // from BC's rounded figures). Waitlist: 7,444 offered of 30,491 non-ED applicants, Fall 2024 (CDS C2/C21), the
  // only year with counts — hence estimated. No deferred/denied split is published for ED, so nothing is set there.
  outcomeShares: { regular: { admit: 0.1, middle: 0.244, estimated: true } },
  earlyRounds: [
    { id: "ed1", name: "Early Decision I", admitRate: null,
      policy:
        "This is Early Decision I (due November 1, decisions by December 15). Applicants by round aren't published; ED I and ED II are reported together. An applicant who has already been turned down in another college's Early Decision I can't use this round (BC sends them to ED II)." },
    { id: "ed2", name: "Early Decision II", admitRate: null,
      policy:
        "This is Early Decision II (due January 4, decisions by February 15), the same binding plan with a later deadline, so the same half-step plus applies and no more. It is open to students turned down in another college's Early Decision I, and a Regular Decision applicant can convert to it by January 8. Like ED I it returns Accept, Defer or Reject; a deferred ED II file is read again with the Regular Decision pool." },
  ],
  roundPolicy: {
    early: ED_SHARED,
    regular:
      "Regular Decision is the round most applicants use (about seven in eight) but fills only about 40% of the class: ≈10% admitted for the Class of 2029 (our arithmetic from BC's figures), with deferred Early Decision applicants reconsidered alongside. Applying in Regular Decision is neither a plus nor a minus; it is the baseline the ED plus is measured against. Boston College keeps a large waitlist and admits a few hundred from it most years (Fall 2024: 7,444 offered, 4,139 accepted a place, 352 admitted; ≈315 for the Class of 2030), so Waitlist is for admit-worthy files that lost out on room, not a soft reject, and not for files that aren't competitive.",
  },
  // Class of 2030 enrolled, test-optional page: "approximately two-thirds of enrolled students submitted scores";
  // quartiles among submitters SAT 1510–1600 / 1480–1510 / 1440–1480 / 1200–1440 and ACT 35–36 / 34–35 / 33–34 /
  // 28–33, so 25th/50th/75th ≈ 1440/1480/1510 and 33/34/35. The CDS 2024–25 C9 (Class of 2028; 30% sent the SAT,
  // 15% the ACT) gives SAT 1460/1500/1520, ACT 33/34/35. Admitted average, Class of 2030: SAT 1500, ACT 34.
  sat: { p25: 1440, p50: 1480, p75: 1510 },
  act: { p25: 33, p50: 34, p75: 35 },
  testPolicy:
    "Test-optional for 2026–27: 'Students who choose not to submit test scores will receive full consideration in our selection process.' Submitted scores are 'one factor among many… never used as a sole determinant of admission' and are read 'in the context of students' home, school, and community environments'. BC adds that 'internal research has demonstrated that test scores… add measurable value in predicting academic success', so students who have taken the SAT or ACT are encouraged to send them. BC superscores and accepts self-reported scores; once sent, scores can't be withdrawn. Test scores are 'Important' on its Common Data Set, below rigor and GPA ('Very Important'). About two-thirds of the Class of 2030 submitted.",
  testRequired: false,
  // Majors come from the chosen division (see undergradSchools / majorsFor); this list is Morrissey's. BC asks for
  // a major only of Nursing and Engineering applicants; the number the Common App's BC questions ask for is unverified.
  majorChoices: 1,
  majors: MCAS_MAJORS,
  requiredRecommenders: { counselor: 1, teacher: 2 },
  recommenderNote:
    "Boston College requires the school report and counselor recommendation and 'two teacher evaluations… We recommend that these evaluations are written by teachers who have taught you in one of the five main academic subject areas (English, Social Studies, Science, Math, or Foreign Language).' Regular Decision and deferred Early Decision applicants also need the mid-year report.",
  // Apply page, "Optional Credentials for the Arts": music and theater samples via SlideRoom "regardless of their
  // intended major" for students who plan to take part in productions at BC; a Studio Art portfolio only for
  // intended Studio Art majors (an invited portfolio on Morrissey, below). Dance isn't named, so it isn't offered.
  acceptsArtsPortfolio: true,
  artsPortfolioKinds: ["music", "theater"],
  // Legacy: CDS 2024–25 C7 alumni relation 'Considered'; Gosselin (The Heights, 27 Feb 2023): a parent who
  // attended, not siblings or grandparents. Faculty/staff children: nothing published, so hidden. Athletics: NCAA
  // Division I, Atlantic Coast Conference (Hockey East for ice hockey).
  hookLabels: {
    legacy: "A parent attended Boston College",
    facultyStaffChild: null,
    recruitedAthlete: "Recruited by a Boston College coach (Division I, ACC)",
  },
  hookPolicy:
    "Recruited athletes (NCAA Division I, Atlantic Coast Conference) are a strong hook; Boston College publishes nothing on how recruits are read, so this is our reading, as at other Division I universities. Legacy is 'Considered' on its Common Data Set, and the dean has said BC 'considers legacy status in first-year admissions' for applicants whose parent attended (not siblings, grandparents or other relatives): a moderate plus at the margin, never decisive for an uncompetitive file. Nothing links it to Early Decision, and no legacy share is published. Children of faculty or staff: nothing published — don't weight it. First-generation is 'Considered' and first-gen/low-income changes how every achievement should be read (281 first-generation students and 364 Pell recipients in the Class of 2030; BC is need-blind and a QuestBridge partner, which is a route in, not a separate preference). Religious affiliation is 'Considered': BC is a Jesuit, Catholic university that welcomes 'a diverse student body from many faith traditions', and no mechanism ties a faith to a decision, so read faith only as part of the student's story where the file shows it (service, reflection, a community they belong to) — never a tip, and never a minus for another faith or none. Geographical residence is 'Considered' as context; state residency is 'Not Considered' (Massachusetts, other U.S. and international applicants were admitted at about the same rate in Fall 2024). Demonstrated interest is 'Not Considered' ('We also do not track your demonstrated interest'): nothing in the file is read as interest or its absence, except that binding Early Decision is a commitment. Boston College 'does not have admission interviews', so nothing is missing there. Men were admitted at a higher rate than women in Fall 2024 (19.9% vs 13.7%; women are about three-fifths of applicants and half of admits), but BC publishes no policy on it and the application's gender isn't part of this read: don't weight it. Sibling attendance is noted but not weighted.",
  // No Boston College reader scale has been published or leaked. These scales are OUR reconstruction, in the
  // Cornell / Carnegie Mellon shape, from what BC says it reads ("grades, standardized test scores, what you do
  // outside of school, teachers' and others' appraisals, and how you express yourself through writing"), its
  // division-only review and the CDS C7 weights, calibrated to ≈12.7% overall, ≈10% RD and ≈30% ED. See
  // research_notes/Boston College admissions reader model/rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Boston College has never published its reader ratings. These scales, and how they map to a decision, are our reconstruction from what Boston College says it looks for and its own admissions data, not Boston College's guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 4,
        description: "Readiness for the chosen division's academic work. Rigor and GPA are the only 'Very Important' factors on Boston College's Common Data Set; class rank and test scores are 'Important'. BC looks for 'the most challenging courses available' and 'four years of the five main subjects: English, Math, Social Science, Natural Science, and Foreign Language'; 95% of its Class of 2030 admits were in the top tenth of their class. 1 = rare (top of the pool): top grades in the most demanding program available AND academic work recognized beyond school (olympiad-level results, research with results), SAT ≈1510+ / ACT 35+ if submitted; 2 = clears Boston College's bar: near-top grades in the most demanding program available, top tenth of the class, and SAT ≈1440+ / ACT 33+ if submitted — typical of admits (2+ near the top of that range); 3 = below its typical range: some B's in core subjects, less than the most demanding program available, or SAT ≈1350–1430 / ACT 30–32 — competitive only with strong context, a hook or a clear spike; 4 = readiness in question. Boston College is test-optional and a file without scores 'will receive full consideration': never lower this rating for a missing score. The coursework should fit the division (see its note): mathematics through calculus where the school offers it for Carroll and Human-Centered Engineering, physics and chemistry for engineering, biology and chemistry for Nursing. Read in context: BC considers 'that high schools can offer a variety of programs', and a student isn't marked down for courses their school doesn't offer. The round never changes this rating." },
      { id: "EC", label: "Involvement & service", max: 4,
        description: "What the student did outside class: activities and talent ('Important' on the Common Data Set) and volunteer work, which Boston College also rates 'Important' — higher than most universities do, in keeping with an education aimed at 'service to the greater good'. Work experience is 'Considered'. 1 = distinctive: national-level achievement, or service or leadership with real, sustained impact beyond the school, begun or driven by the student — rare; 2 = sustained involvement with leadership or clear impact at school or community level, or substantial work or family responsibility carried over years — typical of admits (2+ for impact beyond the school); 3 = solid participation with few signs of initiative or of a difference made; 4 = little involvement (not a negative if work, family obligations or a long commute take the time — say so). Service counts as service whatever its setting, religious or not." },
      { id: "PERS", label: "Personal", max: 4,
        description: "Character and personal qualities, and how the student 'expresses yourself through writing' (character and the essay are both 'Important'). Boston College reads for the person its education forms 'intellectually, spiritually, ethically, and socially': reflection, curiosity about 'the great questions', care for others, and the three Be's its Jesuit mission names — 'be attentive, be reflective, be loving'. 1 = exceptional, specific evidence across the essays, activities and what the letters will likely say: a reflective, generous person whose values show in what they do — rare; 2 = clear, specific evidence of several of these — typical of admits; 3 = positive but generic or thin; 4 = real concerns. Faith is part of this only as the student presents it; never expect it, and never mark a student down for its absence. Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "FIT", label: "Division fit", max: 4,
        description: "Fit with the division the student applied to — Boston College considers each applicant 'only… for admission to the division to which they applied' — and with an education built on a liberal-arts Core, reflection and service. BC asks no 'why Boston College' essay and doesn't track interest, so judge FIT from what the student has done, never from what they say about BC, and never mark a file down for not naming BC programs. 1 = what the student has already done points clearly at the division's work and its purpose — for Carroll, business or economic work they started or ran; for Lynch, teaching, tutoring or work with children and families; for Nursing, sustained care for others in a health setting; for Human-Centered Engineering, building things for people; for Morrissey, an intellectual interest pursued beyond class — uncommon, and never earned by coursework alone; 2 = a coherent, prepared choice: the coursework and some activities fit the division — typical of admits (preparation alone is a 2 at most); 3 = the choice sits awkwardly with the file (the interests point clearly to another division) or the coursework the division builds on is missing; 4 = mismatch. Without essays, rate from the chosen division, major and activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 4,
        description: "The reader's overall recommendation for the chosen division, against Boston College's pool, not Harvard's or Stanford's. 1 = a standout admit in any round; 2+ = a strong admit case; 2 = admit-worthy and competitive — the decision turns on the round and on FIT; 2- = strong but like many others in this pool; 3+ = a good file that isn't competitive here; 3 = clearly below; 4 = weak." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "Calibrate to Boston College's pool: ≈12.7% admitted overall on decision day (≈13.4% after the waitlist), ≈10% in Regular Decision and ≈30% in binding Early Decision — about Georgetown's overall rate and a little above Carnegie Mellon's, three times the rate at Harvard, Stanford, Yale and MIT, with submitted scores a little below Cornell's or Northwestern's (middle 50% of submitters SAT 1440–1510, ACT 33–35). Rate files against this pool: a strong, unhooked file that would be waitlisted or denied at Stanford or Harvard is often an admit here. Nothing is published by division, so one rule applies to all four. The decision follows OVR, read with FIT; 'FIT 2 or better' never includes 2-. Regular Decision: Overall 1 or 2+ → Accept. Overall 2 → Accept when FIT is 2 or better; otherwise Waitlist. Overall 2- → Waitlist if FIT is 2 or better, otherwise Reject. Overall 3+ or worse → Reject. Early Decision I and II add about half a step: Overall 1, 2+ or 2 → Accept; Overall 2- → Accept with FIT 1, Defer with FIT 2 or 2+, otherwise Reject; Overall 3+ or worse → Reject. In Regular Decision a generic application makes Overall 2 a Waitlist and Overall 2- a Reject. Accept still needs more than the absence of weaknesses: about nine in ten Regular Decision applicants are turned down.",
    decide: (c) => {
      const [fit1, fit2] = [c.one("FIT"), c.le("FIT", "2")];
      if (c.le("OVR", "2+")) return c.A;
      if (!c.le("OVR", "2-")) return c.R;
      if (c.le("OVR", "2")) return c.round === "early" || (fit2 && !c.generic) ? c.A : c.M;
      if (!fit2) return c.R;
      return c.round === "early" ? (fit1 ? c.A : c.M) : c.generic ? c.R : c.M;
    },
  },
  placementLabel: "Undergraduate division",
  // Apply page: "Candidates are required to apply to one of the University's four undergraduate academic
  // divisions… Students are only considered for admission to the division to which they applied." No division
  // publishes an admit rate or a high-school course requirement; the course lines below are our reading of each
  // division's first-year curriculum (university catalog), labelled so.
  undergradSchools: [
    { id: "mcas", name: "the Morrissey College of Arts and Sciences",
      note: `Boston College's 'first and largest undergraduate college', across the humanities, natural sciences and social sciences; BC advises a student who is 'truly undecided' to apply here, and 'Selecting "undecided" as your major will have no bearing on your admission'. Majors are declared by the end of sophomore year. ${COURSES} Global Public Health and the Common Good is entered from here, by application in the spring of the first year. Human-Centered Engineering is not chosen here: it is decided at admission.`,
      majors: MCAS_MAJORS,
      majorChoices: 1,
      // Apply page: "Students who intend to major in Studio Art can submit artistic samples/portfolios through
      // SlideRoom" — invited, not required.
      portfolios: [
        { majors: ["Studio Art"], optional: true, label: "Studio Art portfolio (SlideRoom)",
          note: "Boston College invites intended Studio Art majors to submit 'artistic samples/portfolios through SlideRoom' (by November 1 for Early Decision I, January 4 for Early Decision II and Regular Decision). It is optional and never a gate; a file without it is read as typical." },
      ],
      supplements: [] },
    { id: "csom", name: "the Carroll School of Management",
      note: `Boston College's business school, 'with our dual focus on dedicated teaching and top-level research'. Applicants don't have to declare a concentration; they can't move into Carroll later without an internal transfer, which is limited. ${COURSES} Carroll's own core includes calculus (met in college or by AP Calculus), so read readiness as mathematics through the highest level the school offers (our reading of its curriculum, not a stated admission requirement), and look for real engagement with business, economics or organizations — work, a venture, a club the student ran — rather than a stated interest in finance.`,
      majors: CSOM_MAJORS,
      majorChoices: 1,
      supplements: [] },
    { id: "lynch", name: "the Lynch School of Education and Human Development",
      note: `Boston College's school of education, applied psychology and human development, which 'empowers students to build a more just world by developing innovative approaches to urgent issues'. ${COURSES} Look for sustained work with children, families or communities — teaching, tutoring, coaching, mentoring, caregiving — and an interest in how people learn and develop; its majors include teacher preparation (Elementary and Secondary Education), Applied Psychology and Human Development, and Mathematics/Computer Science.`,
      majors: LYNCH_MAJORS,
      majorChoices: 1,
      supplements: [] },
    { id: "cson", name: "the Connell School of Nursing",
      note: `Boston College's nursing school, which 'prepares students to thrive as compassionate nurse leaders in the classroom, in communities, in practice, and through research'. Applicants must name Nursing at application ('Students interested in Nursing should apply directly to CSON'), and Nursing applicants can't start in the spring. ${COURSES} The catalog makes admission 'contingent upon successful completion of required high school courses at a level consistent with the University's and the Connell School of Nursing's admissions standards' and starts the first year with anatomy and physiology and life-science chemistry, so read readiness as strong biology and chemistry (our reading; no list is published), and look for real exposure to caring for others — health-care work or volunteering, caregiving at home, service.`,
      majors: ["Nursing"],
      majorChoices: 1,
      supplements: [] },
  ],
  // Apply page: HCE applicants "will have the option to indicate a second major in the Morrissey College of Arts and
  // Sciences… If applicants are not offered admission to the HCE major, they may be considered for their
  // second-choice major", and answer Prompt #5 instead of one of the first four. Size: "approximately 50 first-year
  // students" (BC's Fall 2022 application page, read through a search excerpt; recheck); no admit rate is published.
  programs: [
    { id: "hce", name: "Human-Centered Engineering", short: "HCE",
      degrees: "B.S. in Human-Centered Engineering (Morrissey College of Arts and Sciences)",
      size: "≈50 places a year (Boston College, Fall 2022); admit rate not published",
      alternateSchools: ["mcas"],
      major: {
        name: "Human-Centered Engineering",
        ifNotAdmitted:
          "An applicant not offered a place in Human-Centered Engineering 'may be considered for their second-choice major' in the Morrissey College of Arts and Sciences, which they name on the application. Boston College doesn't say whether an Early Decision applicant admitted that way may be released from the agreement. HCE applicants can't start in the spring.",
      },
      note:
        "Boston College's engineering major, in the Morrissey College's Department of Engineering (first class entered in 2021). Its own prompt describes it: 'One goal of a Jesuit education is to prepare students to serve the Common Good. Human-Centered Engineering at Boston College integrates technical knowledge, creativity, and a humanistic perspective to address societal challenges and opportunities.' Places are limited ('Because of the limited number of spaces in the entering cohort'), so the major is decided at admission and never lowers the Morrissey decision. The first year is Calculus I and II, introductory physics for physics majors and general chemistry with lab, so read readiness as mathematics through calculus where offered and laboratory physics and chemistry (our reading; BC publishes no admission requirement for it), and look for things the student has designed, built or fixed for people — a project, a tool, a service that used engineering — and a sense of which human problem they want to work on, which is what Prompt #5 asks. BC publishes no criteria beyond this.",
      replacesSupplements: ["bc_essay"],
      supplements: [
        // Apply page, "Supplemental Questions 2026-27", Prompt #5, verbatim.
        { id: "bc_hce", kind: "short_essay", maxWords: 400,
          prompt: "Human-Centered Engineering (HCE) applicants only: One goal of a Jesuit education is to prepare students to serve the Common Good. Human-Centered Engineering at Boston College integrates technical knowledge, creativity, and a humanistic perspective to address societal challenges and opportunities. What societal problems are important to you and how will you use your HCE education to solve them? (400 word limit)" },
      ] },
  ],
  // Boston College's own words: the mission page, Why BC, the Apply and ED pages, and the dean's Class of 2030
  // statement. "Men and women for others" isn't on these pages; BC's own line is "live in service to others".
  institutionalValues: [
    "What BC reads: 'grades, standardized test scores, what you do outside of school, teachers' and others' appraisals, and how you express yourself through writing'; the goal is 'a class filled with various types of scholars, learning styles, talents, and personalities'",
    "Its Jesuit, Catholic mission 'of faith and service': 'rooted in a world view that calls us to learn, to search for truth, and to live in service to others' — and 'we welcome and embrace the contributions of a diverse student body from many faith traditions'",
    "Formation of the whole person: an education that 'integrates their intellectual, personal, ethical, and religious formation' and helps students grow 'intellectually, spiritually, ethically, and socially'",
    "Cura personalis: 'a foundation of the BC education is its cura personalis—care of the individual' (the dean, Class of 2030)",
    "'Jesuit education champions intellectual inquiry and service to the greater good… think critically, ethically, and compassionately, and to put your beliefs into action'; 'Social justice is a central Jesuit value'",
    "The three Be's of a Jesuit education: 'be attentive, be reflective, be loving'; the questions its retreats ask: 'What brings me joy? What am I good at? Who does the world need me to be?'",
    "A liberal-arts Core for every student, and the university as a 'rigorous and sustained conversation about the great questions of human existence' (Father Michael Himes, quoted in its essay prompt)",
    "To 'educate a new generation of leaders… capable of shaping the future with vision, justice, and charity'",
  ],
  weightingNote:
    "At Boston College rigor and grades are the only 'Very Important' factors, and nearly every admit is in the top tenth of their class, so a strong record is the price of entry; what separates files is a person its Jesuit education would form and who would give back — sustained service and involvement with real responsibility (volunteer work is 'Important' here), an essay that shows reflection and care for others, and a choice of division that what the student has already done supports.",
  personalStatementMaxWords: 650,
  supplements: [
    // Apply page, "Supplemental Questions 2026-27", verbatim (prompts 1–4, one chosen, 400 words); the same text in
    // the Koppelman Group's 2026–27 guide (8 Jul 2026). Human-Centered Engineering applicants answer Prompt #5
    // instead (the program's bc_hce, which replaces this one). Adapted: "one of the first four prompts below" →
    // "one of the following four prompts" (Prompt #5 is asked separately), and "Choose ONE and say which" added.
    { id: "bc_essay", kind: "short_essay", maxWords: 400,
      prompt: "We would like to get a better sense of you. Please respond to one of the following four prompts (400 word limit). Choose ONE and say which. (1) Strong communities are sustained by traditions. Boston College's annual calendar is marked with both long-standing and newer traditions that help shape our community. Tell us about a meaningful tradition in your family or community. Why is it important to you, and how does it bring people together or strengthen the bonds of those who participate? (2) The late BC theology professor, Father Michael Himes, argued that a university is not a place to which you go, but instead, a \"rigorous and sustained conversation about the great questions of human existence, among the widest possible circle of the best possible conversation partners.\" Who has been your most meaningful conversation partner, and what profound questions have you considered together? (3) In her July 2009 Ted Talk, \"The Danger of a Single Story,\" Chimamanda Ngozi Adichie warned viewers against assigning people a \"single story\" through assumptions about their nationality, appearance, or background. Discuss a time when someone defined you by a single story. What challenges did this present and how did you overcome them? (4) Boston College's Jesuit mission highlights \"the three Be's\": be attentive, be reflective, be loving – core to Jesuit education (see A Pocket Guide to Jesuit Education). If you could add a fourth \"Be,\" what would it be and why? How would this new value support your personal development and enrich the BC community?" },
  ],
  // The essay asks about the student, not about Boston College, and interest isn't tracked.
  noWhyUsEssay: true,
  sources: [
    "https://www.bc.edu/content/bc-web/admission/apply.html", // 2026–27 deadlines, divisions, HCE second choice, writing supplement, testing, letters, arts, Gabelli
    "https://www.bc.edu/content/bc-web/admission/apply/early-decision.html", // ED I = ED II but the deadline; outcomes; "advantage? Yes"; ≈5,000 ED, ≈30%
    "https://www.bc.edu/content/bc-web/admission/apply/test-optional.html", // full consideration; Class of 2030 quartiles; superscoring
    "https://www.bc.edu/content/bc-web/admission/apply/admission-statistics.html", // Class of 2030 census: 5,636 / 41,923, 2,400 enrolled
    "https://www.bc.edu/content/bc-web/admission/faq.html", // no interviews, interest not tracked, divisions, undecided
    "https://www.bc.edu/content/bc-web/admission/majors-minors.html", // majors by division
    "https://www.bc.edu/content/dam/bc1/offices/irp/ir/cds/Boston_College_CDS_2024-2025_Final.pdf", // C1, C2, C5, C7, C9, C10, C21 (Class of 2028); no text layer, read from page images
    "https://www.bc.edu/bc-web/sites/common-data-set.html", // CDS index (Class of 2029: 39,686 applicants, 14%)
    "https://www.bc.edu/bc-web/sites/bc-news/articles/2026/spring/boston-college-admits-undergraduate-class-of-2030.html", // 12.7% of 41,898; 95% top tenth; cura personalis
    "https://bcheights.com/230698/news/boston-college-hits-record-number-of-applications-for-newest-class/", // Class of 2030 (9 Apr 2026); 12.6% for 2029 on decision day
    "https://bcheights.com/?p=155407", // ED I/II replace EA for the Class of 2024 (24 Jan 2019)
    "https://www.bcheights.com/?p=205099", // legacy: parent only (27 Feb 2023)
    "https://www.bc.edu/content/bc-web/about/mission.html", // mission
    "https://www.bc.edu/content/bc-web/admission/why-bc.html", // Jesuit education, formation, retreats
    "https://www.bc.edu/content/bc-web/academics/sites/university-catalog/undergraduate/mcas/human-centered-engineering.html", // HCE first-year courses (search excerpt)
    "https://www.bc.edu/content/bc-web/academics/sites/university-catalog/undergraduate/cson.html", // nursing admission sentence, first-year courses (search excerpt)
    "https://www.bc.edu/bc-web/schools/mcas/sites/math-advising/requirements-by-school-and-college/management--csom-.html", // Carroll calculus requirement (search excerpt)
    "https://www.bc.edu/content/bc-web/schools/messina-college/admission/apply.html", // Messina's own application (not modelled)
    "https://www.koppelmangroup.com/blog/2026/7/8/how-to-write-the-boston-college-supplement-2026-2027", // second source for the 2026–27 prompts
    "https://www.bostonmagazine.com/?p=2965", // 2006 spokesman on gender balance (dated; no tip)
  ],
};
