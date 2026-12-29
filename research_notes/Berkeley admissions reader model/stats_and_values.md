# UC Berkeley: numbers, values, hooks (researched 11–13 Oct 2026)

Sources are primary unless marked **(secondary)**. Rates marked "our arithmetic" are divisions of two published counts.

## 1. Admit numbers

| | Applicants | Admits | Rate | Source |
|---|---|---|---|---|
| Fall 2026, UC count (preliminary, "admission offers as of June 17, 2026") | 133,128 | 13,967 | 10.5% (our arithmetic) | applicants: https://www.ucop.edu/institutional-research-academic-planning/_files/factsheets/2026/table-1a-undergraduate-application-summary-counts.pdf · admits: https://www.ucop.edu/institutional-research-academic-planning/_files/factsheets/2026/admissions-fact-sheet-data-tables.pdf (table 1a) |
| Fall 2026, Berkeley's own page ("an enrollment estimate… as of 8/2026") | 133,157 | 13,992 | "11%" | https://admissions.berkeley.edu/apply-to-berkeley/student-profile/ |
| Fall 2025 | 126,864 | 14,524 | 11.4% | Common Data Set 2025–26, C1: https://docs.google.com/spreadsheets/d/1INsGFH6MhaO-MFMBZ1Dngcn84FeN-hc0BLS0-v8TL_k/ (linked from https://opa.berkeley.edu/campus-data/common-data-set) |
| Fall 2025, Berkeley's profile page | 126,843 | 14,502 | "11%" | student-profile page |

- Enrolled, fall 2025: 6,687 (2,965 men, 3,722 women as reported). CDS C1.
- The UC count "is subject to change as campuses continue to admit students from their waitlists". Final fall 2026 numbers come with the CDS 2026–27 and the December enrollment release.
- The config uses the UC count (10.5%), because it is the only one split by residency.

### By residency (fall 2026, UC tables above; rates are our arithmetic)

| Group | Applicants | Admits | Rate |
|---|---|---|---|
| California residents | 76,201 | 9,445 | 12.4% |
| Other U.S. ("Domestic US") | 31,707 | 3,155 | 9.95% |
| International | 25,220 | 1,367 | 5.4% |

- Admitted class: 68% California, 23% other U.S., 10% international (UC table 1b).
- The CDS leaves the C1 residency rows blank ("State applicant data not yet available").
- UC's groups follow residency for tuition and visa status; ours are derived from the Country and State on the form (see application_requirements.md).

### By college (freshman entrants, academic year = fall of that year)

Berkeley Office of Planning and Analysis, "UG Admissions" dashboard: https://public.tableau.com/app/profile/opaucb/viz/UGAdmissions/ExecSummary (reached from https://opa.berkeley.edu/undergrad-admissions; the view exports at `https://public.tableau.com/views/UGAdmissions/ExecSummary.csv?:showVizHome=no`). It publishes rates, not counts.

| College | 2025–26 admit rate | 2024–25 | 2025–26 yield |
|---|---|---|---|
| Haas School of Business | 5.18% | 3.90% | 57.5% |
| College of Engineering | 6.81% | 7.26% | 55.0% |
| College of Computing, Data Science, and Society | 7.26% | 4.39% | 62.5% |
| College of Environmental Design | 8.36% | 7.71% | 51.9% |
| College of Chemistry | 12.06% | 11.43% | 45.1% |
| College of Letters and Science | 13.91% | 14.57% | 43.4% |
| Rausser College of Natural Resources | 18.08% | 16.55% | 45.8% |

- Fall 2026 by college is not out. The college rates are against an overall 11.4%, the config's overall rate is 10.5%, so each college's share of the pool is scaled against its own year (`admitRateOf`).
- No rates by major, by college and residency together, or admitted GPA by college were found on a Berkeley or UC page. Consultant sites and the San Francisco Chronicle publish major-level figures from UC data; not used.
- CDSS moved from 4.4% to 7.3% in one year, so its tier in the decision rule is the least stable.

### Waitlist (CDS C2)

| | Offered | Accepted | Admitted | Source |
|---|---|---|---|---|
| Fall 2025 | 9,102 | 6,479 | 0 ("Updated May 2026") | CDS 2025–26 C2 |
| Fall 2024 | 10,894 | 7,853 | 26 | **(secondary)** consultant summaries of the CDS 2024–25; not read here |
| Fall 2023 | 7,001 | – | 1,191 | **(secondary)**, same |

