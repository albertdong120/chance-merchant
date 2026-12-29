# Carnegie Mellon: the application (2026–27, fall 2027 entry)

Source keys are the ones listed at the top of `stats_and_values.md`.

## Rounds

| Round | Deadline | Decision | Notes |
|---|---|---|---|
| Early Decision | November 1–3 (pages differ: [CDS25] Nov 1, [PLANS] Nov 2, [FAQ] Nov 3) | by December 15; reply by February 1 | binding; one college or program only; not for Drama, Music or BXA with Design |
| Regular Decision | early January ([CDS25] Jan 1, [PLANS] Jan 4); **December 1 for Drama and Music** | by April 1; reply by May 1 | a second choice is allowed, College of Fine Arts schools only |

- Early Decision: "a binding application plan for students who view Carnegie Mellon as their first choice university"; "You'll apply to only one college within the university"; three outcomes ("admit, deny, or … in some cases, defer to Regular Decision"); a student not admitted "aren't eligible to apply for Regular Decision"; "Applying Early Decision won't affect your overall admission decision" [CAT], [PLANS].
- There is **no Early Decision II** (it ran for Fall 2022–2024 entry; see `stats_and_values.md` §3) and no Early Action [CDS25 C22].
- Fine-arts applicants "are encouraged to apply early to secure auditions or portfolio reviews" [PLANS]. Portfolios for Architecture, Art and Design are due with the application in Early Decision and about a week after the January deadline in Regular Decision ([CFA]: January 11; [CAT]: January 15).

## Colleges, schools and how many you can choose

"You apply directly to a college or school within Carnegie Mellon" [CONS]:

1. School of Computer Science
2. College of Engineering
3. Mellon College of Science
4. Dietrich College of Humanities and Social Sciences
5. Tepper School of Business
6. Information Systems (a Dietrich/Heinz College program with its own admission)
7. College of Fine Arts, by school: Architecture, Art, Design, Drama, Music ("Students applying to CFA must apply directly to one or more of" the five [CAT])

**Second choice** [CAT]:
- "While you may apply to up to two colleges or programs that match your interests, most applicants will only be selected for their highest-choice college to which they're admissible. It's rare for students, even of the highest quality, to be granted admission to more than one of their college selections."
- Regular Decision: "You may apply to up to two colleges/programs if your second choice program is from the College of Fine Arts; you cannot apply to more than one academic program."
- "Early Decision and transfer candidates may only apply to their first-choice college or program."
- "If applying to more than one college, you must detail your multiple interests in the Carnegie Mellon short response questions."
- For more than one portfolio program, "you will need to submit a separate portfolio for each" [CFA].

How we model it: `secondChoice` (Regular Decision; the five fine-arts schools). The file is read for the first choice; the chair rates it again for the second, and the second-choice decision counts only when the first is not an admit. How Carnegie Mellon's committees actually sequence the two reviews is not published; "highest-choice college to which they're admissible" is the rule we implement.

### BXA Intercollege Degree Programs

BHA (with Dietrich), BSA (with Science), BCSA (with Computer Science), BESA (with Engineering) [BXA]. Engineering and Arts is an additional major, not an entry program.

- "To be considered for the BXA programs, you'll first select the College of Fine Arts school that you wish to apply to" and then indicate the program [CAT], [CFA].
- "BXA applicants are only reviewed for the College of Fine Arts (CFA)." "If you indicate interest in the BXA program, you will not be reviewed for a second college/program outside of your CFA choice."
- "Students must meet the admission standards of their academic choice and complete the specific application requirements for their CFA focus" (portfolio, pre-screen, audition or interview).
- "Indicating interest does not mean your offer of admission will include acceptance to one of our BXA programs." "Notification of BXA admission will follow your initial offer."
- "BXA options aren't available for those applying to the School of Drama." "Under Early Decision, BXA is only available for the Schools of Architecture and Art."

