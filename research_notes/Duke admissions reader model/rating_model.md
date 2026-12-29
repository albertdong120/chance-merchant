# Duke: how files are rated, and how we model it

## 1. What is public

Primary source: The Chronicle, Feb 2024, quoting an email from then-dean Christoph Guttentag: https://www.dukechronicle.com/article/2024/02/duke-university-undergraduate-admissions-changes-numerical-rating-standardized-testing-essays-covid-test-optional-ai-generated-college-consultants

- **Before 2024**: "the Duke admissions office would assign numerical ratings of one to five on six different categories: curriculum strength, academics, recommendations, essays, extracurriculars and test scores. Applicants would then receive a total score out of 30 by adding up each category's numerical rating."
- **Now**: "the only categories given numerical ratings now are the four categories that remain: 'the strength of a student's curriculum, their grades in academic courses, their extracurricular activities and the letters of recommendation.'"
- **Essays**: "Essays are very much part of our understanding of the applicant, we're just no longer assuming that the essay is an accurate reflection of the student's actual writing ability." They are used to "help understand the applicant as an individual rather, not just as a set of attributes and accomplishments"; the office values essays that give "insight into who the unique person is whose application we're reading"; "content and insight matter more than style." "Because of that they are not given a numerical rating, but considered as we think holistically about a candidate as a potential member of the Duke community."
- **Scores**: "Standardized tests (SAT or ACT) are considered when they're submitted as part of the application."
- **What the numbers are for**: "There are naturally many, many more factors that are taken into account when making admissions decisions — these are just a partial but useful way of thinking [of] applicants in the context of the pool as a whole… something similar to looking at a player's various statistics, which only give you a partial picture of the player's contribution to the team." Historically the ratings have been "valuable in helping to identify competitive applicants."
- **Why**: generative AI and admissions consultants; "The Supreme Court decision was absolutely not a factor."

Corroboration:
- Inside Higher Ed, 21 Feb 2024, with a university spokesperson confirming: https://www.insidehighered.com/news/quick-takes/2024/02/21/duke-stops-assigning-numeric-values-essays-test-scores
- The Chronicle, 31 Mar 2026: "This is also the second application cycle where students are no longer given numerical ratings on essays and standardized testing scores" (https://dukechronicle.com/article/duke-university-regular-decision-class-of-2030-acceptance-rate-3-percent-admits-students-20260331). That count doesn't match Feb 2024's "The change went into place this year" (which makes the Class of 2030 the third cycle). Either way the change is still in force in 2026.
- The Chronicle, 10 Apr 2026: "Duke stopped assigning numerical scores to the essays submitted by applicants in 2024"; Duke "does not use artificial intelligence for any step of the admissions process outside of organizing applications" and "rarely sees applicants who do not submit competent essays" (interim dean Kathy Phillips): https://dukechronicle.com/article/duke-chronicle-admissions-officers-discuss-enrollment-targets-challenges-in-arts-and-sciences-council-diversity-artificial-intelligence-transfers-academics-20260410
- Guttentag's Feb 2025 podcast interview covers "what their 1-5 rubric is… they used to assess six areas and assign numbers but now they have four main categories", "the difference between being a competitive applicant versus being a compelling applicant", and a question premised on one reader being able to deny a file alone: https://yourcollegeboundkid.com/2025/02/05/interview-217-christoph-guttentag-on-understanding-how-duke-makes-admissions-decisions/ We read the **show notes only**; no transcript is posted. The notes also say "1-6 rating scale" once, which we take as a slip for six categories.
- Duke's own "five primary factors" (https://admissions.duke.edu/what-we-look-for/): rigor, grades, letters, extracurriculars, and "the quality of thought and expression in the application essay". The first four are exactly the four rated categories.
- CDS 2025–26 C7: the four rated categories are all Very Important; essay is Important; scores are Considered.

## 2. What is not public

- **Which end of the scale is strongest.** No source we could read says. "A total score out of 30" and every secondary account read 5 as the top; we model **5 = strongest** and say on the report that Duke hasn't published it. If a source shows 1 is best, flip `best` and the anchors.
- **Whether the four ratings are still added up.** The 2024 article describes the sum in the past tense and says only that the four categories are still "given numerical ratings". Inside Higher Ed says Duke "is still using the point system… for the remaining… categories". We show a total out of 20 and label it as the old method carried forward.
- **Anchors**: what earns a 5 or a 3 in any category. None published.
- **What a total means**: no cut-off has ever been published. Consultant sites give thresholds; **unverified**, not used.
- Half points, the number of readers per file, and how committee uses the numbers. The podcast notes imply a single first reader can end a file; unconfirmed.
- Any overall or personal rating. None is described.

## 3. What we built, and why

Duke is the "partly documented" case in ADDING_A_COLLEGE.md §4: real categories and a real scale size, our anchors.

| Rating | Scale | Source |
|---|---|---|
| CURR — Curriculum strength | 1–5 | Duke's category and scale; our anchors |
| GRADES — Grades in academic courses | 1–5 | Duke's category and scale; our anchors |
| REC — Recommendations | 1–5 | Duke's category and scale; our anchors (letters aren't seen, so inferred) |
| EC — Extracurricular activities | 1–5 | Duke's category and scale; our anchors |
| **Total** | 4–20 | Duke's method before 2024 (six categories to 30), applied to the four still rated; computed in code |
| HOL — Holistic read | 1–5 | **ours** |

