# Princeton: application requirements, 2026–27 cycle (entering fall 2027)

Researched Oct 9, 2026, from Princeton's admission site. Last cycle's wording was checked against Internet Archive snapshots. Consultant-only claims are marked **(secondary/unverified)**.

## Platform
- Common Application or QuestBridge; no Coalition option. "In addition to the questions provided by the Common Application or the QuestBridge Application, Princeton University requires you to answer Princeton-specific questions." — https://admission.princeton.edu/apply/princeton-specific-questions ; https://admission.princeton.edu/apply/application-checklist
- Common App personal statement (650 words) applies.

## Rounds and dates
Source: https://admission.princeton.edu/apply/first-year-application-dates-deadlines

| | Single-Choice Early Action | Regular Decision |
|---|---|---|
| Application, graded paper, school report, counselor and teacher forms | Nov. 1 | Jan. 1 |
| Optional Arts Supplement | Nov. 6 | Jan. 8 |
| Financial aid application | Nov. 9 | Feb. 1 |
| Decision | Mid-December | Late March |
| Reply | May 1 | May 1 |

Single-Choice Early Action rules (https://admission.princeton.edu/how-apply/application-dates-deadlines/single-choice-early-action ; FAQ https://admission.princeton.edu/faqs):
- "Princeton University's single-choice early action program is a nonbinding process."
- "You may not apply to an early program at any other private college or university."
- Allowed: "You may apply early to a public college or university, including to a public institution's honor's program" (non-binding); "any international institution, as long as the decision is not binding"; "any public, international or service academy that has a rolling admission process".
- Outcomes: admit, deny or defer; deferred files are reviewed again in Regular Decision.
- Not stated: whether a denied early applicant may apply again in Regular Decision.
- See stats_and_values.md §2 for "no advantage" and the missing numbers.

## Degree choice: A.B. or B.S.E.
- "We ask you to tell us on the application which degree program you may be most interested in following: bachelor of arts, bachelor of science in engineering or undecided. We look closely at the math and science preparation of students considering engineering studies. However, students apply to the first-year class of Princeton University, not to the engineering or liberal arts programs and are not locked into a degree program (or a specific department within that degree program) upon admission. Students in the engineering school choose a concentration (major) by the end of the first year; bachelor of arts students have two years to choose a concentration." — https://admission.princeton.edu/faqs
- "More than 70 percent of our undergraduates are majoring in fields different from those they indicated when they applied." (same FAQ)
- "Students apply to Princeton University, not to individual departments, programs or schools." — https://admission.princeton.edu/academics/degrees-departments
- Quotas: "No. The Admission Office does not use quotas of any kind." (FAQ)
- **Not verified:** how many intended majors the Princeton member questions let an applicant list. Our form asks for one.

**How we model it:** two `undergradSchools` entries ("A.B., or undecided" and "B.S.E."), because the degree decides which academic prompt is asked and which majors are offered. `placementLabel: "Degree"` and `placementNote` tell the form and the readers that this is a degree interest, not admission into a school. Neither entry has its own admit rate or decision guide, because Princeton publishes none and says the choice doesn't affect chances.

## Coursework
Source: https://admission.princeton.edu/apply/before-you-apply
- "This is not a list of admission requirements. We understand that not all secondary schools offer the same academic opportunities, and we give full consideration to students who don't have access to all of these courses."
- "If possible, we expect students will complete the following courses before beginning study at Princeton:"
  - "Four years of English (including continued practice in writing)."
  - "Four years of mathematics (including calculus for students interested in engineering)."
  - "Four years of one language."
  - "At least two years of laboratory science (including physics and chemistry for students interested in engineering)."
  - "At least two years of history."
  - "In addition, most candidates have had some study in the visual or performing arts."
- B.S.E. (FAQ): "Students who intend to pursue the B.S.E. degree must complete a year of calculus and high school physics prior to enrolling at Princeton. Chemistry is also recommended."

## Testing
Source: https://admission.princeton.edu/apply/standardized-testing
- **2026–27 is test-optional:** "For first-year and transfer applicants seeking to enroll in fall 2027, Princeton remains test optional. Students who opt to apply to Princeton in 2026-27 cycle without an ACT or SAT score will not be at a disadvantage in our process."
- **Required from 2027–28:** "Princeton will return to requiring standardized testing for undergraduate admission beginning with the 2027-28 admission cycle. First-year and transfer applicants seeking to enroll in fall 2028 will need to submit either SAT or ACT scores." Announced Oct 9, 2025 — https://paw.princeton.edu/article/princeton-admissions-will-again-require-standardized-tests-2027
- Why: "a review of five years of data from the test-optional period… found that academic performance at Princeton was stronger for students who chose to submit test scores than for students who did not."
- "There are no minimum test score requirements for admission."
- "Princeton will consider the highest individual section results across all sittings of the SAT and the highest composite score for the ACT." (FAQ) "We do not superscore between the paper test and the digital test."
- "we recommend that you self-report all of your AP or IB scores on your application."
- Nothing about math-section scores for B.S.E. applicants, so no `mathSection` is set.
- → `testRequired: false` this cycle; flip it for 2027–28.

## Recommenders
Source: https://admission.princeton.edu/apply/application-checklist
- School Report and Counselor Recommendation.
- "Two (2) Teacher Recommendations. Please ask two of your teachers who have taught you in higher level courses (e.g., AP, IB Higher/Standard Level, A-Levels, etc.) in different academic areas of study… The subjects should be in core academic areas, such as English, language, humanities, social sciences, natural sciences or math."
- No math/science-teacher rule for B.S.E. applicants.

## Graded written paper (asked of every applicant)
Source: https://admission.princeton.edu/apply/graded-written-paper
- "We ask all students to submit a graded written paper for consideration as part of their application to Princeton." Checklist: "A graded written paper is required, preferably in the subjects of English or history."
- How it's used: "The graded written paper will help the Admission Office assess the student's written expression in an academic setting. This will further the holistic understanding of the student's application and help admission officers evaluate the student's potential contributions and ability to thrive in the University's rigorous academic environment."
- "The paper should be from an academic course in English, social studies or history, from the last three years of secondary school, including senior year. You may send a paper, essay, research paper or in-class essay exam. Note that we are most interested in seeing expository, thesis-driven analytical writing rather than science research, creative writing, personal narratives or papers mostly focused on data analysis."
- "Papers should be at least one page in length." "Please include the entire paper as well as the prompt, the grade you received and any available comments." "The paper should be originally written in English (no translations)."
- "The Admission Office is more interested in the quality of the writing than the grade it received."
- Without one (FAQ): "If you are unable to provide a graded written paper, we will still review your application, but we will have less information with which to review your file."
- History: required since July 2018 — https://www.princeton.edu/news/2018/07/10/princeton-updates-requirements-make-applying-university-more-accessible
- **Contradicting claim:** Ivy Coach says it "is no longer a requirement for admission to the Class of 2030, it remains an option" — https://www.ivycoach.com/the-ivy-coach-blog/college-essays/princeton-requiring-graded-writing-sample/ **(secondary/unverified; contradicted by Princeton's page in Oct 2025 and Oct 2026)**.

**How we handle it:** we can't read the paper. The form (shown only for schools with `gradedPaper`) takes the course, the grade and a description. Readers get the description labelled "the paper itself was NOT reviewed" and are told to judge only what it supports. If it's blank, readers assume writing typical of the file and don't penalize, in line with the shared no-essay rule. It isn't required to submit an evaluation.

## Interviews
- Optional alumni interviews, 30–45 minutes, after the application is received. "You may choose to opt out of the interview in the Princeton-specific Questions, and this choice will not put you at any disadvantage in the admission process." "We cannot guarantee that every applicant will receive an interview… if you do not receive an interview for any reason, it will not put you at a disadvantage since the interview is optional." (checklist)
- "We include the interviewer's comments in our review of your application." (FAQ)
- We don't collect interviews: a missing one is never held against the student (`hookPolicy`).

## Optional Arts Supplement
Source: https://admission.princeton.edu/apply/optional-arts-supplement
- "If you've excelled in architecture, creative writing, dance, music, music theater, theater or visual arts, and would like us to consider your talent as part of your Princeton application, you are welcome to submit an Arts Supplement."
- "information you provide in your arts supplement will only be read by the arts faculty evaluating your supplement".
- → `acceptsArtsPortfolio: true` (description only, like every school).

## Princeton-specific questions, 2026–27 (verbatim)
Source: https://admission.princeton.edu/apply/princeton-specific-questions ("Below you will find the questions for the 2026-27 application cycle."). Cross-check: GradPilot, Sept 24, 2026 **(secondary)** — https://gradpilot.com/news/princeton-supplemental-essays-2026-2027

"Depending on which degree you wish to pursue at Princeton (A.B., B.S.E. or undecided), you will answer one of the two academic prompts, then there are three additional sections meant to help us get to know you even better."

1. **For A.B. Degree Applicants or Those Who Are Undecided** (`princeton_ab`, 250 words): "As a research institution that also prides itself on its liberal arts curriculum, Princeton allows students to explore areas across the humanities and the arts, the natural sciences, and the social sciences. What academic areas most pique your curiosity, and how do the programs offered at Princeton suit your particular interests? (Please respond in 250 words or fewer.)"
2. **For B.S.E Degree Applicants** (`princeton_bse`, 250 words): "Please describe why you are interested in studying engineering at Princeton. Include any of your experiences in or exposure to engineering, and how you think the programs offered at the University suit your particular interests. (Please respond in 250 words or fewer.)"
3. **Your Voice** (`princeton_voice`, 400–500 words): "Princeton values community and encourages students, faculty, staff and leadership to engage in respectful conversations that can expand their perspectives and challenge their ideas and beliefs. As a prospective member of this community, reflect on how your lived experiences will impact the conversations you will have in the classroom, the dining hall or other campus spaces. What lessons have you learned in life thus far? What will your classmates learn from you? In short, how has your lived experience shaped you? (Please respond in 400-500 words.)"
4. **Your Voice** (`princeton_service`, 250 words): "Princeton has a longstanding commitment to understanding our responsibility to society through service and civic engagement. How does your own story intersect with these ideals? (Please respond in 250 words or fewer.)"
5. **More About You** (50 words each): "Please respond to each question in 50 words or fewer. There are no right or wrong answers. Be yourself!"
   - `princeton_skill`: "What is a new skill you would like to learn in college?"
   - `princeton_joy`: "What brings you joy?"
   - `princeton_song`: "What song represents the soundtrack of your life at this moment?"

**Change from 2025–26:** only the lived-experience limit, from "(Please respond in 500 words or fewer.)" to "(Please respond in 400-500 words.)" — http://web.archive.org/web/20260531132202/https://admission.princeton.edu/apply/princeton-specific-questions. College Essay Advisors' "2026–27" guide still says 500 or fewer: out of date **(secondary)**.

In the config the "(Please respond in …)" sentence is dropped (the form shows the limit), except that `princeton_voice` keeps "(400–500 words)" because the form only enforces the maximum.

## Majors
Source: https://admission.princeton.edu/academics/degrees-departments ("37 concentrations (computer science offers both A.B. and B.S.E.) and over 50 minors and interdepartmental certificate programs"). The page doesn't label majors by degree; **the split is ours**, by department. The 2026–27 Undergraduate Announcement (ua.princeton.edu) couldn't be opened, so verify against it.
- **B.S.E. (6):** Chemical and Biological Engineering; Civil and Environmental Engineering; Computer Science; Electrical and Computer Engineering; Mechanical and Aerospace Engineering; Operations Research and Financial Engineering.
- **A.B. (32):** African American Studies; Anthropology; Architecture; Art and Archaeology; Astrophysical Sciences; Chemistry; Classics; Comparative Literature; Computer Science; East Asian Studies; Ecology and Evolutionary Biology; Economics; English; French and Italian; Geosciences; German; History; Linguistics; Mathematics; Molecular Biology; Music; Near Eastern Studies; Neuroscience; Philosophy; Physics; Politics; Psychology; Public and International Affairs (the School of Public and International Affairs' major; the admission page's label may differ — check); Religion; Slavic Languages and Literatures; Sociology; Spanish and Portuguese.
- Linguistics is new: "Linguistics will be offered as a Princeton major after a unanimous vote at the Feb. 3 faculty meeting." — https://paw.princeton.edu/article/short-march-2026
- Finance is a minor, not a major. Minors and certificates: https://admission.princeton.edu/academics/minors-and-certificate-programs (not asked on our form).