How we model it: four `programs` with `addOn` (a new general flag): the student applies to a fine-arts school and flags the program; the school's decision stands whatever the program says; "admitted to the School of Art, not to BCSA" is a possible outcome. No BXA essay was found, and no size or rate is published.

Not modelled: the Science and Humanities Scholars program and IDeATe (not first-year admission choices on the pages we read); Carnegie Mellon's Qatar campus.

## Coursework by college [ACAD]

Years required. "Calculus is preferred or strongly encouraged" for the quantitative colleges.

| | English | Math | Science | Language | Electives |
|---|---|---|---|---|---|
| Computer Science | 4 | 4 | 1 physics + 2 of chemistry, biology or computer science | 2 | 3 |
| Engineering | 4 | 4 | 1 chemistry, 1 physics, 1 biology | 2 | 3 |
| Science | 4 | 4 | 1 chemistry, 1 physics, 1 biology | 2 | 3 |
| Tepper | 4 | 4 | 1 chemistry, 1 physics, 1 biology | 2 | 3 |
| Dietrich | 4 | 3 (BA; advanced math encouraged for BS) | 1 (2+ preferred) | 2 | 6 |
| Information Systems | 4 | 4 | 1 (2+ preferred) | 2 | 6 |
| Architecture | not listed | 4 | 1 physics | 2 | 5 |
| Design | 4 | 2 | 2 | 2 | 6 |
| Art | 4 | — | — | — | 10 |
| Drama | 4 | — | — | — | 10 |
| Music | 4 | — | — | 2 | 10 |

BXA: follow the academic college's requirements.

## Portfolios, pre-screens and auditions [CFA], [CAT]

We cannot see or hear any of it: the form takes a description, readers are told the work was not reviewed, and each fine-arts decision is conditional on it.

| School | What is required | Weight |
|---|---|---|
| Architecture | "a portfolio of 10 creative works" | "a holistic review of both that portfolio and your other application materials" |
| Art | "a portfolio of 10 to 20 recent creative works" | same |
| Design | "a portfolio with 10 to 19 slides, including your 90-second About Me video" | same |
| Drama: Acting, Music Theater | pre-screening through the school's own application (Acceptd), then an invited audition | "Together, the pre-screening and audition are the main basis for your admission decision." |
| Drama: Design, Production Technology and Management | portfolio, then an invited interview | the interview is the main basis |
| Drama: Dramaturgy | résumé, a letter under 750 words, two recommendation letters, two writing samples of about 1,000 words | |
| Drama: Directing | "Admission to the John Wells Directing Program is currently paused." | left out of the majors list |
| Music: Instrumental, Piano, Vocal Performance | prescreen, then an invited live audition in February | "based primarily on a pre-screen, audition or … portfolio review" |
| Music: Composition | three original manuscripts with recordings | |
| Music: Music and Technology | a portfolio by concentration | |
| Music: Electronic Music | a portfolio of recordings, then a faculty interview | |

Drama and Music need a second application to the school and are due December 1. There is a $20 fee for Art, Architecture and Design portfolios [CAT].

**No optional arts supplement**: "CMU doesn't accept supplemental submissions such as resumes, artwork, portfolios, recordings, or websites" [REQ]. So `acceptsArtsPortfolio: false`; only the required submissions above are collected.

Optional, not collected: Schoolhouse.world certifications, and a VIVA video about a project for Engineering and Computer Science applicants [REQ].

## Testing [TEST], [CAT], [FAQ]

| College | Rule |
|---|---|
| School of Computer Science | SAT or ACT **required** |
| Engineering, Science, Dietrich, Tepper, Information Systems | **test flexible**: "students are required to submit test scores in order to complete their application", choosing among "the SAT, ACT, International Baccalaureate (IB) exam (predicted or actual scores), Advanced Placement", Cambridge A-Levels and the French Baccalaureate |
| College of Fine Arts | test optional; "requires portfolios or auditions" |