- Not ranked (CDS; https://admissions.berkeley.edu/decision-guide/).
- 9,102 / 126,864 = 7.2% of the fall 2025 pool: `outcomeShares.regular.middle`, flagged `estimated` because it is a year old.

### No early round

CDS C21 (Early Decision) and C22 (Early Action): both "N".

## 2. Academic profile

- Admitted class, fall 2026, middle 50%: unweighted GPA 3.90–4.00, weighted GPA 4.36–4.72; "These are not benchmarks." Also 74% from public schools, 5% rural, 23% first generation (the labels and values are separate on the page; the pairing is by order). student-profile page.
- A 4.72 cannot be a capped GPA (the cap adds at most 8 semester points), so the published weighted figure is the fully weighted UC GPA. Our inference; the page says only "Weighted GPA".
- Enrolled first-years, fall 2025 (CDS C11, 4.0 scale): 39.8% at 4.0; 50.1% at 3.75–3.99; 8.1% at 3.50–3.74; 1.4% at 3.25–3.49; 0.6% lower. Average 3.9 (C12).
- No SAT/ACT ranges (C9 blank; test-blind). No class-rank data (C10 blank).

## 3. Berkeley next to the schools already in `lib/colleges/`

Overall rate, early round, SAT middle 50% and testing as each config has them (Oct 2026).

| School | Overall | Early round | SAT | Testing |
|---|---|---|---|---|
| Vanderbilt | ≈4.1% | ED I / ED II | 1510–1560 | optional |
| Stanford | 3.8% | REA | 1520–1570 | required |
| Caltech | 3.8% | REA | 1550–1580 | required |
| Harvard | 4.2% | REA | 1490–1570 | required |
| Yale | 4.2% | SCEA | 1470–1560 | required |
| Princeton | 4.4% | SCEA | 1490–1560 | optional |
| UChicago | 4.5% | EA / ED I / ED II / SSEN | 1500–1560 | optional, No Harm |
| MIT | 4.6% | EA | 1520–1570 | required |
| Duke | 4.7% | ED | 1510–1570 | optional |
| Penn | 4.9% | ED | 1440–1550 | required |
| Johns Hopkins | 5.1% | ED I / ED II | 1530–1565 | required |
| Brown | 5.6% | ED | 1470–1550 | required |
| Dartmouth | 5.8% | ED | 1440–1550 | required, local norms |
| Northwestern | 7.5% | ED | 1520–1560 | optional |
| Rice | 7.7% | ED I / ED II | 1510–1560 | recommended |
| Cornell | 9.2% | ED | 1490–1550 | required |
| **Berkeley** | **10.5%** (CA 12.4%, other U.S. 10.0%, international 5.4%) | **none** | **none: test-blind** | **not used** |
| Carnegie Mellon | 11.1% | ED | 1500–1560 | by school |
| Georgetown | 13.0% | EA (denies nobody) | 1405–1530 | required, one sitting |
| Pitt | 59.4% | none (rolling) | 1280–1450 | optional |

**Pool tier.** Neither existing tier fits as it stands:
- By rate Berkeley sits between Cornell and Carnegie Mellon, both on the default tier, and its colleges span 5%–18% like Carnegie Mellon's. Most applicants are denied and most of those are qualified ("we are unable to accept all the vastly qualified students who apply"). So "broad" (Pitt, 59%) is wrong.
- But the default tier tells the academics reader that academics are "a BAR, not a ranking", and at Berkeley the record is the heaviest factor: rigor and GPA are "Very Important" on C7, and the faculty study of the 2004 cycle found "Readers gave applicants' grades the most weight in assigning read scores" (Hout 2005). The pool is also wider than a private university's (one application reaches nine campuses; in 2004 the modal score was "UC-qualified but not Berkeley-qualified").
- Decision: the default tier (rank before rating, `outcomeShares`), plus `weighting` from C7 and a new general field `academicsRead: "primary"` that gives the academics reader a third text. No yield or top-tenth comparison is made: Berkeley reports no class rank.

## 4. CDS C7 (2025–26)

| Importance | Factors |
|---|---|
| Very Important | rigor of secondary school record; academic GPA; application essay |
| Important | extracurricular activities; character/personal qualities; volunteer work; work experience |
| Considered | recommendations; talent/ability; first generation; state residency; standardized test scores (see note) |
| Not Considered | class rank; interview; alumni/ae relation; geographical residence; religious affiliation; level of applicant's interest |

Note on tests: C7 ticks "Considered" with the footnote "We do take into account SAT II Subject Test scores, but we do not take into account regular SAT or ACT scores" (Subject Tests were discontinued in 2021), and C8 marks SAT and ACT "Not considered for admission, even if submitted". C8F: "References from first-year applicants only considered upon request".

## 5. What Berkeley says it looks for (its own words)

https://admissions.berkeley.edu/apply-to-berkeley/first-year-applicants-uc-berkeley/ and https://admissions.berkeley.edu/apply-to-berkeley/application-resources/selection-process/ (read through a summarizing fetch, so quotes are fragments):

- "Selection is based on holistic review for first-year applicants"; "no one piece of information is weighted more heavily over another"; the criteria "carry no pre-assigned weights".
- "Since UC Berkeley is a competitive campus, satisfying the minimum requirements is often not enough."
- Academic: weighted and unweighted UC GPA; planned 12th-grade courses; number of college-preparatory, AP, IB, honors and transferable college courses; "Your pattern of grades over time"; "Your level of achievement in those courses relative to other UC applicants at your school"; "Your scores on AP or IB exams and SAT subject exams".
- Personal qualities: "leadership ability, character, motivation, insight, tenacity".
- Contributions to campus vitality, including a broad range of intellectual interests and diversity in personal background and experience.
- Achievement in academic enrichment programs (time, depth, progress, rigor).
- "exemplary, sustained achievement in any field of intellectual or creative endeavor", extracurriculars, leadership, employment, volunteer service.
- Context: "how fully the applicant has taken advantage of those opportunities"; for hardship, "the maturity, determination and insight with which the applicant has responded to and/or overcome them"; "linguistic background, parental education level, and other indicators of support available in the home".
- "Race, ethnicity, gender, and religion are excluded from the criteria."
- "Due to student demand, selectivity varies among colleges." Art portfolios, résumés and similar materials are not considered.
- Tips page (https://admissions.berkeley.edu/apply-to-berkeley/application-resources/application-tips/): "We look favorably on academic improvement"; "The application is the only information we will have to assess your strengths"; Berkeley "does not conduct interviews in the admissions process".
- Decision guide: "Not being admitted to UC Berkeley is not a reflection on a student's academic ability to succeed in college."

UC's 13 comprehensive-review factors (all campuses; "they often apply these factors differently"): https://admission.universityofcalifornia.edu/how-to-apply/applying-as-a-first-year/how-applications-are-reviewed.html. In short: GPA in A–G courses; A–G work beyond the minimum; honors, AP, IB and college courses; top 9% of the high school class (Eligibility in the Local Context); the senior-year program; "Quality of your academic performance relative to the educational opportunities available in your high school"; outstanding performance in a subject; outstanding special projects; "Recent, marked improvement in academic performance"; "Special talents, achievements and awards"; projects in the school curriculum; "Academic accomplishments in light of your life experiences and special circumstances"; "Location of your secondary school and residence".

## 6. Hooks and non-hooks

| | Finding | Config |
|---|---|---|
| Race, sex, ethnicity, national origin | Proposition 209 (1996; California Constitution, article I, §31): no discrimination or "preferential treatment" on these grounds in public education. The UC fact sheet states UC's process complies; Berkeley: "excluded from the criteria" | no tip for gender or background in any field; `hookPolicy` says so |
| Legacy | CDS: Not Considered. UC ended legacy preferences in 1998 **(secondary: news reports of the 2024 state law)** | hidden (`hookLabels.legacy: null`) |
| Employees' children | nothing published | hidden |
| Athletics | Division I; Atlantic Coast Conference since August 2024 **(secondary)**. In 2004, 10% of files sent to augmented review "were admitted by other channels (most notably athletics)" (Hout). Size of the preference unpublished | a real hook, never enough for a file that isn't admissible |
| First generation / low income | "Considered"; 23% of the admitted class is first generation; read as context ("parental education level", family income, work) | context for the ratings, not a tip |
| State residency | "Considered"; see §1 and rating_model.md | `residency` |
| Geography, interest, interviews, class rank | Not Considered; no interviews | stated in `hookPolicy` |
| Eligibility in the Local Context (top 9% of the school) | a UC comprehensive-review factor and a guarantee of a place at *some* UC campus, not at Berkeley (UC fact sheet) | not a hook; we don't collect it; class rank on our form is shown to readers as the student gives it |

## 7. Not admission (notes only)

- **Regents' and Chancellor's Scholarship**: Berkeley's merit scholarship, by invitation after applying. Not researched further and not modelled: it doesn't change the admission decision.
- **Fall Program for First Semester (FPF)**: "Students admitted directly to FPF are UC Berkeley students"; "a percentage" of Letters and Science first-years are placed in it, and "participation is a required part of your Conditions of Admission". It is an Accept, so it is not a separate decision; the round text mentions it. https://admissions.berkeley.edu/decision-guide/
- **Global Edge** (first semester in London) ended: last cohort December 2025 **(secondary: Daily Cal, Feb 2026, read as a search summary)**.
- **Spring admission**: the fall 2026 decision guide describes no spring admit for first-years (only deferral requests). In 2004 it existed (Hout). CDS C15 says first-years are accepted for other terms, which may be FPF or deferrals. Not modelled.
- **Augmented review**: UC policy linked from Berkeley's page; in 2004 about 6.3% of files were referred, of which 23% were admitted that way (Hout). It asks for extra material (then: a questionnaire, seventh-semester grades and letters). Not modelled.
- **Robinson Life Science, Business, and Entrepreneurship Program**: listed as first-year only, but applied to in the fall of sophomore year. Not decided at admission.
- **Dual degrees with Sciences Po and the University of Hong Kong**: mentioned on the majors page; not researched.

## 8. Open questions

1. Fall 2026 rates by college (the OPA dashboard, probably late 2026) and the final fall 2026 counts (CDS 2026–27).
2. The current reader scale (see rating_model.md).
3. Haas supplement prompt, and M.E.T. and GMP sizes and rates: not found on the programs' pages.
4. Whether choosing a high-demand L&S major changes admission: Berkeley doesn't say; assumed not.
5. Rates by residency within each college: not published; the config multiplies the two ratios.
6. Waitlist counts for fall 2024 and 2023 from the CDS files themselves.
7. The "compare favorably" policy text (quoted from a search summary of a 2017 Academic Senate report).
8. The hierarchy of majors and concentrations on the majors page; the UC application's own drop-down.
