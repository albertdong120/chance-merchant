# Vanderbilt: application requirements (2026–27 cycle, fall 2027 entry)

Researched Oct 9, 2026, from Vanderbilt's own pages unless marked. Prompts are verbatim.

## 1. Rounds
Source: https://admissions.vanderbilt.edu/apply/

| Round | Type | Deadline | Decision | Deposit |
|---|---|---|---|---|
| Early Decision I | binding | Nov 1, 2026 | mid-December | Dec 31, 2026 |
| Early Decision II | binding | Jan 1, 2027 | mid-February 2027 | Mar 1, 2027 |
| Regular Decision | non-binding | Jan 1, 2027 | late March 2027 | May 1, 2027 |

- Both ED rounds are binding: the applicant, a parent or guardian and the counselor sign the Early Decision Agreement, and an admitted student "must immediately withdraw applications to all other colleges".
- There is no early action (CDS C22).
- A decision plan can be changed in the MyAppVU portal only up to two weeks after the plan's deadline.
- One plan per start term: a student denied in ED can't apply again in RD, or as a transfer, for the same term (https://admissions.vanderbilt.edu/apply/first-year-process/, FAQ).
- Outcomes:
  - ED I and ED II: admit, defer to Regular Decision, or deny. "Students applying through either Early Decision I or II may be deferred to Regular Decision… Students who have been deferred to Regular Decision are released from the binding nature of the Early Decision application", and should send first-semester grades (same FAQ).
  - RD: admit, waitlist, or deny. "The waitlist is not ranked."
  - "There is no process for appealing admissions decisions."
- Blair applicants have their own material deadlines and audition dates (§7).
- Merit scholarship applications are due Dec 1, 2026 in every round (stats_and_values.md §7).

