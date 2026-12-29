# Adding a college

This is the playbook for adding a school to Chance Merchant. The eval pipeline (`lib/eval/*`) is entirely config-driven: a new school is one file in `lib/colleges/`, one line in `lib/colleges/index.ts`, a research-notes folder and some doc updates. **If you think you need to special-case a school id in code, stop.** Add a general config field instead, as `activitySlots`, `hookLabels` and `mathSection` were added for MIT.

The bar is accuracy. Every rating anchor, round rule and decision mapping has to trace back to a source or to a calibration number. Don't "make it feel right".

Existing schools to copy from:
| School | Rubric source | Notable config |
|---|---|---|
| `bc.ts` | **Reconstructed** (Cornell shape), `note` set | two binding early rounds via `earlyRounds` with a boost the school states itself (half a step, sized by us) and no deferred/denied split, so no early default; four `undergradSchools` with ONE calibration (nothing published by division); a major decided at admission (`programs[].major`, the JHU pattern) whose own prompt replaces the university's choose-one essay (`replacesSupplements`); test-optional; an invited portfolio for one major (`portfolios` with `optional`) next to an arts supplement limited to two kinds; legacy (a parent only) and religion Considered, religion read as context only; faculty/staff hidden; `noWhyUsEssay` |
| `georgetown.ts` | **Reconstructed** (Cornell shape), `note` set; the one public account of its scoring (a 2003 TV report: one number out of 10 per committee member) has no anchors | non-binding Early Action that **denies nobody**: `decisions.early: ["Accept", "Defer"]` (a two-outcome round; see §3), no boost by the school's stated policy, stricter than RD at Overall 2 and hooks ignored early (`c.tip && c.round !== "early"`); six `undergradSchools` with per-school rates **estimated** from early results (`admitRateEstimated`) and ONE decide rule; no Common App personal statement although the Common App is accepted (`personalStatementMaxWords: null`, the school's own long essay as a supplement); a joint program as a major with its own essay in place of the school's (`forMajors` on both prompts); `testNote` (one sitting, no superscore); arts supplement limited to three kinds |
| `harvard.ts` | **Real** scales (SFFA trial exhibits) | `plus-stronger`, ATH `secondary`, REA defers most |
| `jhu.ts` | **Reconstructed** on the school's own three named qualities, `note` set | two binding early rounds via `earlyRounds` with a real boost and per-round `decisions` (ED II: Accept/Waitlist/Reject); admits to the whole university, so two `undergradSchools` with `placementLabel`/`placementNote` and ONE calibration; a major decided at admission as a `programs` entry with `major` (BME); testing required; legacy and faculty/staff hidden; one checkbox for Division I and Division III athletes, split by sport in `hookPolicy` |
| `stanford.ts` | Reported labels, **our anchors** | deterministic `TEST`, `secondary` CSP/DC/SPIV, REA rejects most |
| `mit.ts` | **Reconstructed** (no public scales), `note` set | own application: `personalStatementMaxWords: null`, `activitySlots: 4`, `jobsSeparate`, `extraPortfolios`, `hookLabels: null`, `mathSection` |
| `berkeley.ts` | **Real** shape, but old (one holistic read score, 1–5 with half points, from a faculty report on the 2004 cycle; a three-point scale by 2015–16; current scale unpublished), **our anchors and two supporting ratings**, `note` set | the UC application: test-blind (`testBlind`), its own GPA (`ucGpa`), no letters (`noLetters`), answer 4 of 8 essays (`supplementGroups`), no personal statement, one round; a public university read by residency (`residency`, `c.residency` in `decide`); seven `undergradSchools` with their own rates from a different year than the overall one (`admitRateOf`); academics as the heaviest factor in a selective pool (`academicsRead` with `weighting`); two programs with `addOn`; legacy hidden; no gender or background tip by state law |
| `uva.ts` | **Reconstructed** (Yale shape, no FIT), `note` set | a public university whose residency pools differ **by round** (`residency.groups[g].rounds`: Virginians ≈ even in ED and EA, out-of-state applicants ≈2× in ED) and a decide rule with three levels by pool × round; binding ED and non-binding EA via `earlyRounds` (EA with its own defer/deny split, ED with none); the school says no plan has an advantage, so the one ED step (non-Virginians) is sized from the rates and labelled ours; five `undergradSchools` with ONE calibration and an honors outlook per school (`undergradSchools[].honorsCollege`: Echols, Rodman); no university-wide supplement (Nursing only); test-optional; legacy and donor ties barred by state law (hidden); `academicsRead` + `weighting` from the CDS |
| `brown.ts` | **Reconstructed** (Yale shape + FIT for the Open Curriculum), `note` set | binding ED as a tie-breaker only (the school says it admits early only those it would admit in RD, and its own review found the ED pool stronger); ED split from the school's own release, a year old, so `estimated`; one college as a single `undergradSchools` entry so that two programs decided on top of admission can attach to it with `addOn`; a program with its own required portfolio, an outside condition and a spring-only decision (`portfolio`, `dependsOn`, `decidedInRegular`); testing required and read in context; arts supplement limited to two kinds; no gender or field tip despite a documented gap (no mechanism) |
| `cmu.ts` | **Reconstructed** (Cornell shape), `note` set | eleven `undergradSchools` calibrated per school on **estimated** rates (`admitRateEstimated`: the last published by college are six years old, scaled to today's overall rate); testing by school (`testing`: required, test-flexible, optional); schools with no early round (`noEarly`); an optional second choice (`secondChoice`); programs added to a school's admission (`addOn`, `earlySchools`); required portfolios and auditions by option; binding ED with **no** boost (the school says so and the rates agree); legacy hidden; `noWhyUsEssay` |
| `caltech.ts` | **Reconstructed** on the school's own three named qualities, `note` set | MIT's values on the Common App (personal statement and 10 activities kept); REA with no boost that denies most non-admits, by the school's statement, with no counts published; required coursework as a hard gate in ACAD; `testNote` (scores read as buckets, no composite; `sat` is sections summed); `extraPortfolioInfo` (its own names and review process for the maker/research submissions); legacy hidden; athletics explicitly not a hook |
| `northwestern.ts` | **Reconstructed** (Cornell shape), `note` set | binding ED with a real boost; six `undergradSchools` with ONE calibration (the school says they are equally competitive, so no per-school `admitRate`); test-optional; optional personal statement (`personalStatementOptional`); a required audition for one school (`portfolios` without `majors`) and an invited portfolio (`optional`) |
| `yale.ts` | **Reconstructed**, `note` set | SCEA rejects most, SAT/ACT reinstated, research supplement, STEM institutional-need tip |
| `penn.ts` | **Real** scale shape (1–9, 9 = best, from Penn's records docs), **our anchors**, `note` set | binding ED with a real boost, `undergradSchools` + `programs` (dual degrees, alternate school), `best: "high"`, `modifiers: "none"`, pick-one supplement (`options`) |
| `cornell.ts` | **Reconstructed** (Yale shape + FIT), `note` set | binding ED with a real boost; nine `undergradSchools`, each with its own `admitRate`/`decisionGuide` (per-college calibration), `recommenderNote`, required `portfolios` by major; major-specific prompts (`forMajors`); no university-wide essay |
| `rice.ts` | **Reconstructed** on the school's description of its paired read (academic officer, personal officer, fit), `note` set | two binding early rounds with a **measured, small** boost (ED I a little, ED II none: the rates are close to RD's); seven `undergradSchools` with ONE calibration and a `placementNote` (read against the school chosen, admitted to the university); a required portfolio and a required audition with `noEarly`; an image the school doesn't evaluate (`unseen`); testing recommended, not required |
| `vanderbilt.ts` | Reported rating names (the dean's conference slides, secondhand), **our scales**, `note` set | two binding early rounds via `earlyRounds` (ED I, ED II) with a real boost; five `undergradSchools` with ONE calibration (nothing is published by school); Blair: no major, a pick-one audition area (`options`), audition as a required `portfolios` entry with no `majors`; test-optional |
| `uchicago.ts` | **Reconstructed** (Yale shape + MIND and FIT, one per supplement essay), `note` set | four early plans via `earlyRounds`, non-binding and binding mixed (EA no boost; ED I, ED II, SSEN binding), per-round `decisions` (ED II: Accept/Waitlist/Reject); nothing published by round; `noHarmTesting`; choose-one extended essay with a pick-one question (`options`) for which prompt; essays weighted above GPA/scores (CDS C7) |
| `dartmouth.ts` | **Real** card shape, but old and from one interview (its dean in 2011: 1–5 in four areas), **our direction, anchors and overall rating**, `note` set | binding ED with a real boost the school calls "slight", measured with athletes and legacies taken out; counts withheld on decision day and no defer/deny split, so no early default; testing required and read against the student's own high school (`localNormsTesting`, an optional school-average field on the form); an optional peer letter (`peerRecommendation`); one College, no school choice; two choose-one essays, each in one prompt |
| `duke.ts` | **Partly real**: the four rated categories, the 1–5 scale and the sum are the dean's own description (2024); the direction (5 = strongest), **anchors and a holistic rating are ours**, `note` set | `total` (ratings summed in code and shown on the report); `best: "high"`, `modifiers: "none"`; no essay or test rating because the school dropped them; binding ED with a boost the school states itself; two `undergradSchools` with ONE calibration; test-optional; an optional essay set ("answer one of three") |
| `northeastern.ts` | **Reconstructed** (Yale/UVA shape, no FIT), `note` set | an elite-tier school with alternative offers: the admit rate counts Boston fall only, and four first-year programs (Oakland, NYC Scholars, London Scholars, N.U.in) are `alternativeOffers` picked from the application's ranked preferences (`offerRanking`, with `c.first` / `c.alt` and a `fallback`); ED binds only to the first choice (`offerRanking.binding`); two binding ED rounds and a non-binding EA via `earlyRounds`, ED sized at one step (43% vs ≈3.8%), EA none; seven colleges + Explore with ONE calibration; `weighting` from a CDS that puts the record and letters first; no supplements (`noWhyUsEssay`); an `optional` CAMD portfolio also on combined majors hosted elsewhere; `honorsCollege` for Boston admits only; legacy hidden |
| `pennstate.ts` | **Reconstructed** from the CDS weights and the enrolled GPA distribution, `note` set | the second `poolTier: "broad"` school, and the first with an early round; a read that is nearly all academic record (`weighting` from a CDS where the essay, activities and letters are Not Considered; the personal rating is `secondary` and never decides); two alternative offers that depend on answers on the application (`alternativeOffers` with `ask`: a summer start, an alternate campus); thirteen `undergradSchools` with ONE calibration and a `placementNote` (admission is to the campus); required prescreen / audition `portfolios` by major at a broad school; a B.S./M.D. program with `addOn`, `dependsOn`, its own `testing` and `noEarly`; `honorsCollege` with its own unseen application; `noLetters`; a small Early Action edge sized from one year of counts |
| `princeton.ts` | **Real** card shape, but old and secondhand (2015 civil-rights review of Class of 2010 files: academic/non-academic 1–5 and a suggested action), **our anchors**, `note` set | publishes no early numbers or defer/deny split (`earlyAdmitRate: null`, no default outcome); A.B./B.S.E. as `undergradSchools` with `placementLabel`/`placementNote` and no per-degree rate; `gradedPaper`; test-optional; legacy as a tie-breaker; `modifiers: "none"`, no OVR |

---

## 1. Research (do this first, and write it down as you go)

Create `research_notes/<School> admissions reader model/` with three files, following the MIT and Yale folders:
- `stats_and_values.md`: the numbers table (applicants, admits, early applied/admitted/**deferred/denied**, waitlist offered/admitted, enrolled), test ranges, the CDS C7 table, stated values, hooks, open questions. Put a source URL next to every figure and mark secondary ones as **(secondary)**.
- `application_requirements.md`: rounds and restrictions, testing, recommenders, interview, the personal statement, majors, verbatim supplement prompts with limits, and optional portfolios.
- `rating_model.md`: what's public about how files are read, the scales you chose and why, and the decision calibration.

### Sources, most trusted first
1. **The school's own pages:** admissions site, "what we look for", stats/profile page, early-round FAQ, testing FAQ, supplementary-materials page, majors page or catalog.
2. **The Common Data Set**, usually on the institutional-research site. Use the original PDF.
   - **C1:** applicants and admits.
   - **C2:** waitlist offered/accepted/admitted.
   - **C7:** factor importance (Very Important / Important / Considered / Not Considered: rigor, GPA, rank, tests, essay, recs, interview, ECs, talent, character, first-gen, **alumni relation**, geography, religion, **demonstrated interest**, volunteer, work).
   - **C9:** test quartiles (enrolled students, and the share who submitted).
   - **C21/C22:** early numbers, if reported.
3. **Officers' own words:** admissions podcasts and blogs (Yale's *Inside the Yale Admissions Office*, MIT's blogs), deans' quotes in the school's news office.
4. **The student paper** (The Crimson, The Tech, Yale Daily News, Stanford Daily). Usually the fastest and most complete source for early and RD numbers, **including the defer/deny split**.
5. **Legal or trial records** (SFFA v. Harvard, DOJ findings). These are the only places real reader cards have surfaced.
6. **Consultants and blogs**, last. Use them only to corroborate, and mark anything that rests on them alone as unverified. Never take a rubric from a consultant blog as fact.

### Research checklist (answer every one)
- [ ] Overall admit rate for the latest class, with counts. Note when the school publishes (Harvard: once a year in Oct/Nov; MIT's stats page lags The Tech).
- [ ] **Early round:**
  - its name and type (REA / SCEA / EA / ED / ED II), binding or not, restrictive or not;
  - early admit rate;
  - the **deferred vs. denied shares of early non-admits**, the most important calibration number after the admit rate;
  - can a denied early applicant reapply in RD?
- [ ] **Does the school say early gives an advantage?** Find the exact quote. Non-binding EA/REA/SCEA schools almost all say "no advantage". For binding ED, find the ED vs. RD gap and any statement about it.
- [ ] Waitlist: offered, accepted, admitted, over 2–3 years.
- [ ] Test policy *for the current cycle*. Policies changed in 2024–2026; Yale reinstated SAT/ACT in May 2026. Is a test required, optional or flexible? Is the math section singled out?
- [ ] SAT/ACT quartiles (CDS C9) and section ranges.
- [ ] What the school says it looks for: its own phrases, its "two questions" and similar. Use these verbatim in `institutionalValues`.
- [ ] The CDS C7 table, which tells you what's Very Important (e.g. MIT: character is the only VI factor).
- [ ] Reader process: number of reads, committee size and makeup, how decisions are taken (consensus, vote).
- [ ] **Reader scales:** published? Leaked through litigation? Secondhand? None? See §4.
- [ ] Hooks: legacy (CDS alumni relation), faculty/staff children, athletics (D-I recruited vs. D-III coach support), first-gen/low-income programs, demonstrated interest, interviews.
- [ ] **Institutional priorities** (e.g. STEM recruiting at Yale, MIT's mission). Find evidence of *how* they act on them (likely letters, dedicated readers, targets) and whether that's a real boost or recruiting only. See §5.
- [ ] Application shape:
  - Common App or the school's own?
  - personal statement?
  - number of activity slots, and are jobs separate?
  - number of major choices, and are they ranked?
  - required recommenders and any guidance on subjects;
  - optional portfolios (arts, maker, research).
- [ ] Supplements for the **current cycle**, verbatim, with word or character limits. Check at least two sources dated this cycle; prompts change (MIT 2026–27, Yale's "why Yale").
- [ ] Majors list **scraped** from the catalog or admissions majors page, never written from memory. Check what the application actually asks: if it asks for "academic interests" rather than a major (Stanford), the drop-down also has fields offered only as a minor (Creative Writing), so include those.

---

## 2. The config, field by field (`CollegeConfig` in `lib/colleges/index.ts`)

| Field | What to put | Example |
|---|---|---|
| `id` | lowercase slug; also the supplement-id prefix | `"yale"` |
| `name`, `location` | official name; "City, ST" | `"Yale University"`, `"New Haven, CT"` |
| `admitRate` | latest overall rate, 0–1 | `0.042` |
| `admitRateNote` | one or two sentences with counts and class year; mention prior year if useful | |
| `earlyRoundName` | the school's exact term; `null` when there's no early round (rolling admission): the form then shows no round picker and `decisions.early` / `roundPolicy.early` are omitted | `"Single-Choice Early Action"`; Pitt: `null` |
| `regularRoundName` | only when the main round isn't called "Regular Decision" | Pitt: `"Rolling admission"` |
| `earlyAdmitRate` | early rate, or `null` if unpublished (Stanford) | `0.109` |
| `readerRubric.decide` | the decision as a function of the ratings (`lib/colleges/decide.ts`: `c.le("OVR", "2+")`, `c.one("FIT")`, `c.tip`, `c.distinct`, `c.generic`, `c.A` / `c.M` / `c.R`). Write `decisionGuide` to say exactly the same thing in words, with no "usually": the chair reads the guide, the code runs the function. Don't add a letters rating (SUP/REC): letters can't be read, and the recommendations reader returns an effect instead | see `yale.ts` |
| `outcomeShares` | how each round's pool splits: `{ regular?: { admit, middle, estimated? }, early?: {…} }`, fractions of that round's applicants (`middle` = waitlisted, or deferred early; CDS C1/C2 and decision-day counts). Readers and the chair are told the split, and `buildReport` holds the decision to the standing the chair gives the file. Mark dated or derived numbers `estimated`. Leave `regular` out when waitlist offers are unpublished (the waitlist is then taken to be as large as the admitted group) and `early` out when no split exists (nothing is assumed or enforced). An early round can set its own in `earlyRounds[].outcomeShares`. Not used with `poolTier: "broad"` | Stanford: `{ regular: { admit: 0.038, middle: 0.011 } }` |
| `earlyRounds` | only for schools with more than one early round: each `{ id, name, policy, admitRate?, decisions? }`. `roundPolicy.early` is then the text they share and the chosen round's `policy` is appended; `decisions` overrides the rubric's early list for that round. The draft stores the choice in `application.earlyRound` | Vanderbilt: `ed1`, `ed2`; UChicago: `ea`, `ed1`, `ed2`, `ssen` |
| `roundPolicy.early` / `.regular` | **The most important prose in the config** (see §3). Fed to the chair *and* every reader. | |
| `sat`, `act` | `{p25, p50, p75}` from CDS C9; p50 can be an estimate, so say so in a comment | |
| `mathSection` | only if the school weighs the math section separately (MIT) | |
| `localNormsTesting` | `{ note }` when the school says, in its own words, that it reads a score against the applicant's own high school. The form then asks for the school's average score (optional) and the facts state the gap, or say the school's norm is unknown. `note` is the school's rule, quoted; the code sets no cut-off, so don't write one into the note either unless the school publishes it | Dartmouth |
| `testNote` | only when a percentile comparison would mislead readers about how the school sees scores: one paragraph added to the facts for every reader and the chair | Caltech: sections shown as buckets, no composite |
| `testPolicy` | one or two sentences for the current cycle | |
| `testRequired` | `true` makes SAT/ACT required in `lib/validate.ts` and the form. Test-flexible schools that accept AP/IB instead can't be expressed yet; add a field if one comes up. | |
| `noHarmTesting` | the school uses a submitted score only when it helps (UChicago's "No Harm"): the facts line tells readers to set aside a score below the middle 50% (our cut; say so in the notes), and the form shows `testPolicy` | UChicago |
| `testBlind` | `true` when SAT/ACT scores are not used at all, even if sent (the University of California). The form asks for none, no fact or rendered line carries a score saved for another school, and the academics reader is told not to mention one. Leave `sat` / `act` out. Not the same as test-optional: there a submitted score is read | Berkeley |
| `ucGpa` | `{ note }` for a UC campus: the form asks for the UC GPA (unweighted, weighted and capped, fully weighted) and readers are told which GPA they are looking at. Put the rule and the school's published ranges in `note`, and say in a comment which version the school publishes | Berkeley |
| `academicsRead` | `"primary"` when the pool is selective but the school's own weights put grades and rigor first (CDS C7 plus a statement or study). The academics reader then ranks the record in the pool instead of checking a bar. Set `weighting` with it | Berkeley |
| `residency` | `{ state, codes, note, groups }` for a public university that publishes admit counts for residents, other U.S. applicants and international applicants. Each group gets its `admitRate` and a note with the counts. The group is derived from Country and State on the form (State becomes required). It scales the pool sentence; use `c.residency` in `decide` only as far as the evidence goes, and say in the notes that the size is yours | Berkeley |
| `residency.groups[g].rounds` | the group's own admit rate in a round (`{ admitRate, note }`, keyed by the early round's id, `"early"` or `"regular"`) when the university publishes rates by residency AND round. The round's pool split is scaled to it instead of to the group's overall rate, and the selectivity line names it. A split scaled by residency is always marked estimated | UVA |
| `majorChoices` | how many the application asks for (MIT 1, others 3) | |
| `majors` | scraped from the catalog or admissions page, `"Undecided"` first; add minor-only fields when the application asks for interests, not majors; verify each cycle | Stanford |
| `requiredRecommenders` | e.g. `{ counselor: 1, teacher: 2 }`. Drives validation. | |
| `recommenderNote` | the school's guidance on who should write; shown on the form and fed to the recs reader | |
| `noLetters` | `{ note }` when the application takes no letters at all: saved recommenders aren't shown to this school's readers, the recommendations reader doesn't run, the form hides the section and the chair is told letters aren't part of the file. `requiredRecommenders: {}` alone (Pitt) still reads letters a student lists | Berkeley |
| `peerRecommendation` | `{ note }` when the school invites an optional letter from a peer: the form offers the `peer` recommender type there and only there, readers see it, and `note` (what it is for, that it is never required and its absence is never a gap) goes to the recs reader. Never put `peer` in `requiredRecommenders` | Dartmouth |
| `acceptsArtsPortfolio` | `true` only when the school's own admissions page says it reviews an optional arts supplement (quote and link it in the notes); otherwise `false`, and say what you found. The form offers the arts portfolio, and readers see it, only where this is `true`, so never leave it on by default. If only some of the university's schools consider it, set `acceptsArtsPortfolio: false` on the others (`undergradSchools[]`). A portfolio a school or major requires or invites goes in `portfolios`, not here | Cornell: `true`, `false` on ILR and Brooks; Vanderbilt, Pitt: `false` |
| `artsPortfolioKinds` | the disciplines that optional supplement accepts (`PORTFOLIO_KINDS` keys in `lib/types.ts`); the form offers only these and a saved portfolio of another kind isn't read. Omit only when the school takes any creative work | Cornell: `["music"]`; MIT: no creative writing |
| `extraPortfolios` | `["maker", "research"]` for MIT; `["research"]` for Yale's STEM Research Supplement | |
| `extraPortfolioInfo` | per kind `{ label, review, summary, check, linkHint }` plus `weight`, when the school's names or review process differ from MIT's Maker Portfolio / Research Supplement (the defaults). `review` and `weight` go to the maker/research reader, so quote the school | Caltech: "STEM Portfolio", "Research paper or publication" |
| `activitiesForm` | `{ note, formNote }` when the school's own application lists activities differently but nothing is cut from our 10 + 5 (the UC list: 20 entries in six categories). Only wording: the heading readers see and a line on the form | Berkeley |
| `activitySlots`, `jobsSeparate` | only for schools with their own, smaller activities form (MIT: 4 slots, jobs separate) | |
| `hookPolicy` | replaces the default hook line for the chair and readers (see §7) | |
| `hookLabels` | relabel a school hook, or set `null` to hide it and drop it from facts (MIT: legacy `null`) | |
| `readerRubric` | see §4; omit it to get an overall X.XX/10 instead | |
| `poolTier` | `"broad"` for a school that admits most qualified applicants. It swaps the shared elite sentences (reader calibration and strictness, the academics reader's "bar, not a ranking", the chair's "most excellent applicants are denied") for text calibrated to the school's own admits. Leave it out for the ≈4–10% schools | Pitt: `"broad"` |
| `weighting` | `{ heaviest, medium, lightest }`: replaces the chair's default weighting lines when the school's own factor order (CDS C7) differs from activities/essays/fit first. Quote the CDS weights | Pitt: rigor, GPA, essay first |
| `essayNote` | the school's rule when essays are optional or conditional; shown on the form, fed to the essays reader and the chair. Never a cap: `noEssaysAssumption` still applies | Pitt |
| `honorsCollege` | `{ name, note }` for an honors college selected from the same application but notified separately. The report shows a likely / possible / unlikely outlook, forced to "unlikely" unless the decision is the school's Accept or an alternative offer marked `honors`. If the honors college has its own essays or letters that we don't collect, say so in `note` and tell the chair to say it | Pitt: Frederick Honors College; Penn State: Schreyer |
| `undergradSchools[].honorsCollege` | an honors program the admission office picks from the same application for one school's applicants only (same shape as `honorsCollege`, which it replaces for that school). Read it through `honorsFor` | UVA: Echols Scholars (College), Rodman Scholars (Engineering) |
| `readerRubric.alternativeOffers` | `[{ decision, note, ask?, honors? }]` for every decision that is an offer of admission other than the one applied for. List the decision in `decisions` too, in order from best to worst. `ask` is what the real application asks before the offer can be made: `{ id, kind: "optIn", label, note }` for a yes/no question, or `{ id, kind: "pick", label, options, required }` for a choice; the form shows it, the draft stores it in `application.offers`, and `decide` checks `c.open("<decision>")`. Set `honors` only with evidence that the honors college takes such students. Code that needs the round's Waitlist or Defer uses `holdDecision` / `c.M`, which skip these offers | Pitt: Regional campus; Penn State: Summer session, Alternate campus |
| `readerRubric.offerRanking` | `{ id, label, note, choices, any, max, fallback, binding? }` when the application ranks the programs the alternative offers belong to. A choice without `decision` is the main admission; the ranking never closes an offer. `decide` returns `c.first` for a file that earns an admission (the ranked-first program) and `c.alt` one level below (the highest-ranked other program, else `fallback`, which is ours to choose: say why). `binding.rounds` are the early rounds that bind only to the first choice; `buildReport` adds `binding.note` when the offer is a lower choice. For a default-tier school, `poolLine` says the published shares count the main admission only | Northeastern: Boston, Oakland, NYC Scholars, London Scholars, N.U.in; fallback N.U.in |
| `programs[].testing`, `programs[].noEarly` | a program's own SAT/ACT rule (`{ required, policy }`) when it differs from the school's, and the sentence shown when the program can't be applied to in the early round | Penn State: the B.S./M.D. program |
| `institutionalValues` | 4–8 bullets in the school's own words, fed to every agent | |
| `weightingNote` | one or two sentences on what runs through activities, essays and fit at *this* school, fed to the chair | |
| `personalStatementMaxWords` | 650 for Common App; `null` for schools with no PS (the PS is hidden and never shown to readers) | |
| `personalStatementOptional` | `true` when the school reads the Common App essay but no longer requires it (Northwestern): the form labels it optional and a blank one is shown to readers as "not a gap" | |
| `supplements` | see §6 | |
| `undergradSchools` | universities that admit **into one school** (Penn): each with `name`, `note` (the school's own "what we look for", fed to readers), optional `majors`/`majorChoices` (omit if that school doesn't ask), and its own `supplements`. The form then asks for a school; read it only through `majorsFor` / `activeSupplements` / `singleDegreeSchool` | Penn: College, Wharton, Penn Engineering, Nursing |
| `programs` | coordinated/specialized programs chosen *instead of* a school: `short`, `degrees`, `size`, `alternateSchools` (allowed single-degree fallbacks), `note`, `supplements`, optional `acceptsArtsPortfolio`. Adds the Program fit reader and a program outcome on the report | Penn: Huntsman, M&T, LSM, NHCM, VIPER, VIC |
| `programs[].major` | `{ name, ifNotAdmitted }` when the "program" is a capacity-limited **major decided at admission** rather than a degree program: the student names it as first-choice major and is always reviewed for the university too. The alternate school (where the second-choice major sits) is then required and never held for Regular Decision, the university decision is never lowered by naming the major, and `ifNotAdmitted` (what a student admitted without it can do) goes to the chair and into the report's caveats. Leave the major out of the school's own `majors` list | Johns Hopkins: Biomedical Engineering |
| `undergradSchools[].portfolios[]` without `majors` | a portfolio or audition required of EVERY applicant to that school; `describe` sets what the student should describe on our form. We can't see or hear the work, so say so in the school's `decisionGuide` and make the decision conditional on it | Vanderbilt Blair, Northwestern Bienen |
| `undergradSchools[].portfolios[].optional` | a portfolio the school *invites* for some majors but doesn't require (Northwestern's Music Theatre portfolio): the form offers it unticked, validation doesn't require it and readers are told it is never a gate | |
| `placementLabel`, `placementNote` | only when the `undergradSchools` choice isn't admission into a school: what the form calls it, and the sentence readers get in place of "admits students into one undergraduate school" | Princeton: "Degree" (A.B. / B.S.E., not binding, same bar) |
| `gradedPaper` | the school asks for a graded written paper: `required` (asked of everyone) and a `note` with its guidelines. The form collects a description only; readers are told the paper wasn't seen, and a blank one is read as typical | Princeton |
| `undergradSchools[].testing` | `{ required?, flexible?, policy }` when the university's schools set their own SAT/ACT rule. `required` makes the form and validation demand a score for that school; `flexible` is for a school that requires some exam result but accepts AP, IB or A-Levels in place of the SAT/ACT: we don't collect those, so nothing is demanded and readers are told a missing SAT/ACT is not a weakness. Set the university's `testRequired` to what holds everywhere, and read the rule only through `testingFor` | Carnegie Mellon |
| `undergradSchools[].admitRateOf` | the university's overall rate in the year the school's `admitRate` is from, when that is not the year of the top-level `admitRate`. The pool split is then scaled by the school's rate relative to its own year | Berkeley (colleges fall 2025, overall fall 2026) |
| `undergradSchools[].admitRateEstimated` | `true` when the school's `admitRate` is not a published recent figure. Derive it from the newest published one, show the arithmetic in a comment and say "our estimate" in `admitRateNote`; the form labels it | Carnegie Mellon (Fall 2020 rates scaled to today's overall rate) |
| `undergradSchools[].noEarly`, `programs[].earlySchools` | a school that takes no early applicants (the sentence shown to the student), or the schools a program can be combined with in the early round. Validation blocks the combination (`earlyBlocked`) | Carnegie Mellon: Drama, Music; BXA with Design |
| `secondChoice` | `{ rounds, schools, note }` when the application lets a student name a second school to be read for if the first says no: the rounds that allow it, the `undergradSchools` ids that may be named second, and the university's rule in its own words. The second school is judged on its own `note`, `decisionGuide`, tier in `decide` and `portfolios`; its supplements aren't asked. Not offered to program applicants. Needs `readerRubric.decide` (it is run a second time with the second school's id) | Carnegie Mellon: Regular Decision, fine-arts schools only |
| `programs[].replacesSupplements` | ids of the university's or a school's prompts that the program's own prompts stand in for: a student who chooses the program isn't asked them. Read only through `activeSupplements` (the form's essay list applies the same filter) | Boston College: Human-Centered Engineering answers Prompt #5 instead of choosing one of the first four |
| `programs[].addOn` | `{ ifNotAdmitted }` when the program is **added to** admission into one of the university's schools instead of replacing it: the student applies to one of `alternateSchools` (required) and flags the program; the school's decision stands whatever the program says | Carnegie Mellon: BHA, BSA, BCSA, BESA |
| `programs[].portfolio` | a portfolio the **program** requires (`RequiredPortfolio`: `label`, `note`, `describe`). Description only. The chair answers `program.portfolioReady`; a no makes the program outcome a no and never changes the school's decision (a portfolio the *school* requires goes in `undergradSchools[].portfolios` and gates the decision) | Brown\|RISD: the RISD portfolio |
| `programs[].dependsOn` | one or two sentences on a condition outside our read that the program's answer depends on. Fed to the chair and readers and shown as a caveat; the report then says the file supports the program instead of "admitted" | Brown\|RISD: RISD's own admission and the joint committee |
| `programs[].decidedInRegular` | `true` when the program is only decided with the Regular Decision pool: its outcome stays undecided in the early round | Brown\|RISD |
| `supplementGroups` | `[{ id, label, answer, note }]` for a set of prompts of which the applicant answers a fixed number; give each prompt `group: id`. The form counts them, validation refuses more than `answer`, readers see only the ones written. Fewer is never a gap (the no-essay rule covers the rest) | Berkeley: 4 of 8 Personal Insight Questions |
| `shortResponseNote` | what a school without a personal statement says about its short responses, for the essays reader; without it the reader gets MIT's sentence | Berkeley |
| `noWhyUsEssay` | `true` when the school asks supplements but none is a "why this school" question and it doesn't track interest: the fit reader judges the trajectory from what the student has done and never marks a file down for not explaining why this school | Johns Hopkins, Yale |
| `fromEssays` (on a rubric rating) | `true` when the rating's top value rests on an essay the school asks for (a FIT rating whose 1 names the "why here" answer): with no essays in the file `buildReport` holds it to 2. Don't let a top FIT value be earned by preparation alone: matching coursework is a 2 | Cornell, UChicago |
| `sources` | every URL you relied on, with comments for non-obvious ones | |

Comment the config like the existing files: where each number comes from, the class year, and what to re-verify.

---

## 3. Round policy: does early help, and what's the default outcome?

The round text tells the chair how to read the round. Get two things right.

**a) Is there a boost?**
- Non-binding EA / REA / SCEA (Harvard, Stanford, MIT, Yale): the school says no advantage. Write "Give NO boost for applying early." Explain that the higher early rate comes from a self-selected, stronger, more hooked pool.
- Binding ED: usually a real boost, which matters for yield. Say how much, from the ED vs. RD gap and any stated policy, e.g. "treat ED as a modest plus: roughly half a rating step at the margin." Don't invent a size you can't support; give the evidence.
- Mixed plans at one school (UChicago: EA plus ED I/II): write each round's boost separately in `earlyRounds[].policy`. Don't let a non-binding EA inherit the ED plus.
- Nothing published by round (UChicago, Princeton): say so in the text, give the indirect evidence, and don't pick a default outcome.
- RD: "neither a plus nor a minus."

**b) Which outcome is the default for early non-admits?** Use the deferred/denied split.
| Pattern | Schools | What to write |
|---|---|---|
| Defers most | Harvard (≈83% deferred), MIT (≈65%) | "Defer is the normal outcome for any plausible file that isn't an admit now; Reject only for files that are clearly not competitive." |
| Rejects most | Stanford, Yale (≈70% denied, ≈18% deferred) | "Reject is the normal outcome for files that aren't competitive; Defer only for a genuinely competitive file that is still undecided, not a soft reject." |
| Defers everyone | Georgetown ("does not deny students under our Early Action program") | List only two decisions for the round: `early: ["Accept", "Defer"]`. The code then treats it as a round that denies nobody (`roundNeverDenies`): the pool sentence and the chair's standard line say so, and the deferred share is everyone not admitted. Write `decide` so the early branch can only return `c.A` or `c.M`. |

Also state:
- whether a denied early applicant can reapply in RD (MIT and Yale: no);
- what share of deferred applicants is eventually admitted, if known (MIT ≈2–3%);
- what Waitlist means at this school. With few or no admits off the waitlist, write "Waitlist is for admit-worthy files that lost out on room, not a soft reject."

**Rolling admission (Pitt):** there are no rounds, so set `earlyRoundName: null`, name the round with `regularRoundName`, and write one `roundPolicy.regular`. Quote what the school says about timing, and give timing a weight only if the school publishes one (Pitt says earlier "can increase your chances" and gives no number, so it isn't weighted). List exactly the decisions the school issues, including ones the elite schools don't have (Pitt's regional-campus offer), and name each offer of admission that isn't the one applied for in `readerRubric.alternativeOffers`; a multi-word decision gets its own `decision-…` style in `portal.css`.

**A broad school with an early round (Penn State):** keep `earlyRoundName`, name the later round with `regularRoundName`, and write both `roundPolicy` texts. Give early an edge only as far as counts or a stated mechanism go, and say whose size it is. Leave `outcomeShares` out (it isn't used with `poolTier: "broad"`).

The rubric's `decisions` must match the rounds. Allowed decisions are enforced in `lib/eval/report.ts`: usually `early: ["Accept", "Defer", "Reject"]` and `regular: ["Accept", "Waitlist", "Reject"]`. For ED, list exactly what the school issues. A round the school never denies in gets two entries (Georgetown's Early Action).

---

## 4. Designing the reader rubric

### Pick the right level of claim
| What exists | Do this | Example |
|---|---|---|
| Real scales (trial exhibits, reading procedures) | Copy the scale sizes and anchor wording (condensed), and keep the school's own +/− convention | Harvard |
| Reported labels only | Use the labels; write our own anchors; leave a comment saying so | Stanford |
| Nothing public | **Reconstruct** from what officers say (axes, values, CDS weights). Set `note` so the report says it's our reconstruction. | MIT, Yale |
| Nothing at all, and you can't defend a reconstruction | Omit `readerRubric`; the report gives an overall X.XX/10 | |

### Rules the code assumes
- **1 is best on every scale**, and `max` is the worst value, unless the school's real card runs the other way: then set `best: "high"` (Penn's 1–9, 9 highest) and every anchor, the decision guide and the clamp read it that way.
- `modifiers`:
  - `"minus-stronger"` (default, Stanford): 3+ sits between 3 and 4, 1− is the best possible.
  - `"plus-stronger"` (Harvard's real convention, also MIT and Yale): 2+ > 2 > 2−.
  - `"none"`: whole numbers only (Penn's 9-point scales).
  - `parseRating` in `report.ts` handles all three.
- `deterministic: true` is only wired up for `id: "TEST"` (`testRating` in `lib/eval/facts.ts`, with Stanford thresholds). A new deterministic rating needs code in `facts.ts` and `report.ts`; keep the thresholds in the description text identical to the code.
- `secondary: true`: still rated but shown collapsed. Use it for ratings real readers usually leave blank (Stanford CSP/DC/SPIV) or that aren't a negative when low (Harvard ATH).
- `total: { label, of: [ids] }`: only when the school's readers add ratings into one score (Duke). The sum is computed in code from the clamped ratings and shown under them; the chair is told which ratings are summed and not to return it. Anchor the `decisionGuide` to the total only as far as the school documents what totals mean, and label any threshold of ours as ours.
- Ratings are clamped to their scales in code. The decision is checked against `decisions` for the round.

### Anchor every value
Each `description` should say what the rating covers and what each value means, with concrete examples. Where you can, include **what share of applicants and of admits get it**:
- "2 = … ≈40% of applicants, ≈90% of admits" (Harvard ACAD);
- "1 = rare (under 1%)";
- Academic anchors as **score bands** (SAT ≈1500+ / ACT 34+), read in context, with a line that a student isn't marked down for courses their school doesn't offer;
- Personal/character/fit scales: never mark down for missing essays, and never credit them either. The shared no-essay rule (`noEssaysAssumption` in `lib/eval/agents.ts`) tells every reader and the chair to assume essays typical of the school's applicant pool, so essay-dependent ratings get the value of an ordinary competitive applicant unless the rest of the file shows more. Write "Without essays, rate from activities on the no-essay assumption (essays typical of the pool: neutral).";
- Support scales: the letters aren't available, so infer from who writes and what they've seen;
- Low-activity anchors: "not a negative if work, family obligations or a long commute take the time — say so."

### Calibrate OVR → decision (`decisionGuide`)
Template:
```
The decision follows OVR. Overall 1 or 2+ → Accept. Overall 2 → Accept only if <distinctive condition: a profile 1 / hook / institutional need>;
otherwise Waitlist (RD) / Defer (early). Overall 2- → Waitlist / Defer. Overall 3+ … → <Reject, or Defer early at defers-most schools>.
<Scarcity sentence: Accept ≈X% of applicants; most excellent files are not admitted.> <School-specific line: no golden ticket / little things add up.>
```
Check the guide against the numbers:
- The share of files that can reach Accept has to fit the admit rate (≈4% at these schools). Profile 2s are common; Overall 2 is scarce.
- The early mapping has to reproduce the defer/deny split from §3.
- Waitlist behaviour has to match the waitlist yield.

At a school that admits about 4%, a strong overall rating is still usually a waitlist: at Stanford, Accept ≈ Eval 1.

---

## 5. Institutional priorities (e.g. "they want more engineers")

Before encoding a priority, find evidence of the **mechanism**:
- likely letters (Yale's YES Scholars);
- dedicated readers (Yale's STEM-supplement team, MIT's maker reviewers);
- published targets (Yale's historical ≥40% STEM);
- class-profile shares;
- deans' statements.

Then encode it narrowly:
- In `institutionalValues`: what the school recruits **and what counts as real**. Substantive research or building counts; a checked major box doesn't.
- In `decisionGuide`: a margin tip, e.g. "OVR 2 → Accept if … a substantive STEM/engineering file … of the kind Yale actively recruits". Never a blanket boost.
- In ACAD: the major must fit the coursework (Yale's own example: a chemistry interest without the available AP Chem).

If the evidence only shows recruiting (tours, outreach) and no change in selection, say that and don't add a decision tip.

---

## 6. Supplements

- **Verbatim, current cycle**, with at least two dated sources. Note in a comment where you adapted wording to our form (MIT's "pick it as your field of study above").
- `id` **prefixed with the school** (`yale_topic`, `mit_fun`, `harvard_future`; Stanford's predate the rule). Drafts key supplements by id, so an unprefixed id could collide.
- `kind`: `short_answer` for anything ≤ ~50 words, `short_essay` for longer.
- `maxWords`: the stated limit. For **character limits** (Yale short takes: 200 characters), convert (≈35 words) and add "(200 characters)" to the prompt.
- **Something we can't see** (Rice's "Box", an image): set `unseen` to how the school uses the real thing, in its words, and make the prompt ask for a description. The form labels it as not an essay, every reader gets the description under "NOT SEEN HERE" with that sentence, and it never counts as an essay or switches on the essays reader. If the school says it isn't evaluated, say that it must not move a rating.
- **Pick-one questions** that aren't essays (Penn's Huntsman target language): set `options`; the form shows a select and `lib/validate.ts` requires an answer.
- **School- or program-specific prompts** (Penn) go on the `undergradSchools`/`programs` entry, not the top-level list; `activeSupplements` assembles what a given student answers.
- **Answer N of M** (the UC Personal Insight Questions): one supplement per prompt, each with `group`, and a `supplementGroups` entry with `answer`. Don't fold them into one prompt: each answer has its own limit.
- **Choose-one essays:** one supplement whose prompt lists the options and says "Choose ONE and say which", with the word limit of a single answer.
- **No personal statement** (school's own application): `personalStatementMaxWords: null`. The shared PS stays saved but is hidden and never shown to readers. The essays reader then reads short responses only.
- Optional essays: include them; readers only judge what's filled in.

---

## 7. Hooks (`hookPolicy`, `hookLabels`)

Write a school-specific `hookPolicy` whenever the default ("recruited athlete strongly; legacy or faculty/staff child moderately; first-gen/low-income changes how every achievement should be read; sibling noted, not weighted") doesn't fit. Cover:
- **Legacy:** CDS alumni relation. Not Considered → `hookLabels.legacy = null` (MIT). Considered → "moderate plus, not decisive" (Yale). Cite the legacy share of the class if published.
- **Faculty/staff children:** hide them if the school doesn't consider them.
- **Athletics:** D-I recruited (Ivy, Stanford) is a strong hook; for D-III, relabel to "Supported by a <school> coach (Division III)", a modest plus under the same bar (MIT).
- **First-gen/low-income:** always "changes how every achievement should be read"; cite shares if published.
- **Demonstrated interest:** say if it's Not Considered.
- **Interviews:** we don't collect them, so always state that a missing interview is never held against the student.
- Siblings: noted, not weighted.

---

## 8. Wiring it up

1. `lib/colleges/<id>.ts` exporting `<ID>: CollegeConfig`.
2. `lib/colleges/index.ts`: import it and add it to `COLLEGES`. The form and the API pick it up automatically.
3. If the school needs a behaviour no field covers, add an **optional** field to `CollegeConfig` with a doc comment, handle it generally (`facts.ts`, `agents.ts`, `validate.ts`, the form) and keep the existing schools unchanged. Check that `lib/eval/agents.ts` prompts don't describe another school's specifics: the maker/research reader takes its names and review process from `extraPortfolioInfo`, and without it describes MIT's.
4. `research_notes/<School> admissions reader model/` (§1).
5. `COLLEGES.md`:
   - the school's line under "Reader rubrics", if it has a `readerRubric`;
   - any new config field under "Config fields";
   - a bullet under "Calibration and quirks, by school" (rubric source, round default, testing, quirks);
   - a line under "Numbers and when to recheck them" (admit rate with counts, test ranges, when to re-check).
6. `README.md`: the list of schools.

---

## 9. Guardrails (don't break these)

- **No admit percentages anywhere**, not in prompts, descriptions shown to students, or the report. Admit *rates* as calibration inside prompts are fine.
- **Never ask Claude to "think out loud"** or narrate its reasoning. That trips Anthropic's `reasoning_extraction` filter. Reader comments as a deliverable (`notes`) are fine.
- The reader tone rules (`READER_GUIDE` in `agents.ts`) apply to every school unchanged: candid not cynical, take the student at their word, never call busiest-period hours inflated, assume non-AP/IB courses were standard when there's no transcript.
- Don't change the chair weighting (`chairGuide` in `report.ts`) for one school. Express school differences through `weightingNote`, `institutionalValues`, `roundPolicy`, `hookPolicy` and the rubric; a school whose pool or factor order really is different (Pitt) sets `poolTier` and `weighting` in its config, and the default text stays byte-for-byte the same for everyone else.
- Required-field rules live only in `lib/validate.ts`.
- Model IDs stay in `lib/llm/providers.ts`.

---

## 10. Verify

1. `npm run typecheck`.
2. `npm run dev` → `/portal`, switch to the new school and check:
   - majors dropdown count and contents;
   - test field required/optional and math-section fields;
   - supplements: count, prompts, limits, choose-one wording;
   - PS shown or hidden;
   - activity slots and jobs section;
   - hook checkboxes (labels/hidden);
   - portfolio sections;
   - recommender note.
3. Run evaluations (each is ≈11–15 paid model calls, ≈40–50¢, so keep the count small) on:
   - a strong unhooked file in each round. Expect Waitlist/Defer/Reject at a ≈4% school, not Accept;
   - a weak file. Expect Reject, and in the early round, Reject vs. Defer as §3 predicts;
   - an exceptional file. Expect Accept, with 1s that are earned.
   - at a `poolTier: "broad"` school the expectations flip: a solid, unspectacular file inside the admitted range should be an Accept, and a weak one a Reject or the school's alternative offer.

   Check the report: rating labels and scales, the `note` line, allowed decisions only, the cost.
4. If decisions look off, fix the **anchors and decisionGuide**, not the chair prompt.

## Per-cycle maintenance (every school)
- [ ] Admit rate, early numbers (defer/deny split), waitlist: student paper first, then the official page.
- [ ] CDS: C7 factors, C9 test ranges.
- [ ] Test policy for the coming cycle.
- [ ] Supplement prompts and limits, usually published Jun–Aug.
- [ ] Majors and renames.
- [ ] Any change in legacy or early policy.
- [ ] Update the comments, `admitRateNote`, `sources`, the research notes and the COLLEGES.md numbers line.
