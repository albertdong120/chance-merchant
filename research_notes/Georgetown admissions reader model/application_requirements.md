# Georgetown University: the application (2026–27 cycle, read 11 Oct 2026)

All quotes are from Georgetown's own pages as they stood on 11 Oct 2026 unless marked.

## Which application

Both. "Students can apply to Georgetown using either the Georgetown Application or the Common Application." (https://uadmissions.georgetown.edu/apply/first-year-applicants/)

- 2026–27 is the first Common App cycle: "Georgetown will begin accepting the Common App, in addition to its current application, in August 2026 for the class entering in fall 2027", as "a three-year pilot program" (https://www.georgetown.edu/news/georgetown-announces-new-undergraduate-admissions-processes/, 27 Mar 2025). The Georgetown Application opens June 1 and the Common Application August 1.
- No preference: "There is no advantage to students submitting one application over the other" (Common Application FAQ, https://uadmissions.georgetown.edu/faq/faq-common-application/). Both collect the same things: transcript and coursework, essays and short answers, teacher and counselor recommendations, extracurricular involvement and test scores.
- "our admissions standards will not change" (Dean Deacon, same news release).
- Transfer applicants can only use the Georgetown Application.

What this decides in the config:
- **No Common App personal statement.** "Georgetown does not require students to submit the Common Application Personal Statement as part of our review process. Students will be asked to answer a Georgetown-specific personal statement question (in line with the Georgetown Application). If a student believes that their Common App Personal Statement would fit this prompt, they are welcome to use it to answer that essay." So `personalStatementMaxWords: null` and Georgetown's 650-word essay is a supplement (`georgetown_personal`); the form tells the student they may paste their Common App essay there.
- **Activities:** the Common App's ten slots are kept. We could not see the Georgetown Application's own activities section (it is behind an account), so whether it differs is unverified; Georgetown says the two differ only in minor ways.

## Rounds

| Round | Deadline | Decision | Binding |
|---|---|---|---|
| Early Action | November 1 | by December 15 | No (reply by May 1) |
| Regular Decision | January 1 | by April 1 | No (reply by May 1) |

- The restriction: "Early Action applicants to Georgetown may not apply to any binding Early Decision programs. Early Action applicants to Georgetown are welcome to apply to other non-binding Early Action programs." An Early Action applicant may not apply ED I or ED II elsewhere while the application is pending; once **deferred**, they may ("only deferred students are free to apply to any other program"); once **admitted** early, they may not apply ED II elsewhere.
- There is no Early Decision: "Georgetown wishes to give all students the freedom to choose between schools until May 1."
- Early Action is read on three years: "The Committee on Admissions will primarily focus on a student's academic performance and personal achievements through the end of the junior year in high school."
- Outcomes in Early Action: admitted or deferred. Never denied (quotes in `stats_and_values.md` §1). Deferred applicants "are strongly encouraged to maintain high senior year grades and submit any new information, such as standardized test scores, new honors or awards."
- Regular Decision outcomes: admitted, waitlisted, denied.
- Source: https://uadmissions.georgetown.edu/early-action-program/ and the first-year applicants page.

## Testing

- Required: "Georgetown requires submission of either SAT or ACT scores as part of the application process." "Georgetown will continue to require applicants to submit an ACT/SAT score" (news release, 27 Mar 2025).
- **One sitting, no superscore:** "Georgetown requires submission of at least one full SAT or ACT and does not accept superscores." (https://uadmissions.georgetown.edu/apply/first-year-applicants/how-to-prepare/)
- **Not every sitting any more:** "Do I need to submit all my scores from both tests? No, Georgetown only requires submission of scores from one full SAT or ACT examination." (https://uadmissions.georgetown.edu/faq/faq-high-school-credits-and-tests/). The older rule (send every sitting) is gone from the pages read.
- SAT: "Georgetown only considers the Verbal (EBRW) and Math portions". ACT: the writing section is not considered; "we highly recommend taking the Science section, especially if planning to major in the sciences."
- AP: "we highly recommend submission of these scores". We don't collect AP scores separately.
- Weight: "the Committee on Admissions is far more concerned with school record, academic program, and rank in class than with test scores. There are no cut-off scores." (Bulletin)
- English proficiency tests are recommended, not required, for students schooled in another language.

In the config: `testRequired: true`, and a `testNote` telling readers the published ranges are single-sitting scores from the whole class and that the student's figure should be a single sitting.

## Coursework (how-to-prepare page; the Bulletin says the same with small differences)

- Everyone: "four years of English, a minimum of two years of social studies, language study, and mathematics, and one year of natural science."
- College, science and mathematics majors: "four years of mathematics and at least three years of science".
- College, languages and linguistics: "recommended to have a background in a modern foreign language or Latin."
- Berkley School of Nursing or School of Health: "must take four years of mathematics and at least three years of science during high school." (The Bulletin: at least three years of mathematics and "must include one year each of biology and chemistry".)
- McDonough School of Business: "a minimum of three years of math, through advanced algebra and trigonometry, as calculus is required of all students in the program. Two years of natural science are recommended."
- Walsh School of Foreign Service: "recommended to have a background in a modern foreign language or Latin."
- Public policy: nothing stated.

## Recommenders

"All applicants must submit two letters of recommendation: one from a school counselor and one from a teacher. Georgetown also welcomes a second (optional) teacher recommendation. Teacher recommendations should come from instructors who have taught the student in a core academic subject (English, math, science, social studies/history, or world language), preferably within the last two years of high school."
- "Applicants to the McDonough School of Business should have at least one recommendation from a math or social studies teacher."
- "Applicants to science, health, or mathematics programs should have at least one recommendation from a science or math teacher."
- "Applicants to language programs should have at least one recommendation from a world language teacher."
- Other letters are accepted with no official limit; Georgetown asks applicants to consider whether each adds a new perspective.
- Source: https://uadmissions.georgetown.edu/apply/first-year-applicants/application-requirements-and-forms/

Config: `requiredRecommenders: { counselor: 1, teacher: 1 }`; the subject rules are notes (`recommenderNote`, per school), not validated.

## Interview

"Georgetown University aims to make the alumni interview available for every applicant. Interviews are assigned as applications are received. Students are required to complete their interview when assigned. Some internationally-based students may not be assigned an interview due to availability. This will have no negative effect on their admissions process." "An evaluative report will be submitted and become part of the student's admissions file following the interview." In person or virtual, no preference. CDS: "Important".

We don't collect interviews, so a missing one is never held against the student (`hookPolicy`).

## Schools and majors

"Applicants are required to apply directly to one of Georgetown's six undergraduate schools." "Can I apply to more than one undergraduate school? No": applicants are considered only for the program they choose (application-process FAQ).

The six, as https://uadmissions.georgetown.edu/apply/ lists them: College of Arts & Sciences, McCourt School of Public Policy, Berkley School of Nursing, School of Health, Walsh School of Foreign Service, McDonough School of Business.

Two of the choices are joint programs with the College:
- **McCourt School of Public Policy**: the Joint Program in Public Policy, "jointly administered by the College of Arts & Sciences and the McCourt School of Public Policy", leading to a Bachelor of Arts in Public Policy; two years on the Hilltop, two on the Capitol Campus. "First-year applicants to Georgetown may affiliate with the Joint Program in Public Policy by selecting the option on the first-year application. Like all of Georgetown's undergraduate programs, applications are reviewed and admissions decisions made by the Office of Undergraduate Admissions" (https://mccourt.georgetown.edu/joint-program-in-public-policy/frequently-asked-questions/). Open to classes entering from Fall 2023. Students can leave it for another College major by a program-change form. Admissions lists it as one of the six schools and gives it its own essay, so it is its own entry here.
- **Earth Commons Institute**: the B.S. in Environment & Sustainability, "this joint program between the College of Arts & Sciences and the Earth Commons Institute". It has its own essay but is not one of the six schools, so it is a College major whose applicants get the Earth Commons prompt in place of the College's (`forMajors`).
- A Capitol Campus page (https://capitolcampus.georgetown.edu/apply/, found by search, not read in full) says first-year applicants "apply to the College of Arts & Sciences and indicate Public Policy or Environment & Sustainability as their tentative choice of major field". That fits Earth Commons as modelled; for public policy we followed the admissions site. Either way the file is read by the same office against the same pool.

Whether a major is asked for: we could not see the application form. What the prompts imply:
- College: a tentative major ("Applicants interested in the sciences, mathematics, or languages are encouraged to make specific reference to their choice of major").
- School of Health: yes ("specifically addressing your intended related major: Global Health, Health Care Management & Policy, or Human Science").
- Nursing and public policy: one degree each.
- SFS and McDonough: the prompts ask about the school, not a major, and both schools' majors are declared later; no major is asked on our form (unverified against the real form).

Majors, from the Undergraduate Bulletin's program list (https://bulletin.georgetown.edu/programs/, 2025–26, read 11 Oct 2026; AB/BS variants merged):
- **College of Arts & Sciences**: American Musical Cultures, American Studies, Anthropology, Arabic, Art, Art History, Biochemistry, Biological Physics, Biology, Biology of Global Health, Black Studies, Chemistry, Chinese, Classics, Computer Science, Computer Science, Ethics & Society, Disability Studies, East Asian Languages & Cultures, Economics, English, Environment & Sustainability, Environmental Biology, French & Francophone Studies, German, Global & Comparative Literature, Global Medieval Studies, Government, History, Italian, Japanese, Justice & Peace Studies, Korean, Linguistics, Mathematics, Neurobiology, Philosophy, Physics, Political Economy, Portuguese, Psychology, Russian, Sociology, Spanish, Spanish & Portuguese Studies, Studio Art, Theater & Performance Studies, Theology & Religious Studies, Women's & Gender Studies.
  - Left out: Public Policy (its own entry, above); Interdisciplinary Studies (a self-designed major proposed after enrolling); Cultural Humanities and Interdisciplinary Social Science (Bachelor of Liberal Arts degrees, not first-year admission programs as far as we could tell); International Business, Language & Culture (joint with McDonough) and Business & Global Affairs (McDonough and SFS), whose entry route we could not confirm.
- **School of Health**: Global Health, Health Care Management & Policy, Human Science.
- **Berkley School of Nursing**: Nursing (BSN).
- **McCourt**: Public Policy (AB).
- **SFS** (declared later; listed for reference): Culture & Politics, Global Business, International Economics, International History, International Political Economy, International Politics, Regional & Comparative Studies, Science, Technology, & International Affairs.
- **McDonough** (declared later): Accounting, Finance, International Business Regional Studies, International Political Economy & Business, Management, Marketing, Operations & Analytics.

## Georgetown Writing Supplement, verbatim

"Georgetown requires submission of two short essays and two long essays". Source: https://uadmissions.georgetown.edu/apply/first-year-applicants/application-requirements-and-forms/ (2026–27; it mentions the Common App essay, which dates it to this cycle). Second source for the cycle: the first-year applicants page ("two short essays and two long essays"; all four in the Common App Writing Supplement).

- **Short Essay 1 (250 words):** "Briefly discuss the significance to you of the school or summer activity in which you have been most involved."
- **Short Essay 2 (250 words):** "In all our lives, we interact with people who hold different viewpoints than our own. Describe such an event you experienced. What did you learn from the experience?"
- **Essay 1 (650 words):** "As Georgetown is a diverse community, the Admissions Committee would like to know more about you in your own words. Please submit a brief personal or creative essay which you feel best describes you and reflects on your personal background and individual experiences, skills, and talents." "If you believe that your Common App personal statement would fit with this prompt, you are welcome to use it here."
- **Essay 2 (500 words), by school:**
  - College of Arts & Sciences: "Founded in 1789, the Georgetown College of Arts & Sciences is committed to the Jesuit traditions of an integrated education and of productive research in the natural sciences, humanities, social sciences, and fine arts. Describe your interest in studying in the College of Arts & Sciences. Applicants interested in the sciences, mathematics, or languages are encouraged to make specific reference to their choice of major."
  - McCourt School of Public Policy: "For nearly 50 years, Georgetown University's McCourt School of Public Policy has equipped leaders and changemakers with the interdisciplinary skills to address local, national and global policy problems. Undergraduate public policy students at Georgetown will have the unique opportunity to live and study on two campuses, spending their first two years immersed on the Hilltop, before completing the second half of their time at Georgetown on the Capitol Campus, immersed in the policy world. Describe your primary motivations for studying public policy at Georgetown University and dedicating your undergraduate studies toward a future related to public service."
  - Earth Commons Institute: "Through this joint program between the College of Arts & Sciences and the Earth Commons Institute, you'll explore theories and practical skills in the classroom, in the field, and around the world, and put it all together to make a difference. Describe your primary motivations for studying environment and sustainability at Georgetown University to effect positive change in the world."
  - Berkley School of Nursing: "Georgetown University's Berkley School of Nursing is committed to the formation of ethical, empathetic, and transformational nursing leaders. Describe the factors that have influenced your interest in studying Nursing at Georgetown University."
  - School of Health: "Georgetown University's School of Health was founded to advance the health and well-being of people locally, nationally, and globally through innovative research, the delivery of interdisciplinary education, and transformative engagement of communities. Describe the factors that influenced your interest in studying health care at Georgetown University, specifically addressing your intended related major: Global Health, Health Care Management & Policy, or Human Science."
  - Walsh School of Foreign Service: "Georgetown University's Walsh School of Foreign Service was founded more than a century ago to prepare generations of leaders with the foundational skills to address global issues. Describe your primary motivations for studying international affairs at Georgetown University and dedicating your undergraduate studies toward a future in global service."
  - McDonough School of Business: "Georgetown University's McDonough School of Business provides graduates with essential global, ethical, analytical, financial, and diverse perspectives on the economies of our nation and the world. Describe your primary motivations for studying business at Georgetown University."

The school essay asks why this field "at Georgetown University", so the fit reader's `intent` answer applies here (no `noWhyUsEssay`), although demonstrated interest itself is "Not Considered".

## Optional materials

- **Performing arts supplement:** "those with an exemplary talent in the performing arts that they wish to pursue on campus are able to submit an additional supplement to their application. All performing arts materials are reviewed by the Department of Performing Arts"; "If you have talent that you would like to be evaluated along with your application please find specific instructions on the Performing Arts website." The department has pages for music, dance and theater supplements, asks for a cover letter, "does not make any admissions decisions", gives no feedback, and "in rare cases" sends a recommendation that is added to the file (performingarts.georgetown.edu, read through search summaries; the pages themselves returned 404 to a scripted download) **(partly secondary)**. Config: `acceptsArtsPortfolio: true`, `artsPortfolioKinds: ["music", "dance", "theater"]`.
- **Research, maker or visual-art supplements:** none described. Not offered.

## Programs decided at admission

None found beyond the six schools and the two joint programs above.
- Early Assurance to the School of Medicine is applied to by Georgetown sophomores, not at admission (not re-verified this cycle).
- Business & Global Affairs (McDonough and SFS) and International Business, Language & Culture (McDonough and the College) are in the Bulletin; whether either can be chosen on the first-year application was not confirmed, so neither is modelled.
- McCourt has no accelerated bachelor's/master's route yet ("hope to do so eventually").
- Georgetown University in Qatar has its own admission and is not modelled.