`best: "high"`, `modifiers: "none"` (whole numbers, as the Chronicle describes).

**Why a holistic rating of our own.** Our reports need something the decision follows. Duke's sum can't be it: Guttentag calls the ratings "partial", says "many, many more factors" decide, and distinguishes a competitive applicant (what the numbers identify) from a compelling one (what gets admitted). And the two things Duke now reads without a number, the essays and a submitted score, have to live somewhere. HOL holds them, with personal qualities and fit with Duke, on the same 1–5, 5-strongest scale so the card reads one way. The report's note says it is ours.

**Why not an essay or test rating.** Duke dropped both. No deterministic TEST rating; a score is context inside GRADES/HOL prose and the facts line, and a missing score is neutral (Duke: "will not be at a disadvantage").

**Why show the total.** It is the one concrete thing known about Duke's process. It is summed in code from the clamped ratings (`readerRubric.total`, a general optional field), so the model can't mis-add, and no other school is affected.

### Anchors (ours), with the reasoning

- **CURR** is relative to what the school offers: Duke's "best available and most challenging courses", five academic courses a year, "advanced-level work in as many areas as reasonable, regardless of your intended major". 5 = the hardest programme the school offers across all five core areas; 4 = most demanding in most areas; 3 = solid college-prep with some advanced work. Pratt: calculus is required and physics strongly recommended, so a Pratt file without calculus can't be above 3.
- **GRADES**: "individual grades in academic courses, overall GPA, and class rank (when available)". 5 = essentially all A's in that programme. Duke publishes no GPA or rank data (C10–C12 blank), so no percentage anchors are given.
- **REC**: counselor plus two core-subject teachers. Inferred, as at every school.
- **EC**: "well-rounded and well-lopsided", "sustained commitment rather than a long list", school, community, family and work all count.
- Expected spread in Duke's pool: most serious applicants are 4s and 5s on CURR and GRADES (the ratings "identify competitive applicants"), so the total separates the competitive from the rest and doesn't separate admits from the many competitive denials.

### Decision calibration

Targets (stats_and_values.md): 4.7% overall, 3.7% RD, 13.8% ED with about half the class from ED; ED denies most non-admits (Class of 2022: 73% of non-admits denied, 27% deferred); ≈90–110 waitlist admits a year; deferred applicants are admitted at a meaningful rate.

- **Total** (our thresholds, not Duke's): 17+ of 20 = competitive; 15–16 competitive only with a 5 on HOL or a hook; 14 or less not competitive.
- **RD**: HOL 5 with a competitive total → Accept. HOL 4 → Accept only with something distinctive (EC 5, a total of 19–20 with a clear reason to choose this student, or a hook); otherwise Waitlist. HOL 3 → Reject (Waitlist only at a total of 19–20). HOL 1–2 → Reject.
- **ED** (about half a step): HOL 5 → Accept. HOL 4 with a competitive total → Accept if the file has any clear strength beyond the academics; otherwise Defer. HOL 3 → Reject, or Defer if the total is 18+ and senior grades or the full pool would settle it. Below → Reject.
- Check against the numbers: HOL 5 is meant to be rare (a few percent of applicants). HOL 4 is common among competitive files, so in RD most HOL 4s are not admitted, which is what 3.7% requires; in ED most competitive HOL 4s are, which is what ≈12% of non-QuestBridge early applicants requires.

No per-school shift: Duke says Trinity and Pratt are equally hard to enter. Pratt changes CURR only.

## 4. To recheck

- The scale direction and whether the sum is still used: a transcript of the Feb 2025 podcast would settle both.
- The thresholds above, against real outcomes when we have them.
- Whether Duke's new dean (Guttentag left after ≈33 years; Kathy Phillips is interim) changes the rubric.
