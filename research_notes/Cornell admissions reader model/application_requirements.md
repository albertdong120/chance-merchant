# Cornell: application requirements (2026–27, Fall 2027 entry)

Fetched from Cornell's own pages on Oct 9, 2026. Prompts are verbatim.

## Rounds
- **Early Decision**, binding: "If admitted in ED, students must withdraw all applications to other colleges and universities." Deadline Nov 1; other materials by Nov 13; decisions in mid-December; reply by Jan 16.
- **Regular Decision**, non-binding: deadline Jan 2; other materials by Jan 19; decisions in late March.
- Portfolios and design supplements are due with the application (Nov 1 / Jan 2), and late ones aren't accepted.
- ED outcomes: admit, postpone to RD (released from the ED agreement), or deny (final; not reconsidered in RD) — https://faq.enrollment.cornell.edu/kb/article/453-what-are-the-possible-decision-outcomes-for-an-early-decision-applicant/
- QuestBridge applicants have their own route.
- Source: https://admissions.cornell.edu/how-to-apply/first-year-applicants

## One college, no alternate
- "At Cornell, you'll apply directly to one of our colleges or schools." Each college has its own requirements and prompts.
- No alternate or second-choice college is offered on the current application (Cornell's pages describe only one choice).
  - From the Class of 2012, Cornell allowed one alternate college — https://cornellsun.com/2008/02/06/new-undergrad-application-lets-students-pick-two-schools/.
  - That option no longer appears; when it was dropped is **unverified**.
- SC Johnson applicants choose either Dyson or Nolan.
- **Internal transfer** (https://internaltransfer.cornell.edu/apply):
  - "You must remain in your home college or school for two semesters before you can enroll in a new college or school."
  - "There is no guarantee of admission even if you meet all the admissions requirements."
  - One college per term.
- **CALS Transfer Option:** offered to some non-admitted first-year applicants. It's not a guarantee: they reapply as sophomores after a year elsewhere, with course and GPA conditions — https://cals.cornell.edu/education/admissions/undergraduate-admissions/transfer-applicants/transfer-option. Consultants calling it a "guaranteed transfer" are **unverified** and contradict CALS.
- Not modelled: the report gives only the decision for the chosen college.

## Testing
- "First-year applicants are required to submit the SAT or ACT scores when applying to Cornell."
  - Self-reporting is allowed; enrolling students must verify with official scores.
  - SAT: highest section scores. ACT: superscore. The ACT science section isn't required.
  - Recruited athletes must send official scores.
  - Source: https://admissions.cornell.edu/policies/standardized-testing-policy
- Reinstated for Fall 2026 enrollment — https://news.cornell.edu/node/328512 and https://cornellsun.com/2024/04/22/cornell-reinstates-standardized-testing-requirement-for-fall-2026-application-cycle/
- For Fall 2025, A&S, Engineering, Human Ecology, Brooks and ILR were test-optional, and CALS, AAP and SC Johnson were score-free (as summarized from the Chronicle **(secondary summary)**).

## Recommenders
- A counselor recommendation; "You won't be disadvantaged if your high school structure and counselor's caseload didn't allow you the opportunity to build a personal relationship with your counselor."
- "You're required to submit two teacher recommendations, which should highlight your academic strengths and contributions in the classroom."
- **Duffield Engineering:** "one of those recommendations must be from a math, science, or computer science teacher." International or ESL applicants are encouraged to get the second letter from a teacher who can address English proficiency.
- **CALS:** "CALS does not have specific criteria or preferences. The teachers you choose do not necessarily need to have known you very long nor teach a subject matter that aligns with your desired CALS major."
- In the config, the Engineering rule is a school `recommenderNote` (shown on the form and given to the recs reader). It isn't enforced in validation, because the recommender's subject is free text.

## Personal statement and supplements
- The Common App personal statement (650 words).
- **No university-wide essay for Fall 2027 applicants.** The previous 350-word community prompt was dropped. The admissions director said the college essays are enough to assess fit, and the change signals that the chosen college is distinct — https://www.cornellsun.com/article/2026/08/cornell-removes-universitywide-essay-question-for-fall-2027-applicants
- Corroborated by https://www.koppelmangroup.com/blog/2026/8/27/how-to-write-the-cornell-supplement-2026-2027 **(secondary)**. That consultant gives CALS one 500-word prompt and Human Ecology 600 words; Cornell's own pages (below) say 2 × 350 and 550. **We use Cornell's.**

## Per college: coursework, what it looks for, prompts

Pages: `https://admissions.cornell.edu/first-year-<college>-applicants`.

### College of Arts & Sciences (endowed)
Source: https://admissions.cornell.edu/first-year-arts-sciences-applicants
- 40+ majors; "you'll select up to two areas of interest on your application"; majors are declared at the end of sophomore year.
- **Required:**
  - 4 units of English;
  - 3 of math, including pre-calculus (more advanced math recommended);
  - 3 of science (more advanced science recommended);
  - 3 of one foreign language (or through level 3).
- **Looks for:** academic preparation; personal attributes ("Intellectual curiosity, open-mindedness, persistence, initiative, collaboration, leadership"); community-mindedness and engagement; reasons for choosing Cornell; reasons for choosing A&S ("Why is our liberal arts and sciences education a good fit for your academic interests?").
- **Prompt (650):** "At the College of Arts and Sciences, your education is yours to shape. Describe an intellectual passion, question, or idea that has captured your attention—whether it emerges from your studies or extends beyond your coursework. What specific aspects of our liberal arts curriculum would you draw on to explore and connect your varied interests?"

### Cornell David A. Duffield College of Engineering (endowed)
Source: https://admissions.cornell.edu/first-year-duffield-engineering-applicants
- A common first-year curriculum; students affiliate with a major in the second year.
- **Required:** 4 units of math including calculus; 1 of physics; 1 of chemistry.
- **Recommended:** computer science and biology.
- "We assess students' work within the context of their specific high school and the resources available."
- **Looks for:**
  - intellectual potential ("how you approach complex questions");
  - character ("Integrity. Open-mindedness. Initiative. Empathy. Curiosity. Communication. Collaboration.");
  - involvement ("There is no right or wrong activity.");
  - reasons for choosing Cornell and Duffield.
- **Long essays (200 each):**
  1. "Fundamentally, engineering is the application of math, science, and technology to solve complex problems. Why do you want to study engineering?"
  2. "Why do you think you would love to study at Duffield Engineering?"
- **Short answers (100 each):**
  1. "What brings you joy?"
  2. "What do you believe you will contribute to the Duffield Engineering community beyond what you've already detailed in your application? What unique voice will you bring?"
  3. "What is one activity, club, team, organization, work/volunteer experience or family responsibility that is especially meaningful to you? Please briefly tell us about its significance for you."
  4. "What is one award you have received or achievement you have attained that has meant the most to you? Please briefly describe its importance to you."
- Global Start Cantabria (first semester in Spain) is optional and has no essay.

### College of Agriculture and Life Sciences (contract)
Source: https://admissions.cornell.edu/first-year-cals-applicants
- Students "apply directly to one of our 20+ majors".
- **Recommended:**
  - 4 units of English;
  - 4 of math, with pre-calculus required;
  - 3 of science, with biology and chemistry required (physics strongly recommended; a 4th science strongly recommended).
- **Calculus is required for:** Atmospheric Science, Biological Engineering, Biological Sciences, Earth & Climate Sciences, Environmental Engineering, Food Science, Global & Public Health Sciences, Information Science, Nutritional Sciences, Statistics & Biometry.
- **Physics is required for:** Atmospheric Science, Biological Engineering, Earth & Climate Sciences, Environmental Engineering.
- CALS "always seeks to understand how a student demonstrates readiness—even if their academic program doesn't align exactly with our stated requirements."
- **Landscape Architecture applicants must submit a portfolio** (Nov 1 / Jan 2).
- **Looks for:** academic potential and readiness; character; involvement; reasons for choosing Cornell and CALS.
- **Prompts (350 each):**
  1. "What interests you about the major you selected? Tell us about experiences (both in and outside of the classroom), questions, and goals that influenced your choice."
  2. "What draws you to Cornell's College of Agriculture and Life Sciences (CALS)? Reflect on the learning, community, or impact opportunities that matter most to you, and share how they align with Cornell CALS (as you understand it currently)."

### College of Architecture, Art, and Planning (endowed)
Sources: https://admissions.cornell.edu/first-year-cornell-aap-applicants and https://aap.cornell.edu/undergraduate-admissions/undergraduate-admissions-architecture/
- Majors: Architecture (5-year B.Arch), Fine Arts (BFA), Urban and Regional Studies (BS).
- **Required:**
  - 4 units of English;
  - 3 of math (Architecture: 4, with calculus recommended);
  - 3 of science (physics recommended for Architecture).
- **Recommended:** 3 units of a foreign language.
- **Portfolios:** required for Architecture and Fine Arts, through SlideRoom (Nov 1 / Jan 2). B.Arch applicants also submit a **video interview** (AAP's architecture admissions page).
- **Looks for:**
  - Architecture: "Expressive Designers… Creative Thinkers… Spatial Changemakers… Cultural Innovators… Rigorous Makers… Empathic Individuals… Broad Thinkers"; "evidence of creative ability and commitment to the field of architecture in addition to having strong academic credentials".
  - BFA: form, content, rigor, drive, empathy, passion.
  - URS: "a high level of enthusiasm and curiosity about the study of urban and regional issues".
- **Prompt by major (650):**
  - Architecture: "Describe how your interests connect to architecture. Include an example of a creative project, design experience, or personal passion that sparked your interest in pursuing a 5-year professional degree in architecture. Reflect on how this experience shaped your understanding of the field and your motivation to study architecture."
  - Fine Arts: "Submit an artist statement describing your creative interests and practice. Address how your work reflects your artistic voice, influences, and process, and how studying art at Cornell AAP would support and expand your practice." (also uploaded to SlideRoom)
  - URS: "Describe your interest in urban and regional studies. Discuss experiences, ideas, or issues that have shaped your interest in cities, communities, and regional systems, and explain how URS at Cornell aligns with your academic and career goals."
- Modelled with `forMajors` on each prompt.

### College of Human Ecology (contract)
Source: https://admissions.cornell.edu/first-year-human-ecology-applicants
- **Required:** at least 16 units, including:
  - 4 of English;
  - 4 of math (calculus strongly recommended);
  - 4 of science: biology, plus chemistry and/or physics; AP/IB science where available.
  - Chemistry is required for Human Biology, Health, and Society; Global and Public Health Sciences; Nutritional Sciences; and pre-health.
- "Depth in core math and science courses throughout the high school career regardless of your choice of major."
- **Design supplement (SlideRoom)** required for Design + Environmental Analysis, Fashion Design and Fashion Design Management.
- **Looks for:** "A strong, clearly articulated connection to the college mission"; engagement that tests academic and career interests (service, paid work, internships, shadowing); "An outwardly focused and observant perspective."
- **Prompt (550):** "The College of Human Ecology prepares students to respond to human needs through an education organized around the interconnected issues that profoundly affect individuals, communities, and the institutions that shape our lives. Think about an extracurricular/community engagement/work experience that most closely connects you to the CHE mission and your intended choice of major. Tell us what that experience taught you about your broader community and its needs, and the impact you can make. How will your intended CHE major help you make that impact?" (The page's closing pointer to its "essay application tips" is omitted from the prompt.)

### School of Industrial and Labor Relations (contract)
Source: https://admissions.cornell.edu/first-year-ilr-applicants
- One major. **Required:** at least 16 units, including 4 of English and 4 of math.
- "Successful applicants to ILR have a strong record in courses related to the field, including social studies, history, English, government, economics, and psychology."
- "There is no activity or club that matters more than others… What matters most is how your experiences have helped you understand the importance of ILR topics."
- **Prompt (650):** "Using your personal, academic, or volunteer/work experiences, describe the topics or issues that you care about and why they are important to you. Your response should show us that your interests align with the ILR School."

### SC Johnson College of Business: Dyson (contract) and Nolan (endowed)
Source: https://admissions.cornell.edu/first-year-sc-johnson-college-applicants
- **Dyson required:** at least 16 units, including:
  - 4 of English;
  - 4 of math (calculus required if offered; advanced math in grade 12 preferred to AP Statistics);
  - 3 of science, with chemistry and biology required.
- **Nolan required:** at least 16 units, including:
  - 4 of English;
  - 4 of math (pre-calculus required; calculus strongly recommended unless pre-calculus is in grade 12, and preferred to AP Statistics);
  - 2 of science, with chemistry required;
  - 3 of a foreign language.
- **A resume is required** for both. We have no resume field; the note tells readers the activities list stands in.
- **Looks for:** students who excel in a rigorous curriculum, are curious, honest, collaborative and open-minded, show initiative or leadership, and "articulate a strong match with the school's mission".
  - Dyson adds community/global impact and aligned work or volunteer experience.
  - Nolan adds community involvement and work or service ("about half of our first-year students have this").
- **Prompt (650), shared:** "What kind of business student are you? Using your personal, academic, or volunteer/work experiences, describe the topics or issues that you care about and why they are important to you. Your response should convey how your interests align with the school to which you are applying within the Cornell SC Johnson College of Business (the Dyson School or the Nolan School)."

### Brooks School of Public Policy (contract)
Source: https://admissions.cornell.edu/first-year-brooks-school-applicants
- Majors: Public Policy, Health Care Policy. **Required:** at least 16 units, including:
  - 4 of English;
  - 4 of math (calculus and/or statistics recommended);
  - 3 of science.
- **Looks for:** rigorous coursework and "exceptional competence in writing and quantitative (i.e., economics, statistics, calculus) coursework"; meaningful activities ("Quality participation… is more important than the quantity"); reflection on values; why policy and why the chosen major.
- **Prompt (650):** "Discuss your interest in pursuing a major in policy at the Cornell Jeb E. Brooks School of Public Policy and what draws you to this field of study. You are encouraged to consider including details related to your personal experiences, values, academic influences, or extracurricular activities that have shaped your perspective and future goals."
- **DC Start applicants only (350):** "Please describe why you are interested in being considered for the Brooks School DC Start program." In the config this is an optional prompt marked "DC Start applicants only".

## Majors by college (first-year)
Source: https://admissions.cornell.edu/academics/majors, filtered by college and "First-Year Students".
- **A&S (43):** Africana Studies, American Studies, Anthropology, Archaeology, Asian Studies, Astronomy, Biological Sciences, Biology & Society, Chemistry, China and Asia-Pacific Studies, Classics, Cognitive Science, College Scholar, Comparative Literature, Computer Science, Earth and Climate Sciences, Economics, English, Environment & Sustainability, Feminist, Gender, and Sexuality Studies, French, German Studies, Government, History, History of Art, Information Science, Italian, Jewish Studies, Latina/o Studies, Linguistics, Mathematics, Music, Near Eastern Studies, Performing and Media Arts, Philosophy, Physics, Psychology, Public Policy, Religious Studies, Science, Technology, and Society, Sociology, Spanish, Statistical Science.
- **Engineering (14):** Biological, Biomedical, Chemical and Civil Engineering; Computer Science; Earth and Climate Sciences; Electrical and Computer Engineering; Engineering Physics; Environmental Engineering; Independent Major; Information Science, Systems, and Technology; Materials Science and Engineering; Mechanical Engineering; Operations Research and Engineering.
- **CALS (18 listed; Cornell says "20+"):** Agricultural Sciences, Animal Science, Atmospheric Science, Biological Engineering, Biological Sciences, Communication, Earth and Climate Sciences, Entomology, Environment & Sustainability, Environmental Engineering, Food Science, Global and Public Health Sciences, Global Development, Information Science, Landscape Architecture, Nutritional Sciences, Plant Sciences, Statistics and Biometry.
- **AAP:** Architecture, Fine Arts, Urban and Regional Studies.
- **Human Ecology:** Design and Environmental Analysis, Fashion Design, Fashion Design Management, Fiber Science, Global and Public Health Sciences, Human Biology, Health, and Society, Human Development, Nutritional Sciences.
- **ILR:** Industrial and Labor Relations. **SC Johnson:** Applied Economics and Management (Dyson), Hotel Administration (Nolan). **Brooks:** Health Care Policy, Public Policy.
- Bowers College of Computing and Information Science appears on the majors filter but doesn't admit first-years directly: CS is reached through A&S or Engineering, and Information Science through A&S, CALS or Engineering.

## Optional materials
- **Music supplement:** "Undergraduate applicants with exceptional musical talent have the option to submit a music supplement for review by the Department of Music." Due Nov 6 (ED) / Jan 7 (RD). This is why `acceptsArtsPortfolio: true`, with `artsPortfolioKinds: ["music"]`: no visual-art, dance or theater supplement is described anywhere (the art and design portfolios are the required ones above).
  - "The colleges that consider supplemental music submissions as part of their application process are" CALS, AAP, Arts & Sciences, Engineering, Human Ecology and the SC Johnson College of Business (Dyson, Nolan). — https://faq.enrollment.cornell.edu/kb/article/345-how-can-i-submit-musical-recordings-to-supplement-my-application (checked Oct 2026). ILR and Brooks aren't on the list, so both set `acceptsArtsPortfolio: false`; the page doesn't say outright that they refuse it (our reading).
  - One instrument, at most 10 minutes; "only submit materials if you plan to be significantly engaged in music while at Cornell" (music.cornell.edu/submit-recordings).
- Interviews: none, except the B.Arch video interview.
