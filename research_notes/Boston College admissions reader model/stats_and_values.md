# Boston College — numbers, values, hooks

Researched 14 Oct 2026 for the 2026–27 cycle (Class of 2031). Figures are from Boston College's own pages and its Common Data Set unless marked **(secondary)**; **unverified** means only a consultant blog or a forum has it. Every figure has its URL next to it.

Sources used below, short names:
- **CDS 2024–25**: https://www.bc.edu/content/dam/bc1/offices/irp/ir/cds/Boston_College_CDS_2024-2025_Final.pdf (Fall 2024 entering class = Class of 2028; the newest CDS on https://www.bc.edu/bc-web/sites/common-data-set.html as of Oct 2026 — the 2025–26 PDF isn't posted; the same index page states "14% acceptance rate, 39,686 applicants" for the Class of 2029). The PDF has no usable text layer; it was read by rendering the pages to images (C7 and C21 were read off the page images, not from a transcription).
- **Stats page**: https://www.bc.edu/content/bc-web/admission/apply/admission-statistics.html ("Class of 2030 Facts and Figures", "2026 Annual Census Data")
- **ED page**: https://www.bc.edu/content/bc-web/admission/apply/early-decision.html
- **Apply page**: https://www.bc.edu/content/bc-web/admission/apply.html
- **Test-optional page**: https://www.bc.edu/content/bc-web/admission/apply/test-optional.html
- **FAQ**: https://www.bc.edu/content/bc-web/admission/faq.html
- **BC News, Class of 2030**: https://www.bc.edu/bc-web/sites/bc-news/articles/2026/spring/boston-college-admits-undergraduate-class-of-2030.html
- **Heights, Class of 2030**: https://bcheights.com/230698/news/boston-college-hits-record-number-of-applications-for-newest-class/ (Annika Engelbrecht, 9 Apr 2026)

## 1. Admissions numbers

