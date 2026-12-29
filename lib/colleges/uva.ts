import type { CollegeConfig } from "./index";

// Majors: virginia.edu/majors-minors (Oct 2026), each entry grouped by the site its link points to (engineering., arch.,
// nursing., education. for Kinesiology; everything else the College). Minor-only fields, the School of Continuing and
// Professional Studies' part-time degrees and certificates are left out. UVA's application asks for a school and "two
// academic interests"; "Unless you are applying to the School of Nursing or Kinesiology program, you will not declare a
// major at UVA until the end of your first or second year" (deadlines & instructions page). The Common App drop-down itself
// wasn't visible, so whether it also lists minor-only fields is unverified.
// Commerce (McIntire), Public Policy and Leadership (Batten), Data Science and the other Education B.S.Ed. programs are
// entered after the first or second year; UVA says those students "should apply to the College of Arts and Sciences", so
// they are listed as the College's academic interests.
const AS_INTERESTS = [
  "Undecided",
  "African-American and African Studies", "American Studies", "Anthropology", "Applied Statistics", "Archaeology", "Art History",
  "Astronomy", "Astronomy-Physics", "Behavioral Neuroscience", "Biochemistry", "Biology", "Chemical Education", "Chemical Physics",
  "Chemistry", "Chinese Language & Literature", "Classics", "Cognitive Science", "Commerce", "Data Science", "Drama",
  "Early Childhood Education, B.S.Ed.", "East Asian Studies", "Economics", "Elementary Education, B.S.Ed.", "English",
  "English as a Second Language Education, B.S.Ed.", "Environmental Chemistry", "Environmental Sciences", "Environmental Thought and Practice",
  "Foreign Affairs", "French", "German", "German Studies", "Global Studies", "Government", "History", "Human Biology", "Italian",
  "Japanese Language & Literature", "Jewish Studies", "Latin American Studies", "Linguistics", "Materials Science", "Mathematics",
  "Media Studies", "Medieval Studies", "Middle Eastern Languages and Literatures", "Middle Eastern Studies", "Music", "Neuroscience",
  "Philosophy", "Physics", "Political and Social Thought", "Political Philosophy, Policy and Law", "Psychology",
  "Public Policy and Leadership", "Religious Studies", "Secondary Education, B.S.Ed.", "Slavic Languages and Literatures", "Sociology",
  "South Asian Languages and Literatures", "South Asian Studies", "Spanish", "Special Education, B.S.Ed.",
  "Speech Communication Disorders, B.S.Ed.", "Statistics", "Studio Art", "Women, Gender and Sexuality", "Youth and Social Innovation, B.S.Ed.",
];
const ENG_INTERESTS = [
  "Undecided",
  "Aerospace Engineering", "Biomedical Engineering", "Chemical Engineering", "Civil Engineering", "Computer Engineering", "Computer Science",
  "Electrical Engineering", "Engineering Science", "Materials Science and Engineering", "Mechanical Engineering", "Systems Engineering",
];
const ARCH_INTERESTS = ["Undecided", "Architectural History", "Architecture", "Urban and Environmental Planning"];

// What the two early plans share. See research_notes/UVA admissions reader model/stats_and_values.md §2–3.
const EARLY_SHARED =
  "UVA has two early plans with the same November 1 deadline: binding Early Decision (decisions by December 15) and non-binding, unrestrictive Early Action (decisions by February 15). Both are for students who 'feel they can present a strong application without senior grades being reviewed', and both return admit, deny or defer. UVA's own statement: 'We maintain a consistent review throughout the application process so there is no advantage to choosing one application plan over another', and 'Admission rates vary each year but there is no advantage applying to one plan over the other.' UVA reads Virginians, other U.S. applicants and international applicants as 'separate and distinct application pools', so the rate that matters is the one for this student's own pool in this round (given above). A deferral means the file 'deserves another review… we want to see how deferred students are doing in the classroom during their senior year'; deferred students confirm on a form, and committing to attend 'will not influence the review'. Few deferred students are admitted later: of the 1,895 Regular Decision offers for the Class of 2030, 'almost 400' went to students deferred from either early plan, while 8,480 had been deferred from Early Action alone, so roughly one deferred student in twenty-plus (our arithmetic). A denial is final for the year.";

