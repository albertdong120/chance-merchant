import type { CollegeConfig } from "./index";

// Majors: admissions.dartmouth.edu/academics/areas-study (Oct 2026), which lists "Majors/Minors" by area. Dartmouth
// admits "without a major designation" and the application asks for academic interests, so the page's whole list is
// offered: "Human-Centered Design" and "Materials Science" are minors there and stay as interests (as Stanford's
// minor-only fields do). "Bachelor of Engineering" is left out: it is a professional degree taken after the A.B.,
// not something an applicant chooses. How many interests the application takes is only visible inside the Common
// App: three is unverified. Check the ORC catalog and the drop-down each cycle.
const MAJORS = [
  "Undecided",
  "African and African American Studies", "Anthropology", "Art History", "Asian Societies, Cultures, and Languages",
  "Biological Sciences", "Biomedical Engineering Sciences", "Chemistry", "Classics", "Climate Science", "Cognitive Science",
  "Comparative Literature", "Computer Science", "Earth Science", "East European, Eurasian, and Russian Studies", "Economics",
  "Education", "Engineering Physics", "Engineering Sciences", "English", "Environmental Studies", "Film and Media Studies",
  "French and Italian", "Geography", "German Studies", "Government", "History", "Human-Centered Design", "International Studies",
  "Jewish Studies", "Latin American, Latino, & Caribbean Studies", "Linguistics", "Materials Science", "Mathematics",
  "Medieval and Renaissance Studies", "Middle Eastern Studies", "Music", "Native American Studies", "Neuroscience", "Philosophy",
  "Physics and Astronomy", "Psychological and Brain Sciences", "Public Policy", "Quantitative Social Science", "Religion",
  "Sociology", "Spanish and Portuguese", "Studio Art", "Theater", "Women's, Gender, & Sexuality Studies",
];

// Dartmouth's course guidance (FAQ: "Does Dartmouth require specific high school courses?").
const COURSES =
  "Dartmouth expects 'the most demanding curriculum offered by the high school(s) attended', with five major subjects through senior year, and recommends at least: English, 4 years; mathematics, 4 years, 'through calculus for students interested in engineering and the STEM disciplines'; history and social science, 3 years; laboratory science, 3 years, 'with 4 years including physics for students considering engineering'; one foreign language, 3 years with 4 preferred.";

// How Dartmouth reads a score. Its own words (testing-policy page; "Reactivating Dartmouth's Testing Policy", Feb 2024;
// news releases of Mar and Dec 2025). The benchmark it reports is the 75th percentile of test-takers at the student's
// school; our form can only ask for the school's average, so the comparison is approximate and this text says so.
const LOCAL_NORMS =
  "Dartmouth reads every score 'using the local norms at a student's high school', not only against its own class: 'A score that falls below our class mean but several hundred points above the mean at the student's school is \"high\"', and 'the score is reviewed from the place where it was generated'. The benchmark Dartmouth itself reports is the top quarter of test-takers at the student's own school (about nine in ten of its admitted students are there); only the school's average is collected here, so the comparison is approximate. Read it this way: a score far above the school's average is a strong score from that school even when it sits under Dartmouth's middle 50%, and must not be counted against the file; a score at or under the school's average gets no such credit; a score inside or above Dartmouth's range from a school where most students score that high is simply in range. Testing is 'one factor—but never the primary factor'.";

