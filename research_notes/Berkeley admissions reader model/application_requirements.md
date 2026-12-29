# UC Berkeley: the application (researched 11–13 Oct 2026)

Berkeley is on the **UC application**, not the Common App. One application goes to every UC campus the student ticks; "All campuses consider your application simultaneously, yet independently" (https://admission.universityofcalifornia.edu/how-to-apply/applying-as-a-first-year/how-applications-are-reviewed.html).

## Round

- One round. No Early Decision or Early Action (CDS 2025–26 C21, C22).
- "August 1: UC application opens"; "October 1 – November 30: UC application submission period" (https://admissions.berkeley.edu/apply-to-berkeley/first-year-applicants-uc-berkeley/first-year-policy-changes/, "Last updated June 2026"). The fall 2026 cycle "Closed December 1, 2025, for all campuses" (UC fact sheet), so the closing date has moved by a day between cycles: recheck.
- First-year decisions by March 31; waitlist opt-in and appeals by April 15; reply by May 1 (https://admissions.berkeley.edu/decision-guide/, fall 2026).
- Config: `earlyRoundName: null`, `regularRoundName: "the UC application's single round"`, no round picker.

## Decisions a first-year receives

Accept (fall, or fall in the Fall Program for First Semester for some Letters and Science admits), Waitlist (by invitation, opt-in, unranked), Deny. Appeals "are accepted but discouraged". No spring admission and no Global Edge in the fall 2026 guide. Config: `Accept / Waitlist / Reject`.

## Testing: test-blind

- "UC Berkeley is test-free, which means we will not use SAT/ACT test scores in any part of our application process." Scores sent are used "for placement or subject credit purposes" after admission. (first-year policy page)
- CDS C8: SAT or ACT "Not considered for admission, even if submitted".
- AP and IB exams: "other non-required tests (AP exams, IB test, etc.)" are still assessed as academic indicators; the first-year page lists "Your scores on AP or IB exams".
- Config: `testBlind: true` (a new general field). The form asks for no score, and a score saved in the shared profile is dropped before any fact is computed and never rendered. We don't collect AP/IB exam scores as fields; a student can put them in additional information or the transcript text, and readers are told they count.

## The academic record

- **UC GPA** (https://admission.universityofcalifornia.edu/admission-requirements/first-year-requirements/gpa-requirement.html): A–G courses from the summer after 9th grade through the summer after 11th; A=4 … D=1, "Plus and minus signs are ignored"; one extra point per semester of UC honors-level course, "a maximum of 8 points between 10th and 11th grades" and "For 10th grade, you cannot use more than 4 honors points" (the capped version); no extra point for a D or F; "Do not round up or down."
  - California residents: AP, IB, UC-transferable college courses and UC-certified honors courses earn the point. Nonresidents: "Only AP and IB courses".
  - Minimum 3.0 for California residents, 3.4 for nonresidents.
  - Three versions exist: unweighted, weighted and capped (the one on the UC requirement page), and fully weighted. Berkeley publishes admitted ranges for unweighted and "weighted" (fully weighted, by inference: see stats_and_values.md).
- **What the form collects**: the school-reported GPA as before (shared with Common App schools), plus optional UC GPA fields (`application.ucGpa`: unweighted, capped, weighted), shown only at schools with `ucGpa`. One of the two is required. Readers see both, labelled; with no UC GPA they are told the number is the school's and only approximates it.
- **A–G subject requirements** (CDS C5, units required / recommended): English 4/4; mathematics 3/4; laboratory science 2/3; language other than English 2/3; history 2/2; visual and performing arts 1/1; college-preparatory elective 1/1; 15 total. Not validated on our form: we don't collect courses by subject. ACAD 5 covers "missing A–G requirements" when the file shows it.
- **Eligibility in the Local Context**: top 9% of the class at a participating California school, identified by UC; a review factor. Not collected.
- Grades are self-reported; transcripts are checked after enrollment (selection page).

## Personal Insight Questions

https://admission.universityofcalifornia.edu/how-to-apply/applying-as-a-freshman/personal-insight-questions.html (fetched 11 Oct 2026; the page has no cycle label). 2026–27 guides list the same eight **(secondary)**: https://gradpilot.com/news/uc-piq-prompts-2026-2027.

"You will have 8 questions to choose from. You must respond to only 4 of the 8 questions." "Each response is limited to a maximum of 350 words."

1. Describe an example of your leadership experience in which you have positively influenced others, helped resolve disputes or contributed to group efforts over time.
2. Every person has a creative side, and it can be expressed in many ways: problem solving, original and innovative thinking, and artistically, to name a few. Describe how you express your creative side.
3. What would you say is your greatest talent or skill? How have you developed and demonstrated that talent over time?
4. Describe how you have taken advantage of a significant educational opportunity or worked to overcome an educational barrier you have faced.
5. Describe the most significant challenge you have faced and the steps you have taken to overcome this challenge. How has this challenge affected your academic achievement?
6. Think about an academic subject that inspires you. Describe how you have furthered this interest inside and/or outside of the classroom.
7. What have you done to make your school or your community a better place?
8. Beyond what has already been shared in your application, what do you believe makes you a strong candidate for admissions to the University of California?

The prompts were assembled from quoted fragments returned by a summarizing fetch; check the joins against the page.

**How "4 of 8" is modelled.** A new general field: `SupplementPrompt.group` + `CollegeConfig.supplementGroups` (`{ id, label, answer }`). The form shows the count, validation refuses a fifth answer, readers get one heading ("the application asks for 4 of these 8…, N are written") and only the answered prompts, and unanswered slots fall under the shared `noEssaysAssumption` (never a cap). Caltech's "answer two of three" was done as three labelled boxes with nothing enforced; it could use this field, but was left unchanged here.

No personal statement (`personalStatementMaxWords: null`): the Common App essay stays saved and is never shown to Berkeley's readers. No "why Berkeley" question, and interest is Not Considered: `noWhyUsEssay: true`.

There are also two free-text boxes on the UC application (additional comments on academic history, and on the personal insight section). Our single "additional information" box stands in for both.

## Activities & Awards

One list, up to 20 entries, six categories: award or honor; educational preparation program; extracurricular activity; other coursework; volunteering / community service; work experience. 60-character names, 350-character descriptions; no limit per category. Source: UC counselor-conference slides, 2023, https://admission.universityofcalifornia.edu/counselors/_files/documents/2023-counselor-conference/remediated-pdfs/all-in-the-details_maximizing-the-activities-and-awards-section-remediated-pdf.pdf (read as a search summary).

Our form keeps the Common App's 10 activities (150-character descriptions) and 5 honors: 15 entries, inside UC's 20, so nothing is cut and `activitySlots` isn't used. `activitiesForm` tells readers and the student how the two relate. A student with more than 15 real entries, or who needs the 350 characters, can't enter them here: a known limit.

## Letters of recommendation

None in the application. "Select applicants to UC Berkeley are invited to submit two letters of recommendation. Submission is voluntary and not required for full consideration of the application for admission." "at least one letter should be written by a teacher or instructor in a core academic subject." Unsolicited letters aren't accepted. Requests go out "October through early December"; letters are due January 10. (first-year policy page)

Background: the practice began as a pilot in the 2015–16 cycles; letters went to the second reader (Rothstein, 2017, https://www.capolicylab.org/wp-content/uploads/2017/07/Recommendation-Letters-UC-Berkeley-July-11-2017.pdf). How many applicants are invited now, and how they are chosen, isn't published.

Config: `requiredRecommenders: {}` and the new `noLetters`: recommenders saved for other schools aren't shown, the recommendations reader doesn't run, and the chair is told letters aren't part of the file. Invited letters aren't modelled: the invitation comes after filing and nobody can predict it.

## Interviews, interest

None. Interview and level of interest: Not Considered (CDS C7).

## Colleges, majors, programs

"Six colleges and one school"; the student applies to a major inside one (https://admissions.berkeley.edu/academics/academic-programs-majors/). "UC Berkeley only guarantees the review of the primary major. It is possible, and likely, that applicants are not reviewed for an alternate major." So one major is asked for and no alternate is modelled.

| College | Notes |
|---|---|
| Letters and Science | admitted to the college; may apply "Undeclared" in one of five divisions. High-demand majors: Art Practice; Operations Research & Management Science (Analytics); Political Economy; Public Health; Social Welfare (https://ls.berkeley.edu/ls-high-demand-majors-first-year-students, list updated July 2, 2024). Selecting one and being admitted to the college guarantees a place in the major (https://admissions.berkeley.edu/academics/ls-high-demand-major/); nothing says it changes admission. |
| Engineering | admitted to a major or Undeclared Engineering |
| Chemistry | Chemistry, Chemical Biology, Chemical Engineering |
| Rausser Natural Resources | may apply Undeclared |
| Environmental Design | four majors; no portfolio at admission |
| Haas (Spieker Undergraduate Business Program) | four-year program, first-year entry since fall 2024. "If you're not admitted to the business major… you will not be admitted to UC Berkeley." "We will not review applications where a Haas program is selected as an alternate major." Supplement: "an essay question and a video interview upload", due in early January; prompt not published on the pages read. "There are no requirements or specific high-school classes mandated." https://haas.berkeley.edu/undergrad/admissions/application-process/high-school-students, https://haas.berkeley.edu/undergrad/admissions/faq/ |
| Computing, Data Science, and Society | Computer Science, Data Science, Statistics |

Programs decided at admission:
- **M.E.T.** (Engineering + Haas, two B.S. degrees), first-year only. Tracks: Aerospace, Bioengineering, Civil, EECS, IEOR, Materials Science, Mechanical, Undeclared Engineering. Not accepted → "will be considered for admission to the Engineering major". Supplement, 2026 cycle, due December 14, 2026: one essay, 350 words ("Share with us the world you come from… What unique experiences from your world motivated you to apply to this business and engineering dual degree program?") and a video essay; without both, not considered for M.E.T. but still "fully" considered by Engineering. https://met.berkeley.edu/admissions/supplemental-essay-prompts
- **Global Management Program** (Haas), first-year only. Not admitted → "you will be considered for admission to UC Berkeley as an undeclared major in the College of Letters & Science" (Haas FAQ).
- Both are `programs` with `addOn`: the student is read for the college (Engineering; Letters and Science) and the program is decided on top. Known limits: the major list for an M.E.T. applicant is Engineering's whole list, not only the eight tracks; a GMP applicant picks a Letters and Science major although Berkeley would treat them as undeclared; neither video is collected.

## Residency on our form

The form already has Country and State (the school's location, in effect). `residencyGroup` derives the group: Berkeley's state → resident; another U.S. state → out-of-state; another country → international. State becomes required at a school with `residency`, and the form shows which group was derived and says to use where the student lives. This is not UC's legal residency test (which looks at the parents' domicile and visa status); a U.S. citizen at a school abroad, or an international student at a California high school, should set the fields to match how UC would class them.

## Arts and other supplements

None: portfolios and résumés "are not considered" (selection page). `acceptsArtsPortfolio: false`.
