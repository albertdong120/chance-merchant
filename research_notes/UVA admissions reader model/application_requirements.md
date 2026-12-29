# University of Virginia: application requirements (Fall 2027 entry, 2026–27 cycle)

Source keys as in stats_and_values.md. [DI] = https://admission.virginia.edu/admission/deadlines-instructions (Wayback copy of 12 Jul 2026, which already speaks of "Fall 2027").

## Application and rounds
- Common Application only ("The University of Virginia accepts applications from first-year and transfer students through the Common Application") [DI].
- Early Decision (binding) and Early Action (non-binding, unrestrictive): student deadline November 1, school documents November 8; ED by December 15, EA by February 15. Regular Decision: January 5 / January 10, decisions by April 1 [DI].
- Change of plan between ED and EA by November 6; change of school by November 22 (early) or January 15 (RD) [DI, FAQ].
- Decisions: ED and EA "admit, deny, or defer"; RD "admit, deny, or waiting list" [DI].
- Honor statement signed before submitting the Common App; generative AI may help "brainstorm essay topics or check for grammar mistakes" but nothing may be pasted from it [DI].

## Schools a first-year applies to (one)
"There are eight undergraduate schools at UVA. First-year applicants can apply to: College of Arts & Sciences, School of Architecture, School of Engineering, School of Nursing, Kinesiology. Those interested in the McIntire School of Commerce, Batten School for Leadership and Public Policy, School of Data Science, or programs in the School of Education and Human Development other than Kinesiology should apply to the College of Arts and Sciences." [DI]

