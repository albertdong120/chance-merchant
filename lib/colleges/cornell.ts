import type { CollegeConfig } from "./index";

// Majors by college: Cornell's first-year majors list (admissions.cornell.edu/academics/majors, filtered by
// college and "First-Year Students", Oct 2026). Verify each cycle. Dyson (Applied Economics and Management),
// Nolan (Hotel Administration) and ILR (Industrial and Labor Relations) each have one major, so they don't ask.
// Bowers CIS isn't an admitting college: Computer Science is reached through A&S or Engineering.
const AS_MAJORS = [
  "Undecided",
  "Africana Studies", "American Studies", "Anthropology", "Archaeology", "Asian Studies", "Astronomy",
  "Biological Sciences", "Biology & Society", "Chemistry", "China and Asia-Pacific Studies", "Classics",
  "Cognitive Science", "College Scholar", "Comparative Literature", "Computer Science", "Earth and Climate Sciences",
  "Economics", "English", "Environment & Sustainability", "Feminist, Gender, and Sexuality Studies", "French",
  "German Studies", "Government", "History", "History of Art", "Information Science", "Italian", "Jewish Studies",
  "Latina/o Studies", "Linguistics", "Mathematics", "Music", "Near Eastern Studies", "Performing and Media Arts",
  "Philosophy", "Physics", "Psychology", "Public Policy", "Religious Studies", "Science, Technology, and Society",
  "Sociology", "Spanish", "Statistical Science",
];
const ENG_MAJORS = [
  "Undecided",
  "Biological Engineering", "Biomedical Engineering", "Chemical Engineering", "Civil Engineering", "Computer Science",
  "Earth and Climate Sciences", "Electrical and Computer Engineering", "Engineering Physics", "Environmental Engineering",
  "Independent Major", "Information Science, Systems, and Technology", "Materials Science and Engineering",
  "Mechanical Engineering", "Operations Research and Engineering",
];
// CALS applicants "apply directly to one of our 20+ majors", so there's no Undecided.
const CALS_MAJORS = [
  "Agricultural Sciences", "Animal Science", "Atmospheric Science", "Biological Engineering", "Biological Sciences",
  "Communication", "Earth and Climate Sciences", "Entomology", "Environment & Sustainability", "Environmental Engineering",
  "Food Science", "Global and Public Health Sciences", "Global Development", "Information Science", "Landscape Architecture",
  "Nutritional Sciences", "Plant Sciences", "Statistics and Biometry",
];
const AAP_MAJORS = ["Architecture", "Fine Arts", "Urban and Regional Studies"];
const CHE_MAJORS = [
  "Design and Environmental Analysis", "Fashion Design", "Fashion Design Management", "Fiber Science",
  "Global and Public Health Sciences", "Human Biology, Health, and Society", "Human Development", "Nutritional Sciences",
];
const BROOKS_MAJORS = ["Health Care Policy", "Public Policy"];

// Shared by Dyson and Nolan: the SC Johnson College prompt asks the student to address the school they chose.
const SCJ_PROMPT = {
  id: "cornell_scj", kind: "short_essay" as const, maxWords: 650,
  prompt: "What kind of business student are you? Using your personal, academic, or volunteer/work experiences, describe the topics or issues that you care about and why they are important to you. Your response should convey how your interests align with the school to which you are applying within the Cornell SC Johnson College of Business (the Dyson School or the Nolan School).",
};

// Per-college selectivity tiers, from the Factbook's Fall 2025 rates (see research_notes/Cornell admissions reader
// model/rating_model.md). Cornell's colleges run their own selection, so the decision is calibrated to the college.
const TIER_MOST =
  "In both rounds Overall 2 is Accept only with FIT 1 AND something that sets the file apart for this college (or a hook or need); otherwise Waitlist (Defer in Early Decision). Overall 2- is Waitlist (Defer in Early Decision) with FIT 2 or better, otherwise Reject. Everything else in the guide applies unchanged.";
const TIER_BASE = "The guide applies as written.";
// which colleges each tier covers, for readerRubric.decide; the tier texts above say the same in words
const TIER_MOST_IDS = ["eng", "dyson"];
const TIER_FIT_IDS = ["cals", "ilr", "nolan"];
const TIER_FIT =
  "This pool is self-selected around the college's specific fields, so the ACADEMIC bar does not drop (with ACAD 3 or worse the Accepts below need a hook or need), but a clear, informed fit carries more weight. In both rounds: Overall 2 → Accept, and Overall 2- → Accept with FIT 1 (a specific, prepared case for this college and the chosen major), otherwise Waitlist (Defer in Early Decision). In Regular Decision a generic application makes Overall 2 a Waitlist and Overall 2- a Reject.";

