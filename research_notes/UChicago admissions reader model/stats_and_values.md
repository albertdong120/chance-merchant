# UChicago: stats, selectivity and values

Researched Oct 9–10, 2026. Primary sources unless marked **(secondary)** or **unverified**.

UChicago publishes very little by round. What exists:
- the **Common Data Set**, published since April 2023 (five editions, Fall 2021–Fall 2025) — https://data.uchicago.edu/common-data-set/. It gives applicants, admits and enrollees, but UChicago leaves **C2 (waitlist counts) and C21 (Early Decision applications and admits) blank in every edition**;
- the **class profile** on the admissions site (three counts and the full score range) — https://collegeadmissions.uchicago.edu/apply/class-profile/;
- **Chicago Maroon** reporting, including two recordings of the dean speaking at admitted-student receptions (Classes of 2022 and 2023) and a first-year survey (Class of 2021).

The admissions site is rendered in the browser. Its text was read from the site's own page data (`https://collegeadmissions.uchicago.edu/page-data/<path>/page-data.json`), which is what the pages display.

## 1. Overall numbers (CDS C1)

| Fall entry (class) | Applicants | Admits | Rate | Enrolled | Yield | Source |
|---|---|---|---|---|---|---|
| 2021 (2025) | 37,974 | 2,460 | 6.5% | 2,053 | 83.5% | [CDS 2021–22](https://data.uchicago.edu/files/2022/10/UChicago_CDS_2021-22.pdf) |
| 2022 (2026) | 37,500 | 2,039 | 5.4% | 1,729 | 84.8% | [CDS 2022–23](https://data.uchicago.edu/files/2024/06/UChicago_CDS_2022-23.pdf) |
| 2023 (2027) | 38,631 | 1,849 | 4.8% | 1,626 | 87.9% | [CDS 2023–24](https://data.uchicago.edu/files/2024/06/UChicago_CDS_2023-24.pdf) |
| 2024 (2028) | 43,612 | 1,955 | 4.5% | 1,726 | 88.3% | [CDS 2024–25](https://data.uchicago.edu/files/2025/08/CDS_2024-2025_to_publish.pdf) |
| **2025 (2029)** | **45,533** | **2,039** | **4.5%** | **1,786** | **87.6%** | [CDS 2025–26](https://data.uchicago.edu/files/2026/08/CDS_2025-2026_to_publish-1.pdf); same three counts on the [class profile](https://collegeadmissions.uchicago.edu/apply/class-profile/) |
| 2026 (2030) | **unpublished** | **unpublished** | — | — | — | CDS 2026–27 expected ≈Aug 2027 |

Notes:
- Totals are the CDS's men + women + other/unknown rows (the 2023–24 to 2025–26 PDFs leave the "total" row blank). Rates and yields are our division.
- The CDS 2025–26 PDF carries a "Common Data Set 2024-2025" page header from page 3 on, but its C1 text says "Fall 2025" and the file is published as 2025–26. We treat it as Fall 2025.
- **Trend:** the rate fell every year from 6.5% to 4.5% and then held; applications rose 20% in two years (38.6k → 45.5k) while admits stayed near 2,000. Yield rose from 83.5% to ≈88%.
- **Earlier years (secondary, Maroon):**
  - Class of 2021: 27,694 applicants, ≈2,410 admits, 8.7%; Class of 2022: 32,291 applicants, 2,329 admits, 7.2% (a university spokesperson's email) — https://chicagomaroon.com/25875/news/university-chicagos-acceptance-rate-plummets-7-2-c/
  - Class of 2023: "just under 35,000" applicants, 5.9% (the dean, recorded at a reception) — https://chicagomaroon.com/26775/news/uchicago-acceptance-rate-drops-record-low/
- **Class of 2030:** nothing published. UChicago's decisions page only says Regular Decision results were released March 13, 2026 — https://collegeadmissions.uchicago.edu/what-decisions-mean/. Consultant "projections" for 2030 are **unverified** and not used.

## 2. Rounds: what is and isn't published

UChicago offers "a choice of four application plans" — https://collegeadmissions.uchicago.edu/apply/application/. Details are in `application_requirements.md`.

### Unpublished (stated plainly, not estimated)
- Early Action, Early Decision I, Early Decision II and Regular Decision **applications, admits and rates** for every class since ED was added (Class of 2021). The CDS C21 lines are blank; the Maroon confirms the omission in [2023](https://chicagomaroon.com/39053/news/university-releases-common-data-set-for-first-time-shedding-light-on-admissions-process/), [2024](https://chicagomaroon.com/43910/data/three-years-later-what-have-we-learned-from-the-uchicago-common-data-set/) and [2025](https://chicagomaroon.com/48296/news/uchicago-sued-in-class-action-over-early-decision-admissions-practices/) ("The university does not publish the number of early decision applications it receives or the number of early decision admits").
- The **deferred vs denied split** of early non-admits, for any round and any year.
- The **share of the class admitted through ED** (the Maroon editorial board, Apr 2026: the university "does not publish the share of its class admitted through early rounds") — https://chicagomaroon.com/51541/viewpoints/editorial/ed0-makes-admissions-less-equitable-and-less-transparent/
- **Waitlist** offered / accepted / admitted (CDS C2 blank every year; it only says a waitlist exists and isn't ranked).
- Summer Student Early Notification applicants, admits and outcomes.

### What evidence there is
| Evidence | Figure | Source | Weight |
|---|---|---|---|
| RD admit rate, Class of 2022 | **4%**, against 7.2% overall | Dean James Nondorf, recorded at an admitted-students reception; reported by the [Maroon, May 2018](https://chicagomaroon.com/25875/news/university-chicagos-acceptance-rate-plummets-7-2-c/) | secondary; one year; 8 years old |
| Admit rate for applicants **deferred from the early round**, Class of 2022 | **0.5%** | same recording | secondary; one year |
| Share of first-years admitted through ED, Class of 2021 | 50.1% of respondents | Maroon survey, 544 of 1,740 first-years (voluntary sample) — https://chicagomaroon.com/25254/news/class-2021-numbers/ | secondary; self-selected sample; ED's first year |
| Share who applied in any early round, Class of 2021 | 79.6% of respondents; 16% of those were deferred and admitted in RD | same survey | secondary |
| Yield | 83.5% → 88% (2021–2025) | CDS (above) | primary |

What follows from it:
- **The early rounds admit at a much higher rate than RD.** If the whole pool was admitted at 7.2% and RD at 4%, the early rounds together were well above 7.2% (Class of 2022). The size can't be computed without the round counts.
- **ED fills a large part of the class.** Half of surveyed first-years came through ED in its first year. An ≈88% yield also points that way: Harvard's, Stanford's and MIT's non-binding yields are 80–86%, Yale's and Penn's 68%. **Our inference, not a published figure:** if ED admits enroll at ≈100% and everyone else at 50–80%, an 87.6% yield needs roughly 40–75% of admits to come from ED.
- **A deferral rarely converts in RD** (0.5% for the Class of 2022). Since then UChicago has let deferred EA applicants move into binding ED II, which the 2018 figure predates.
- Consultant figures — "ED admit rate 20–30%", "RD below 3%", "over two-thirds of the class from early pools" — are **unverified** estimates (e.g. https://www.koppelmangroup.com/blog/2025/5/2/early-decision-strategy-for-uchicago-2025-2026, https://orieladmissions.com/uchicago-early-decision-acceptance-rate/). Not used.

### Does UChicago say early helps?
- Its own line: "Your application will go through the same careful review process no matter which of these plans you choose" — https://collegeadmissions.uchicago.edu/apply/application/
- It has made no statement on an ED advantage. The Maroon (Aug 2025): early rounds are "generally understood to have higher acceptance rates than regular decision, though the university does not acknowledge this institutionally."
- On Summer Student Early Notification the university "maintains that SSEN's only benefit is a condensed decision timeline" (Maroon editorial, Apr 2026).

### How we encode it (`earlyRounds` in `lib/colleges/uchicago.ts`)
- **Early Action:** non-binding and non-restrictive. **No boost.** Nothing shows EA sharing ED's advantage, and its pool carries no commitment.
- **ED I / ED II / Summer Student Early Notification:** binding. A real plus, set at **about half a rating step at the margin**, the same as Penn and Cornell, and never a lift for an uncompetitive file. The size is unpublished; the half-step is the smallest size consistent with the evidence above, and it should be revisited if UChicago ever fills in C21.
- **Default outcome for early non-admits:** no split is published, so the round text doesn't pick one (as at Princeton). Reject files that aren't competitive; Defer competitive files that are still undecided, and tell the reader a deferral rarely converts in Regular Decision.

## 3. Admit rates by sex (CDS C1)

| Fall | Men applied / admitted | Rate | Women applied / admitted | Rate |
|---|---|---|---|---|
| 2021 | 17,513 / 1,254 | 7.2% | 20,445 / 1,206 | 5.9% |
| 2022 | 16,830 / 1,064 | 6.3% | 20,670 / 975 | 4.7% |
| 2023 | 17,373 / 994 | 5.7% | 21,249 / 855 | 4.0% |
| 2024 | 19,195 / 1,070 | 5.6% | 23,636 / 885 | 3.7% |
| 2025 | 19,929 / 1,169 | 5.9% | 24,578 / 870 | 3.5% |

- The gap has widened every year. The Class of 2029 is more than 58% male, the highest male share of an entering class since 1987 — https://chicagomaroon.com/53303/news/uchicago-enrolled-more-male-fewer-black-undergraduates-last-year/ (Aug 2026).
- Fall 2025 also lists 1,026 applicants of unknown sex, none admitted. A spokesperson didn't say how they're categorized.
- **The university has not explained the gap.** It "did not directly respond to questions about… gender disparities in admissions" (same article). A faculty op-ed argues it's deliberate — https://chicagomaroon.com/53804/viewpoints/op-ed/creating-a-manosphere-at-the-university-of-chicago/ (opinion). Other explanations (who applies ED, intended fields, athletics) are speculation with no data.
- **Decision: no tip.** There's no stated mechanism, ChanceMe doesn't collect sex or gender, and we don't encode an outcome gap we can't explain.

## 4. Pool and admit quality, next to our other schools

All figures are CDS 2025–26 (Fall 2025 entering class) unless noted. The other columns come from `research_notes/Cornell admissions reader model/stats_and_values.md` §3 (sources there) and the configs in `lib/colleges/` for the schools added since.

| | **UChicago** | Harvard | Stanford | Yale | MIT | Penn | Cornell |
|---|---|---|---|---|---|---|---|
| Applicants | **45,533** | 47,893 | 60,646 | 50,264 | 29,281 | 72,544 | 72,523 |
| Admits | **2,039** | 2,003 | 2,302 | 2,387 | 1,334 | 3,570 | 6,077 |
| **Admit rate** | **4.5%** | 4.2% | 3.8% | 4.7% | 4.6% | 4.9% | 8.4% (9.2% in 2026) |
| Enrolled | **1,786** | 1,675 | 1,839 | 1,633 | 1,152 | 2,421 | 3,827 |
| **Yield** | **87.6%** | 83.6% | 79.9% | 68.4% | 86.4% | 67.8% | 63.0% |
| Early round | **EA n/p; ED I/II n/p (binding)** | REA ≈8.7% | REA n/p | SCEA 10.9% | EA ≈5.5% | ED 13.3% (binding) | ED 20.9% (binding) |
| SAT 25/50/75 (enrolled) | **1500/1540/1560** | ≈1490–1570 (sections only) | 1520/1550/1570 | 1480/1540/1560 | 1520/1550/1570 | 1440/1520/1550 (2030) | 1490/1530/1550 |
| ACT 25/50/75 | **34/35/35** | 33/35/35 | 34/35/36 | 33/34/35 | 34/35/35 | 33/35/35 | 33/34/35 |
| % sending SAT / ACT | **57% / 25%** | 79% / 27% | 56% / 21% | 67% / 25% | 83% / 31% | 52% / 18% (2029) | 43% / 13% |
| Test policy that year | **optional, No Harm** | required | optional | flexible | required | optional | optional / score-free |
| **Top tenth of HS class** | **97%** | 95% | 97% | 97% | 97% | n/c | 84% |
| % reporting a rank | **32%** | 25% | 23% | 31% | 31% | n/c | 12% |
| Average HS GPA (C12) | **4.54 (weighted; 62% reported)** | n/c | n/c | n/c | n/c | n/c | n/c |
| Waitlist admitted | **n/p** | 75 | 57 of 573 | 32 of 738 | n/c | 60 of 2,566 | 254 of 6,598 |

n/p = not published; n/c = not collected for this table. Schools added after that table: Princeton 4.4% (Class of 2029: 1,868 of 42,303), Vanderbilt 4.1%, Northwestern 7.5% (their configs and notes have the sources).

UChicago's five CDS years:

| Fall | SAT 25/50/75 | ACT 25/50/75 | % SAT / ACT | Top tenth | % reporting rank |
|---|---|---|---|---|---|
| 2021 | 1510 / — / 1560 | 33 / — / 35 | 49% / 35% | 99% | — |
| 2022 | 1510 / 1540 / 1560 | 34 / 34 / 35 | 52% / 32% | 99% | 52% |
| 2023 | 1510 / 1540 / 1560 | 34 / 35 / 35 | 46% / 30% | 97% | 30% |
| 2024 | 1510 / 1540 / 1560 | 34 / 35 / 35 | 49% / 27% | 96% | 25% |
| 2025 | 1500 / 1540 / 1560 | 34 / 35 / 35 | 57% / 25% | 97% | 32% |

Fall 2025 C9 also gives: SAT EBRW 740/760/770, SAT Math 760/780/790, ACT Math 31/34/35; 96.8% of SAT submitters scored 1400–1600; 97.8% of ACT submitters 30–36. C11: 57% of enrolled students had a 4.0, 27% a 3.75–3.99.

The class profile's "SAT Score Range (admitted students) 1280–1600" and "ACT 24–36" are the **full ranges**, not quartiles.

**Reading it:**
- **Selectivity:** UChicago sits with Harvard, Yale, MIT and Penn (4.2–4.9%), not with Cornell. Calibrate like those schools: Accept is scarce, and most excellent files are not admitted.
- **Academic strength of the class:** as strong as any (97% top tenth; SAT 1500–1560 for those who sent one). But 43% of the class enrolled without an SAT and the scores that are reported passed a No Harm filter, so **the ranges describe the helpful scores, not the class**. A missing score is normal here.
- **Yield (87.6%)** is the highest in the table. With binding ED I and ED II that's what you'd expect, and it's the main reason to treat ED as a real plus.
- **Pool size:** 45.5k, smaller than Harvard's, Stanford's or Yale's.

## 5. Common Data Set C7 (2025–26)

| Importance | Factors |
|---|---|
| **Very Important** | Rigor of secondary school record · **Application essay** · Recommendation(s) · Extracurricular activities · Talent/ability · Character/personal qualities |
| Important | (none) |
| Considered | Class rank · Academic GPA · Standardized test scores · First generation · Alumni/ae relation · Geographical residence · State residency · Religious affiliation/commitment · Volunteer work · Work experience |
| **Not Considered** | Interview · **Level of applicant's interest** |

- Read from the column positions in the PDF's text layer and checked against the 2021–22 edition and the Maroon's 2023 description of it ("Most important: application essays, recommendations, extracurricular activities, rigor of secondary school record, talent/ability, and character/personal qualities… 'Considered': GPA, standardized test scores, class rank, first-generation status, relationship to alumni").
- The Maroon noted this "noticeably differs from those of peer institutions", which mostly rate GPA, scores and rank Important or Very Important.
- **Changes across editions:**
  - *Level of applicant's interest:* **Considered in 2021–22, Not Considered from 2022–23 on.**
  - *Racial/ethnic status:* Considered (2021–22), Not Considered (2022–23), then removed from the CDS.
  - *Alumni/ae relation:* Considered in 2021–22, 2024–25 and 2025–26; no mark we could read in 2022–23 and 2023–24.
- C8: SAT/ACT "not required for admission, but considered if submitted".

## 6. What UChicago says it values (its own words)

- "At UChicago, you are more than your GPA or test score… There's no one piece of information—academic and extracurricular records, essays, letters of recommendation, or SAT/ACT scores—that alone determines whether you would be a good fit for the College. Instead, we want you to, through your application, show us who you are in your own voice." — https://collegeadmissions.uchicago.edu/apply/application/
- "UChicago truly embraces a contextual approach to reading applications, and this approach means seeing applicants as multi-faceted individuals rather than one-dimensional students." "Every student is reviewed specifically within the high school they attend." — https://collegeadmissions.uchicago.edu/apply/uchicago-admissions-faq/
- On the transcript: "primarily to see that you have challenged yourself productively in your course selection and done well in those courses… You would never be at a disadvantage in the admissions process for not having pursued an opportunity that was not available to you." — https://collegeadmissions.uchicago.edu/apply/application/required-materials/
- No required courses: "the University does not require any specific courses for admission. Rather, we wish for students to pursue challenging coursework in any path that is available and relevant to them." — https://collegeadmissions.uchicago.edu/apply/preparing/
- On activities: "not because they have any specific expectation or preference for how you spend your time, but to see what's meaningful, worthwhile, or interesting to you"; jobs, family responsibilities and unorganized interests ("reading, making art") all count. — required-materials and preparing pages
- On the education: "an interest in a lifelong dialogue across different perspectives and disciplines, an inclination to ask good questions and seek out knowledge, and a willingness to change perspectives after encountering new ideas." The Core is "small, Socratic-style classes… where learning takes place through discussion based on primary texts" and "the first third of a student's time in the College". "Freedom of expression is an essential element of the educational experience". — https://collegeadmissions.uchicago.edu/academics/academic-principles/
- To applicants: "united by a compelling interest in learning and the power of ideas." — https://collegeadmissions.uchicago.edu/what-decisions-mean/
- "Life at UChicago is all about asking questions… in the spirit of rigorous inquiry". — https://collegeadmissions.uchicago.edu/apply/application/first-generation/

### The essays
- "The University of Chicago has long been renowned for our provocative essay questions. We think of them as an opportunity for students to tell us about themselves, their tastes, and their ambitions. They can be approached with utter seriousness, complete fancy, or something in between." — https://collegeadmissions.uchicago.edu/apply/essay/
- The standing sixth option: "Be original, creative, thought provoking. Draw on your best qualities as a writer, thinker, visionary, social critic, sage, citizen of the world, or future citizen of the University of Chicago; take a little risk, and have fun!" — same page
- "The ideas in your writing matter more than the exact number of words you use!" — FAQ
- Peter Wilson (then director of undergraduate admissions, now dean): the extended essay "gives Admissions counselors a way to evaluate how students will navigate those situations" (unfamiliar problems); "we are an institution that values and celebrates novel ways of thinking and solving problems".
- John W. Boyer (dean of the College): the essays "reveal much about the qualities of mind of our students".
- Grace Chapin James (former chair of the essay committee): "the goal is to open up their minds" in a way "that will lend itself well to being in a UChicago classroom".
  - Source for these three: https://news.uchicago.edu/story/unique-uchicago-essay-questions-spark-students-creativity (Aug 2021). The extended essay dates to at least 1984; student-submitted prompts since 2000; ≈1,000 submissions a year.
- **Weight:** the application essay is Very Important on the CDS, and GPA, rank and scores are only Considered. Among our schools only UChicago rates the essay above the numbers this clearly.
- The phrase "life of the mind" is UChicago's long-standing self-description, but we didn't find it on the current admissions pages, so the config quotes the wording above and doesn't attribute "life of the mind" to the admissions office.
- A consultant claim that both essays are "read aloud in committee" is **unverified** (https://www.jraeducationalconsulting.com/blog/university-of-chicago-admissions-how-decisions-really-get-made) and not used.

## 7. Hooks and other factors

- **Demonstrated interest: Not Considered** (CDS, since 2022–23). UChicago also says: "We do not make decisions based on whether or not a student has visited or engaged with our programming." (what-decisions-mean). The reputation dates from when the CDS said Considered (2021–22). **Refuted for the current cycle.** Binding ED is a commitment, not "interest".
- **Legacy:** alumni relation is Considered. No published legacy share or admit rate. 9.6% of the Maroon's Class of 2021 survey respondents had a parent who attended (secondary, voluntary sample). In 2007 the dean said the university "has no official policy on the children of alumni" (https://chicagomaroon.com/?p=13054; dated). **Nothing links legacy to ED at UChicago**, so the config has no ED-and-legacy line. Consultant claims that legacy "doesn't give a boost" are **unverified**.
- **Athletics:** NCAA Division III (University Athletic Association), no athletic scholarships; "Academics are the primary focus for Division III student-athletes" — https://athletics.uchicago.edu/sports/2023/6/12/recruiting-prospective-student-athletes.aspx. The admissions FAQ only points athletes to coaches and an interest survey. 5.5% of Class of 2021 survey respondents said they were recruited (secondary). UChicago publishes nothing on how coach support is used. Encoded like MIT: a modest plus under the same bar, not a hook.
- **First-generation:** Considered. First-gen admits get the First Phoenix Scholarship (≥$20,000 over four years) and a guaranteed paid first-summer internship — after admission (https://collegeadmissions.uchicago.edu/apply/application/first-generation/).
- **Odyssey Scholarship:** "Odyssey Scholars are selected on the basis of financial need and family circumstances"; everyone who applies for need-based aid is considered automatically. **Aid and support, not an admission program.** Need-blind for domestic applicants isn't stated on the pages we read; the transfer process is explicitly need-aware.
- **QuestBridge:** partner since 2007; the National College Match with UChicago is binding. Unmatched finalists who ranked UChicago "automatically receive an Early Action decision"; those who didn't may apply ED II or RD — https://collegeadmissions.uchicago.edu/apply/application/questbridge/. It's an application route; we don't model it as a hook.
- **Chicago Public Schools, rural, veterans, police/fire children:** outreach, early notification and scholarships. No evidence of a selection tip beyond geography being Considered.
- **Faculty/staff children:** nothing published about admission (tuition benefits and the National Laboratories Scholarship are aid). Left on the default line.
- **Interviews:** none. "UChicago does not offer on-campus or alumni interviews as part of the application process". Interview is Not Considered.
- **Video profile:** optional, "highly recommended", and "Students who choose not to submit a video profile will not be penalized in any way." We don't collect it.
- **Field or STEM tip:** none found. No likely letters, dedicated readers or targets by field. Economics was the most common intended major in the 2021 survey (32.6%). Molecular Engineering is a major in the College with no separate admission. **No tip encoded.**

## 8. Open questions
- Any ED/EA/RD counts, deferred/denied splits, waitlist counts (all unpublished).
- Class of 2030 numbers (CDS 2026–27).
- How many intended majors the UChicago questions on the Common App ask for. The config uses three, our Common App default; **unverified**.
- Whether Summer Student Early Notification can end in a deferral (the page doesn't list outcomes).
- Whether ED II's "admit, deny, or waitlist" wording (seen through search excerpts of an older UChicago page) still holds: the current site lists Admit / Waitlist / Deny only on its Regular Decision page.
- The mechanism behind the gap between men's and women's admit rates.
