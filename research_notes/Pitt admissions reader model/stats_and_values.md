# Pitt (Pittsburgh campus): numbers and values

Researched Oct 9–10, 2026. Every figure has its source next to it. **(secondary)** = not Pitt's own page or data; **unverified** = rests on a consultant or forum only.

CDS = Common Data Set, Pittsburgh campus:
- 2025–26 (Fall 2025 entrants): https://www.ir.pitt.edu/sites/default/files/2026-06/2025-2026%20Pittsburgh%20Common%20Data%20Set.pdf
- 2024–25 (Fall 2024 entrants): https://www.ir.pitt.edu/sites/default/files/assets/2024-2025%20CDS%20Pittsburgh.pdf

Both PDFs were read directly (text extracted from the files), not through a summary site.

## Admissions numbers
| | Fall 2025 | Fall 2024 | Source |
|---|---|---|---|
| Applicants | 64,724 (27,732 men + 36,992 women) | 60,898 | CDS C1 |
| Admitted | 38,477 (15,646 + 22,831) | 35,372 | CDS C1 |
| **Admit rate** | **59.4%** | **58.1%** | computed from C1 |
| Enrolled | 5,876 | 4,596 | CDS C1 |
| Yield | 15.3% | 13.0% | computed |
| Waitlist offered | 6,245 | 9,657 | CDS C2 |
| Waitlist accepted a place | 3,198 | 4,338 | CDS C2 |
| **Waitlist admitted** | **84** | **3,754** | CDS C2 |
| Early Decision / Early Action | none | none | CDS C21, C22: "No" |

- **Trend:** applications are rising (≈65,000 was "a record", and the chancellor expected "another record-setting group of applicants for next year") — University Times, Oct 3 2025: https://www.utimes.pitt.edu/news/nearly-1300-more-first
- **Class size:** a record 5,870 first-years in Fall 2025, 1,281 more than the year before (same article). The Fall 2026 class is *estimated* at ≈5,200 — The Pitt News, Aug 31 2026: https://pittnews.com/article/202556/news/pitt-changes-housing-guarantee-for-first-year-students/ **(secondary, estimate)**. Pitt plans 22,000 undergraduates by 2028 (same article).
- **Fall 2026 applicant/admit counts:** not published yet. The CDS 2026–27 is due around spring 2027.
- **In-state vs out-of-state:** **not published.** Pitt leaves the residency rows of C1 blank in both CDS years. The only figure found is a July 2025 projection that "approximately 60%" of the Fall 2025 class would be Pennsylvanians — https://cp.soar.com/articles/5378330/Pennsylvania/University-of-Pittsburgh-expects-record-first-year-enrollment-amidst-tuition-increases **(secondary, a forecast, not read in full)**. For scale, Fall 2021: 2,897 Pennsylvania residents, 1,838 non-residents, 192 international of 4,927 — https://pittnews.com/article/170191/news/pitt-welcomed-the-class-of-2025-as-its-largest-class-ever/ **(secondary, dated)**. There is no admit rate by residency, so none is modelled.
- **The waitlist swings with yield:** 3,754 admitted from it for Fall 2024, 84 for Fall 2025 (after the record class). It is "not a numerical waitlist" and "a clear picture of the probability for fall term admission is not currently available" — https://admissions.pitt.edu/?p=765

## Who gets in: enrolled profile (CDS 2025–26)
| | | Source |
|---|---|---|
| Sent SAT / ACT | 40.3% (2,368) / 8.3% (490) | C9 |
| SAT EBRW 25/50/75 | 650 / 690 / 720 | C9 |
| SAT Math 25/50/75 | 630 / 680 / 730 | C9 |
| SAT composite | **row left blank by Pitt**; sections summed ≈1280 / 1370 / 1450 (our approximation, used in the config) | C9 |
| SAT composite bands | 1400–1600: 40%; 1200–1399: 52%; 1000–1199: 7% | C9 |
| ACT composite 25/50/75 | 29 / 32 / 33 | C9 |
| Top tenth / quarter / half of class | 40% / 73% / 96% | C10 |
| GPA (4.0 scale) | 4.0: 59%; 3.75–3.99: 19%; 3.50–3.74: 14%; 3.25–3.49: 6%; 3.00–3.24: 1% | C11 |
| Average GPA | 4.06 (99.8% reported one) | C12 |

An average of 4.06 on a "4.0 scale" table means these are weighted GPAs, so the 59% "at 4.0" includes everyone at or above it.

## Admitted profile by school (Fall 2025, "the middle 50 percent of students offered admission")
https://admissions.pitt.edu/first-year-student/class-profile/

| School | SAT | SAT ERW | SAT Math | ACT | Weighted GPA | Applied test-optional |
|---|---|---|---|---|---|---|
| Dietrich School of Arts and Sciences | 1280–1440 | 650–730 | 620–720 | 29–33 | 3.74–4.34 | 60.5% |
| Swanson School of Engineering | 1320–1470 | 650–720 | 670–740 | 30–34 | 3.97–4.46 | 36.8% |
| School of Business | 1290–1390 | 640–710 | 640–720 | 29–32 | 3.82–4.34 | 60.3% |
| School of Computing and Information | 1310–1450 | 640–730 | 670–740 | 30–34 | 3.68–4.36 | 35.5% |
| School of Nursing | 1310–1420 | 650–720 | 640–720 | 29–32 | 4.10–4.44 | 64.9% |
| School of Public Health | 1200–1410 | 610–690 | 580–710 | 27–33 | 3.63–4.25 | 65.7% |