- SAT superscored; "we are unable to accept superscored results for the ACT".
- "We also don't make decisions on the basis of test scores alone"; test scores are "Considered" on the CDS.
- The policy pages give no end date. [CDS25] C8 still reads "Consider if Submitted" (it is headed Fall 2024).

How we model it: `undergradSchools[].testing` (new). Computer Science requires a score on the form. For the test-flexible colleges the form does not demand an SAT or ACT, because AP, IB and A-Level scores can stand in and we don't collect them; readers are told a missing SAT or ACT is not a weakness. That is the honest limit of what we can check: a real applicant must send some exam result.

## Recommendations

"Secondary school counselor evaluation and teacher recommendation" [REQ]: one of each. "We require our committees to consider only two recommendations in the decision-making process" [CONS]. Dramaturgy asks for two more through the Drama application.

## Interviews

Not considered [CDS25 C7]. InitialView or Vericant interviews "are recommended for non-native English speakers but aren't required" [CAT]. Some fine-arts programs interview as part of their own review.

## Essays

The Common Application personal statement (required, 650 words) and the Carnegie Mellon Writing Supplement: "three short-answer questions" [REQ], 300 words each [CONS]. Wording from two guides dated for 2026–27 (Koppelman Group, Aug 2026, https://www.koppelmangroup.com/blog/2026/8/2/how-to-write-the-carnegie-mellon-supplement-2026-2027; College Essay Guy 2026/2027, https://www.collegeessayguy.com/blog/carnegie-mellon-supplemental-essay), both **(secondary)**; unchanged from 2025–26. Carnegie Mellon's own page confirms the three subjects and the limit but not the wording, and we could not open the Common App itself. One aggregator (EduAvenues, 26 Sep 2026) said it had not found prompts labelled 2026–27 on Carnegie Mellon's site.

1. "Most students choose their intended major or area of study based on a passion or inspiration that's developed over time – what passion or inspiration led you to choose this area of study?" (300 words)
2. "Many students pursue college for a specific degree, career opportunity or personal goal. Whichever it may be, learning will be critical to achieve your ultimate goal. As you think ahead to the process of learning during your college years, how will you define a successful college experience?" (300 words)
3. "Consider your application as a whole. What do you personally want to emphasize about your application for the admission committee's consideration? Highlight something that's important to you or something you haven't had a chance to share. Tell us, don't show us (no websites please)." (300 words)

None asks "why Carnegie Mellon", and interest is not considered, so `noWhyUsEssay: true`. There are no college-specific prompts.

## Majors

From the admission site's Majors & Programs pages (Oct 2026). The application's own drop-downs are only visible inside the Common App.

- **Computer Science**: Computer Science, Artificial Intelligence, Computational Biology, Human-Computer Interaction, Robotics. A shared first year; "You'll get to explore the various majors before you make your choice in the second semester of your sophomore year".
- **Engineering**: Chemical, Civil and Environmental, Electrical and Computer, Materials Science and Engineering, Mechanical, or Undecided. "Admitted directly to a department/major unless they choose undecided"; later changes "are not guaranteed to be approved". Biomedical Engineering, Engineering and Public Policy and EDIE are additional majors only [REQ].
- **Science**: Biological Sciences, Chemistry, Mathematical Sciences, Physics ("Undecided" is our addition).
- **Dietrich**: 29 primary majors across Economics, English, History, Languages, Philosophy, Politics, Psychology, Social and Decision Sciences, Statistics & Data Science ("Undecided" is our addition).
- **Tepper**: Business Administration only (Economics is applied to through Dietrich), so no major is asked.
- **Information Systems**, **Art**, **Design**: one degree each, so no major is asked.
- **Architecture**: Bachelor of Architecture (5-year) or Bachelor of Arts in Architecture.
- **Drama**: Acting, Music Theater, Design, Production Technology and Management, Dramaturgy.
- **Music**: Instrumental, Piano and Vocal Performance, Composition, Electronic Music, Music and Technology.