export const CORNELL: CollegeConfig = {
  id: "cornell",
  name: "Cornell University",
  location: "Ithaca, NY",
  // Class of 2030 (Fall 2026) from the Cornell University Factbook's "Profile, Fall first-year" (updated
  // Sept 1, 2026): 6,040 acceptances of 65,514 applicants (9.2%); ED 1,653 of 7,919 (20.9%); RD 4,387 of
  // 57,595 (7.6%); 3,681 expected to enroll, 1,608 of them from ED. Class of 2029 (CDS 2025–26 C1): 6,077 of
  // 72,523 (8.4%). The Factbook doesn't yet break Fall 2026 out by college, so the per-college rates below
  // are Fall 2025. The Chronicle announced 5,776 admits in March (before the waitlist), so use the Factbook.
  admitRate: 0.092,
  admitRateNote:
    "Class of 2030: 6,040 admits from 65,514 applicants (≈9.2%; Early Decision 1,653 of 7,919, ≈20.9%; Regular Decision 4,387 of 57,595, ≈7.6%). Class of 2029: 6,077 of 72,523 (≈8.4%). About twice the rate at Harvard, Stanford, Yale and MIT, and it varies about fourfold by college (Fall 2025: Dyson ≈5.4% to the Nolan Hotel School ≈22.3%).",
  earlyRoundName: "Early Decision",
  earlyAdmitRate: 0.209,
  // University-wide; a college with its own admit rate scales both shares (outcomeShare). RD: Class of 2030
  // (4,387 of 57,595); waitlist 9,720 offered of ≈72,500 applicants (Fall 2025). ED: 1,653 of 7,919 admitted; the
  // deferred share is from the Class of 2023 split (≈69% of non-admits denied), hence estimated.
  outcomeShares: { regular: { admit: 0.076, middle: 0.13 }, early: { admit: 0.209, middle: 0.245, estimated: true } },
  roundPolicy: {
    early:
      "Cornell's Early Decision is binding: an admitted student must withdraw every other application. Unlike the non-binding early rounds at Harvard, Stanford, MIT and Yale, binding ED is a real plus at Cornell. ED admitted ≈20.9% (Class of 2030: 1,653 of 7,919) against ≈7.6% in Regular Decision, and filled ≈44% of the entering class; ED rates were 17.6–21.4% in every year from Fall 2021 to Fall 2026. Much of that gap is hooks, though: recruited athletes apply ED, and Cornell has told legacies to apply ED (legacies were ≈22% of ED admits for the Class of 2023). So for an unhooked file treat ED as about half a rating step at the margin: a file that would be on the edge in Regular Decision (a Waitlist there) can be admitted in ED; ED never lifts a file that isn't competitive at the chosen college. Cornell rejects most of the ED applicants it doesn't admit (last published, Class of 2023: ≈24% of ED applicants deferred and ≈53% denied, i.e. ≈69% of non-admits denied). Reject is the normal outcome for any file that isn't competitive; use Defer only for a competitive file that is still undecided — where senior grades or the full pool would settle it — not as a soft reject. An ED denial is final (not reconsidered in Regular Decision); a deferred applicant is reviewed in Regular Decision and released from the binding commitment.",
    regular:
      "Regular Decision is Cornell's main round for the ≈56% of the class not filled in ED: ≈7.6% admitted (Class of 2030: 4,387 of 57,595), with deferred ED applicants reconsidered alongside. Applying RD is neither a plus nor a minus; it's the baseline the ED plus is measured against. Cornell keeps a large waitlist and admits few from it (Fall 2021–2025: 24 to 362 admitted a year from 5,500–6,600 accepting a place; Fall 2025: 9,720 offered, 6,598 accepted, 254 admitted): Waitlist is for admit-worthy files that lost out on room, not a soft reject.",
  },
  // CDS 2025–26 C9 (Fall 2025): SAT 1490/1530/1550, ACT 33/34/35, but only 43% sent the SAT and 13% the ACT:
  // Fall 2025 was test-optional at A&S, Engineering, Human Ecology, Brooks and ILR and score-free at CALS, AAP and
  // SC Johnson, so these are mostly strong scorers at five colleges. Fall 2026 (Class of 2030) is the first
  // test-required class; its ranges aren't published yet. Cornell doesn't publish ranges by college.
  sat: { p25: 1490, p50: 1530, p75: 1550 },
  act: { p25: 33, p50: 34, p75: 35 },
  testPolicy:
    "SAT or ACT required (reinstated from Fall 2026 entry after Cornell's Task Force on Standardized Testing found that scores, 'reviewed in context', help create 'a more complete picture'); SAT section superscore and ACT superscore; self-reporting allowed. No minimum score, and test scores are only 'Considered' on Cornell's Common Data Set (rigor is 'Very Important').",
  testRequired: true,
  // Cornell asks for majors per college (see undergradSchools / majorsFor); this top-level list is A&S's.
  majorChoices: 2,
  majors: AS_MAJORS,
  // admissions.cornell.edu/how-to-apply/first-year-applicants
  requiredRecommenders: { counselor: 1, teacher: 2 },
  recommenderNote:
    "Cornell requires a counselor recommendation and two teacher recommendations that highlight your academic strengths and contributions in the classroom. You won't be disadvantaged if your counselor's caseload didn't allow a personal relationship.",
  // Optional music supplement for "exceptional musical talent", reviewed by the Department of Music; music only,
  // and considered by CALS, AAP, A&S, Engineering, Human Ecology and SC Johnson, so ILR and Brooks turn it off
  // (faq.enrollment.cornell.edu article 345; our reading of the two colleges missing from that list). Portfolios
  // Cornell requires for some majors (architecture, art, landscape architecture, design) are on the colleges.
  acceptsArtsPortfolio: true,
  artsPortfolioKinds: ["music"],
  hookLabels: { legacy: "Legacy at Cornell (parent or grandparent attended)" },
  hookPolicy:
    "Recruited athletes (Ivy League, Division I) are a strong hook. Legacy is 'Considered' on Cornell's Common Data Set: a moderate plus, not decisive for an otherwise uncompetitive file, and mostly in Early Decision (Cornell told legacies in 2018 that they 'should apply early decision', and legacies were ≈22% of ED admits then; whether that still holds is unconfirmed). Children of Cornell faculty/staff are a moderate plus. First-gen/low-income changes how every achievement should be read (first generation is 'Considered'; 12.8% of the Class of 2030 are first-gen). State residency is 'Considered': New York residents were admitted at ≈13.3% vs ≈9.0% for other U.S. applicants (Fall 2025), but Cornell doesn't say how residency is used and part of that gap is that New Yorkers apply more to the higher-rate contract colleges. So treat New York residency only as a tie-breaker at the margin, and only at the state-supported contract colleges (Agriculture and Life Sciences, Human Ecology, ILR, Dyson, Brooks); it means nothing at the endowed colleges. Demonstrated interest is 'Not Considered': nothing in the file should be read as interest or its absence, except that binding ED is a commitment. Sibling attendance is noted but not weighted. Cornell holds no evaluative interviews except the B.Arch video interview, so nothing is missing there.",
  // No Cornell rubric has been published or leaked. These scales are OUR reconstruction from what Cornell's
  // colleges say they look for (academic preparation, personal attributes, involvement, "your reasons for
  // choosing" the college) and the CDS C7 weights, in Yale's reconstructed shape plus FIT, because each
  // college runs its own selection (Presidential Task Force report). Calibrated to ≈9.2% overall, ≈7.6% RD,
  // ≈21% ED, ED rejecting most non-admits, few waitlist admits, and the per-college rates. See
  // research_notes/Cornell admissions reader model/rating_model.md.
  readerRubric: {
    modifiers: "plus-stronger",
    note: "Cornell has never published its reader ratings. These scales, and how they map to a decision at each college, are our reconstruction from what Cornell's colleges say they look for and Cornell's own admissions data, not Cornell's guidelines.",
    ratings: [
      { id: "ACAD", label: "Academic", max: 4,
        description: "Readiness for the chosen college's academic work. Rigor is 'Very Important' on Cornell's Common Data Set, GPA and class rank 'Important', test scores only 'Considered'. Cornell asks: 'Have you challenged yourself in the curriculum and opportunities available to you? ... Has your coursework prepared you for your academic interests at Cornell?' 1 = rare (top of the pool): top grades in the most demanding program AND academic work recognized beyond school (olympiad-level results, research with results), SAT ≈1550+ / ACT 35+; 2 = clears Cornell's bar: near-top grades in a demanding program and SAT ≈1490+ / ACT 33+ — typical of admits (2+ near the top of that range); 3 = below Cornell's typical range: some B's in core subjects, less than the most demanding program available, or SAT ≈1400–1480 / ACT 31–32 — competitive only with strong context, a hook or a clear spike; 4 = readiness in question. The coursework must meet what the chosen college REQUIRES (see the college note: e.g. Engineering calculus, physics and chemistry; Dyson calculus if offered, chemistry and biology; Human Ecology four years of science); missing a required course the school offered costs about half a step. Read in context: Cornell reads each school's profile, and a student isn't marked down for courses their school doesn't offer." },
      { id: "EC", label: "Involvement", max: 4,
        description: "Activities, work, family responsibilities and research: what the student did outside class and 'what impact have they had on the people or communities around you?' Extracurriculars and talent are 'Very Important' at Cornell, and Cornell says 'there is no right or wrong activity'. 1 = distinctive: national-level achievement or real impact beyond the school, with leadership — rare; 2 = sustained involvement with leadership or impact at school or regional level, or substantial work/family responsibility — typical of admits (2+ for clear impact beyond the school); 3 = solid participation with few distinctive signals; 4 = little involvement (not a negative if work, family obligations or a long commute take the time — say so)." },
      { id: "PERS", label: "Personal", max: 4,
        description: "Character and personal qualities, 'Very Important' on Cornell's Common Data Set. Cornell names 'intellectual curiosity, open-mindedness, persistence, initiative, collaboration, leadership' and 'community mindedness'. 1 = exceptional, specific evidence across essays, activities and likely letters; 2 = clear, specific evidence of several of these — typical of admits; 3 = positive but generic or thin; 4 = real concerns. Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "FIT", label: "College fit", max: 4, fromEssays: true,
        description: "Fit with the college the student applied to, not with Cornell in general. Every Cornell college asks for 'your reasons for choosing' it, runs its own selection, and (since 2026–27) has the only Cornell essay. 1 = the college is an obvious, specific home: what the student has already done and the college's own essay both point to its mission and the chosen major, and the essay ties what the college offers to that work instead of listing it — uncommon, and never earned by preparation alone (matching coursework is a 2); 2 = a clear, informed case for the college and major — typical of admits; 3 = generic or prestige-driven: the answers could be sent to any college, or the interests sit more naturally in another Cornell college; 4 = mismatch with the college's mission. Without essays, rate from the chosen major and activities on the no-essay assumption (essays typical of the pool: neutral)." },
      { id: "OVR", label: "Overall", max: 4,
        description: "The reader's overall recommendation for the chosen college, against that college's pool, not Harvard's or Stanford's. 1 = a standout admit at any Cornell college; 2+ = a strong admit case; 2 = admit-worthy and competitive — the decision turns on FIT and the college; 2- = strong but like many others; 3+ = a good file that isn't competitive here; 3 = clearly below; 4 = weak." },
    ],
    decisions: { early: ["Accept", "Defer", "Reject"], regular: ["Accept", "Waitlist", "Reject"] },
    decisionGuide:
      "Calibrate to Cornell's pool: Cornell admits ≈9% overall (≈7.6% in Regular Decision, ≈21% in Early Decision) — about twice the rate at Harvard, Stanford, Yale and MIT — from a pool with a lower share in the top tenth of the class (84% of enrolled students who reported a rank vs 97% at Stanford, Yale and MIT) and lower yield (≈63% vs 68–86%). Rate files against Cornell's pool: a strong, unhooked file that would be waitlisted or denied at Stanford or Harvard is often an admit here, especially with a well-argued fit. The decision follows OVR, read with FIT, at the chosen college; 'FIT 2 or better' never includes 2-. Regular Decision: Overall 1 or 2+ → Accept. Overall 2 → Accept when FIT is 2 or better; otherwise Waitlist. Overall 2- → Waitlist if FIT is 2 or better, otherwise Reject. Overall 3+ or worse → Reject. Early Decision adds about half a step: Overall 2 → Accept; Overall 2- → Accept with FIT 1, Defer with FIT 2 or 2+, otherwise Reject; anything 3+ or worse → Reject (Cornell denies most ED non-admits). In Regular Decision a generic application makes Overall 2 a Waitlist and Overall 2- a Reject. Accept still needs more than the absence of weaknesses: most applicants to every college are denied.",
    decide: (c) => {
      const [fit1, fit2] = [c.one("FIT"), c.le("FIT", "2")];
      if (c.le("OVR", "2+")) return c.A;
      if (!c.le("OVR", "2-")) return c.R;
      const two = c.le("OVR", "2");
      if (TIER_MOST_IDS.includes(c.school)) return two ? (fit1 && (c.distinct || c.tip) && !c.generic ? c.A : c.M) : fit2 && !c.generic ? c.M : c.R;
      if (TIER_FIT_IDS.includes(c.school)) {
        const ok = (c.le("ACAD", "2-") || c.tip) && !c.generic;
        if (two) return ok ? c.A : c.M;
        return ok && (fit1 || (c.school === "nolan" && fit2)) ? c.A : c.generic ? c.R : c.M;
      }
      if (two) return c.round === "early" || (fit2 && !c.generic) ? c.A : c.M;
      if (!fit2) return c.R;
      return c.round === "early" ? (fit1 ? c.A : c.M) : c.generic ? c.R : c.M;
    },
  },
  // College pages: admissions.cornell.edu/first-year-<college>-applicants (2026–27), verbatim. Rates: Cornell
  // Factbook trend dashboard (AdmissionsPublic, College filter), Fall 2025; Brooks is derived (total minus the
  // other eight). Cornell stopped asking a university-wide essay for Fall 2027 applicants (Cornell Daily Sun,
  // Aug 2026), so each college's prompts are the only supplements. "Contract" colleges are state-supported
  // (Factbook "Contract Sector"); the others are "Endowed".
  undergradSchools: [
    { id: "as", name: "the College of Arts and Sciences",
      admitRate: 0.079, admitRateNote: "Fall 2025: 2,294 of 29,003; 5.4–9.9% over 2019–2025",
      decisionGuide: TIER_BASE,
      note: "Endowed. Cornell's largest college: 40+ majors across the humanities, sciences and social sciences; applicants select up to two areas of interest and declare at the end of sophomore year. Required: 4 units of English, 3 of mathematics (including pre-calculus; more advanced math recommended), 3 of science (more advanced science recommended), 3 of one foreign language (or through level 3). A&S looks for academic preparation, 'intellectual curiosity, open-mindedness, persistence, initiative, collaboration, leadership', community-mindedness and engagement, and 'why is our liberal arts and sciences education a good fit for your academic interests?'",
      majors: AS_MAJORS, majorChoices: 2,
      supplements: [
        { id: "cornell_as", kind: "short_essay", maxWords: 650, prompt: "At the College of Arts and Sciences, your education is yours to shape. Describe an intellectual passion, question, or idea that has captured your attention—whether it emerges from your studies or extends beyond your coursework. What specific aspects of our liberal arts curriculum would you draw on to explore and connect your varied interests?" },
      ] },
    { id: "eng", name: "the Duffield College of Engineering",
      admitRate: 0.066, admitRateNote: "Fall 2025: 1,341 of 20,257; 6.1–10.5% over 2019–2025",
      decisionGuide: `Duffield Engineering is one of Cornell's two most selective colleges (≈6.6%). ${TIER_MOST}`,
      note: "Endowed. Students begin a common engineering curriculum and affiliate with a major in the second year, so the intended major isn't binding. Required: 4 units of mathematics including calculus, 1 of physics, 1 of chemistry (computer science and biology recommended). Engineering looks for 'intellectual potential' (how you approach complex questions), character ('integrity, open-mindedness, initiative, empathy, curiosity, communication, collaboration'), involvement ('there is no right or wrong activity'), and your reasons for choosing Cornell and Duffield Engineering.",
      majors: ENG_MAJORS,
      recommenderNote: "Duffield Engineering: one of the two teacher letters must come from a math, science or computer science teacher (an international or ESL student's second letter should come from a teacher who can address English proficiency).",
      supplements: [
        { id: "cornell_eng_why_eng", kind: "short_essay", maxWords: 200, prompt: "Fundamentally, engineering is the application of math, science, and technology to solve complex problems. Why do you want to study engineering?" },
        { id: "cornell_eng_why_duffield", kind: "short_essay", maxWords: 200, prompt: "Why do you think you would love to study at Duffield Engineering?" },
        { id: "cornell_eng_joy", kind: "short_essay", maxWords: 100, prompt: "What brings you joy?" },
        { id: "cornell_eng_contribute", kind: "short_essay", maxWords: 100, prompt: "What do you believe you will contribute to the Duffield Engineering community beyond what you've already detailed in your application? What unique voice will you bring?" },
        { id: "cornell_eng_activity", kind: "short_essay", maxWords: 100, prompt: "What is one activity, club, team, organization, work/volunteer experience or family responsibility that is especially meaningful to you? Please briefly tell us about its significance for you." },
        { id: "cornell_eng_award", kind: "short_essay", maxWords: 100, prompt: "What is one award you have received or achievement you have attained that has meant the most to you? Please briefly describe its importance to you." },
      ] },
    { id: "cals", name: "the College of Agriculture and Life Sciences (CALS)",
      admitRate: 0.121, admitRateNote: "Fall 2025: 965 of 7,974; 11.4–14.8% over 2019–2025",
      decisionGuide: `CALS admits ≈12%. ${TIER_FIT}`,
      note: "Contract (state-supported). Applicants apply directly to one major and start in it. 'Purpose-driven science'. Recommended: 4 units of English, 4 of mathematics (pre-calculus required; calculus required for Atmospheric Science, Biological Engineering, Biological Sciences, Earth & Climate Sciences, Environmental Engineering, Food Science, Global & Public Health Sciences, Information Science, Nutritional Sciences, Statistics & Biometry), 3 of science with biology and chemistry required (physics strongly recommended, and required for Atmospheric Science, Biological Engineering, Earth & Climate Sciences, Environmental Engineering). CALS looks for academic potential and readiness for the chosen major, character, involvement, and reasons for choosing CALS; it 'always seeks to understand how a student demonstrates readiness—even if their academic program doesn't align exactly with our stated requirements'. CALS may offer some non-admitted applicants a non-guaranteed Transfer Option.",
      majors: CALS_MAJORS,
      recommenderNote: "CALS has no subject preference for teacher letters.",
      portfolios: [
        { majors: ["Landscape Architecture"], label: "Landscape Architecture portfolio",
          note: "CALS requires a portfolio from every Landscape Architecture applicant (due Nov 1 for ED, Jan 2 for RD; late portfolios aren't accepted and the application isn't considered without one)." },
      ],
      // Cornell's CALS page (Oct 2026) gives two 350-word prompts; a consultant guide says one 500-word prompt.
      supplements: [
        { id: "cornell_cals_major", kind: "short_essay", maxWords: 350, prompt: "What interests you about the major you selected? Tell us about experiences (both in and outside of the classroom), questions, and goals that influenced your choice." },
        { id: "cornell_cals_why", kind: "short_essay", maxWords: 350, prompt: "What draws you to Cornell's College of Agriculture and Life Sciences (CALS)? Reflect on the learning, community, or impact opportunities that matter most to you, and share how they align with Cornell CALS (as you understand it currently)." },
      ] },
    { id: "aap", name: "the College of Architecture, Art, and Planning (AAP)",
      admitRate: 0.104, admitRateNote: "Fall 2025: 224 of 2,146; 8.1–12.4% over 2019–2025",
      decisionGuide: `AAP admits ≈10%. ${TIER_BASE} For Architecture and Fine Arts the portfolio is a gate: no Accept unless the portfolio description shows real creative ability and commitment to the field.`,
      note: "Endowed. Three majors: Architecture (a 5-year professional B.Arch), Fine Arts (BFA) and Urban and Regional Studies (BS). Required: 4 units of English, 3 of mathematics (Architecture: 4, with calculus recommended), 3 of science (physics recommended for Architecture); 3 of a foreign language recommended. AAP 'strongly consider[s] applicants with a rigorous high school curriculum and an outstanding record of academic achievement, as well as those who have participated in activities related to their major of choice.' Architecture wants 'evidence of creative ability and commitment to the field of architecture' (expressive designers, creative thinkers, rigorous makers…); Fine Arts looks for form, content, rigor, drive, empathy and passion; URS for 'a high level of enthusiasm and curiosity about the study of urban and regional issues'.",
      majors: AAP_MAJORS,
      portfolios: [
        { majors: ["Architecture"], label: "Architecture portfolio and video interview",
          note: "B.Arch applicants must submit a portfolio and a video interview through SlideRoom (due Nov 1 for ED, Jan 2 for RD); faculty use them to assess creative ability and commitment to architecture, and the application isn't considered without them." },
        { majors: ["Fine Arts"], label: "Fine Arts portfolio",
          note: "BFA applicants must submit a portfolio and their artist statement through SlideRoom (due Nov 1 for ED, Jan 2 for RD); faculty assess the work's form, content, rigor and voice, and the application isn't considered without it." },
      ],
      supplements: [
        { id: "cornell_aap_arch", kind: "short_essay", maxWords: 650, forMajors: ["Architecture"], prompt: "Describe how your interests connect to architecture. Include an example of a creative project, design experience, or personal passion that sparked your interest in pursuing a 5-year professional degree in architecture. Reflect on how this experience shaped your understanding of the field and your motivation to study architecture." },
        { id: "cornell_aap_art", kind: "short_essay", maxWords: 650, forMajors: ["Fine Arts"], prompt: "Submit an artist statement describing your creative interests and practice. Address how your work reflects your artistic voice, influences, and process, and how studying art at Cornell AAP would support and expand your practice." },
        { id: "cornell_aap_urs", kind: "short_essay", maxWords: 650, forMajors: ["Urban and Regional Studies"], prompt: "Describe your interest in urban and regional studies. Discuss experiences, ideas, or issues that have shaped your interest in cities, communities, and regional systems, and explain how URS at Cornell aligns with your academic and career goals." },
      ] },
    { id: "che", name: "the College of Human Ecology",
      admitRate: 0.096, admitRateNote: "Fall 2025: 305 of 3,173; down from 17.0% in 2021",
      decisionGuide: `Human Ecology admits ≈9.6% (falling from ≈17% in 2021 to ≈11–12% in 2023–24). ${TIER_BASE} For Design and Environmental Analysis, Fashion Design and Fashion Design Management the design supplement is a gate.`,
      note: "Contract (state-supported). Studies people and their environments: nutrition and health, design and technology, development, behavioral and social sciences. Required: at least 16 units including 4 of English, 4 of mathematics (calculus strongly recommended), 4 of science (biology, plus chemistry and/or physics; chemistry required for Human Biology, Health, and Society, Global and Public Health Sciences, Nutritional Sciences and pre-health interests; AP/IB science where available) — 'depth in core math and science courses throughout the high school career regardless of your choice of major'. Competitive candidates show 'a strong, clearly articulated connection to the college mission', active engagement that tests their academic and career interests (service, paid work, internships, shadowing), and 'an outwardly focused and observant perspective'.",
      majors: CHE_MAJORS,
      portfolios: [
        { majors: ["Design and Environmental Analysis", "Fashion Design", "Fashion Design Management"], label: "Design supplement",
          note: "Human Ecology requires a design supplement through SlideRoom from Design + Environmental Analysis, Fashion Design and Fashion Design Management applicants (due Nov 1 for ED, Jan 2 for RD); the application isn't considered without it." },
      ],
      // Cornell's page (Oct 2026) says 550 words; a consultant guide says 600. The page's closing pointer to its
      // "essay application tips" is left out.
      supplements: [
        { id: "cornell_che", kind: "short_essay", maxWords: 550, prompt: "The College of Human Ecology prepares students to respond to human needs through an education organized around the interconnected issues that profoundly affect individuals, communities, and the institutions that shape our lives. Think about an extracurricular/community engagement/work experience that most closely connects you to the CHE mission and your intended choice of major. Tell us what that experience taught you about your broader community and its needs, and the impact you can make. How will your intended CHE major help you make that impact?" },
      ] },
    { id: "ilr", name: "the School of Industrial and Labor Relations (ILR)",
      acceptsArtsPortfolio: false,
      admitRate: 0.157, admitRateNote: "Fall 2025: 217 of 1,384; 15.7–20.4% over 2019–2025",
      decisionGuide: `ILR admits ≈16%. ${TIER_FIT}`,
      note: "Contract (state-supported). One major for everyone (Industrial and Labor Relations): people and policies in the workplace — organizational psychology, economics, labor history, statistics, management and law — preparing for law, business, government and non-profit work. Required: at least 16 units including 4 of English and 4 of mathematics; 'successful applicants to ILR have a strong record in courses related to the field, including social studies, history, English, government, economics, and psychology.' ILR says 'there is no activity or club that matters more than others… What matters most is how your experiences have helped you understand the importance of ILR topics.'",
      supplements: [
        { id: "cornell_ilr", kind: "short_essay", maxWords: 650, prompt: "Using your personal, academic, or volunteer/work experiences, describe the topics or issues that you care about and why they are important to you. Your response should show us that your interests align with the ILR School." },
      ] },
    { id: "dyson", name: "the Dyson School of Applied Economics and Management (SC Johnson College of Business)",
      admitRate: 0.054, admitRateNote: "Fall 2025: 315 of 5,877; 4.2–8.0% over 2019–2025",
      decisionGuide: `Dyson is Cornell's most selective college (≈5.4%, close to Penn's overall rate). ${TIER_MOST}`,
      note: "Contract (state-supported) school within the SC Johnson College of Business; one major, Applied Economics and Management. Required: at least 16 units including 4 of English, 4 of mathematics (calculus required if offered; advanced math in grade 12 preferred to AP Statistics), 3 of science with chemistry and biology required. Dyson looks for students who 'excel academically within a rigorous high school curriculum', are 'community-minded and want to make a positive impact', 'demonstrate initiative or leadership', have 'work or volunteer experience that aligns with interests and goals', and 'articulate a strong match with the school's mission' (economics, business, food and agriculture, sustainability, development). SC Johnson applicants also submit a resume; the activities list stands in for it here.",
      supplements: [SCJ_PROMPT] },
    { id: "nolan", name: "the Nolan School of Hotel Administration (SC Johnson College of Business)",
      admitRate: 0.223, admitRateNote: "Fall 2025: 259 of 1,163; 16.5–30.1% over 2019–2025",
      decisionGuide: `The Nolan School admits ≈22%, Cornell's highest rate, from a small pool aimed squarely at hospitality. ${TIER_FIT} At Nolan, Overall 2- with FIT 2 or 2+ is also an Accept.`,
      note: "Endowed school within the SC Johnson College of Business; one major, Hotel Administration (hospitality, real estate, finance, data). Required: at least 16 units including 4 of English, 4 of mathematics (pre-calculus required; calculus strongly recommended unless pre-calculus is in grade 12, and preferred to AP Statistics), 2 of science with chemistry required, 3 of a foreign language. Nolan looks for students who excel in a rigorous curriculum, get involved with their community, show initiative or leadership, have work or service experience ('about half of our first-year students have this'), and 'articulate a strong match with the school's mission'. SC Johnson applicants also submit a resume; the activities list stands in for it here.",
      supplements: [SCJ_PROMPT] },
    { id: "brooks", name: "the Brooks School of Public Policy",
      acceptsArtsPortfolio: false,
      admitRate: 0.101, admitRateNote: "Fall 2025: ≈156 of ≈1,542, derived from the Factbook totals; ≈10% in 2023–2025",
      decisionGuide: `Brooks admits ≈10%. ${TIER_BASE}`,
      note: "Contract (state-supported). Two majors: Public Policy and Health Care Policy (which can include pre-health). Required: at least 16 units including 4 of English, 4 of mathematics (calculus and/or statistics recommended), 3 of science. Successful applicants have 'completed rigorous coursework', show 'exceptional competence in writing and quantitative (i.e., economics, statistics, calculus) coursework', engage in activities that reflect their values ('quality participation… is more important than the quantity'), and 'clearly articulate why they're drawn to study public policy broadly and their chosen major specifically'. DC Start (an optional first semester in Washington) has its own short essay.",
      majors: BROOKS_MAJORS,
      supplements: [
        { id: "cornell_brooks", kind: "short_essay", maxWords: 650, prompt: "Discuss your interest in pursuing a major in policy at the Cornell Jeb E. Brooks School of Public Policy and what draws you to this field of study. You are encouraged to consider including details related to your personal experiences, values, academic influences, or extracurricular activities that have shaped your perspective and future goals." },
        { id: "cornell_brooks_dcstart", kind: "short_essay", maxWords: 350, prompt: "(DC Start applicants only — leave blank otherwise.) Please describe why you are interested in being considered for the Brooks School DC Start program." },
      ] },
  ],
  // admissions.cornell.edu first-year and college pages (2026–27), condensed; the "any person" line is Cornell's own.
  institutionalValues: [
    "Cornell's 'any person' ethos: access for all qualified students, regardless of income or circumstances (need-blind for U.S. applicants)",
    "You apply to ONE college or school, and each college runs its own selection; every college asks for 'your reasons for choosing' it, not just Cornell",
    "Academic preparation: 'Have you challenged yourself in the curriculum and opportunities available to you? … Has your coursework prepared you for your academic interests at Cornell?' — including the chosen college's required courses",
    "Personal attributes: 'intellectual curiosity, open-mindedness, persistence, initiative, collaboration, leadership. Your values are important to Cornell.'",
    "Community mindedness and engagement: activities, work experience, family responsibilities and research — 'what impact have they had on the people or communities around you?' ('There is no right or wrong activity.')",
    "Purpose: several colleges frame their mission around applying knowledge to real-world problems and communities (CALS 'purpose-driven science', Human Ecology's 'human needs', Brooks' 'better policy')",
  ],
  weightingNote:
    "At Cornell the heaviest parts are read through the chosen college: each college decides its own admits and asks for 'your reasons for choosing' it, and since 2026–27 the college's essay is the only Cornell essay, so activities and that essay should point at the college's mission and the chosen major.",
  personalStatementMaxWords: 650,
  // No university-wide prompt for Fall 2027 applicants (Cornell Daily Sun, Aug 2026); see undergradSchools.
  supplements: [],
  sources: [
    "https://irp.cornell.edu/university-factbook/undergraduate-admissions/first-year-admissions", // Class of 2030 profile
    "https://tableau.cornell.edu/t/IRP/views/AdmissionsPublicClassProfile/ProfileFallfirst-year", // its data (CSV/PDF export)
    "https://irp.cornell.edu/university-factbook/undergraduate-admissions", // trend dashboard with the College filter
    "https://tableau.cornell.edu/t/IRP/views/AdmissionsPublic/TrenddataFallfirst-year", // per-college applications/acceptances, 1980–2025
    "https://irp.cornell.edu/common-data-set", // CDS 2025–26 (C1 incl. residency, C2, C7, C9, C10, C21) and earlier years
    "http://irp.cornell.edu/wp-content/uploads/2021/10/Profile2021-first-year.pdf", // Class of 2025 ED/RD and waitlist
    "https://admissions.cornell.edu/how-to-apply/first-year-applicants",
    "https://admissions.cornell.edu/first-year-arts-sciences-applicants",
    "https://admissions.cornell.edu/first-year-duffield-engineering-applicants",
    "https://admissions.cornell.edu/first-year-cals-applicants",
    "https://admissions.cornell.edu/first-year-cornell-aap-applicants",
    "https://admissions.cornell.edu/first-year-human-ecology-applicants",
    "https://admissions.cornell.edu/first-year-ilr-applicants",
    "https://admissions.cornell.edu/first-year-sc-johnson-college-applicants",
    "https://admissions.cornell.edu/first-year-brooks-school-applicants",
    "https://admissions.cornell.edu/academics/majors",
    "https://admissions.cornell.edu/policies/standardized-testing-policy",
    "https://news.cornell.edu/node/328512", // testing reinstated for Fall 2026 entry
    "https://faq.enrollment.cornell.edu/kb/article/453-what-are-the-possible-decision-outcomes-for-an-early-decision-applicant/",
    "https://internaltransfer.cornell.edu/apply",
    "https://cals.cornell.edu/education/admissions/undergraduate-admissions/transfer-applicants/transfer-option",
    "https://aap.cornell.edu/undergraduate-admissions/undergraduate-admissions-architecture/", // B.Arch video interview
    "https://www.president.cornell.edu/_files/presidential-task-force-on-undergraduate-admissions/presidential-task-force-on-undergraduate-admissions-final-report.pdf", // selection run by the colleges
    "https://www.cornellsun.com/article/2026/08/cornell-removes-universitywide-essay-question-for-fall-2027-applicants",
    "https://cornellsun.com/2018/12/14/cornell-accepts-22-6-percent-of-early-decision-applicants-for-the-class-of-2023/", // last published ED deferrals; legacy share
    "https://cornellsun.com/2023/11/30/cornell-reduces-proportion-of-students-admitted-through-early-decision-track/",
  ],
};