**No admit rate by school is published**, so the config sets none. What differs by school is the admitted range (Nursing and Swanson highest on GPA; Swanson and SCI on scores).

## Pitt next to the schools already configured
Other schools' figures are the ones in `lib/colleges/*.ts` and CLAUDE.md.

| | Admit rate | Early round | SAT middle 50% | Top tenth of class | Tests |
|---|---|---|---|---|---|
| **Pitt** | **59.4%** | none (rolling) | ≈1280–1450 (40% sent one) | **40%** | optional |
| Cornell | 9.2% | ED 20.9% | 1490–1550 | 84% | required |
| Penn | 4.9% | ED 13.3% | 1440–1550 | n/a | required |
| MIT | 4.6% | EA | 1520–1570 | 97% | required |
| Yale | 4.2% | SCEA 10.9% | 1470–1560 | 97% | required |
| Harvard | 4.2% | REA | ≈1490–1570 | n/a | required |
| Stanford | 3.8% | REA | 1520–1570 | 97% | required |

Pitt admits six times Cornell's share of applicants and about fifteen times Stanford's. Its 75th-percentile SAT is below every other school's 25th. A typical Pitt admit is not a weak version of a Stanford applicant; it is a different pool, and the model has to be calibrated to it.

## CDS C7: what Pitt weighs (identical in 2024–25 and 2025–26)
| Very Important | Important | Considered | Not Considered |
|---|---|---|---|
| Rigor of secondary school record | Talent/ability | Class rank | Interview |
| Academic GPA | Character/personal qualities | Standardized test scores | Alumni/ae relation |
| Application essay | Volunteer work | Recommendation(s) | Religious affiliation |
| | Work experience | Extracurricular activities | |
| | Level of applicant's interest | First generation | |
| | | Geographical residence | |
| | | State residency | |

The 2025–26 PDF stores the check marks as glyphs; they were decoded against the 2024–25 PDF, which has the values as text, and the two tables match row for row.

Notes:
- Essay is "Very Important" although an essay is optional for many applicants (see application_requirements.md): it counts heavily when present.
- Extracurricular activities are only "Considered", below volunteer work and paid work. That is the opposite of the elite schools' order.

## Other CDS policy lines
- C5 units: required 17 total (4 English, 3 math, 3 science, 2 foreign language, 3 electives); recommended 23 (4 / 4 / 4 / 3 / 5).
- C8: SAT/ACT "not required for admission, but considered if submitted" (2024–25 text).
- C13: $55 fee, waivable.
- C14: closing date July 30. C16: notification "on a rolling basis" (the 2024–25 CDS gives a start of Aug 30; the 2025–26 PDF shows "5/1", which looks like an entry error).
- C17: reply by May 1, or within 2 weeks if notified later.
- C18: admission can be deferred up to one year (2024–25).

## What Pitt says it looks for (its own words)
- "Every university application receives a holistic review by taking traditional measures of academic achievement into account, while also looking for what makes you unique and a good fit to attend college at Pitt." — https://admissions.pitt.edu/first-year-student/
- "We look for a solid senior year curriculum as part of our university admissions review." — same page
- "Each applicant will receive a comprehensive individual review"; "those who submit test scores and those who apply test-optional receive equal consideration." — https://admissions.pitt.edu/?p=8271
- Without scores, the review leans on "grade trends, curriculum rigor, and Honors, AP, IB, or post-secondary courses", activities and responsibilities, and the personal statement — https://admissions.pitt.edu/test-optional/ (paraphrased by the fetch; the phrases are the page's)
- Kellie Kane, then executive director of admissions (Pittwire, Aug 10 2020 — **dated**): "one activity that really meant something"; "Experience doesn't have to be starting a club or being class president"; an activity "could be taking care of siblings, going to work to finance their education or to pay bills in the household. That's as important and as impressive as being captain of a soccer team." — https://www.pittwire.pitt.edu/pittwire/features-articles/test-optional-admissions-expanded-to-most-programs-fall

## Hooks
| Hook | Evidence | In the config |
|---|---|---|
| Legacy | CDS C7 alumni relation: **Not Considered** | hidden (`hookLabels.legacy: null`) |
| Faculty/staff child | nothing published on admission (only tuition benefits) | hidden: no evidence, no tip |
| Recruited athlete (ACC, Division I) | nothing published on how athletics enters admission; talent/ability is "Important" | relabelled, "a plus" with no size, never decisive below the academic range |
| First-gen / low-income | first generation "Considered" | changes how achievements are read |
| Pennsylvania residency | state residency "Considered"; no in/out-of-state admit numbers | tie-breaker at most |
| Demonstrated interest | "Important" | we don't collect visits or contact, so its absence is never a negative |
| Interview | "Not Considered"; none offered | nothing missing |
| Sibling | nothing published | noted, not weighted |

## Open questions
- In-state vs out-of-state admit rates (unpublished).
- Admit rates by school (unpublished; only admitted ranges).
- Whether an applicant not admitted to their school (say Nursing) is offered another Pittsburgh school. Nothing on Pitt's pages says so; not modelled.
- A "request for more information" (mid-year grades) status is described only in a College Confidential post said to be from a Pitt staffer and in a consultant blog quoting Pitt (https://www.ivycoach.com/the-ivy-coach-blog/early-decision-early-action/what-to-do-after-university-of-pittsburgh-waitlist-or-rejection/) — **unverified**, so it isn't one of our decisions.
- Fall 2026 counts and the 2026–27 CDS.
- Swanson's recommended high school courses: no current official list found (see application_requirements.md).