- The School of Data Science does **not** admit first-years. Its Assured Enrollment pilot (from the Class of 2030) is for students already enrolled (https://datascience.virginia.edu/bsds/assured-enrollment).
- "First year applicants applying to the College of Arts and Sciences, and Schools of Architecture, Education (Kinesiology), Engineering, and Nursing are reviewed by separate admission teams." [CQ] "Students applying to different UVA schools… are not in the same application pool and are not competing with one another." [RP]
- First-year enrollment targets "for 2024": Arts and Sciences 3,015, Architecture 95, Education (Kinesiology) 60, Engineering 725, Nursing 75 [RP]. Class of 2030 EA admits by school: A&S 5,261, Engineering 1,604, Architecture 133, Nursing 81, Kinesiology 72 [EA30]. No admit rate by school is published, so there is one calibration.
- "You may list two academic interests in addition to your undergraduate school choice. Unless you are applying to the School of Nursing or Kinesiology program, you will not declare a major at UVA until the end of your first or second year." [DI] → `majorChoices: 2` (1 for Nursing and Kinesiology).

### Coursework expectations
UVA's admission pages give no school-specific high-school course requirement (checked: [DI], [CQ], [FAQ], the High School Student page, Wayback Apr 2025). What exists:
- All applicants: "Take the best program available to you in your core subjects… English, math, foreign language, social studies, and science" (High School Student page). CDS C5: 4 English, 4 mathematics, 2–4 science, 2–4 foreign language, 1–3 social studies (required / recommended) [CDS25].
- Engineering: the first-year core is Calculus I and II, general chemistry with lab, physics with lab, programming and engineering foundations, with a math placement test covering precalculus through Calculus II (https://engineering.virginia.edu/undergraduate-study/current-undergrads/new-students, read as a search summary **(secondary)**). Read readiness as the strongest mathematics and science available; this is our reading, not a stated rule.
- Nursing, Kinesiology, Architecture: no first-year course requirement found.

### Majors
Scraped from https://www.virginia.edu/majors-minors/ (Oct 2026). Each entry was grouped by the site its link points to: engineering.virginia.edu → Engineering (11); arch.virginia.edu → Architecture (3); nursing → Nursing; education (Kinesiology) → Kinesiology; everything else (69, including Commerce, Public Policy and Leadership, Data Science and the other B.S.Ed. programs) → the College. Minor-only fields, School of Continuing and Professional Studies degrees and certificates are left out. Whether the Common App's academic-interest drop-down also lists minor-only fields is unverified.

## Testing
"If you're applying for first year admission for Fall 2027, you'll have the choice of sharing or not sharing standardized test scores. Whichever path you choose, we'll consider your application with care and respect, and you won't be disadvantaged because of the choice you've made." [DI] Renewed one cycle at a time (Fall 2026 wording in [FAQ]). The choice can be changed by November 22 / January 15. SAT superscored by section; ACT reported as on the score report [FAQ] (the deadlines page says the system recalculates the ACT composite; the two pages differ). AP and IB scores may be self-reported [DI]. → `testRequired: false`; a file with no score is never marked down.

## Recommenders
"We require the secondary school report and one teacher evaluation from an academic subject teacher for each first-year application." A counselor recommendation "can be submitted with the secondary school report"; "If your counselor is unable to provide a written recommendation… a counselor recommendation is not required for your application to be reviewed." [DI] Extra letters are welcome, but "we prefer letters that provide insight into your classroom style" [FAQ]. → `requiredRecommenders: { teacher: 1 }` with the counselor in `recommenderNote`.

## Interviews
"While prospective students are welcome to visit for an information session and tour, we do not offer interviews." [FAQ] A missing interview is never held against a student.

## Essays
- Common App personal statement (650 words).
- **No university-wide supplement since 2025–26.** UVA spokesperson Bethanie Glover: "after the 2024-2025 admissions cycle, the University removed the supplemental essay asking about an individual's background", "to help reduce stress and anxiety of high school students during the college application process"; the paper adds "the removal of the supplemental essays for all the schools except for a single creative prompt for the School of Nursing" [CD30]. So the "UVA question chosen from several" asked about doesn't exist this cycle, and nothing is modelled for it.
- **School of Nursing** (the only one). The wording is **unverified**; UVA's site doesn't print it (it is inside the Common App):
  - College Transitions (20 Aug 2026, titled 2026–27): "Describe a health care-related experience or other significant interaction that deepened your interest in studying Nursing." It says UVA published a 300-word limit, "though some guides list 250". https://www.collegetransitions.com/blog/uva-supplemental-essay-prompts/
  - College Essay Advisors (2026–27): a different wording, "In the field of nursing, you will encounter and impact real human lives. Please explain why you feel this is important as you choose this field as your future." (≈250 words). https://www.collegeessayadvisors.com/supplemental-essay/university-of-virginia-uva-supplemental-essay-prompt-guide/
  - Used: the first wording with 300 words (`uva_nursing`). Recheck inside the Common App.
- No "why UVA" question → `noWhyUsEssay: true`.

## Arts and architecture material
- Arts supplement through SlideRoom, optional, "intended for those who plan to engage seriously in the University's arts departments… Completed portfolio evaluations are shared with the admission committee and are considered as part of the overall application review" [DI]. 2024–25 guidelines: dance, studio art, drama (acting; design and technology), music (instrumental and voice); "reviewed by our arts faculty and are considered in the holistic application review" (https://admission.virginia.edu/sites/admission/files/2024-09/UVA%20Architecture%20and%20Arts%20Supplement%20Guidelines%202024-2025.pdf). → `artsPortfolioKinds: ["music", "visual_art", "dance", "theater"]`.
- Architecture: "First-year applicants cannot submit a portfolio" (same PDF); portfolios are only for transfer applicants to the Architecture major [DI].
- "We do not accept resumes, research papers, or supplemental application items that do not fit the criteria for arts supplements." [DI]

## Residency question
"If you wish to claim entitlement to Virginia in-state educational privileges pursuant to the Code of Virginia… you must complete the residency section of the application." [DI] Our form derives the group from Country and State (State required at UVA, as at Berkeley); it isn't Virginia's legal domicile test.

## Programs decided at admission
- **Echols Scholars (College of Arts & Sciences):** "All applicants to the College of Arts & Sciences' first-year class are automatically reviewed for selection to the Echols Scholars Program. There is no special application form required and all decisions regarding selection are made exclusively by the University's Office of Admission." About 200 a class, no fixed target; notified with the offer (https://echols.as.virginia.edu/admission-echols-scholars-program). → an outlook on the report (`undergradSchools[].honorsCollege`).
- **Rodman Scholars (Engineering):** "the honors program for the top 5 percent of each class in the School of Engineering" (https://engineering.virginia.edu/offices-programs/rodman-scholars-program/about, Wayback Nov 2025); "All undergraduate applicants to the School of Engineering and Applied Sciences (SEAS) are automatically considered… Nothing additional must be submitted beyond the standard UVA application" (Rodman FAQ, Wayback Mar 2024). → an outlook.
- **Jefferson Scholarship:** separate nomination and selection by the Jefferson Scholars Foundation; notes only.
- No program changes the admission decision itself.
