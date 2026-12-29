import type { CollegeConfig } from "./index";

// Majors by school: Vanderbilt's 2026–27 Undergraduate Catalog (Kuali catalog API, programs titled "(Major)",
// grouped by school; Oct 2026). Verify each cycle. We couldn't see the Common App's own major list, so the
// number of choices it asks for (we use one) and where "Undecided" is offered are open questions.
// Arts and Science students "don't even declare [a] major until at least your second year", so Undecided is safe there.
const AS_MAJORS = [
  "Undecided",
  "African American and Diaspora Studies", "American Studies", "Anthropology", "Architecture/Built Environment", "Art",
  "Asian Studies", "Biochemistry & Chemical Biology", "Biological Sciences", "Chemistry", "Cinema and Media Arts",
  "Classical & Mediterranean Studies", "Climate Change", "Communication Studies", "Communication of Science & Technology",
  "Earth & Environmental Sciences", "Ecology, Evolution, & Organismal Biology", "Economics", "Economics & History", "English",
  "Environmental Sociology", "European Studies", "French", "French & European Studies", "Gender and Sexuality Studies", "German",
  "German & European Studies", "German Studies", "History", "History of Art", "Interdisciplinary", "Italian & European Studies",
  "Jewish Studies", "Latin American Studies", "Latino & Latina Studies", "Law, History, & Society", "Mathematics",
  "Medicine, Health, & Society", "Molecular & Cellular Biology", "Neuroscience", "Philosophy", "Physics", "Political Science",
  "Psychology", "Public Policy Studies", "Quantitative Social Sciences", "Religious Studies", "Russian", "Sociology", "Spanish",
  "Spanish & European Studies", "Spanish & Portuguese", "Spanish, Portuguese, & European Studies", "Theatre",
  "Women's & Gender Studies",
];
// Computer Science is left out: from the Class of 2031 (fall 2027 entry) both CS degrees are awarded by the College of
// Connected Computing; Engineering awards the B.S. only "through May of 2030" (registrar's intra-university transfer page).
const ENG_MAJORS = [
  "Biomedical Engineering", "Chemical Engineering", "Civil Engineering", "Computer Engineering", "Electrical Engineering",
  "Engineering Science", "Mechanical Engineering",
];
// The catalog's B.S. majors, without its combined/variant entries (Early Childhood or Elementary Education, Human &
// Organizational Studies). Vanderbilt's own prompt names Elementary, Secondary and Special Education as the education majors.
const PEABODY_MAJORS = [
  "Child Development", "Child Studies", "Cognitive Studies", "Disability Studies", "Educational Studies", "Elementary Education",
  "Human & Organizational Development", "Secondary Education", "Special Education",
];
const EDUCATION_MAJORS = ["Elementary Education", "Secondary Education", "Special Education"];
// computing.vanderbilt.edu/undergraduate-programs (Oct 2026): the two new ones are "Available in Fall 2027".
const CCC_MAJORS = ["Computer Science (B.S.)", "Computer Science (B.A.)", "Data Science (B.S.)", "AI Design and Practice (B.A.)"];
// blair.vanderbilt.edu/admissions/prescreening-auditions (2026–27): every area with its own prescreening requirements.
const BLAIR_AREAS = [
  "Flute", "Oboe", "Clarinet", "Saxophone", "Bassoon", "Horn", "Trumpet", "Tenor Trombone", "Bass Trombone", "Euphonium", "Tuba",
  "Violin", "Viola", "Cello", "Double Bass", "Piano", "Percussion", "Harp", "Voice", "Composition",
  "Jazz (voice, saxophone, trumpet, trombone, guitar, piano, bass or drum set)",
];