| Class (entering fall) | Applicants | Admitted | Rate | Enrolled | Yield | Source |
|---|---|---|---|---|---|---|
| 2030 (2026), decision day | 41,898 | ≈5,321 | 12.7% | | | BC News; Heights (the count is 12.7% × 41,898, derived) |
| 2030 (2026), census | 41,923 | 5,636 | 13.4% | 2,400 | 42.6% | Stats page |
| 2029 (2025), decision day | 39,686 | ≈5,000 | 12.6% | | | Heights ("last year's 12.6 percent initial acceptance rate") |
| 2029 (2025), census | 39,686 | 5,497 | 13.9% | 2,479 | 45.1% | CDS index page; search excerpt of the stats page as it was in 2025 (https://ccc.bc.edu/content/bc-web/admission/apply/admission-statistics) |
| 2028 (2024), CDS | 34,779 | 5,632 | 16.2% | 2,394 | 42.5% | CDS 2024–25 C1 |
| 2026 (2022) | 40,477 | | 16.7% | | | Heights (applicant record); CDS index page via search excerpt (**secondary**) |

- **Trend:** about 19% for the Class of 2025 (**secondary**: https://www.koppelmangroup.com/blog/2026/3/11/boston-college-admissions-statistics-2025), then 16.2%, 13.9% and 13.4% after the waitlist. The decision-day rate was 12.6% and then 12.7%. The 2030 pool is a record, 5.6% larger than 2029's (Heights).
- **Waitlist gap:** BC announces the decision-day rate and later reports the census rate. The difference is the waitlist, about 315 admits for the Class of 2030 (5,636 − 5,321) and about 500 for the Class of 2029.

### C1 by gender and residency (Fall 2024, CDS 2024–25)
| | Applied | Admitted | Rate | Enrolled |
|---|---|---|---|---|
| Men | 14,099 | 2,800 | 19.9% | 1,193 |
| Women | 20,674 | 2,832 | 13.7% | 1,201 |
| Another gender | 6 | — | | |
| In-state (Massachusetts) | 5,401 | 896 | 16.6% | 471 |
| Out-of-state | 25,661 | 4,116 | 16.0% | 1,708 |
| International | 3,696 | 618 | 16.7% | 214 |

### C2 waitlist (Fall 2024)
- 7,444 offered, 4,139 accepted a place, 352 admitted.
- Not ranked (N/A on the release questions).
- Earlier years are not checked; CDS 2023–24 and older aren't on BC's site now (the 2023–24 URL returns 404). Mirrors exist at https://www.collegedata.fyi/schools/boston-college (2018–19 to 2024–25), not read.

### C21 early decision (Fall 2024)
- 4,288 ED applications (ED I and II together) and 1,434 admitted (33.4%).
- C22: no early action plan.
- Dates for 2025–26 in that CDS: ED I 11/1 → 12/15, ED II 1/2 → 2/15. For 2026–27 it is ED II January 4 (Apply page).
- No split between ED I and ED II, and no deferred or denied counts.

### Early decision, newer classes
- **Class of 2029** (ED page): "Of the nearly 40,000 applications Boston College received during the 2024-25 admission cycle, approximately 5,000 students applied via Early Decision I or II. During the Early Decision rounds, roughly 30% of applicants were admitted, compared with an overall admit rate of 14%."
- **Class of 2030:** "29% of 4,934 ED applicants" appears on https://orieladmissions.com/boston-college-acceptance-rate/, attributed to The Heights in April 2026. The Heights article of 9 Apr 2026 doesn't contain it (checked), so it is **unverified** and not used in the config.

### Regular Decision (derived)
- **Class of 2028:** the CDS gives 4,198 of 30,491 non-ED applicants admitted (13.8%). That includes the 352 admitted from the waitlist, so on decision day it is about 3,846 / 30,491 ≈ 12.6%.
- **Class of 2029:** ≈5,000 decision-day admits (12.6% × 39,686) − ≈1,500 ED admits (30% × ≈5,000) ≈ 3,500, from ≈34,700 non-ED applicants ≈ **10.1%**. BC's ED figures are rounded, so this is ±1 point.
- **Used in the config:**
  - `outcomeShares.regular.admit = 0.10` (Class of 2029, derived);
  - `middle = 0.244`, the Fall 2024 waitlist offered over non-ED applicants (7,444 / 30,491), the only year with C2 counts. Marked `estimated`.

### Share of the class from ED
- **Class of 2028:** 1,434 ED admits against 2,394 enrolled. ED admits enroll by commitment, so ≈60% of the class came from ED.
- **Class of 2029:** ≈1,500 / 2,479 ≈ 60%.
- BC still says "the majority of applicants apply through Regular Decision" (Apply page). That is true of applicants (≈88%), not of the class.

## 2. Test scores, rank, GPA

**Class of 2030 enrolled** (Test-optional page):
- "approximately two-thirds of enrolled students submitted scores. Scores for the SAT ranged from 1200 to 1600, and scores for the ACT ranged from 28 to 36."
- Quartiles among submitters:

| Quartile | SAT | ACT |
|---|---|---|
| 1st | 1510–1600 | 35–36 |
| 2nd | 1480–1510 | 34–35 |
| 3rd | 1440–1480 | 33–34 |
| 4th | 1200–1440 | 28–33 |

So the 25th / 50th / 75th percentiles are ≈1440 / 1480 / 1510 and ACT 33 / 34 / 35. These go in the config.

**Class of 2028 enrolled** (CDS 2024–25 C9):
- 30% sent an SAT (711) and 15% an ACT (366).
- SAT 1460 / 1500 / 1520 (EBRW 710–760, Math 730–780); ACT 33 / 34 / 35.
- The Heights gives 45% of enrolled students submitting for the Class of 2028, 44% for 2027 and 52% for 2026. Those are all submitters; the CDS rows are by test.

**Admitted, Class of 2030** (BC News):
- "95 percent ranking within the top 10 percent of their high school class";
- "average SAT/ACT scores of admitted students at 1500 and 34" (Heights: SAT down 3 points, ACT 34 for the sixth year).

**C10 (Fall 2024 enrolled):** top tenth 90.0%, top quarter 96.9%, top half 99.1%; 26.6% submitted a rank.

**C11/C12 GPA:** not reported (blank / 0.00).

**C5 (recommended units, "Recommend" in C4):**
- 20 academic units: English 4, mathematics 4, science 4 (4 lab), foreign language 4, social studies 4, history 4.
- Apply page: "Boston College looks for students who are in the most challenging courses available at their high schools. Our most competitive applicants tend to have a high school program with four years of the five main subjects: English, Math, Social Science, Natural Science, and Foreign Language."

## 3. CDS C7 (Fall 2024), read off the rendered page

| Factor | Very Important | Important | Considered | Not Considered |
|---|---|---|---|---|
| Rigor of secondary school record | x | | | |
| Class rank | | x | | |
| Academic GPA | x | | | |
| Standardized test scores | | x | | |
| Application essay | | x | | |
| Recommendation(s) | | x | | |
| Interview | (blank) | | | |
| Extracurricular activities | | x | | |
| Talent/ability | | x | | |
| Character/personal qualities | | x | | |
| First generation | | | x | |
| Alumni/ae relation | | | x | |
| Geographical residence | | | x | |
| State residency | | | | x |
| Religious affiliation/commitment | | | x | |
| Volunteer work | | x | | |
| Work experience | | | x | |
| Level of applicant's interest | | | | x |

- The collegedata.fyi transcription of this page marks the interview "Important" and extracurriculars "not reported". Both are wrong: on the page the interview row is blank and extracurriculars are Important.
- FAQ: "Boston College does not have admission interviews. We also do not track your demonstrated interest."
- **Volunteer work is "Important"**, one level above where most schools we model put it, and that fits the service mission.
- **Alumni relation:** BC left it unreported in the 2021–22 CDS (Heights, 27 Feb 2023: https://www.bcheights.com/?p=205099). The 2024–25 CDS marks it Considered.

## 4. Boston College next to the schools already in `lib/colleges/`

Rates and ranges for the other schools are the ones in their config files and CLAUDE.md (see those for sources). This extends the table in `research_notes/Georgetown admissions reader model/stats_and_values.md` §3.

| School | Overall rate | Early round, rate | Yield | Top tenth | SAT 25th–75th | Testing |
|---|---|---|---|---|---|---|
| Stanford | 3.8% | REA, unpublished | | 97% | 1520–1570 | required |
| Caltech | 3.8% | REA, unpublished | 58% | | 1550–1580 | required |
| Harvard | 4.2% | REA 8.7% | | | 1490–1570 | required |
| Yale | 4.2% | SCEA 10.9% | | 97% | 1470–1560 | required |
| Princeton | 4.4% | SCEA, unpublished | | | 1490–1560 | optional |
| UChicago | 4.5% | unpublished | 88% | | 1500–1560 | optional |
| MIT | 4.6% | EA 5.5% | 86% | 97% | 1520–1570 | required |
| Duke | 4.7% | ED 13.8% | 60% | | 1510–1570 | optional |
| Penn | 4.9% | ED 13.3% | | | 1440–1550 | required |
| Johns Hopkins | 5.1% | ED ≈10.5% | 45% | | 1530–1565 | required from 2026 |
| Vanderbilt | 5.4% | ED 11.9% | 63% | 91% | 1510–1560 | optional |
| Brown | 5.6% | ED 16.5% | 64% | | 1470–1550 | required |
| Dartmouth | 5.8% | ED 21.6% | 71% | | 1440–1550 | required, read locally |
| Northwestern | 7.5% | ED 20.4% | 54% | | 1520–1560 | optional |
| Rice | 7.7% | ED 11.3% | 43% | 90% | 1510–1560 | recommended |
| Cornell | 9.2% | ED 20.9% | 63% | 84% | 1490–1550 | required |
| Berkeley | 10.5% | none | | | test-blind | blind |
| Carnegie Mellon | 11.1% | ED 20.6% | 47% | 82.5% | 1500–1560 | by school |
| **Boston College** | **12.7% decision day, 13.4% after the waitlist (2030)** | **ED I+II ≈30% (2029); 33.4% (2028)** | **≈43–45%** | **90% (enrolled, 2028); 95% of admits (2030)** | **1440–1510 (2030 submitters, ≈⅔)** | **optional** |
| Georgetown | 13% (2030) | EA 11.1% | 44% | 87% | 1405–1530 | required, no superscore |
| Penn State | 55.3% | EA 70.3% (Fall 2023) | 15.5% | 37% | 1280–1410 | optional |
| Pitt | 59.4% | none | | 40% | 1280–1450 | optional |

What this says for calibration:
- **Selectivity:** BC admits about as often as Georgetown, a little more often than Carnegie Mellon, and three times as often as the ≈4% group. It stays in the default pool tier: the shared elite sentences hold (most strong applicants are denied: ≈90% of the RD pool is), and nowhere near the broad tier of Pitt and Penn State.
- **Regular Decision:** ≈10%, between Cornell's (7.6%) and Georgetown's whole spring review (≈9% of a pool including the deferred). So RD uses Cornell's baseline rule, not its "most selective" tier: a strong unhooked file with FIT 2 is an admit at Overall 2.
- **Early Decision** is ≈30%, about three times RD; Cornell's ratio is 20.9 / 7.6 ≈ 2.75. So the half step used at Cornell, Penn and Vanderbilt is the right size, and no larger: much of the gap is pool and hooks (§5).
- **Scores** sit below the Cornell/Northwestern/Carnegie Mellon band (submitters' middle 1440–1510 against ≈1490–1560) and close to Dartmouth's and Penn's lower quartile. The ACAD bar is set at SAT ≈1440+ / ACT 33+ for a 2, not 1490+.

## 5. Does Early Decision help?

**Yes, and BC says so.** The ED page:
> "Is there an advantage/benefit to applying Early Decision? Yes. Early Decision applicants are part of a much smaller pool of candidates. … During the Early Decision rounds, roughly 30% of applicants were admitted, compared with an overall admit rate of 14%. Because Early Decision attracts a small, but competitive pool of candidates, the acceptance rate is higher than at Regular Decision. Early Decision allows you to demonstrate your commitment to enroll at Boston College. It also enhances our ability to enroll students interested in the Jesuit, Catholic approach to education, personal growth, and service of others."

- **The gap:** ≈30% in ED against ≈10% in RD (Class of 2029, derived), and 33.4% against ≈12.6% for the Class of 2028.
- **Yield** is ≈43–45% overall, so committed applicants matter: ED fills ≈60% of the class (§1). The ED/RD switch was made for yield: Gosselin in 2019, "it will help to improve selectivity and yield by enabling students to commit to BC through the two rounds of binding Early Decision" (Heights, 24 Jan 2019: https://bcheights.com/?p=155407).
- **How much of the gap is hooks:**
  - BC publishes nothing on recruited athletes or legacies in the ED pool.
  - The share of recruited athletes in a class, "12% to 15% of the admitted cohort", is from a consultant blog (https://www.ivyscholars.com/boston-college-guide/), **unverified**, and not used.
  - BC's "small, but competitive pool" says part of the gap is pool strength.
- **Size used:** with no breakdown to subtract, we take the same size as Cornell, Penn and Vanderbilt: about half a step on OVERALL at the margin, never on ACAD, never lifting an uncompetitive file. The size is ours.
- **Both rounds are the same plan:** "Early Decision I and II vary only in terms of the deadline to apply" (ED page). So ED II gets the same plus.

### Outcomes and deferral
- ED page: "you may expect one of three outcomes: Admit, Defer, Deny. Highly competitive candidates not admitted through Early Decision will be deferred for additional consideration in our Regular Decision round. Candidates who would not be competitive in our Regular Decision process will be denied admission."
- **No deferred/denied counts** have been found in BC's releases, the CDS or The Heights (searched for the Classes of 2029 and 2030). So there is no default between Defer and Reject; BC's own two definitions are the rule.
- **Deferred applicants** send the mid-year report (Apply page: "Mid-Year Grade Report (Regular Decision and Early Decision deferred candidates)").
- **Whether a denied ED I applicant may apply ED II or RD** isn't stated. BC's wording ("This allows them to focus their time and effort on other options for college") reads as final for the year; the round text says BC doesn't say.
- **Restrictions** (ED page):
  - ED applicants may also apply to "non-restrictive Early Action programs at other institutions", but not to another binding ED.
  - "Students who have unsuccessfully submitted an EDI application to another institution are not eligible to apply under Boston College's EDI plan; these students may apply EDII."
  - A Regular Decision applicant may convert to ED II by January 8.
- **Release:** "Students may only be released from their Early Decision commitment if, after a conversation with our financial aid office, financial factors preclude enrollment." BC is need-blind and meets full demonstrated need (ED page).

## 6. What Boston College says it values (its own words)

- Apply page: "In making admission decisions, we consider grades, standardized test scores, what you do outside of school, teachers' and others' appraisals, and how you express yourself through writing."
- Stats page: "The admission process at Boston College is holistic. Although we select students based on their academic talents and preparation, our goal is to enroll a class filled with various types of scholars, learning styles, talents, and personalities."
- ED page: "We expect that your academic credentials, extracurricular engagement, and personal qualities will fit the profile of currently enrolled Boston College students."
- Mission (https://www.bc.edu/content/bc-web/about/mission.html):
  - "to fulfill its Jesuit, Catholic mission of faith and service; to continue to develop model programs to support students in their formation";
  - "a comprehensive journey of discovery—one that integrates their intellectual, personal, ethical, and religious formation";
  - "rooted in a world view that calls us to learn, to search for truth, and to live in service to others. To fulfill that mission, we welcome and embrace the contributions of a diverse student body from many faith traditions."
- Why BC (https://www.bc.edu/content/bc-web/admission/why-bc.html):
  - "Jesuit education champions intellectual inquiry and service to the greater good. At BC, you will learn to think critically, ethically, and compassionately, and to put your beliefs into action";
  - "Social justice is a central Jesuit value";
  - retreats on "What brings me joy? What am I good at? Who does the world need me to be?";
  - "to educate a new generation of leaders—men and women who will be capable of shaping the future with vision, justice, and charity";
  - "Formative education helps you grow across every dimension of your life—intellectually, spiritually, ethically, and socially."
- The dean, Grant Gosselin (BC News, Class of 2030): "a foundation of the BC education is its cura personalis—care of the individual." Heights, same release: "Prospective students and their families resonate with BC's conviction that college is not simply a means to an end."
- The writing supplement's Prompt 4: "the three Be's": be attentive, be reflective, be loving.
- "Men and women for others" (the Jesuit phrase the task named) isn't on the admissions or mission pages we read. BC's own line is "live in service to others" and "men and women who will be capable of shaping the future with vision, justice, and charity". The config quotes BC, not the Arrupe phrase.

## 7. Hooks and other factors

- **Legacy:**
  - Considered (C7).
  - Gosselin (Heights, 27 Feb 2023, https://www.bcheights.com/?p=205099): "Like many of its peer institutions, Boston College considers 'legacy status' in first-year admissions". It covers applicants with a parent who attended, not siblings, cousins, grandchildren, nieces or nephews. It contributes "when practiced responsibly and as a part of a larger recruitment strategy".
  - No share of the class and no ED link is published. Read as a moderate plus at the margin.
- **Children of faculty and staff:** nothing published → hidden (`hookLabels.facultyStaffChild: null`), as at Johns Hopkins, Duke and Dartmouth.
- **Athletics:**
  - NCAA Division I, Atlantic Coast Conference (Hockey East for ice hockey).
  - About 29 varsity teams (**secondary**: https://en.wikipedia.org/wiki/Boston_College_Eagles; other sources say "over 30").
  - BC publishes nothing on how recruits are read. The test-optional page: "Does this policy apply to athletic recruits? Yes."
  - Read as a strong hook by default, our reading, as at Rice and Georgetown.
- **First generation:** Considered. 281 enrolled first-generation students, 364 Pell recipients and 102 QuestBridge students in the Class of 2030 (stats page); 11% of admits (BC News). QuestBridge is a route in, not a preference.
- **Geography:** Considered; state residency Not Considered. Massachusetts, other U.S. and international applicants were admitted at about the same rate in Fall 2024 (§1), so this is context, not a tip.
- **Religion:**
  - Considered (C7). BC is Jesuit and Catholic, but it says it welcomes "a diverse student body from many faith traditions", and its ED page frames ED as helping enroll students "interested in the Jesuit, Catholic approach to education, personal growth, and service of others", which is interest in the approach, not membership.
  - No published mechanism or statistic shows religion moving a decision. So it is read as context (what faith, service and reflection mean in the student's life when the file shows it) and never as a tip, and never as a minus for another faith or none.
- **Demonstrated interest:** Not Considered (C7) and "We also do not track your demonstrated interest" (FAQ).
- **Interviews:** none ("Boston College does not have admission interviews", FAQ). InitialView is suggested only for students at national schools in China, for English proficiency (Apply page). Nothing is missing.
- **Gender:**
  - Fall 2024 C1: men admitted at 19.9%, women at 13.7%; women are 59% of applicants and 50% of admits.
  - The Class of 2030 is 52% female (BC News; stats page "52% | 48%").
  - The only BC statement found is old: in 2006 a BC spokesman, Jack Dunn, said "Obviously, students prefer gender balance", and the reporter wrote that the female share had peaked at 55% and been brought to 52% (Boston Magazine, "The Lost Boys", 15 May 2006, https://www.bostonmagazine.com/?p=2965). A 2004 figure (men 37%, women 29%) is in the same press.
  - No current policy or mechanism is published, and we don't collect gender, so there is no tip (as at Brown, Caltech and Carnegie Mellon).
  - The inaugural engineering class was 60% women (BC Magazine, summer 2021: https://www.bc.edu/content/bc-web/sites/bc-magazine/summer-2021/linden-lane/first-class.html).
- **Field or school tips:** none. Nothing is published by school, and there is no statement of a field BC recruits for.
- **AHANA (students of color):** 35% of the Class of 2030 (stats page). Not a factor we read (post-SFFA), and we don't collect race.

## 8. Not modelled

- **Gabelli Presidential Scholars Program** (Apply page; FAQ):
  - 18 four-year full-tuition merit scholarships, with no extra application for anyone who applies by November 1 (ED I, ED II or RD).
  - "Finalists for the Gabelli Presidential Scholars Program will be notified of their status in mid-January. These students will be invited to Boston College at our expense for interviews and evaluation in mid-March."
  - Admitted ED applicants are "fully considered", and BC warns families depending on merit aid not to apply ED.
  - Not an admission outcome, about 0.3% of admits, and decided on an in-person evaluation we don't see. So notes only, like Rice's automatic merit scholarships and Duke's Robertson.
- **Morrissey College Honors Program:** stopped admitting students in 2018; the Class of 2021 was the last to graduate in it (**secondary** search summary of https://www.bc.edu/content/bc-web/bcnews/campus-community/announcements/morrissey-college-honors-program.html). No honors program is decided at admission now.
- **Messina College** (https://www.bc.edu/content/bc-web/schools/messina-college/admission/apply.html):
  - BC's two-year associate's college.
  - Its own application (not the Common App), with Early Decision (Dec 1 → Jan 16) and rolling rounds and four majors (Applied Data Science, Applied Psychology and Human Development, General Business, Health Sciences).
  - Priority for first-in-family and high-need students at U.S. secondary schools.
  - Nothing says a four-year applicant is offered Messina, so it is not an outcome here.
- **Global Public Health and the Common Good:** "should apply to MCAS then apply to the GPH&CG program during the spring semester of their first year" (majors page).
- **Spring first-year admission:** a non-binding November 1 round for a January start, not open to Human-Centered Engineering or Nursing (Apply page). Not offered on our form.
- **QuestBridge National College Match:** a separate process.

## 9. Open questions (check each cycle)

- CDS 2025–26 (Class of 2029): ED counts, C2 waitlist and C7. Re-derive `outcomeShares` when posted.
- Class of 2030 ED applicants and admits, from BC or The Heights. The consultant "29% of 4,934" figure is still unverified.
- Any deferred/denied split for ED.
- HCE cohort size: "approximately 50" is from BC's Fall 2022 application page (search excerpt of https://www.bc.edu/content/bc-web/academics/newstyletest/application-information.html); the first class was 31 (BC Magazine, 2021).
- The by-division chart on the stats page ("Enrollment by Academic Division", empty in Oct 2026).
- Whether the Common App's BC questions ask for one intended major or more (`majorChoices: 1` is unverified), and whether Carroll and Lynch applicants are asked a major at all.
- The writing supplement each summer.
- Whether the test-optional policy continues; BC announces it one cycle at a time ("will continue its test-optional admission policy for the 2026-27 application cycle", **secondary**: https://www.questbridge.org/partners/college-partners/boston-college/application-requirements).
