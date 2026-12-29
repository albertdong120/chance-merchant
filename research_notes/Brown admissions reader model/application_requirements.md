# Brown: the application (2026–27)

Read 10–11 Oct 2026 from Brown's own pages. Source keys are at the end; the statistics keys are in stats_and_values.md.

## Rounds

- **Early Decision**, due November 1, decision in mid-December. Binding: admitted students "are expected to enroll at Brown and withdraw all pending applications — including those already submitted to regular, rolling, or (open) early action programs", and may not apply to another school's early decision or to a single-choice or restrictive early action plan [FAQ-ED]. Outcomes: admitted, deferred, denied. A denied applicant "may not reapply for admission under the Regular Decision plan during the same year" [ED]. A deferred applicant is "considered anew among the Regular Decision applicants" [FAQ-ED].
- **Regular Decision**, due January 5, decision by early April ("late March" on the CDS). Outcomes: admitted, waitlisted, denied.
- One early round only; no Early Action [CDS25 C22].

## Common App, personal statement, activities

Common Application only (QuestBridge for the National College Match; veterans and Resumed Undergraduate Education use Brown's own forms). The Common App personal statement and the ten activity slots apply. Nothing on Brown's pages makes the personal statement optional.

## Testing

SAT or ACT required since the 2024–25 cycle; superscored; self-reported scores accepted until enrolment; no minimum [TEST] [CHECK]. The 2024 committee recommended exceptions only "in rare cases in which a student… is unable to take the test (when the International Baccalaureate or a national exam may be substituted)" [ADHOC]; that exception isn't modelled. ACT Science is optional. See stats_and_values.md §3 for how scores are read.

## Recommenders

- A counselor recommendation and school report, and "two letters of recommendation from teachers who have taught you in major academic subjects (science, social studies, mathematics, a world language or English)" [CHECK]. Up to four letters are accepted through the Common App [FAQ-APP]; one optional extra letter may be requested through it [SUPP].
- "If you are considering a Bachelor of Science degree or the Program in Liberal Medical Education (PLME), at least one of your recommendations should come from a math or science teacher." [CHECK] [FORMS]
- Config: `requiredRecommenders: { counselor: 1, teacher: 2 }`; the subject advice is in `recommenderNote` and not enforced.

## Interview and video

No interviews since 2019–20. An optional video introduction of at most 90 seconds (portal upload, Glimpse or InitialView) is "encouraged"; "videos will not be evaluated for production quality". PLME applicants are "strongly encouraged" to send one (two minutes on the PLME page) [VIDEO] [PLME-PROC]. Not collected by us; never held against the student.

## Academic interests, degrees and concentrations

- "In the 'Brown Questions' section of the Common Application", applicants name their "top choices of concentration". "There are no quotas among concentrations and we do not admit students by academic interest." [INTERESTS]
- How many choices, and whether a degree (A.B. or Sc.B.) is asked, is only visible inside the Common App. `majorChoices: 3` is **unverified**. Brown's own pages talk about students "considering a Bachelor of Science degree" [CHECK], so the degree is at most an interest, and nothing says it changes the read beyond coursework. **A.B. versus Sc.B. is not modelled as a choice.** Engineering is a set of concentrations, not a school applicants are admitted into.
- Concentrations: scraped 11 Oct 2026 from the University Bulletin [BULLETIN]: 89 entries, which matches Brown's "80+ academic concentrations" [OC]. "Undecided" is our addition. Independent Concentration is on the Bulletin list and kept; Brown has no minors, so there are no minor-only fields to add.
- One undergraduate college ("the College"). In the config it is a single `undergradSchools` entry so that the two programs can be attached to it with `addOn`.

## Brown's essays (2026–27), verbatim [APPLY]

"Four essays are required for all first-year and transfer applicants." (The PLME and Brown|RISD sections of the same page still say "in addition to the three essays required of all first-year applicants"; the list has four.) Second dated source for the structure: third-party 2026–27 guides list the same four prompts with the same limits (secondary; see the 13 Aug 2026 PrepMaven and the GradPilot pages).

1. `brown_open_curriculum` (150–250 words): "There is something distinctive about Brown students. It is a blend of intellectual curiosity, creativity, and humility. A commitment to collaboration. An openness to new ideas and perspectives. A desire to make the world better. And it is resilience: the ability to recover and thrive after experiencing difficulties." From President Christina Paxson's 2025 Convocation Address. How will you use these characteristics or others to shape your approach to the Open Curriculum?
2. `brown_growing_up` (150–250 words): Students entering Brown often find that making their home on College Hill naturally invites reflection on where they came from. Share how an aspect of your growing up has inspired or challenged you, and what unique contributions this might allow you to make to the Brown community.
3. `brown_teach` (100–150 words): If you could teach a class on any one thing, whether academic or otherwise, what would it be?
4. `brown_joy` (100–150 words): Brown students care deeply about their work and the world around them. Students find contentment, satisfaction, and meaning in daily interactions and major discoveries. Whether big or small, mundane or spectacular, tell us about something that brings you joy.

`maxWords` records the upper limit. The Open Curriculum prompt is new wording this cycle (it used to ask about academic interests). No separate short answers and no choose-one prompt this cycle. The "why Brown" question is the Open Curriculum essay; the video introduction is the other place Brown invites "why you are interested in attending Brown".

## Program in Liberal Medical Education (PLME)

- An eight-year continuum: a Brown bachelor's degree, then the Warren Alpert Medical School without the MCAT. "The only combined baccalaureate-MD program in the Ivy League." "Each year, approximately 50 highly motivated students enroll." [PLME] Class of 2030: 4,687 applicants, 50 enrolled [NUM]. Admits are not published.
- One application: "A PLME applicant is, by definition, an applicant to Brown… applies to both Brown the College and the PLME at the same time." First-year entry only. [PLME-PROC]
- Review: "Candidates considered admissible by the Office of College Admission are reviewed by the PLME Advisory Selection Board… It is expected that the number of PLME applicants will greatly exceed the places available each year." [PLME-PROC] The board's membership and criteria aren't published.
- If not admitted to PLME: "University policy dictates that no candidate for admission be denied solely on the basis of the degree program for which he or she seeks consideration. Therefore, those applicants not admitted to the PLME are still considered candidates to the College." [PLME-PROC]
- Early Decision: "some students may be selected early decision for admission to the College only and not the PLME. In this circumstance, the student will be bound by the early decision agreement to attend the College regardless of non-acceptance into the PLME program. Those who apply early decision and are admitted to the College and not to PLME will be reconsidered for the PLME during regular decision. Those students who do not want to be bound… are asked to apply through Regular Decision." [PLME-PROC] The admission site says "may be considered" [PLME-ADM].
- Coursework: "There are no fixed course requirements for admission to Brown or the PLME. However, successful applicants typically pursue a rigorous and well-balanced curriculum across core academic subjects." A math or science teacher's letter is expected. No interviews; demonstrated interest isn't tracked ("does not provide any advantage"). [PLME-FAQ]
- International applicants may apply; "permanent US residency or dual citizenship is strongly encouraged", and there is no financial aid for non-residents in the medical years [PLME-FAQ]. Context for the student, not a rating.
- Essays, 250 words each, verbatim [APPLY]: `brown_plme_medicine` "Why medicine?"; `brown_plme_why` "Why PLME?"; `brown_plme_doctor` "Tell us something about yourself, beyond your interest in medicine, that you think will make you a great doctor."
- Calibration (ours): with ≈4,700 applicants for ≈50 places and admits unpublished, PLME is at least as selective as anything we model. Brown publishes no criteria, so the Program fit reader is told to look for what the essays ask: a tested reason for medicine (clinical exposure, caregiving, service or research the student actually did), a reason for the eight-year liberal-education route in particular, and a person beyond the pre-med record, on top of a file the College would admit. That reading is ours and the config says so.

## Brown|RISD Dual Degree (BRDD)

- Five years: an A.B. or Sc.B. from Brown and a B.F.A. from RISD; about half the coursework at each. "We seek to enroll a class of 15 students each year" [BRDD-APPLY]; Class of 2030: 856 applicants, 20 enrolled [NUM]. Not combinable with PLME or RISD's Architecture major. First-year entry only.
- Two applications: "applicants must apply to both Brown and RISD", flag the program on both, and send the same supplemental essay to both [BRDD]. "All applicants are required to submit a portfolio with their RISD application. BRDD applicants are encouraged, though not required, to submit the Visual Art Supplement with their Brown application." [BRDD-FAQ]
- Review: "Each admission office will conduct a separate evaluation before joint consideration for the BRDD." "Only students who have been admitted to both Brown and RISD will be considered"; one admitted to one school and waitlisted at the other is not. "It is possible that a student could be admitted to RISD only, to Brown only, or to both Brown and RISD but not to the BRDD." [BRDD-APPLY] [BRDD-FAQ]
- Timing: "In mid-March of the application year, the Dual Degree Admission Committee will convene to discuss the applications of any Regular Decision applicants to the Program, and the applications of any Early Decision applicants who have been admitted or deferred. Final decisions will be released in late March or early April." [BRDD-APPLY] So the program is never decided in December.
- Early Decision: an applicant may apply ED to Brown or to RISD (not both; each is binding) and "agree[s] to matriculate regardless of the outcome of their applications to the other institution and the Dual Degree Program" [BRDD-APPLY]. "Given that Early Decision to Brown is a binding commitment, you are obligated to attend Brown even if you are not admitted to the Brown|RISD Dual Degree Program." [FAQ-PROG]
- Essay, 650-word limit, verbatim [APPLY]: `brown_brdd` "The Brown | RISD Dual Degree Program draws on the complementary strengths of Brown University and Rhode Island School of Design (RISD) to provide students with the opportunity to explore and engage with diverse spheres of academic and creative inquiry. Considering your understanding of the academic programs at Brown and RISD, describe how and why the specific blend of RISD's experimental, immersive art and design program and Brown's wide-ranging courses and curricula could constitute an optimal undergraduate education for you. Reflect on how you might integrate or synthesize content, approaches, and methods from these two distinct learning experiences. Additionally, how might you contribute to the Dual Degree community and its commitment to interdisciplinary work?"
- **How it is modelled, and what isn't.** We read the Brown application only. RISD's decision turns on a portfolio nobody here can see, and on RISD's own review. So:
  - the student describes the RISD portfolio (required to choose the program; description only);
  - the program outcome is at most "Brown's side supports it", always with a caveat that RISD must admit the student separately and that the joint committee decides;
  - a portfolio whose description doesn't read as ready makes the program outcome no, and never touches the Brown decision;
  - in Early Decision the program outcome is always "not decided yet".
  RISD's portfolio requirements themselves were not read (risd.edu); the form's description box says what to describe in general terms.

## Optional materials

- Music and visual art supplements through SlideRoom; "visual art and music portfolios are reviewed for us by faculty members in our Visual Arts and Music departments" [FAQ-SUPP]. For dance, theatre and performance studies "auditions and portfolios are neither required nor reviewed" [SUPP]. So `acceptsArtsPortfolio: true` with `artsPortfolioKinds: ["music", "visual_art"]`.
- Applicants may also upload "an abstract describing a science or math research project", or a few pieces of creative writing, through the portal [FAQ-SUPP] [SUPP]. No review process is described and "for the overwhelming majority of applicants, your academic records and the support of your recommenders will provide all the information we need", so no research or maker supplement is offered on our form (research goes in the activities list, as it would on the Common App).
- "Applicants to Brown are neither required nor expected to provide additional materials." [FAQ-SUPP]

## Not modelled

QuestBridge match, the veterans' and Resumed Undergraduate Education applications, transfer, the video introduction, the testing exception, and RISD's own admission.

## Sources

- [APPLY] https://admission.brown.edu/apply/how-apply (essays "for the 2026-2027 application cycle")
- [CHECK] https://admission.brown.edu/first-year/application-checklist
- [FORMS] https://admission.brown.edu/first-year/school-forms
- [ED] https://admission.brown.edu/first-year/early-decision
- [FAQ-ED] https://admission.brown.edu/ask/early-decision
- [FAQ-APP] https://admission.brown.edu/ask/completing-application
- [FAQ-SUPP] https://admission.brown.edu/ask/supplementary-materials
- [FAQ-PROG] https://admission.brown.edu/ask/special-programs
- [SUPP] https://admission.brown.edu/first-year/supplementary-materials
- [TEST] https://admission.brown.edu/first-year/standardized-tests
- [VIDEO] https://admission.brown.edu/first-year/video-introduction
- [INTERESTS] https://admission.brown.edu/first-year/selecting-degree-programs-academic-fields
- [BULLETIN] https://bulletin.brown.edu/the-college/concentrations/
- [OC] https://www.brown.edu/academics/undergraduate/open-curriculum
- [PLME] https://plme.med.brown.edu/admission-aid
- [PLME-PROC] https://plme.med.brown.edu/admission-aid/application-process
- [PLME-FAQ] https://plme.med.brown.edu/plme-faq
- [PLME-ADM] https://admission.brown.edu/plme
- [BRDD] https://admission.brown.edu/brown-risd
- [BRDD-APPLY] https://risd.brown.edu/admissions/apply
- [BRDD-FAQ] https://risd.brown.edu/admissions/frequently-asked-questions
- Secondary, for the essay structure only: https://prepmaven.com/blog/applying/brown-supplemental-essays/ and https://gradpilot.com/news/brown-supplemental-essays-2026-2027