// What both Early Decision rounds share. See research_notes/Vanderbilt admissions reader model/stats_and_values.md §1.
const ED_SHARED =
  "Vanderbilt has two binding Early Decision rounds (ED I, due Nov 1; ED II, due Jan 1): an admitted student must withdraw every other application. Vanderbilt says the standard is the same in every round ('It's the same student that we're looking for'; the dean calls the idea that ED is easier 'simply not the case', and ED and Regular Decision admits have the same test scores). But ED admitted ≈11.9% (Class of 2030: ≈920 of 7,727, both rounds) against ≈2.8% in Regular Decision, and fills about half the class from about a seventh of the applications — and the Regular Decision pool is the stronger one, since it includes students turned down or deferred in early rounds at the most selective universities, who by definition didn't apply ED here. So ED admits are drawn deeper into a pool that is no stronger. Part of the gap is hooks (recruited athletes commit early). For an unhooked file, treat binding ED as a real plus at the margin: about half a rating step on the OVERALL rating — a file that would be on the edge in Regular Decision (a Waitlist there) can be admitted. Never raise the ACADEMIC rating for the round, and ED never lifts a file that isn't competitive. Vanderbilt denies most ED applicants it doesn't admit ('We defer very little… because we don't want to lead someone on'; Class of 2027: just over 500 of 5,619 deferred, i.e. ≈89% of non-admits denied). Reject is the normal outcome for any file that isn't competitive; Defer only for a file with 'a true chance of being admitted in the regular pool'. A deferred applicant is released from the binding commitment and reviewed in Regular Decision; a denial is final for the year (one decision plan per start term).";