export const DARTMOUTH: CollegeConfig = {
  id: "dartmouth",
  name: "Dartmouth College",
  location: "Hanover, NH",
  // Class of 2030 (Dartmouth News, 30 Mar 2026): 1,687 offers from 28,863 applications, 5.8%. Class of 2029 (CDS
  // 2025–26, read from the PDF): 1,699 of 28,230 (6.0%), 1,205 enrolled; Early Decision 768 of 3,552 (C21). Class of
  // 2028: 1,710 of 31,656 (5.4%), ED 681 of 3,551. Dartmouth has withheld early counts on decision day since the Class
  // of 2029; they appear a year later in the CDS. See research_notes/Dartmouth admissions reader model/stats_and_values.md.
  admitRate: 0.058,
  admitRateNote:
    "Class of 2030: 1,687 offers from 28,863 applications (≈5.8%), the sixth year in a row at 6% or less. Class of 2029: 1,699 of 28,230 (≈6.0%), of whom 1,205 enrolled; binding Early Decision 768 of 3,552 (≈21.6%), Regular Decision 931 of 24,678 (≈3.8%, by subtraction). Dartmouth admits to the College without a major and publishes nothing by field.",
  earlyRoundName: "Early Decision",
  earlyAdmitRate: 0.216, // Class of 2029, CDS C21; 19.2% the year before
  // RD: Class of 2029, by subtraction; the waitlist is the 2,497 offers of CDS C2 over the RD pool. ED: Dartmouth
  // publishes no deferred/denied split, so nothing is set for the early round.
  outcomeShares: { regular: { admit: 0.038, middle: 0.101 } },
  roundPolicy: {
    early:
      "Dartmouth's Early Decision is binding: an admitted student must enroll and withdraw every other application (the only release is an aid offer the family and Dartmouth can't agree on). The numbers: for the Class of 2029 ED admitted 768 of 3,552 (≈21.6%) against 931 of 24,678 in Regular Decision (≈3.8%), and those 768 are 45% of everyone admitted and up to about three-fifths of the 1,205 who enrolled. Dartmouth's own account is more modest: 'ED applicants are admitted at a slightly higher rate than Regular Decision applicants', and 'the published higher percentage of applicants accepted early is somewhat misleading because it includes recruited Division 1 athletes, whose credentials have been reviewed in advance. With recruited athletes removed from the Early Decision numbers, the statistical advantage isn't as large.' Recruited athletes are about a fifth of each class and mostly apply early (its dean's figure, from 2011), legacies were 14% of early admits when last reported (Class of 2027), and the QuestBridge matches are announced with the early cohort. Taking the athletes and legacies out still leaves an early rate of roughly 14–17% for everyone else, about four times the Regular Decision rate (our estimate), from a pool that is also stronger on paper. So for an unhooked file treat binding ED as a real plus at the margin: about half a rating step on the OVERALL rating (our size; Dartmouth gives none beyond 'slightly', so never more than that) — a file that would be on the edge in Regular Decision can be admitted. Never raise the ACADEMIC rating for the round, and ED never lifts a file that isn't competitive. ED issues Accept, Defer or Reject. Dartmouth publishes no count of deferred or denied applicants, so there is no default between them: Defer a competitive file that the full pool or senior-year grades would settle, Reject a file that isn't competitive, and never use Defer as a soft reject. Deferral is a real second look ('5 to 10 percent of candidates deferred in Early Decision are typically admitted'). A denial is final for the year: 'You can only apply once per admissions cycle.'",
    regular:
      "Regular Decision is where most of Dartmouth's offers are made, and it is far stricter than the overall rate suggests: ≈3.8% admitted for the Class of 2029 (931 of 24,678), as strict as Penn's, Duke's or Brown's Regular Decision. Deferred Early Decision applicants are reconsidered alongside. Applying RD is neither a plus nor a minus; it's the baseline the ED plus is measured against. Dartmouth offers a place on its waitlist to a little under a tenth of applicants (2,497 for the Class of 2029) and admits 'from zero to dozens' from it (0, 29 and 41 in three recent classes): Waitlist is for admit-worthy files that lost out on room, not a soft reject, and not for files that aren't competitive.",
  },
  // CDS 2025–26 C9 (enrolled Class of 2029, the first test-required class; 69% sent an SAT, 33% an ACT): SAT
  // 1440/1520/1550 (EBRW 720/750/770, Math 720/770/790), ACT 32/34/35. Lower 25th percentiles than the test-optional
  // years because every student now reports.
  sat: { p25: 1440, p50: 1520, p75: 1550 },
  act: { p25: 32, p50: 34, p75: 35 },
  testPolicy:
    "Required: 'Standardized testing is a required element of Dartmouth's undergraduate application' (reinstated for the Class of 2029, the first Ivy League college to do so, after a study by its own faculty). Students at high schools in the United States 'must submit results of either the SAT or ACT'; there is no preference between them, scores are superscored and may be self-reported, and there is no minimum. Dartmouth reads the score in the context of your own high school: 'Contextualized testing will be one factor—but never the primary factor', and a score well above your school's average counts as a high score even if it is under Dartmouth's published range. (Students at schools outside the United States may use AP, IB, A-Level or national exams instead; those aren't collected here.)",
  testRequired: true,
  localNormsTesting: { note: LOCAL_NORMS },
  majorChoices: 3,
  majors: MAJORS,
  // admissions.dartmouth.edu/glossary-term/recommendations: counselor evaluation, two teacher evaluations "from
  // instructors of academic courses", a peer recommendation "strongly encouraged", one additional letter optional.
  requiredRecommenders: { counselor: 1, teacher: 2 },
  recommenderNote:
    "Dartmouth requires a counselor evaluation and two teacher evaluations 'from instructors of academic courses'. One additional letter is optional.",
  peerRecommendation: {
    note: "Dartmouth also invites a peer recommendation: 'strongly encouraged', not required, 'for us to get a better understanding of your interests and character from another perspective'. It is written by 'anyone the applicant considers a peer' (a teammate, sibling or cousin, co-worker, classmate, lab or debate partner), never by someone 'in a supervisory or oversight role'. It speaks to character and interests, not to academics, and Dartmouth says 'we are not grading the peer evaluation'. A file without one is complete: its absence is never a gap and never a negative.",
  },
  // admissions.dartmouth.edu/glossary-term/portfolio: "We welcome fine art materials, vocal and instrumental
  // recordings, performance videos, and other visual materials from first-year applicants who wish to demonstrate
  // extraordinary talent in the fine or performing arts"; "a lack of submission will not count against you".
  // Other supplemental materials (a one-page research abstract, a résumé) have no review process: "we are unable to
  // review lengthy submissions", so no research or maker supplement is offered.
  acceptsArtsPortfolio: true,
  artsPortfolioKinds: ["music", "visual_art", "dance", "theater", "film"],
  // Faculty and staff children: nothing published, so hidden.
  hookLabels: { facultyStaffChild: null },
  hookPolicy:
    "Recruited athletes (Ivy League, 35 Division I varsity teams) are a strong hook: their 'credentials have been reviewed in advance' and most apply Early Decision. Legacy is a moderate plus, not decisive: alumni relation is 'Considered' on Dartmouth's Common Data Set, legacies are 11% of the Class of 2029, and they were 14% of early admits when last reported; nothing ties the plus to Early Decision, so add nothing more for a legacy applying early. Dartmouth publishes nothing on children of faculty or staff: don't weight it. First-gen/low-income changes how every achievement should be read (first generation is 'Considered'; 16% of the Class of 2029's admits are first-generation and about a fifth qualify for a Pell Grant; 'Dartmouth is committed to broad socioeconomic representation'). Its free-tuition and no-loan aid is financial aid and doesn't enter the decision, and QuestBridge is a route in, not a separate preference. Rural and small-town students, and students from northern New England, are a stated priority ('an admissions priority'; through the STARS network Dartmouth 'is prioritizing students from northern New England'; 15% of the Class of 2029's admits live in a rural place): read such a background as context that makes achievement count for more, and treat it as a need only together with standout achievement in that setting, never by itself. Where a student lives is otherwise context, not a tip, and state residency is 'Not Considered'. Demonstrated interest is not tracked ('Your completed application is all the demonstrated interest we need. We don't track visits, communications, college fairs, or web events'): only the 'Why Dartmouth' answer and binding ED count as interest. Alumni interviews are optional, offered where alumni are available and not collected here: 'not having an interview will not put you at a disadvantage', so a missing one is never held against the student. There is no limit on admits from one high school. Give no plus or minus for the intended field (students are admitted 'without a major designation') or for gender. Sibling attendance is noted but not weighted.",
  // The rating SHAPE is real but old: Dartmouth's dean of admissions Maria Laskaris told the Dartmouth Alumni Magazine
  // (May–June 2011): "We have a 1-5 rating system we apply to four different areas: academic achievement,
  // extracurricular accomplishment, intellectual qualities and personal qualities." Nothing newer has been published
  // and no reader card has surfaced. Which end of the scale is strongest was not said (we read 1 as strongest, like
  // our other cards); the +/− signs, every anchor, the overall rating and the decision mapping are OURS, calibrated
  // to ≈6% overall, ≈3.8% RD and ≈21.6% ED. See research_notes/Dartmouth admissions reader model/rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Dartmouth has not published its reader guidelines. The four rated areas and the 1–5 scale are the ones its dean of admissions described in 2011 (academic achievement, extracurricular accomplishment, intellectual qualities, personal qualities); nothing newer is public. Which end of the scale is strongest, what each value means, the overall rating and how the ratings map to a decision are our reconstruction from Dartmouth's own statements and admissions data.",
    ratings: [
      { id: "ACAD", label: "Academic achievement", max: 5,
        description: `The record: rigor, class rank, GPA and test scores, all 'Very Important' on Dartmouth's Common Data Set, read in the context of the school ('the understanding of context is one of the pillars of our review process': what the school offers, 'the rigor of the program the student took given what's available, and how the school grades'). ${COURSES} 1 = rare (top of the pool): top of the class in the most demanding program available AND academic work that goes well beyond school, recognized or with results; 2 = clears Dartmouth's bar: at or near the top of the class in the most demanding program available (nearly every ranked admit is in the top tenth), with a score in or above Dartmouth's range (SAT ≈1500+ / ACT 34+) or a score that is far above the student's own school — typical of admits (2+ near the top of that range); 3 = below Dartmouth's typical range: several B's in core subjects, less than the most demanding program available, or a score under ≈1440 / ACT 32 that is not well above the school's own norm — competitive only with strong context, a hook or a clear spike; 4 = clearly below what Dartmouth admits; 5 = readiness in question. Scores are read against the student's high school (see the facts): a score under Dartmouth's range that is far above the school's average is a high score and is never by itself the reason for a 3, and when the school's average isn't known say that the comparison is approximate. A student isn't marked down for courses the school doesn't offer. The intended field should fit the coursework (calculus, and physics for engineering, where the school offers them). The round never changes this rating.` },
      { id: "EC", label: "Extracurricular accomplishment", max: 5,
        description: "What the student has done outside class: activities, work, family responsibilities, service, athletics, the arts. Extracurricular activities are 'Very Important' and talent 'Important' on Dartmouth's Common Data Set; volunteer work and work experience are 'Considered'. 1 = distinctive: national-level achievement or real, demonstrable impact beyond the school, begun or driven by the student — rare; 2 = sustained commitment with leadership or clear impact at school or regional level, or substantial work or family responsibility carried over years — typical of admits (2+ for impact beyond the school); 3 = solid participation with few distinctive signals; 4 = thin or scattered involvement; 5 = little involvement (not a negative if work, family obligations or a long commute take the time — say so)." },
      { id: "INTEL", label: "Intellectual qualities", max: 5,
        description: "What Dartmouth's dean called 'a student's intangible intellectual qualities': 'curiosity', being 'very open and inquisitive, risk-taking, interdisciplinary thinkers', and what the student 'will bring… to the classroom'. Dartmouth is a liberal arts college built on 'close relationships in the classroom' and dialogue: 'a willingness to listen, question, and consider counterarguments'. Look for a mind at work beyond the grades: questions pursued past what a class required, reading, projects or research taken up on the student's own, ideas that cross fields, and the third essay (what excites you, your nerdy side, what reading changed). It is tested in 'recommendations and interviews, letters from peers and a student's own essay'. 1 = unmistakable across the essays and the activities, the kind of student teachers remember for years — rare; 2 = clear, specific evidence of real curiosity — typical of admits; 3 = able and diligent, but the file shows what was assigned and little the student chose to learn; 4 = little sign of interest in ideas; 5 = real concerns. Excellent grades alone are a 3 here, not a 2. Without essays, rate from the activities and intended fields on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "PERS", label: "Personal qualities", max: 5,
        description: "Character and personal qualities, 'Very Important' on Dartmouth's Common Data Set: 'perseverance, authenticity, genuineness, whatever the opposite of cynicism is', and what the student will bring 'to the Dartmouth community', a small residential college in a rural place that runs on close relationships. It also carries the match with Dartmouth: the 100-word 'Why Dartmouth' answer and the 'introduce yourself' essay ('a strong match between who we are and what we do well, and who they are and what they do well'). The peer recommendation, when there is one, is read here 'for… your interests and character from another perspective'; a file without one loses nothing. 1 = exceptional, specific evidence of character and of what this person adds to a community, across essays and activities — rare; 2 = clear, specific evidence, and a 'Why Dartmouth' that is about Dartmouth — typical of admits; 3 = positive but generic or thin: essays that could describe many applicants, or a 'Why Dartmouth' that could be sent anywhere; 4 = little to go on, or self-regard without regard for others; 5 = real concerns. Interest shown by visiting or contacting Dartmouth isn't tracked and never enters this rating. Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 5,
        description: "Our overall rating: the whole file weighed as Dartmouth describes its review ('the whole is more than merely the sum of its parts'; 'the whole person counts, as do the environmental factors each person navigates'). 1 = a standout admit in any round; 2+ = a strong admit case; 2 = admit-worthy and competitive — the decision turns on the round and on what is distinctive; 2- = strong but like many others in this pool; 3+ = a good file that isn't competitive here; 3 = clearly below; 4 = weak; 5 = not a candidate." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "Calibrate to Dartmouth's pool. About 6% are admitted overall (≈5.8% for the Class of 2030), but the rounds differ more than at any other university we model with binding Early Decision: ≈3.8% in Regular Decision, as strict as Penn, Duke or Brown, and ≈21.6% in Early Decision, level with Cornell and Northwestern (and about 14–17% once athletes and legacies are set aside). Its enrolled students' scores (middle 50% SAT 1440–1550, ACT 32–35) run under Harvard's or Stanford's because Dartmouth requires a score of everyone and reads it against the student's own school; the academic bar itself is as high (96% of ranked students are in the top tenth). The decision follows OVR. Academic achievement 4 or 5 → Reject in both rounds. Regular Decision: Overall 1 or 2+ → Accept. Overall 2 → Accept with a 1 on Academic achievement, Extracurricular accomplishment, Intellectual qualities or Personal qualities, or a hook or need (a recruited athlete; first-gen/low-income, rural or northern New England background with standout achievement in that setting); otherwise Waitlist. Overall 2- → Waitlist. Overall 3+ or worse → Reject. In Regular Decision a generic application makes Overall 2 a Waitlist and Overall 2- a Reject. Early Decision adds about half a step: Overall 1, 2+ or 2 → Accept. Overall 2- → Defer if Academic achievement is 2 or better, otherwise Reject. Overall 3+ or worse → Reject. Accept needs more than the absence of weaknesses: top grades describe nearly every applicant here, and most of them are denied. Dartmouth's dean described the middle of the pool as students 'with good academic records, who are really engaged out of the classroom and who could all be wonderful students', of whom only a few can be taken; what separates them is the intellectual and personal qualities, and no single number decides a file.",
    decide: (c) => {
      if (!c.le("ACAD", "3-")) return c.R;
      if (c.le("OVR", "2+")) return c.A;
      if (c.le("OVR", "2")) {
        if (c.round === "early") return c.A;
        return (["ACAD", "EC", "INTEL", "PERS"].some(c.one) || c.tip) && !c.generic ? c.A : c.M;
      }
      if (c.le("OVR", "2-")) return c.round === "early" ? (c.le("ACAD", "2") ? c.M : c.R) : c.generic ? c.R : c.M;
      return c.R;
    },
  },
  // Dartmouth's own words: the FAQ ("What does Dartmouth look for in an applicant?"), the Class of 2029 and 2030
  // announcements (Coffin, Bezella), its campus and D-Plan pages, and its dean's 2011 interview for the reading
  // process. The outdoors and the D-Plan are things students come for, not things readers require: no decision tip.
  institutionalValues: [
    "'Every student we admit brings something unique to the community: a combination of qualities, experiences, and point-of-view that isn't duplicated by any other student' — 'the whole is more than merely the sum of its parts'",
    "Context first: 'the understanding of context is one of the pillars of our review process' — the school attended, what it offers, 'the rigor of the program the student took given what's available'; 'the whole person counts, as do the environmental factors each person navigates'",
    "Intellectual qualities: 'curiosity', students who are 'very open and inquisitive, risk-taking, interdisciplinary thinkers'; a 'distinctively flexible liberal arts curriculum' with 'no lines in the sand' between fields",
    "Dialogue: 'a willingness to listen, question, and consider counterarguments… is essential to the kind of intellectual community we are cultivating at Dartmouth'; 'a Dartmouth culture that values dialogue and free expression'",
    "A small residential college built on people: 'the close relationships in the classroom that are a hallmark of our campus'; personal qualities such as 'perseverance, authenticity, genuineness, whatever the opposite of cynicism is'",
    "A sense of place: its 'rural sense of place' is a 'foundational pillar' — the woods and mountains of northern New England draw both experienced hikers and 'those who said they've hardly set foot in the woods'; an interest in the outdoors is welcome but never required",
    "Match: 'a strong match between who we are and what we do well, and who they are and what they do well'",
    "Access: 'Dartmouth is committed to broad socioeconomic representation'; students from 'the broadest cross-section of society', including rural and small-town America, are 'an admissions priority'",
  ],
  weightingNote:
    "At Dartmouth nearly every applicant has the record, so what separates files is what its readers call the intangible intellectual and personal qualities (curiosity, openness, the opposite of cynicism), shown in the essays and in how the student has spent their time, and a real match with a small, close, rural college. Read every achievement, and every score, against the school and community it came from.",
  personalStatementMaxWords: 650,
  supplements: [
    // admissions.dartmouth.edu/glossary-term/writing-supplement ("Updated July 22, 2026", Class of 2031), verbatim;
    // checked against a second copy dated 8 Aug 2026. The only words added are "Choose ONE and say which".
    { id: "dartmouth_why", kind: "short_essay", maxWords: 100,
      prompt: "As you seek admission to Dartmouth's Class of 2031, what aspects of the college's academic program, community, and/or campus environment attract your interest? How is Dartmouth a good fit for you? (100 words or fewer)" },
    { id: "dartmouth_intro", kind: "short_essay", maxWords: 250,
      prompt: "Choose ONE and say which (250 words or fewer): (A) There is a Quaker saying: Let your life speak. Describe the environment in which you were raised and the impact it has had on the person you are today. (B) \"Be yourself,\" Oscar Wilde advised. \"Everyone else is taken.\" Introduce yourself." },
    { id: "dartmouth_choice", kind: "short_essay", maxWords: 250,
      prompt: "Choose ONE and say which (250 words or fewer): (A) What excites you? (B) Labor leader and civil rights activist Dolores Huerta recommended a life of purpose. \"We must use our lives to make the world a better place to live, not just to acquire things,\" she said. \"That is what we are put on the earth for.\" In what ways do you hope to make—or are you already making—an impact? Why? How? (C) In an Instagram post, best-selling British author Matt Haig cheered the impact of reading. \"A good novel is the best invention humans have ever created for imagining other lives,\" he wrote. How have you experienced such insight from reading? What did you read and how did it alter the way you understand yourself and others? (D) The social and family interactions of wild chimpanzees have been the focus of Dame Jane Goodall's research for decades. Her understanding of animal behavior prompted the English primatologist to see a lesson for human communities as well: \"Change happens by listening and then starting a dialogue with the people who are doing something you don't believe is right.\" Channel Dame Goodall: Tell us about a moment when you engaged in a difficult conversation or encountered someone with an opinion or perspective that was different from your own. How did you find common ground? (E) Celebrate your nerdy side. (F) \"It's not easy being green…\" was the frequent refrain of Kermit the Frog. How has difference been a part of your life, and how have you embraced it as part of your identity, outlook, or sense of purpose?" },
  ],
  sources: [
    "https://admissions.dartmouth.edu/glossary-term/writing-supplement", // 2026–27 prompts, updated 22 Jul 2026
    "https://admissions.dartmouth.edu/glossary-term/early-decision", // binding; "a slightly higher rate"; aid release
    "https://admissions.dartmouth.edu/apply/admissions-faqs", // each answer is a page under /glossary-question/: early advantage and athletes, deferred 5–10%, no reapplying, wait list, interest, interviews, courses, peer letter
    "https://admissions.dartmouth.edu/apply/testing-policy", // testing required; contextualized testing; options for schools abroad
    "https://admissions.dartmouth.edu/node/45786", // "Reactivating Dartmouth's Testing Policy": local norms, 75th percentile of the school's test-takers
    "https://admissions.dartmouth.edu/node/46171", // "Let's Talk About Testing": Coffin's and Sacerdote's examples
    "https://admissions.dartmouth.edu/glossary-term/recommendations", // counselor, two teachers, peer, one optional
    "https://admissions.dartmouth.edu/glossary-term/peer-recommendation",
    "https://admissions.dartmouth.edu/glossary-term/portfolio", // arts portfolio and how it is reviewed
    "https://admissions.dartmouth.edu/glossary-term/supplemental-materials", // no lengthy submissions
    "https://admissions.dartmouth.edu/glossary-term/alumni-interview",
    "https://admissions.dartmouth.edu/academics/areas-study", // majors and minors
    "https://admissions.dartmouth.edu/majors-minors/flexible-study-plan", // the D-Plan
    "https://admissions.dartmouth.edu/apply-dartmouth/rural-students", // STARS network
    "https://admissions.dartmouth.edu/node/60941", // Class of 2030: 1,687 of 28,863
    "https://admissions.dartmouth.edu/node/59661", // Class of 2030 early: counts withheld; 93% in the top quarter of their school's test-takers
    "https://home.dartmouth.edu/news/2025/03/admissions-class-2029", // Class of 2029: testing in context, rural 15%, northern New England priority
    "https://www.dartmouth.edu/oir/pdfs/cds_2025-26.pdf", // C1, C2, C7, C9, C21 (also cds_2024-2025, cds_2023-2024, cds_2022-2023)
    "https://www.thedartmouth.com/article/2023/12/dartmouth-offers-early-decision-admission-to-606-students-at-record-low-17-acceptance-rate", // 606 of 3,550; legacies 14% of the previous year's early admits
    "https://dartmouthalumnimagazine.com/node/1689", // May–June 2011: the 1–5 ratings in four areas, athletes ≈19% of a class, legacy review (dated)
  ],
};