How ED II differs from ED I: a later deadline (the same as RD's), a decision in mid-February, and a lower admit rate the one time the two were published (10.3% vs 24.1%, Class of 2026). The agreement, the outcomes and the stated standard are the same. See stats_and_values.md §1.

## 2. Application platform and personal essay
- Common Application, Coalition (powered by Scoir) or QuestBridge: "Choose one application, and submit all required materials through that method."
- A personal essay is required, on the platform's own prompts (Common App: 650 words).
- $50 fee, waivable.

## 3. Testing
Source: https://admissions.vanderbilt.edu/apply/testing-policies/ and the first-year process page.
- "Scores from the ACT or SAT exams will not be required for students applying to enter the university for fall 2027 and 2028."
- "ACT or SAT exam scores will be required for students applying for fall 2029." Announced July 23, 2026 ([Hustler](https://vanderbilthustler.com/2026/08/03/vanderbilt-reinstates-standardized-testing-requirements-for-undergraduate-applicants-beginning-fall-2029/)).
- "The applicant's choice regarding ACT or SAT score submission will not advantage or disadvantage the application review."
- Both tests are superscored; if both are sent, the higher superscore is used. Scores can be self-reported; enrolling students send official reports.
- Without scores, "the rest of the applicant's academic record will take on more importance. This includes the transcript, relative position in class, rigor of coursework, grade trend over time, and teacher recommendations." (https://www.vanderbilt.edu/scholarships/faq/)
- No AP/IB alternative and no math-section rule.
- International applicants need proof of English proficiency either way.

In the config: `testRequired: false`.

## 4. Recommenders, interviews, optional materials
- Required: a counselor letter and **two academic teacher letters**. No subjects are named, for any school.
- Blair adds one artistic recommendation (§7).
- Interviews: "Vanderbilt does not offer interviews through the Office of Undergraduate Admissions."
- Optional: a 60–90 second Glimpse video (students at U.S. high schools), an InitialView interview (international), a Schoolhouse.world portfolio. We collect none of these.
- No optional arts supplement for applicants outside Blair.

## 5. Vanderbilt short answer (all applicants)
Source: https://admissions.vanderbilt.edu/apply/personal-essay-and-short-answer-prompts/ (read Oct 9, 2026). Second source for the cycle: GradPilot's 2026–27 guide, which says it checked the page on Sept 24, 2026 (https://gradpilot.com/news/vanderbilt-supplemental-essays-2026-2027; **secondary**). Two other guides said in late September that the 2026–27 prompt wasn't confirmed yet; the official page is what we use.

"For both first-year and transfer applicants, we ask you to complete a short answer essay (approximately 250 words) based on the following prompt:"

> Vanderbilt University's motto, *Crescere aude*, is Latin for "dare to grow." In your response, reflect on how one or more aspects of your identity, culture, or background has played a role in your personal growth, and how it will contribute to our campus community as you dare to grow at Vanderbilt.

- Limit: approximately 250 words. One consultant says the Common App field allows 300 (**unverified**); we use 250.
- This is the only university-wide supplement. There is no "why Vanderbilt" or "why this school" essay.

## 6. Schools and majors
The applicant chooses one undergraduate school. Vanderbilt lists five (https://admissions.vanderbilt.edu/profile/): "College of Arts and Science, School of Engineering, Peabody College of Education and Human Development, Blair School of Music, College of Connected Computing (admitting students starting fall 2027)".

Majors below are the 2026–27 Undergraduate Catalog's (https://www.vanderbilt.edu/catalogs/kuali/undergraduate-26-27; read through its catalog API, entries titled "(Major)").

### College of Arts and Science
- "35 departments, more than 100 majors and minors"; students have a pre-major adviser and declare later; "53% of undergraduates double major" (https://admissions.vanderbilt.edu/academics/college-of-arts-and-science/).
- No school-specific question.
- Majors: African American and Diaspora Studies; American Studies; Anthropology; Architecture/Built Environment; Art; Asian Studies; Biochemistry & Chemical Biology; Biological Sciences; Chemistry; Cinema and Media Arts; Classical & Mediterranean Studies; Climate Change; Communication Studies; Communication of Science & Technology; Earth & Environmental Sciences; Ecology, Evolution, & Organismal Biology; Economics; Economics & History; English; Environmental Sociology; European Studies; French; French & European Studies; Gender and Sexuality Studies; German; German & European Studies; German Studies; History; History of Art; Interdisciplinary; Italian & European Studies; Jewish Studies; Latin American Studies; Latino & Latina Studies; Law, History, & Society; Mathematics; Medicine, Health, & Society; Molecular & Cellular Biology; Neuroscience; Philosophy; Physics; Political Science; Psychology; Public Policy Studies; Quantitative Social Sciences; Religious Studies; Russian; Sociology; Spanish; Spanish & European Studies; Spanish & Portuguese; Spanish, Portuguese, & European Studies; Theatre; Women's & Gender Studies. We add "Undecided".

### School of Engineering
- "It is highly recommended that candidates applying to the School of Engineering have taken calculus, calculus-based physics, and chemistry." (first-year process FAQ)
- No school-specific question.
- Majors: Biomedical, Chemical, Civil, Computer, Electrical and Mechanical Engineering; Engineering Science.
- **Computer Science has moved.** The registrar: "Students in the class of 2030 and prior who wish to pursue the Bachelor of Science in Computer Science must apply for transfer to the School of Engineering, which will be awarding that degree through May of 2030"; for the "Class of 2031 and later" both CS degrees are "Apply to the CCC" (https://registrar.vanderbilt.edu/intra-university-transfers/connected-computing-letter.php). The catalog still lists CS under Engineering for continuing students; we leave it out for fall 2027 applicants.

### Peabody College of Education and Human Development
- "Peabody majors include innovative programs in education, child development, cognitive studies, child studies, and human and organizational development." (https://admissions.vanderbilt.edu/academics/peabody-college/)
- Majors we list: Child Development; Child Studies; Cognitive Studies; Disability Studies; Educational Studies; Elementary Education; Human & Organizational Development; Secondary Education; Special Education. The catalog also has Early Childhood Education, "Early Childhood or Elementary Education" and Human & Organizational Studies, which we left out as variants (**check against the Common App list**).
- **Extra question for education majors.** "Applicants to Peabody College who select a major of Elementary Education, Secondary Education, or Special Education will respond to the following short answer question about their interest in becoming an educator:"

> Vanderbilt University's Peabody College of Education and Human Development has a rich tradition of excellence in teacher education, preparing students to pursue a research-grounded, practice-intensive program leading to licensure. Students pursuing careers in education spend as much time in the classrooms and hallways of Nashville's public schools as they do in seminar rooms on campus, observing and working in a variety of community and educational settings.
>
> Question: What prior experience with and enthusiasm for the field of education will you bring to Vanderbilt? In your response, reflect on why you want to be an educator.

  No word limit is stated. **We use 250 (our choice)**, matching the main short answer.

### College of Connected Computing (CCC)
- First first-year class: fall 2027 ("We will welcome… our first undergraduate class in 2027", https://news.vanderbilt.edu/2025/11/06/decoding-vanderbilts-new-college-of-connected-computing/).
- Majors (https://computing.vanderbilt.edu/undergraduate-programs/): Computer Science (B.S.), Computer Science (B.A.), Data Science (B.S., "Available in Fall 2027"), AI Design and Practice (B.A., "Available in Fall 2027").
- No published coursework expectation, class profile or school question. The CS B.A. requires MATH 1300 and 1301 (calculus) and a statistics course (https://computing.vanderbilt.edu/undergraduate-programs/computer-science-bachelor-of-arts/). The config's line that readiness means strong high-school mathematics is **our reading**.

### Blair School of Music
See §7. Blair asks for no major on the application: "Once the admissions process is complete, admitted students will notify us of their intended specific major." The catalog's Blair degrees are performance (by instrument or voice), composition, jazz studies, integrated studies (including teacher education) and musical arts.

### University-wide coursework
"We do not have minimum coursework requirements. Most successful candidates will present a curriculum that includes the equivalent of five academic subjects each year for four years. Recommended course work includes 4 units of English, 4 units of mathematics, 4 units of natural science, 2 units of foreign language, 2 units of social science/humanities, and 4 units of additional course work in these areas…  Close attention will be paid to the rigor of course work presented." (first-year process FAQ)

### Admitted to a different school? Internal transfer?
- Nothing Vanderbilt publishes says an applicant is considered for a school other than the one chosen, or can name a second choice. We model **no alternate school**. (**Open question**, especially for Blair applicants who don't pass prescreening.)
- Internal transfer exists: "Students are eligible for intra-university transfer after having been enrolled on a full-time basis at Vanderbilt for two semesters… students must meet the requirements of the school they wish to enter" (https://registrar.vanderbilt.edu/intra-university-transfers/). The stated minimums are low (24 hours and a 1.8 GPA after two semesters); Engineering adds calculus and lab science, and Blair requires an audition (https://registrar.vanderbilt.edu/intra-university-transfers/blair-school-of-music.php).

## 7. Blair: prescreening and audition
Sources: https://blair.vanderbilt.edu/admissions/ and https://blair.vanderbilt.edu/admissions/prescreening-auditions/ (2026–27 information).

**What's required, on top of the Vanderbilt application**
- The Blair School of Music Application, available in MyAppVU only after the Vanderbilt application is submitted:
  - one artistic recommendation (a second is optional), "from anyone who can evaluate your musical ability and/or background (for example: a private instructor, an ensemble instructor at your school, etc.)";
  - a music resume;
  - "a comprehensive repertoire list of all works studied on your instrument during your high school years";
  - a **prescreening video**: "ALL Blair applicants will be required to create and upload prescreening video materials", continuous and unedited, with set repertoire by instrument. Professional recordings "are not required or expected".
- "After review by the appropriate Blair faculty, selected applicants who pass prescreening will be notified about next steps for auditions."
- **Live auditions are on campus**, on fixed dates: ED I Dec 5, 2026; ED II Jan 30, 2027; RD Jan 30, Feb 13 or Feb 27, 2027. "No alternate dates will be offered." Travel funding is available for applicants with need.
- Composition: a portfolio of three scores with recordings, a performance video and a short spoken video for prescreening; those who pass "receive an invitation to interview with the Composition faculty. This is the 'audition' round".
- Jazz: voice, saxophone, trumpet, trombone, guitar, piano, bass and drum set.
- Areas with their own requirements: flute, oboe, clarinet, saxophone, bassoon, horn, trumpet, tenor trombone, bass trombone, euphonium, tuba, violin, viola, cello, double bass, piano, percussion, harp, voice, composition, jazz. "Prescreening requirements are the same regardless of your specific major of interest (with the exception of jazz)."

**How it's weighed against the academic read**
- Blair's assistant director of admissions: "we review both your musical and academic background"; Blair "treat[s] each Blair application holistically" and wants "strong performance in both a challenging academic course load and in their music courses and activities" (https://www.interlochen.org/stories/admission-tips-vanderbilt-blair-school-music).
- Blair's director of admissions (2015): the lesson with the prospective studio teacher "is equally as important as the audition in some ways"; "We're looking for excellent students" (https://news.vanderbilt.edu/2015/07/31/blairs-audition-weekend-helps-applicants-find-the-right-fit).
- The waitlist is run by studio ("Blair uses all 11 studios", Hustler, Mar 2026), so openings in a studio matter.
- No published weighting or audition scale. Merit scholarship recipients at Blair "earn outstanding audition scores", which shows auditions are scored.

**How we handle it (we can't hear auditions)**
- Blair applicants answer one pick-one question (the area they audition in) and must describe their prescreening and audition material in the portfolio section: instrument, years of study, teachers, repertoire, ensembles, festivals and results.
- The portfolio reader is told this is required of every Blair applicant, that faculty review decides, and that it can't hear the recording; it judges only the description.
- The chair's Blair guide makes the decision **conditional on the audition** and says so in the caveats; no Accept without described serious training; the academic bar still applies.

## 8. What the form shows for Vanderbilt
- Round: Regular Decision, Early Decision I, Early Decision II.
- School: one of five. Majors follow the school; Blair shows the audition-area question instead.
- SAT/ACT optional.
- Personal statement (650) and the short answer (250); Peabody education majors also get the educator question.
- Recommenders: counselor + two teachers; Blair's note about the artistic recommendation.
- Portfolio section only for Blair, required.
- No maker or research supplement.