export const VANDERBILT: CollegeConfig = {
  id: "vanderbilt",
  name: "Vanderbilt University",
  location: "Nashville, TN",
  // Class of 2030 (Fall 2026), from the Vanderbilt Hustler's reports of the dean's figures: ED ≈920 of 7,727 (11.9%),
  // RD 1,382 of 48,720 (2.8%). Vanderbilt gives the overall rate only at the fall census; ≈4.1% is those two rounds
  // added together, before ≈200 waitlist admits (it will land near 4.4%). Class of 2029 (CDS 2025–26 C1): 2,593 of
  // 48,196 (5.4%). CDS rates: 7.1% (Fall 2021), 6.7%, 6.3%, 5.9%, 5.4%. Update from the CDS 2026–27 (≈July 2027).
  admitRate: 0.041,
  admitRateNote:
    "Class of 2030: ≈2,302 admits from ≈56,447 applications before the waitlist (≈4.1%; Early Decision ≈920 of 7,727, ≈11.9%; Regular Decision 1,382 of 48,720, ≈2.8%). Class of 2029: 2,593 of 48,196 (≈5.4%), down every year from 7.1% for the Class of 2025. Vanderbilt publishes nothing by undergraduate school.",
  earlyRoundName: "Early Decision",
  // Combined ED I + ED II; Vanderbilt has published them separately once (Class of 2026: 24.1% and 10.3%).
  earlyAdmitRate: 0.119,
  // RD: Class of 2030 (1,382 of 48,720); waitlist offers aren't reported, so the waitlist is taken to be as large
  // as the admitted group. ED (both rounds together): ≈920 of 7,727 admitted; ≈89% of non-admits denied (Class of
  // 2027), so ≈10% deferred — dated, hence estimated.
  outcomeShares: { regular: { admit: 0.028, middle: 0.028, estimated: true }, early: { admit: 0.119, middle: 0.1, estimated: true } },
  earlyRounds: [
    { id: "ed1", name: "Early Decision I", admitRate: null,
      policy:
        "This is Early Decision I, the larger and stronger of the two ED pools: the only time Vanderbilt published the rounds separately (Class of 2026) ED I admitted 24.1% against 10.3% in ED II. Recruited athletes mostly come through this round, so the unhooked rate is lower than the round's." },
    { id: "ed2", name: "Early Decision II", admitRate: null,
      policy:
        "This is Early Decision II, read after the first half of the class is already filled in ED I. The only published split (Class of 2026) had ED II at 10.3% (≈250 of 2,407) against 24.1% in ED I — still about twice that year's Regular Decision rate. The lower rate reflects the pool (many ED II applicants were denied or deferred in an early round elsewhere) and fewer open places, not a different standard: the same half-step plus applies, and no more." },
  ],
  roundPolicy: {
    early: ED_SHARED,
    regular:
      "Regular Decision is Vanderbilt's most competitive round: 2.8% admitted (Class of 2030: 1,382 of 48,720, the largest pool in its history), for the roughly half of the class not filled in Early Decision, with deferred ED applicants reconsidered alongside (they end up as ≈8–10% of the class). Applying RD is neither a plus nor a minus; it's the baseline the ED plus is measured against. This pool includes many applicants who were competitive at the most selective universities in the country, so read it as strictly as Stanford's or Harvard's. Vanderbilt does use its waitlist: 140–279 students a year were admitted from it for Fall 2021–2025 (≈10% of the class), chosen 'by school and discipline', not from a ranked list. So Waitlist is a real outcome for admit-worthy files that lost out on room — not a soft reject, and not for files that aren't competitive.",
  },
  // CDS 2025–26 C9 (Fall 2025 enrolled): SAT 1510/1530/1560 (EBRW 740–770, Math 770–790), ACT 34/35/35. Only 24%
  // sent the SAT and 28% the ACT in a test-optional year, so these are the stronger-scoring half of the class.
  sat: { p25: 1510, p50: 1530, p75: 1560 },
  act: { p25: 34, p50: 35, p75: 35 },
  testPolicy:
    "Test-optional for students applying for fall 2027 and fall 2028 entry; SAT or ACT required from fall 2029. Vanderbilt: 'The applicant's choice regarding ACT or SAT score submission will not advantage or disadvantage the application review.' Without scores, 'the rest of the applicant's academic record will take on more importance': the transcript, relative position in class, rigor, grade trend and teacher recommendations. Scores are superscored and can be self-reported. The published ranges come from the roughly half of the class that sent a score.",
  testRequired: false,
  // Majors are asked per school (see undergradSchools / majorsFor); this top-level list is Arts and Science's.
  majorChoices: 1,
  majors: AS_MAJORS,
  // admissions.vanderbilt.edu/apply/first-year-process
  requiredRecommenders: { counselor: 1, teacher: 2 },
  recommenderNote:
    "Vanderbilt requires a counselor letter of recommendation and two academic teacher letters of recommendation. It names no subjects.",
  // No optional arts supplement for non-Blair applicants; Blair's prescreening and audition are on the school.
  acceptsArtsPortfolio: false,
  hookLabels: { legacy: "Alumni relative at Vanderbilt (legacy)", recruitedAthlete: "Recruited athlete (Division I, SEC)" },
  hookPolicy:
    "Recruited athletes (Division I, Southeastern Conference; athletic scholarships) are a strong hook. Alumni relation is 'Considered' on Vanderbilt's Common Data Set, but Vanderbilt says it 'is merely one data point out of many', that it 'does not hold spots' for legacies and that they 'are held to the same standards of admission': at most a small tip between two otherwise equal files, never a reason to admit. Vanderbilt publishes nothing on children of faculty or staff: note it, don't weight it. First-generation is 'Considered' and first-gen/low-income changes how every achievement should be read (need-blind for U.S. applicants, full need met without loans; 23.5% of Class of 2030 ED admits and 15.1% of RD admits were first-generation). State residency and geography are 'Considered' and Tennessee residents are admitted at about twice the out-of-state rate (10.4% vs 5.3%, Fall 2025), but Vanderbilt has never said how residency is used and the gap may just be who applies: treat where the student lives as context, not a tip. Demonstrated interest is 'Not Considered' ('we do not track these interactions'): nothing in the file should be read as interest or its absence, except that binding ED is a commitment. Vanderbilt offers no admissions interviews (only optional short videos, which we don't collect), so nothing is missing there. Sibling attendance is noted but not weighted.",
  // Vanderbilt has never published reader scales. The four rating NAMES are the ones Dean Douglas Christiansen showed
  // at USC's CERPP 2022 conference ("Equitable Admissions Processes in the Test-Optional Era"): Academic, Personal,
  // School Fit, Overall — quoted secondhand, since the slide PDF is now offline. The 1–4 scales, anchors and decision
  // mapping are OUR reconstruction (Yale/Cornell shape), calibrated to ≈4–5% overall, 2.8% RD, ≈12% ED, ED denying
  // ≈89% of non-admits and a waitlist that fills ≈10% of the class. See research_notes/.../rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Vanderbilt has never published its reader scales. The four rating names follow the categories its dean of admissions has described (academic, personal, school fit, overall); the scales, their anchors and how they map to a decision are our reconstruction from Vanderbilt's own statements and admissions data, not Vanderbilt's guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 4,
        description: "Academic achievement in context: 'high school curriculum, rigor, trend, real or estimated rank, contextually based', plus test scores only if sent. Rigor, class rank and GPA are all 'Very Important' on Vanderbilt's Common Data Set; test scores are 'Important' but optional this cycle, and choosing not to send them 'will not advantage or disadvantage the application' — never mark a file down for having no score; read rank, rigor and grades instead. 1 = rare (top of the pool): top of the class in the most demanding program available AND academic work recognized beyond school (olympiad-level results, research with results), with SAT ≈1560+ / ACT 36 if sent; 2 = clears Vanderbilt's bar: top few percent of the class (or the equivalent where the school doesn't rank), nearly all A's in a demanding program — five academic subjects a year — and, if sent, SAT ≈1510+ / ACT 34+ — typical of admits (over 95% of admits who have a rank are in the top tenth, and the average admit is in the top 4%; 2+ near the top of that range); 3 = below Vanderbilt's typical range: several B's in core subjects, outside the top tenth, less than the most demanding program available, or a submitted SAT ≈1400–1500 / ACT 31–33 — competitive only with strong context, a hook or a clear spike; 4 = readiness in question. The coursework should fit the school applied to (see the school note: Engineering 'highly recommend[s]' calculus, calculus-based physics and chemistry; missing one that the high school offered costs about half a step). Read in context: a student isn't marked down for courses their school doesn't offer. The round never changes this rating." },
      { id: "PERS", label: "Personal", max: 4,
        description: "Vanderbilt's personal rating is a quick summary of involvement and likely contribution to the community: 'community engagement and leadership', character ('Very Important'), extracurricular activities ('Very Important'), talent, work and family responsibilities, read from the activities, honors, essay, short answer and likely letters. Vanderbilt says 100% of recent admits had 'significant honors' or 'major leadership positions', so those are the baseline, not a distinction. 1 = distinctive: national-level achievement or real impact beyond the school, with leadership, and exceptional evidence of character — rare; 2 = sustained involvement with real leadership or impact at school or regional level, or substantial work/family responsibility, and clear, specific evidence of character — typical of admits (2+ for impact beyond the school); 3 = solid participation with few distinctive signals, or character that reads as positive but generic; 4 = little involvement (not a negative if work, family obligations or a long commute take the time — say so) or real concerns." },
      { id: "FIT", label: "School fit", max: 4,
        description: "Vanderbilt's school fit rating: 'how likely the applicant is to make a valuable contribution to their chosen school/program' — the undergraduate school the student applied to (Arts and Science, Engineering, Peabody, Blair or Connected Computing), not Vanderbilt in general. Vanderbilt asks no 'why this school' essay, so read it from the coursework, the activities, the chosen major and what the personal essay and short answer show about how the student would use that school. 1 = an obvious home: the student has already done real work of the kind this school does, at a level that stands out in Vanderbilt's pool, and would plainly add to it — uncommon, and never earned by preparation alone (coursework and activities that match the field are a 2); 2 = a clear, prepared case for the school and major — typical of admits; 3 = generic or thin: little in the file connects to the school or field chosen, or the interests sit more naturally in another Vanderbilt school; 4 = mismatch (e.g. Engineering without the mathematics, Blair without serious training)." },
      { id: "OVR", label: "Overall", max: 4,
        description: "Vanderbilt's overall rating: the applicant's potential impact at Vanderbilt, weighing everything. The dean says admitted and denied applicants now look alike on scores, rank, rigor and activity counts, and that 'the differentiator now in the admissions process is their essay, their short answer'. 1 = a standout admit in any round; 2+ = a strong admit case; 2 = admit-worthy and competitive — the decision turns on the round and on fit; 2- = strong but like many others in this pool; 3+ = a good file that isn't competitive here; 3 = clearly below; 4 = weak." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "Calibrate to Vanderbilt's pool. Its Regular Decision rate (2.8%) is the lowest of any round at the universities we model and its overall rate (≈4–5%) matches Harvard's, Yale's and MIT's; its yield (≈63%) and top-tenth share (≈91% of enrolled students with a rank) are a little lower than theirs, and half its class comes from binding Early Decision at ≈12%. The decision follows OVR, read with FIT and the round. ACAD 3 or worse without a hook or need is a Reject in every round. Regular Decision: Overall 1 or 2+ → Accept. Overall 2 → Accept with FIT 1 or a hook or need; otherwise Waitlist. Overall 2- → Waitlist if FIT is 2 or better (not 2-), otherwise Reject. Overall 3+ or worse → Reject. Early Decision (I or II) adds about half a step: Overall 1, 2+ or 2 → Accept. Overall 2- → Defer with FIT 1; otherwise Reject. Overall 3+ or worse → Reject (Vanderbilt defers very few ED applicants). In Regular Decision a generic application makes Overall 2 a Waitlist and Overall 2- a Reject. Accept still needs more than the absence of weaknesses: strong grades, honors and leadership describe nearly every applicant here, and most of them are denied.",
    decide: (c) => {
      if (c.school === "blair" && !c.portfolioReady) return c.R;
      if (!c.le("ACAD", "2-") && !c.tip) return c.R;
      if (c.le("OVR", "2+")) return c.A;
      if (c.round === "early") return c.le("OVR", "2") ? c.A : c.le("OVR", "2-") && c.one("FIT") ? c.M : c.R;
      if (c.le("OVR", "2")) return (c.one("FIT") || c.tip) && !c.generic ? c.A : c.M;
      return c.le("OVR", "2-") && c.le("FIT", "2") && !c.generic ? c.M : c.R;
    },
  },
  // School notes: admissions.vanderbilt.edu/academics/<school> and the first-year process page (2026–27). Vanderbilt
  // publishes no admit rate, class profile or separate criteria by school, so none is set: every school calibrates to the
  // university's numbers. Consultant per-school rates exist but are unverified (research notes §2).
  undergradSchools: [
    { id: "as", name: "the College of Arts and Science",
      note: "Vanderbilt's largest undergraduate school: 35 departments, more than 100 majors and minors across the humanities, social sciences and natural sciences. Students explore with a pre-major adviser and declare a major in the second year, so the major listed isn't binding; '53% of undergraduates double major'. Vanderbilt's recommended preparation for every school: five academic subjects a year — 4 units of English, 4 of mathematics, 4 of natural science, 2 of a foreign language, 2 of social science/humanities and 4 more academic units — with 'close attention… paid to the rigor of course work presented'.",
      majors: AS_MAJORS,
      supplements: [] },
    { id: "eng", name: "the School of Engineering",
      note: "Engineering 'begins with fundamental concepts of the physical laws that govern the universe', followed by the major, with 'a balanced and flexible liberal arts core'; 62% of its undergraduates do faculty-supervised research. Vanderbilt: 'It is highly recommended that candidates applying to the School of Engineering have taken calculus, calculus-based physics, and chemistry', on top of the university's recommended 4 units each of English, mathematics and natural science. Computer Science and Data Science are not here: from fall 2027 entry they belong to the College of Connected Computing.",
      majors: ENG_MAJORS,
      supplements: [] },
    { id: "peabody", name: "Peabody College of Education and Human Development",
      note: "Peabody's majors are 'in education, child development, cognitive studies, child studies, and human and organizational development', with a 'focus on improving the lives of individuals and enhancing their communities and organizations' — preparation for 'people-oriented careers—education, administration, public policy, business, research, and government'. Education majors spend 'as much time in the classrooms and hallways of Nashville's public schools as they do in seminar rooms' and answer one more question about why they want to teach. Vanderbilt handles Peabody's waitlist separately for Human & Organizational Development and for the education majors. The university's recommended preparation applies (4 units each of English, mathematics and natural science).",
      majors: PEABODY_MAJORS,
      supplements: [
        // First-year process page, verbatim (the framing paragraph, then "Question:"). Vanderbilt states no word limit
        // for it; 250 is OUR choice, matching the "approximately 250 words" of the main short answer.
        { id: "vanderbilt_peabody_educator", kind: "short_essay", maxWords: 250, forMajors: EDUCATION_MAJORS,
          prompt: "Vanderbilt University's Peabody College of Education and Human Development has a rich tradition of excellence in teacher education, preparing students to pursue a research-grounded, practice-intensive program leading to licensure. Students pursuing careers in education spend as much time in the classrooms and hallways of Nashville's public schools as they do in seminar rooms on campus, observing and working in a variety of community and educational settings. What prior experience with and enthusiasm for the field of education will you bring to Vanderbilt? In your response, reflect on why you want to be an educator." },
      ] },
    { id: "blair", name: "the Blair School of Music",
      note: "An undergraduate-only music school of about 250 students (4:1 student-to-faculty ratio) inside the university: 'world-class music training alongside a top 20 academic education'. Blair 'review[s] both your musical and academic background' and looks for 'strong performance in both a challenging academic course load and in their music courses and activities' — 'high-level musicians who have a strong academic background'. Every applicant also files the Blair application (one artistic recommendation, a music resume, a full repertoire list and a prescreening video); Blair faculty review the prescreening, and only those who pass are invited to a live audition on campus (Composition: a portfolio of three scores and a faculty interview). Applicants audition by instrument, voice, composition or jazz and choose their specific major (performance, composition, jazz studies, integrated studies, musical arts, teacher education) after they're admitted, so no major is asked here. Students keep one studio teacher for four years, so openings in each studio matter.",
      recommenderNote: "Blair also requires one artistic recommendation (a second is optional) from someone who can evaluate your musical ability, such as a private instructor or an ensemble director; list them under Recommendations as well.",
      decisionGuide:
        "Blair's faculty prescreening and live audition decide whether a file is musically admissible, and neither can be heard here: only the student's description of their training, repertoire and results is available. Give the decision the academic and personal read supports IF the audition goes as the description suggests, and say in the caveats that it is conditional on the audition and on room in that studio. No Accept unless the description shows serious, sustained training at the level a selective music school expects (years of private study, advanced solo repertoire for the instrument, competitive ensembles, festivals or competition results); without that, Reject whatever the academic strength. The academic bar still applies: a strong audition doesn't rescue ACAD 3 or worse without context.",
      portfolios: [
        { label: "Blair prescreening and audition",
          note: "Every Blair applicant submits a prescreening video of set repertoire for their instrument, voice, composition or jazz, a music resume, a repertoire list of everything studied in high school and an artistic recommendation; Blair faculty review it, and applicants who pass are invited to a live audition on campus (ED I: Dec 5; ED II: Jan 30; RD: Jan 30, Feb 13 or Feb 27), which is what the music decision rests on.",
          describe: "Your instrument or voice and years of private study, your teacher(s), the repertoire on your prescreening video and for the audition, ensembles and chairs, festivals, competitions and results" },
      ],
      supplements: [
        { id: "vanderbilt_blair_area", kind: "short_answer", maxWords: 10, options: BLAIR_AREAS,
          prompt: "Blair applicants prescreen and audition in one area, whatever major they choose later. Area you're auditioning in" },
      ] },
    { id: "ccc", name: "the College of Connected Computing",
      note: "Vanderbilt's newest college ('first new college in 40 years'), which 'unites computer science, data science and scientific computing under one roof'; fall 2027 is its first first-year class, so there is no admissions history for it. It offers Computer Science (B.S.: 'a rigorous foundation in computing theory and software development'; B.A.: 'flexible open electives' that 'blend technical expertise with… intellectual breadth'), Data Science (B.S.) and AI Design and Practice (B.A.). Vanderbilt has published no separate coursework expectation for it: the university's recommended preparation applies (4 units each of English, mathematics and natural science), and its Computer Science degrees require two semesters of college calculus, so we read readiness here as strong mathematics through the highest level the high school offers (our reading, not a stated requirement).",
      majors: CCC_MAJORS,
      supplements: [] },
  ],
  // Vanderbilt's own words: first-year process page (review, coursework), the scholarships FAQ (review without
  // scores), the prompts page (motto) and the dean in the Hustler (Feb 2026).
  institutionalValues: [
    "A holistic review that 'primarily includes review of applicants' academic achievement, community engagement and leadership, personal essay, short answer, and letters of recommendation'",
    "Academic achievement in a rigorous program: 'five academic subjects each year for four years', and 'close attention will be paid to the rigor of course work presented'; class rank, GPA and rigor are all 'Very Important'",
    "Community engagement and leadership: 'the most highly qualified class who bring a wide array of talent and perspectives to campus, and who will foster a welcoming and highly engaged Vanderbilt community'",
    "Crescere aude, 'dare to grow': how a student's identity, culture or background has shaped their growth, and what they will contribute to the campus community",
    "The writing decides between similar files: when scores, rank, rigor and activity counts look alike, 'the differentiator now in the admissions process is their essay, their short answer'",
    "The student's own voice: 'they should always use their own voice and write about their own life experiences' (AI 'should never be used to replace independent thinking')",
    "You apply to ONE undergraduate school (Arts and Science, Engineering, Peabody, Blair or Connected Computing), and fit is read as the contribution you'd make to that school; balance across fields is a hallmark (44% of students double major)",
    "A context-aware read: test scores are optional and 'will not advantage or disadvantage' the file; without them 'the transcript, relative position in class, rigor of coursework, grade trend over time, and teacher recommendations' carry more",
  ],
  weightingNote:
    "At Vanderbilt nearly every applicant has the grades, honors and leadership (the dean says admitted and denied files look alike on those), so what separates files is the personal essay and the one short answer — growth, voice and what the student would contribute — together with how the activities and coursework fit the school they applied to.",
  // No question asks about Vanderbilt (the FIT rating says so too), so the fit reader never looks for a "why us".
  noWhyUsEssay: true,
  personalStatementMaxWords: 650,
  supplements: [
    // admissions.vanderbilt.edu/apply/personal-essay-and-short-answer-prompts (Oct 2026), verbatim; "approximately 250 words".
    { id: "vanderbilt_short_answer", kind: "short_essay", maxWords: 250,
      prompt: "Vanderbilt University's motto, Crescere aude, is Latin for \"dare to grow.\" In your response, reflect on how one or more aspects of your identity, culture, or background has played a role in your personal growth, and how it will contribute to our campus community as you dare to grow at Vanderbilt. (Approximately 250 words.)" },
  ],
  sources: [
    "https://www.vanderbilt.edu/dsa/common-data-set/", // CDS index (xlsx files)
    "https://cdn.vanderbilt.edu/vu-wpfsx/wp-content/uploads/sites/70/2026/07/CDS_2025-2026.xlsx", // C1, C2, C7, C9–C12, C21
    "https://admissions.vanderbilt.edu/profile/", // At a Glance: Fall 2025 counts, five schools, CCC from fall 2027
    "https://admissions.vanderbilt.edu/apply/", // rounds, deadlines, binding rules
    "https://admissions.vanderbilt.edu/apply/first-year-process/", // requirements, Peabody prompt, FAQ (deferral, legacy, interest, interviews, coursework)
    "https://admissions.vanderbilt.edu/apply/personal-essay-and-short-answer-prompts/",
    "https://admissions.vanderbilt.edu/apply/testing-policies/",
    "https://admissions.vanderbilt.edu/academics/college-of-arts-and-science/",
    "https://admissions.vanderbilt.edu/academics/school-of-engineering/",
    "https://admissions.vanderbilt.edu/academics/peabody-college/",
    "https://admissions.vanderbilt.edu/academics/blair-school-of-music/",
    "https://blair.vanderbilt.edu/admissions/", // Blair application, prescreening and audition dates
    "https://blair.vanderbilt.edu/admissions/prescreening-auditions/", // repertoire by area
    "https://www.interlochen.org/stories/admission-tips-vanderbilt-blair-school-music", // Blair admissions: musical and academic review
    "https://news.vanderbilt.edu/2015/07/31/blairs-audition-weekend-helps-applicants-find-the-right-fit", // 600+ applicants, ~190 auditions (dated)
    "https://computing.vanderbilt.edu/undergraduate-programs/", // CCC majors
    "https://registrar.vanderbilt.edu/intra-university-transfers/", // transfer between schools; CS degrees by class year
    "https://www.vanderbilt.edu/catalogs/kuali/undergraduate-26-27", // majors by school
    "https://www.vanderbilt.edu/scholarships/faq/", // merit scholarships (not modelled); review without test scores
    "https://vanderbilthustler.com/2026/03/30/record-low-2-8-of-applicants-admitted-to-class-of-2030-regular-decision/",
    "https://vanderbilthustler.com/2026/02/17/early-decision-acceptance-rate-down-to-11-9-for-class-of-2030/",
    "https://vanderbilthustler.com/2025/04/11/record-low-4-7-of-applicants-admitted-to-class-of-2029-regular-decision-acceptance-rate-down-to-3-3/", // "We defer very little"
    "https://vanderbilthustler.com/2025/03/02/early-decision-acceptance-rate-drops-to-13-2-for-class-of-2029/", // ED "simply not the case"
    "https://vanderbilthustler.com/2023/02/20/vanderbilt-admits-15-7-of-early-decision-applicants-record-low/", // 500+ deferred; "the same student"
    "https://vanderbilthustler.com/2022/03/20/10-3-of-early-decision-ii-applicants-accepted-to-class-of-2026/", // the only ED I / ED II split
    "https://cerpp.usc.edu/wp-content/uploads/2022/10/Session-2-CERPP-Conference-2022-Slides.pdf", // dean's rating categories (offline since; quoted secondhand)
  ],
};