export const UVA: CollegeConfig = {
  id: "uva",
  name: "University of Virginia",
  location: "Charlottesville, VA",
  // Class of 2030 (Fall 2026): 10,287 offers from a record 82,118 applications (UVA Today, 16 Mar 2026), 12.5%. Class of
  // 2029 (Fall 2025): 10,086 offers from 64,457 completed applications, 3,986 enrolled (UVA's admission statistics page),
  // 15.6%. CDS 2024–25 C1 (Fall 2024): 9,909 of 58,951, 16.8%; CDS 2023–24 (Fall 2023): 9,533 of 56,528, 16.9%. The jump
  // in applications for 2030 (+27%) followed UVA dropping its supplemental essays (Cavalier Daily, Feb 2026).
  admitRate: 0.125,
  admitRateNote:
    "Class of 2030: 10,287 offers from 82,118 applications (≈12.5%), after a record 27% rise in applications; Class of 2029: 10,086 of 64,457 (≈15.6%); Class of 2028: 9,909 of 58,951 (≈16.8%). UVA reads Virginians, other U.S. applicants and international applicants as separate pools, and by law keeps about two-thirds of its students Virginian, so the rate that matters is the one for the student's own pool.",
  earlyRoundName: "Early Decision or Early Action",
  // Both early plans together, Class of 2030: (1,225 + 7,151) / (5,108 + 57,495) = 13.4%.
  earlyAdmitRate: 0.134,
  // Regular Decision round, Class of 2030: 1,895 offers, "almost 400" of them to deferred early applicants (UVA Today).
  // Its pool is the new RD applications (82,118 − 5,108 ED − 57,495 EA = 19,515, our subtraction) plus the 8,480 deferred
  // from EA (ED deferrals aren't published): ≈28,000. Admit ≈1,895 / 28,000 ≈ 6.8%; waitlist "about 8,600" ≈ 31%. Both
  // derived, hence estimated. UVA's own RD rates for the Class of 2029 were 9% combined (counselor letter, March 2025).
  outcomeShares: { regular: { admit: 0.068, middle: 0.31, estimated: true } },
  earlyRounds: [
    { id: "ed", name: "Early Decision", admitRate: 0.24,
      // No deferred/denied split is published for ED, so no outcomeShares: nothing is assumed for the pool split.
      policy:
        "This is Early Decision: binding, so an admitted student withdraws every other application and deposits by January 15. Class of 2030: 1,225 of 5,108 admitted (24%): Virginians 25%, out-of-state applicants 23% (UVA's alumni magazine; the counts reported are 766 of 3,077 and 459 of 2,031). Class of 2029: 1,282 of 4,971, Virginians 30% and out-of-state 21%; Class of 2028: 1,133 offers, Virginians 30% (782) and others 18.5% (351). About 10–12% of all offers are made in this round. UVA says there is no advantage to any plan, and for Virginians the numbers agree: their ED rate is close to their Early Action rate (25% against 22.8% for the Class of 2030; 30% against 25% for 2029). For out-of-state and international applicants ED runs about twice their Early Action rate (23% against 9.3%; 21% against 13%). UVA hasn't explained that gap: the ED pool is small and self-selected, and how many recruited athletes or other hooked applicants it holds isn't published. Read it this way: no plus for a Virginian; for an applicant from outside Virginia, the decision rule reads the file on the scale used for Virginians in Regular Decision (one step at Overall 2 only; that size is ours, from the rates, not UVA's). Never raise a rating for the round. No split between deferred and denied ED applicants is published, so neither outcome is the default: Defer a competitive file the senior-year grades could settle, Reject one that isn't competitive. A deferred ED applicant is released from the binding commitment." },
    { id: "ea", name: "Early Action", admitRate: 0.124,
      // Class of 2030 (UVA Today, 30 Jan 2026; Cavalier Daily, 2 Feb 2026): 57,495 applied, 7,151 admitted, 8,480 deferred;
      // denied = 41,864 by subtraction (72.8%).
      outcomeShares: { admit: 0.124, middle: 0.147 },
      policy:
        "This is Early Action: non-binding and unrestrictive, with decisions by February 15 and until May 1 to reply. It is where most of UVA's class is now admitted. Class of 2030: 7,151 of 57,495 admitted (12.4%), 8,480 deferred (14.7%) and the rest, about 73%, denied: Virginians 3,071 of 13,445 (22.8%) and out-of-state applicants (international included) 4,080 of 44,050 (≈9.3%; the student paper printed 9.8%). Class of 2029: 6,746 of 41,885 (16.1%); Virginians 2,788 offers (25%), others 3,958 (13%). Give NO boost for applying in Early Action: UVA says no plan has an advantage, and EA is non-binding. Reject is the normal outcome for a file that isn't competitive; Defer is for a competitive file that 'deserves another review', usually one that senior-year grades could settle — not a soft reject." },
  ],
  roundPolicy: {
    early: EARLY_SHARED,
    regular:
      "Regular Decision (due January 5, decisions by April 1) is UVA's most competitive round, read for what the early plans left: for the Class of 2030, 1,895 offers in all, 'nearly 500' of them to Virginians and 'almost 400' to students deferred from the early plans, against about 19,500 new applications plus the deferred files (≈7% admitted, our arithmetic). The Class of 2029's Regular Decision rates, the last UVA reported by residency, were 11% for Virginians and 9% for others. Senior first-term grades are part of the read. Applying RD is neither a plus nor a minus; UVA says no plan has an advantage. The decisions are admit, deny or waiting list, and the waiting list is large (about 8,600 for the Class of 2030; 10,470 offered and 242 admitted for Fall 2024 on the Common Data Set) and unranked: admits come by school and by residency as places open after May 1, from 7 to 915 a year (2017–2024; 185 in 2024 on UVA's waitlist page). So Waitlist is for an admit-worthy file that lost out on room, not a soft reject, and most waitlisted students are not admitted. A Virginian on the waitlist for the College of Arts and Sciences can choose a year at UVA Wise and then transfer automatically with 30 transferable credits and a 3.0 GPA (an option, not an admission decision).",
  },
  // CDS 2024–25 C9 (Fall 2024 enrolled; 45.6% sent the SAT, 13.8% the ACT): SAT composite 1410/1470/1520, ACT 32/33/35.
  // UVA's statistics page for Fall 2025: EBRW 700–760, Math 710–780, ACT composite 32–35 (no composite SAT given).
  sat: { p25: 1410, p50: 1470, p75: 1520 },
  act: { p25: 32, p50: 33, p75: 35 },
  testPolicy:
    "Test-optional for Fall 2027 entry: 'you'll have the choice of sharing or not sharing standardized test scores. Whichever path you choose, we'll consider your application with care and respect, and you won't be disadvantaged because of the choice you've made.' UVA has renewed the policy one cycle at a time. Submitted SAT scores are superscored by section. Fewer than half of enrolled students sent a score (45.6% SAT, 13.8% ACT, Fall 2024).",
  testRequired: false,
  // Residency. UVA: "Students from these groups are in separate and distinct application pools therefore they are not
  // competing directly with one another" (application review process page). Group rates: Class of 2029 (Fall 2025), from
  // UVA's CDS 2025–26 C1 as reported by a CDS aggregator (esslo.org; the CDS page itself had no section C when archived,
  // July 2026): Virginia 4,092 / 17,370 = 23.6%; other U.S. 5,086 / 39,271 = 13.0%; international 908 / 7,816 = 11.6%. The
  // counts sum to UVA's own totals (10,086 / 64,457), and UVA's counselor letter gives 23% and 12.5% (non-Virginians with
  // international). CDS 2024–25 C1 (Fall 2024, primary): 4,269 / 16,464 (25.9%), 4,912 / 35,526 (13.8%), 728 / 6,961 (10.5%).
  // Rates by round: the press releases count international applicants with out-of-state ones, so both use the same figures.
  // Regular Decision by group is our estimate: the RD admit share above scaled by the Class of 2029's ratios (11% and 9% vs
  // 9% combined, counselor letter).
  residency: {
    state: "Virginia",
    codes: ["VA", "Va.", "Va"],
    note: "UVA is Virginia's flagship public university: the legislature requires a two-thirds majority of Virginians in the student body ('approximately 70% Virginian overall' each year), while about two-thirds of applicants come from outside the state, and state residency is 'Very Important' on its Common Data Set. UVA reads 'Virginians (subdivided by high school or region of the state)', 'Non-Virginians who attend high school in the US' and 'International applicants and US citizens/Permanent Residents who live abroad' as 'separate and distinct application pools'. The criteria are the same in each; what differs is how many places there are for each pool.",
    groups: {
      resident: {
        label: "a Virginia resident", admitRate: 0.236,
        note: "4,092 of 17,370 Virginia applicants were admitted for the Class of 2029 (25.9% for the Class of 2028)",
        rounds: {
          ed: { admitRate: 0.25, note: "Virginians in Early Decision, Class of 2030 (30% for 2029)" },
          ea: { admitRate: 0.228, note: "3,071 of 13,445 Virginians in Early Action, Class of 2030 (25% for 2029)" },
          regular: { admitRate: 0.083, note: "our estimate for Virginians in Regular Decision, Class of 2030 (UVA reported 11% for 2029)" },
        },
      },
      domestic: {
        label: "an out-of-state U.S. applicant", admitRate: 0.13,
        note: "5,086 of 39,271 applicants from other U.S. states were admitted for the Class of 2029 (13.8% for the Class of 2028)",
        rounds: {
          ed: { admitRate: 0.23, note: "out-of-state applicants in Early Decision, Class of 2030 (21% for 2029)" },
          ea: { admitRate: 0.093, note: "4,080 of 44,050 out-of-state applicants in Early Action, Class of 2030 (13% for 2029)" },
          regular: { admitRate: 0.068, note: "our estimate for out-of-state applicants in Regular Decision, Class of 2030 (UVA reported 9% for 2029)" },
        },
      },
      international: {
        label: "an international applicant", admitRate: 0.116,
        note: "908 of 7,816 international applicants were admitted for the Class of 2029 (10.5% for the Class of 2028); international students are about 5–6% of the first-year class",
        rounds: {
          ed: { admitRate: 0.23, note: "out-of-state applicants, international included, in Early Decision, Class of 2030" },
          ea: { admitRate: 0.093, note: "out-of-state applicants, international included, in Early Action, Class of 2030" },
          regular: { admitRate: 0.068, note: "our estimate for non-Virginians in Regular Decision, Class of 2030" },
        },
      },
    },
  },
  // The application asks for a school and two academic interests (see majorsFor; the top-level list is the College's).
  majorChoices: 2,
  majors: AS_INTERESTS,
  // Deadlines & instructions page (Fall 2027 cycle): "We require the secondary school report and one teacher evaluation
  // from an academic subject teacher"; "a counselor recommendation is not required for your application to be reviewed".
  requiredRecommenders: { teacher: 1 },
  recommenderNote:
    "UVA requires the secondary school report and one recommendation from a teacher of an academic subject. A counselor recommendation normally comes with the school report, but if the counselor can't write one, 'a counselor recommendation is not required for your application to be reviewed'. Extra letters are welcome, but UVA prefers 'letters that provide insight into your classroom style'.",
  // Arts supplement through SlideRoom, reviewed by arts faculty and "considered as part of the overall application review"
  // (deadlines page; 2024–25 Arts and Architecture Supplement Guidelines): dance, studio art, drama (acting; design and
  // technology) and music (instrumental and voice). "First-year applicants cannot submit a portfolio" for Architecture.
  acceptsArtsPortfolio: true,
  artsPortfolioKinds: ["music", "visual_art", "dance", "theater"],
  // Legacy and donor ties: Va. Code § 23.1-407.2 (2024, cc. 2, 15): "No public institution of higher education shall provide
  // any manner of preferential treatment in the admissions decision to any student applicant on the basis of such student's
  // legacy status or such student's familial relationship to any donor"; CDS 2024–25 C7: alumni relation Not Considered.
  // Nothing is published on employees' children, so that box is hidden too. UVA plays in the ACC (Division I).
  hookLabels: { legacy: null, facultyStaffChild: null, recruitedAthlete: "Recruited by a UVA coach (Division I, ACC)" },
  hookPolicy:
    "Family ties count for nothing: Virginia law (Code § 23.1-407.2, 2024) forbids any public university to give 'any manner of preferential treatment' for legacy status or a relationship to a donor, and UVA says it 'does not consider… the student's status as the relative of a UVA graduate or a donor', with no checkbox for either on the application or the reader's form (alumni relation is 'Not Considered' on its Common Data Set). Race and ethnicity are not considered either; a student's own account of their experience can be. A recruited athlete (Division I, Atlantic Coast Conference) is a real hook; UVA publishes nothing on how coach support is weighed or how many are admitted, so it never carries a file that isn't academically admissible. First generation is 'Considered' and UVA reads every achievement 'within the context of their unique backgrounds, experiences, opportunities, and challenges': that shapes the ratings, in the student's favor when they did a lot with little, rather than adding a separate tip. Geography is 'Considered' and Virginians are read by teams 'subdivided by high school or region of the state', but UVA says 'there are no restrictions on how many students we may admit from a particular school, town, county, or region': no tip for a region, a rural school or a small town. Demonstrated interest is not used ('We do not track attendance at tours, information sessions, high school visits, or other programs'), and UVA holds no interviews, so nothing is missing there. Sibling attendance is noted but not weighted. No tip for gender or field: none is published.",
  // UVA's Common Data Set 2024–25 C7 (primary): Very Important = rigor, class rank, academic GPA, character/personal
  // qualities, state residency; Important = application essay, recommendations, extracurricular activities, talent/ability;
  // Considered = test scores, first generation, geographical residence, volunteer work, work experience; Not Considered =
  // interview, alumni relation, religious affiliation, level of interest. The same marks appear in CDS 2023–24.
  weighting: {
    heaviest:
      "the academic record in context: rigor of the program, class rank and GPA are all 'Very Important' — 'applicants who embrace academic challenges across the curriculum, and who are successful within the classroom space', judged 'within the context of their high school' and 'what is offered and recommended' there; and character ('Very Important'): 'kindness, care, and compassion to others' and 'character and integrity in all they do'.",
    medium:
      "what the student has done and what it shows: activities and talent (both 'Important'), read for 'how these activities and experiences have shaped their character, skills, and knowledge', not counted ('We do not count the number of clubs or teams'); leadership 'in a variety of ways', including at home or at work; the Common App essay and the recommendations (both 'Important').",
    lightest:
      "test scores (optional; 'Considered'), volunteer and paid work, first-generation status and where in Virginia the student lives (all 'Considered', and read as context). Not part of the read at all: interviews (none are held), interest in UVA, alumni or donor ties, religion.",
  },
  academicsRead: "primary",
  // UVA has never published a reader scale or rubric: what is public is that "every application is read by at least one
  // member of our evaluation team" (about 60 readers, assigned by region and school), with no formula, thresholds or
  // targets. The four ratings, their 1–4 scales, the anchors and the decision mapping are OUR reconstruction (Yale's shape),
  // from the CDS weights and UVA's three "characteristics of competitive applicants". See rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "UVA has never published its reader scales. These four ratings follow the qualities UVA itself names (academic success in context, purpose and impact, character, determination) and its Common Data Set weights; the scales, their anchors and how they map to a decision are our reconstruction, not UVA's guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 4,
        description: "The academic record in context, the heaviest part of UVA's read: rigor of the program, class rank and GPA are all 'Very Important'. UVA looks for students who 'embrace academic challenges across the curriculum', 'taking into consideration what is offered and recommended within a student's school', and says applicants 'do not have to present a perfect academic transcript with all A's and double-digit AP courses'; it has no GPA or test cut-offs. Its enrolled students: about nine in ten of those whose schools rank are in the top tenth, nine in ten report a 4.0 or higher, and those who sent scores had SAT ≈1410–1520 / ACT 32–35 (fewer than half sent one). 1 = the very top of the pool: top of the class in the most demanding program available with academic work recognized beyond school (olympiad-level results, research with results, college courses at the top grade), and SAT ≈1530+ / ACT 35+ if sent — rare; 2 = UVA's typical admit: top tenth (or the equivalent), nearly all A's in a demanding program across the core subjects, and SAT ≈1450+ / ACT 33+ if sent (2+ near the top of that); 3 = below UVA's typical range: several B's in core subjects, outside the top tenth, a lighter program than the school offered, or SAT ≈1350–1440 / ACT 30–32 if sent — competitive only with strong context or a hook; 4 = readiness in question. Never mark a file down for sending no score: UVA is test-optional and 'you won't be disadvantaged'. Senior-year grades count in Regular Decision, and an upward trend counts ('students who have grown and evolved'). For Engineering read the mathematics and science record most closely; for Nursing, the sciences. A student isn't marked down for courses their school doesn't offer. The round never changes this rating." },
      { id: "EC", label: "Activities", max: 4,
        description: "What the student has done outside class and what came of it ('Important'): UVA seeks 'students who engage in impactful activities and experiences within their schools and communities', and reads 'how these activities and experiences have shaped their character, skills, and knowledge'. They 'need not be high school sponsored… nor do they need to consume a student's life', and UVA doesn't count clubs. Leadership counts in any form: 'leading school or community-based organizations, leading in their home or work, leading in the classroom, or leading by example'. Talent ('Important') belongs here. 1 = rare: achievement or impact at state or national level, or something the student built or led that changed things beyond the school; 2 = sustained commitment with real responsibility or results at school or regional level, or substantial work or family responsibility — typical of admits (2+ for impact beyond the school); 3 = solid participation with few distinctive results — like most applicants; 4 = little involvement (not a negative if work, family obligations or a long commute take the time — say so)." },
      { id: "PERS", label: "Personal", max: 4,
        description: "Character and personal qualities, 'Very Important' on UVA's Common Data Set: students with 'potential to live lives of purpose, impact, and service to others', who 'show kindness, care, and compassion to others and demonstrate character and integrity in all they do', and 'a determination to succeed' — including students who 'succeeded in spite of limited opportunities, advantages or expectations'. Read it from the Common App essay, the activities and what the letters likely say; UVA asks no supplement of most applicants. 1 = exceptional: clear, specific evidence of character and purpose that would stand out in UVA's pool (service or responsibility carried for years, resilience through real hardship with results to show for it) — rare; 2 = clear, specific evidence of character, service or determination — typical of admits; 3 = positive but generic; 4 = concerns. Without essays, rate from the activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 4,
        description: "The overall read for the school applied to (UVA's five first-year schools are read by separate teams), weighing everything. 1 = a standout admit in any pool; 2+ = a strong admit case; 2 = admit-worthy and competitive — the decision turns on the student's pool (Virginian or not) and the round; 2- = strong but like many others in this pool; 3+ = a good file that isn't competitive here; 3 = clearly below; 4 = weak. The rating is the same whatever the residency; the decision rule handles the different room in each pool." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "The decision follows OVR, read with the student's pool. UVA reads Virginians, other U.S. applicants and international applicants as separate pools, and the room in each differs a lot by round (Class of 2030: Virginians ≈25% in Early Decision and ≈23% in Early Action; out-of-state applicants ≈23% in Early Decision but ≈9% in Early Action; Regular Decision ≈7% overall). So there are three levels: (a) a Virginian in either early plan; (b) a Virginian in Regular Decision, or an applicant from outside Virginia in Early Decision; (c) an applicant from outside Virginia (international included) in Early Action or Regular Decision. In every case: ACAD 3 or worse without a hook or need → Reject. Overall 1 or 2+ → Accept. Overall 2 → at (a) Accept; at (b) Accept with a profile 1 (ACAD, EC or PERS), a hook or need, or something that sets the file apart, otherwise Defer (early) or Waitlist (Regular Decision); at (c) Accept with a hook or need, or with a profile 1 together with something that sets the file apart, otherwise Defer or Waitlist. Overall 2- → Defer (early) or Waitlist (Regular Decision). Overall 3+ or worse → Reject. UVA asks no 'why UVA' question and doesn't track interest, so a generic application changes nothing. Calibrate to the numbers: outside Virginia about one Early Action applicant in eleven is admitted and the waitlist in Regular Decision is several times the admitted group, so Reject is the normal outcome for a strong file and Overall 2 is scarce.",
    decide: (c) => {
      if (!c.le("ACAD", "2-") && !c.tip) return c.R;
      // (a) = 0, (b) = 1, (c) = 2: a Virginian early; a Virginian in RD or a non-Virginian in ED; a non-Virginian in EA or RD
      const away = c.residency !== "resident";
      const level = !away ? (c.round === "early" ? 0 : 1) : c.round === "early" && c.earlyRound === "ed" ? 1 : 2;
      const profileOne = c.one("ACAD") || c.one("EC") || c.one("PERS");
      if (c.le("OVR", "2+")) return c.A;
      if (c.le("OVR", "2")) {
        if (level === 0) return c.A;
        if (level === 1) return profileOne || c.tip || c.distinct ? c.A : c.M;
        return c.tip || (profileOne && c.distinct) ? c.A : c.M;
      }
      return c.le("OVR", "2-") ? c.M : c.R;
    },
  },
  // Deadlines & instructions page (Fall 2027): "First-year applicants can apply to: College of Arts & Sciences, School of
  // Architecture, School of Engineering, School of Nursing, Kinesiology." Characteristics page: they "are reviewed by separate
  // admission teams"; review page: they "are not in the same application pool". UVA publishes no admit rate by school, so
  // there is one calibration; the notes give the enrollment targets (review page, "for 2024") and the Class of 2030's
  // Early Action admits by school (UVA Today). UVA states no school-specific high-school course requirement; the CDS
  // recommends 4 units each of English, mathematics and science, 4 of a foreign language and 3 of social studies.
  placementLabel: "School",
  undergradSchools: [
    { id: "as", name: "the College of Arts & Sciences",
      note: "UVA's largest first-year school (enrollment target 3,015 of about 3,970 first-years; 5,261 of the Class of 2030's 7,151 Early Action admits). Students 'will not declare a major at UVA until the end of [their] first or second year', so the two academic interests aren't binding. It is also the way in for students aiming at the McIntire School of Commerce, the Batten School of Leadership and Public Policy, the School of Data Science and the School of Education and Human Development's programs other than Kinesiology: UVA says those students 'should apply to the College of Arts and Sciences', and those schools admit later, after a first or second year at UVA (Data Science is piloting an assured place for some first-years who complete its prerequisites, after they enroll). Applying with one of them as an interest changes nothing in the read. UVA names no extra course requirement; the read is the strongest program the school offers across the core subjects (English, mathematics, a foreign language, social studies, science).",
      majors: AS_INTERESTS,
      majorChoices: 2,
      honorsCollege: {
        name: "the Echols Scholars Program",
        note: "'All applicants to the College of Arts & Sciences' first-year class are automatically reviewed for selection to the Echols Scholars Program. There is no special application form required and all decisions regarding selection are made exclusively by the University's Office of Admission.' Each Echols class is about 200 students (no fixed target), out of about 3,000 College first-years: roughly the top 6–7% of the College's admits (our arithmetic). UVA has described them as applicants 'who have excelled academically and exhibit unusual intellectual curiosity' (a UVA class-profile summary, quoted secondhand). Selection is announced with the offer of admission ('late January/early February for early action applicants, and late March to mid-April for regular action applicants'). It carries no scholarship; College first-years not chosen can apply at the end of their first year.",
      },
      supplements: [] },
    { id: "eng", name: "the School of Engineering and Applied Science",
      note: "About 725 first-years (enrollment target; 1,604 of the Class of 2030's Early Action admits). Every first-year takes a common core of calculus (I and II), general chemistry with lab, physics with lab, programming and engineering foundations; new students take a mathematics placement test covering precalculus through Calculus II. UVA's admission office publishes no separate high-school course requirement for Engineering, so read readiness from the strongest mathematics and science the school offers (calculus, physics and chemistry where available) and from what the student has built, programmed or investigated.",
      majors: ENG_INTERESTS,
      majorChoices: 2,
      honorsCollege: {
        name: "the Rodman Scholars Program",
        note: "'The honors program for the top 5 percent of each class in the School of Engineering', chosen by the admission office: 'All undergraduate applicants to the School of Engineering and Applied Sciences are automatically considered for the Rodman Scholars Program. Nothing additional must be submitted beyond the standard UVA application.' It 'selects students based on their potential to become future engineering leaders, demonstrated through their academic excellence and commitment to making a positive impact on the world'. Scholars take their own first-year design sequence; first-years not chosen can apply during their first semester.",
      },
      supplements: [] },
    { id: "arch", name: "the School of Architecture",
      note: "A small school (enrollment target 95 first-years; 133 Class of 2030 Early Action admits): Architecture, Architectural History, and Urban and Environmental Planning. Many of its courses involve 'making things such as drawings, posters, and models'. 'First-year applicants cannot submit a portfolio' (only transfer applicants to the Architecture major must), so the read rests on the record and on what the student has done that points at design, the built environment, history or cities.",
      majors: ARCH_INTERESTS,
      majorChoices: 2,
      supplements: [] },
    { id: "nursing", name: "the School of Nursing",
      note: "The four-year B.S.N., with students admitted directly into Nursing from the first year (enrollment target 75; 81 Class of 2030 Early Action admits). It is the one UVA school that still asks a supplemental essay. Read the record with the sciences in mind (biology and chemistry where offered) and look for real contact with health care or caring for others; We found no first-year course requirement on UVA's admission or nursing pages.",
      majors: ["Nursing"],
      majorChoices: 1,
      supplements: [
        // Prompt wording and limit are UNVERIFIED: UVA's own pages don't print it (it is inside the Common App). College
        // Transitions (20 Aug 2026, 2026–27) quotes this wording and says UVA published a 300-word limit "though some guides
        // list 250"; College Essay Advisors (2026–27) gives a different wording ("In the field of nursing, you will encounter
        // and impact real human lives…", ≈250 words). UVA's spokesperson confirmed that only Nursing keeps a supplement
        // (Cavalier Daily, Feb 2026: "a single creative prompt for the School of Nursing"). Recheck inside the Common App.
        { id: "uva_nursing", kind: "short_essay", maxWords: 300,
          prompt: "Describe a health care-related experience or other significant interaction that deepened your interest in studying Nursing." },
      ] },
    { id: "kin", name: "Kinesiology (School of Education and Human Development)",
      note: "The B.S.Ed. in Kinesiology, the only School of Education and Human Development program open to first-year applicants, admitted directly into the major (enrollment target 60; 72 Class of 2030 Early Action admits). UVA states no course requirement for it; read the record with the sciences in mind and look for sustained interest in movement, exercise, health or sport shown in what the student has done.",
      majors: ["Kinesiology"],
      majorChoices: 1,
      supplements: [] },
  ],
  // UVA's own words: "Characteristics & Qualities of Competitive Applicants", "Application Review Process", deadlines page.
  institutionalValues: [
    "'Students who are academically successful, capable and/or have the potential to contribute to our vibrant intellectual community': who 'embrace academic challenges across the curriculum' and 'love to learn, solve problems, and are actively engaged with peers in the classroom'",
    "Students 'with potential to live lives of purpose, impact, and service to others', who 'make a difference in their community, in the UVA community, and in the world'",
    "Character: 'kindness, care, and compassion to others' and 'character and integrity in all they do'; leadership 'ethically and collaboratively', including at home, at work or 'by example'",
    "'A determination to succeed': students who 'have overcome significant challenges or shown unusual resilience', or 'succeeded in spite of limited opportunities, advantages or expectations'",
    "Context, not formulas: 'We do not use an algorithm or formula', no thresholds for GPA, scores or number of AP/IB/dual-enrollment courses; 'Each applicant is unique and is reviewed within the context of their unique backgrounds, experiences, opportunities, and challenges'",
    "Activities are read for what they did to the student, not counted: 'We do not count the number of clubs or teams a student has been involved with'",
    "The honor system: applicants sign an honor statement, because 'the UVA community is anchored by trust and integrity. Our students pledge not to lie, cheat, or steal'",
    "Separate pools: Virginians, other U.S. applicants and international applicants, and each of the five first-year schools, 'are not competing directly with one another'",
  ],
  weightingNote:
    "At UVA the record in the context of the student's own school leads, with character weighed as heavily ('Very Important'), and what the student has done is read for purpose, service and what it shaped in them; most applicants write only the Common App essay, and every file is read within its own pool (Virginian, other U.S., international) and school.",
  // No supplement asks about UVA, and interest is not tracked.
  noWhyUsEssay: true,
  personalStatementMaxWords: 650,
  // No university-wide supplement since the 2025–26 cycle: "after the 2024-2025 admissions cycle, the University removed the
  // supplemental essay asking about an individual's background" and the school essays except Nursing's (UVA spokesperson,
  // Cavalier Daily, 2 Feb 2026). Nursing's prompt is on its school.
  supplements: [],
  sources: [
    "https://admission.virginia.edu/admission/deadlines-instructions", // Fall 2027 cycle (Wayback, 12 Jul 2026): plans, no advantage, schools, testing, recommenders, arts, interest
    "https://admission.virginia.edu/admission/application-review-process", // Wayback, 8 Jun 2026: separate pools, ~70% Virginian, targets by school, ED ≈10% of offers, legacy and race
    "https://admission.virginia.edu/admission/characteristics-qualities-competitive-applicants", // Wayback, 8 Jun 2026: what UVA looks for
    "https://admission.virginia.edu/admission/statistics", // Wayback, 8 Jun 2026: Fall 2025 class
    "https://admission.virginia.edu/faqs", // Wayback, 11 May 2026: interviews, interest, residency rates, minimums
    "https://admission.virginia.edu/defer", // deferral
    "https://admission.virginia.edu/waitlist", // Wayback, 16 May 2025: waitlist admits 2017–2024, UVA Wise option
    "https://ira.virginia.edu/sites/ira/files/2025-03/CDS_2024-2025_508.pdf", // CDS 2024–25: C1, C2, C5, C7, C8, C9, C10, C11, C21, C22 (Wayback copy)
    "https://ira.virginia.edu/sites/g/files/jsddwu1106/files/2023-2024%20CDS_FINAL_508.pdf", // CDS 2023–24 (Wayback copy)
    "https://www.esslo.org/colleges/university-of-virginia", // CDS 2025–26 C1 by residency (aggregator; the CDS page itself is behind a bot check)
    "https://admission.virginia.edu/sites/admission/files/2024-12/Fall%202025%20ED%20Counselor%20Update.pdf", // Class of 2029 ED
    "https://admission.virginia.edu/sites/admission/files/2025-01/EA%20Counselor%20Update%20Fall%202025.pdf", // Class of 2029 EA by residency
    "https://admission.virginia.edu/sites/admission/files/2025-03/Fall%202025%20RD%20Counselor%20Update.pdf", // Class of 2029 RD by residency
    "https://admission.virginia.edu/sites/admission/files/2023-12/Fall%202024%20ED%20Summary.pdf", // Class of 2028 ED by residency
    "https://admission.virginia.edu/sites/admission/files/2024-09/UVA%20Architecture%20and%20Arts%20Supplement%20Guidelines%202024-2025.pdf", // arts supplement kinds; no first-year architecture portfolio
    "https://uvamagazine.org/articles/uva_admits_1225_in_binding_early_decision_round", // Class of 2030 ED by residency and the ED history table
    "https://news.virginia.edu/content/uva-admits-record-number-students-early-action-round", // Class of 2030 EA, deferrals, admits by school
    "https://www.cavalierdaily.com/article/2026/02/uva-offers-admission-to-record-number-of-7151-ea-applicants-for-the-class-of-2030", // EA rates by residency; supplement removed
    "https://news.virginia.edu/node/387271", // Class of 2030 RD, totals, waitlist, target class
    "https://law.lis.virginia.gov/vacode/title23.1/chapter4/section23.1-407.2/", // legacy and donor preference prohibited
    "https://echols.as.virginia.edu/admission-echols-scholars-program", // Echols selection
    "https://engineering.virginia.edu/offices-programs/rodman-scholars-program/about", // Rodman: top 5 percent (Wayback, Nov 2025)
    "https://engineering.virginia.edu/future-undergrads/academics/rodman-scholars/about/faqs", // Rodman: automatically considered (Wayback, Mar 2024)
    "https://engineering.virginia.edu/undergraduate-study/current-undergrads/new-students", // first-year core, placement test
    "https://www.virginia.edu/majors-minors/", // majors
    "https://datascience.virginia.edu/bsds/assured-enrollment", // Data Science assured enrollment (after enrolling)
    "https://www.collegetransitions.com/blog/uva-supplemental-essay-prompts/", // Nursing prompt (secondary, unverified)
    "https://www.collegeessayadvisors.com/supplemental-essay/university-of-virginia-uva-supplemental-essay-prompt-guide/", // Nursing prompt, other wording (secondary)
  ],
};
