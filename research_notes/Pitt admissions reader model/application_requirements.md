# Pitt (Pittsburgh campus): application requirements, 2026–27 cycle (Fall 2027 entry)

Researched Oct 9–10, 2026. "The Fall 2027 Application is open!" — https://admissions.pitt.edu/apply/first-year/

## Rolling admission: no rounds
- "The University of Pittsburgh operates on a rolling admission policy"; "there's no set deadline for applying to Pitt"; "We review all university applications and make admissions decisions throughout the year." — https://admissions.pitt.edu/first-year-student/
- No Early Decision and no Early Action (CDS 2025–26 C21, C22: "No"). The CDS lists a closing date of July 30 (C14).
- Turnaround: the "average turnaround time to hear from the admissions committee is about 8-10 weeks" once the file is complete — https://admissions.pitt.edu/update/
- Reply by May 1, or within two weeks if admitted later (CDS C17).

### Does applying earlier help?
- Pitt says so, without a number: "Submitting your application sooner can increase your chances for admission" — https://admissions.pitt.edu/application-tips/
- **December 1** is the date that matters: applicants who "complete and submit an application for admission and all required materials by December 1" are "automatically considered for University of Pittsburgh academic scholarships" (first-year page), and get "priority consideration" for the Frederick Honors College (https://admissions.pitt.edu/honors/).
- Guaranteed Admissions Programs: "Given the competitiveness of Pitt's guarantees, we strongly advise applying for admission early in your senior year of high school." — https://admissions.pitt.edu/guaranteed-admissions-programs/
- Space: the Options Program exists because Pitt has more qualified applicants than Pittsburgh places (below).
- **How it's modelled:** you chose a single rolling round. `roundPolicy.regular` quotes the above, gives timing no numeric boost (none is published) and tells readers to read the file as one completed in the fall.

## The decisions Pitt issues
| Decision | Evidence | Modelled as |
|---|---|---|
| Admit to the chosen first-year school, Pittsburgh campus | first-year page | Accept |
| Waitlist | "the Admissions Committee nominates students for the wait list"; unranked — https://admissions.pitt.edu/?p=765 ; CDS C2 | Waitlist |
| **Options Program**: a regional-campus offer | "The Options Program is the University of Pittsburgh's response to the increasing number of highly qualified students"; offered to "students whose academic profile suggests they could benefit"; applicants are reviewed for the other campuses in their ranked order, which "may result in an offer of admission to the second-, third-, or fourth-ranked campus" — https://www.johnstown.pitt.edu/node/844 . "If a student is not accepted to the Pittsburgh campus, they are optioned to the regionals" — University Times, https://www.utimes.pitt.edu/node/5901 **(seen in search excerpt)** | Regional campus |
| Deny | implied by C1 | Reject |
| Request for more information (mid-year grades) | forum and consultant only — **unverified** | not modelled |
| Admission to a different Pittsburgh school | no evidence | not modelled |

The application asks students to "rank your campus preferences" (first-year page), and the waitlist page says the regional campuses "often offer admission to students placed on the Pittsburgh campus waitlist".

## Application
- **Platform:** the Pitt Application or the Common Application: "we do not prefer one over the other." $55 fee.
- **STARS** (self-reported academic record): "required of all first-year applicants"; "fill it out to match your transcript exactly."
- **Tests:** test-optional "through Fall 2028" for first-year applicants on all campuses. "Applying test-optional to Pitt will not impact your likelihood of acceptance, financial aid or scholarships awarded", nor "admission to our Frederick Honors College, or most Guaranteed Admission Program considerations" — https://admissions.pitt.edu/?p=8271 . With scores: "We will take your highest ACT composite score and your highest SAT superscore." The choice can't be changed once review starts (https://admissions.pitt.edu/test-optional/). Exceptions: the Medicine, Dental Medicine and Physician Assistant guarantees need scores.
- **Essay / personal statement:** no prompt and no stated limit: "Applicants are welcome to submit anything that helps tell their story"; "Share information not included elsewhere in your University of Pittsburgh admissions application." The Common App essay is accepted instead. It is **required** for test-optional applicants, international applicants, scholarship consideration and Frederick Honors College consideration, and otherwise optional — https://admissions.pitt.edu/personal-statement/ (that page is headed for the Fall 2026 cycle). Common App lists Pitt as "No personal essay required" — https://www.commonapp.org/explore/university-pittsburgh/
- **No supplemental essays** and no "why Pitt" question. (The 2020 Pittwire article mentions "short answers" for test-optional applicants; the current pages mention only the personal statement.)
- **Recommendations:** not required ("No letter of recommendation required", Common App). "We will take letters of recommendation", useful when "they're telling us something that we're not already seeing on a student's transcript" (Kane, 2020, Pittwire — dated). CDS: "Considered".
- **Interview:** none; "Not Considered" (CDS).
- **Activities:** the Common App list or the Pitt application's equivalent. No separate resume.
- **Arts portfolio:** none described on the first-year pages; `acceptsArtsPortfolio: false` (recheck).

## First-year entry schools and majors
Six schools admit first-years: Dietrich School of Arts and Sciences, School of Business, School of Computing and Information, Swanson School of Engineering, School of Nursing, School of Public Health — https://www.undergradstudies.pitt.edu/about/about-undergraduate-programs-pitt . Students aiming for Education, Health and Rehabilitation Sciences, Pharmacy, Social Work or Public and International Affairs "begin their University studies in the Kenneth P. Dietrich School of Arts and Sciences taking prerequisite courses."

Majors (https://academics.pitt.edu/undergraduate-programs, plus school pages):
- **Dietrich:** ≈60 majors (full list in `lib/colleges/pitt.ts`), including five offered jointly with SCI (Computational Biology, Computational Social Science, Data Science, Digital Narrative and Interactive Design, Physics and Quantum Computing) and Law, Criminal Justice, and Society (with General Studies). We add four "Pre-" entries for the paths that move to another school later; those labels are ours.
- **Swanson:** Bioengineering, Chemical, Civil, Computer, Electrical, Engineering Science, Industrial, Materials Science and Engineering, Mechanical. "All students are admitted to the First Year Engineering Program as undecided engineering majors" and choose after a common first year (2.00 GPA) — https://www.engineering.pitt.edu/first-year/advising/choosing-a-major/ . That page speaks of eleven departments or programs; we list the nine on the academics page.
- **Business:** Accounting, Business Analytics (since Fall 2023), Business Information Systems, Finance, Global Management, Human Resources Management, Marketing, Supply Chain Management — https://www.cba.pitt.edu/academics/majors
- **SCI:** Computer Science, Information Science, Data Science and the joint majors above — https://www.sci.pitt.edu/academics/undergraduate-majors/minors
- **Nursing:** BSN only.
- **Public Health:** BSPH only; 120 service hours; 234 first-years in Fall 2025 — https://www.publichealth.pitt.edu/news/undergrads-embrace-public-health-pitt

Whether the application asks for one intended major or more wasn't confirmed; the config asks for one.

### Preparation by school
- **University:** CDS C5 (see stats_and_values.md).
- **Nursing:** 4 English, 4 mathematics (through at least precalculus), 3 social studies, 3 laboratory science including chemistry and biology, 5 academic electives; two units of a foreign language "highly recommended"; statistics, anatomy and physiology, genetics or a computer class recommended — https://www.nursing.pitt.edu/admissions/high-school **(read through a search excerpt; the page returned 404 to a direct fetch — recheck)**.
- **Swanson:** no current official list of high school courses was found. The first-year curriculum is calculus, physics, chemistry and two engineering courses, with an ALEKS math placement. The config therefore tells readers to look for the most advanced math and science available, and says nothing is "required".
- **Business, SCI, Public Health:** nothing school-specific found.

## Frederick Honors College (modelled as a separate outlook)
- Indicate interest on the application; "a candidate's entire admissions portfolio is carefully reviewed": "weighted GPA, high school curriculum rigor, SAT/ACT scores (if applicable), class rank (if applicable), extracurriculars, and the essay" — https://admissions.pitt.edu/honors/
- "While there are no minimum academic requirements for consideration, admission to Frederick Honors College is highly competitive."
- Average student: "1450-1500 SAT and/or a 34 ACT, plus a 3.80 unweighted GPA"; about 700 first-years enter each fall — https://www.frederickhonors.pitt.edu/admissions/first-year-admissions
- Priority by December 1; notified "at any time following general acceptance to the University but no later than March 1". Later applicants are considered "based upon availability of remaining openings" and hear only if admitted.
- **So:** it is decided from the same file but after, and separately from, admission. The report shows an outlook (likely / possible / unlikely), never part of the decision.

## Guaranteed Admissions Programs (not modelled)
https://admissions.pitt.edu/guaranteed-admissions-programs/ — 21 first-year guarantees to Pitt graduate and professional schools, requested from a dropdown on the application. "Only applicants selected for a guaranteed program will receive notification." Examples of the stated criteria:

| Program | Criteria at admission |
|---|---|
| Medicine | apply by Oct 15; highest GPA in the class and SAT 1500 / ACT 34; supplement due Nov 1; interviews in March; scores required |
| Dental Medicine | top 10% and SAT 1470 / ACT 33; complete by Jan 15; scores required |
| Physician Assistant | top 10% and SAT 1500 / ACT 34; by Dec 15; no test-optional |
| Engineering | SAT 1490 / ACT 34 and top 10%; or top 5% without scores |
| Nursing | top 10% and SAT 1450 / ACT 33; GPA and rigor if unranked or test-optional |
| Law | top 10% and SAT 1360 / ACT 30 |
| Business | top 10% and SAT 1410 / ACT 31, or an "A" average in a rigorous curriculum |
| Physical Therapy | top 10%; 30 students a year |
| Public Health | top 10% or 3.8 unweighted |

They are a separate selection with their own conditions in college (GPA, MCAT/LSAT, interviews), and several are decided by the professional school months later. That makes them a different prediction from admission, so they are left to the notes.

## Merit scholarships (not modelled)
https://financialaid.pitt.edu/types-of-aid/scholarships/ — automatic consideration for files complete by December 1 with an essay; criteria are weighted GPA, rigor, rank, scores and "holistic factors"; "only selected students are notified", "anytime between late-October and March 1". The Rees-Chancellor's Scholarship goes to Frederick Honors admits after an interview (decision by April); the Stamps Scholarship takes five Pennsylvania students (application Nov 15). None is part of the admission decision.
