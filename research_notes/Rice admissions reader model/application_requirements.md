# Rice University: the application (2026–27 cycle, read 10–11 Oct 2026)

Main source: https://admission.rice.edu/apply/first-year-domestic-applicants (prompts are headed "Essay Prompts (2026-2027)"). Also the Application Philosophy page, the FAQ and the General Announcements admission chapter (https://ga.rice.edu/undergraduate-students/academic-policies-procedures/admission/).

## Rounds

| Round | Deadline | Decision | Binding | Outcomes |
|---|---|---|---|---|
| Early Decision I | Nov 1 | mid-December | yes | Admit / Defer / Deny |
| Early Decision II | Jan 4 | late January (CDS: early Feb) | yes | Admit / Defer / Deny |
| Regular Decision | Jan 4 | by April 1 | no | Admit / Waitlist / Deny |
| Shepherd School of Music | Dec 1 | with Regular Decision | no | "Music applicants are not eligible to apply through QuestBridge, Early Decision I or Early Decision II." |

- "Early Decision is a binding decision plan designed for students who have selected Rice as their first choice. Students may initiate applications to other colleges under nonbinding plans but must withdraw those applications if admitted to Rice."
- "Deferred applicants are considered with the Regular Decision pool." "Denied applicants will not be considered with Regular Decision pool, but are welcome to re-apply in the following application cycle."
- The page lists the same three outcomes for both ED rounds (unlike Johns Hopkins or UChicago, ED II can defer).
- QuestBridge National College Match is a fourth route (binding match, October–December). Not modelled.
- No other round this cycle.

## Testing

- "Rice recommends that degree-seeking first-year and transfer applicants submit SAT or ACT test scores if available. Students who are unable or prefer not to submit test scores will still be given full consideration in the admission review selection process."
- "Students applying to Rice University are recommended but not required to submit SAT or ACT for admission consideration."
- "test scores are one factor of many that are considered in the admission process." Superscored; self-reporting allowed; no preference between SAT and ACT; "Once you have opted in to score consideration, you may not opt out or remove scores."
- In place since the 2024–25 cycle (Rice News, 17 Jun 2024: testing offers "meaningful insights into how students will perform in a Rice undergraduate curriculum"). https://news.rice.edu/news/2024/rice-announces-updates-application-processes
- CDS C8: "Recommended" for Fall 2026; C7 rates scores "Very Important".
- **In our model:** `testRequired: false`. The shared facts line (`lib/eval/facts.ts`) already tells every reader that a missing score at a school that doesn't require one is not a weakness, so no code change was needed. The policy text quotes "recommends" so readers know a submitted score is read.

## Coursework

"At a minimum": English 4, social studies 2, mathematics 3, laboratory science 2, one foreign language 2, 3 more: 16 units. "At a minimum, the natural science and engineering divisions require trigonometry or precalculus, and both chemistry and physics. Students may substitute a second year of chemistry or biology for physics." Deficiencies can be made up the summer before enrolling.

## Recommenders

"Candidates must submit letters of recommendation from their counselor and two teachers." Both teachers "should be from teachers of core academic subjects, and ideally one recommendation would relate to the applicant's intended area of study"; teachers who taught a full course are preferred. Supplemental letters are allowed, "not required or expected".

## Interview

"We recommend that first-year applicants request an interview, though interviews are optional and not guaranteed." Virtual in 2026–27, with an alumni volunteer or current student; "our inability to match you with an interviewer will not impact your admission decision." Optional Glimpse video. We collect neither.

## School of study and majors

- "All applicants must specify which one of our seven academic schools is their primary intended area of study. In addition, applicants will be asked to indicate up to three specific academic areas of interest (majors, minors, pre-professional tracks). Our academic schools are looking for different strengths and qualities in applicants, so you should choose the school that most accurately reflects your intended area(s) of academic interest." (Application Philosophy)
- "Students will be assessed on their preparedness and alignment to the majors they selected." (FAQ)
- "If admitted to Rice, you may change your mind as to your school of study or your major at any time… The exception to the rule is music and architecture – you must be admitted to the music or architecture schools either as an entering student or as a current Rice student who applies and is accepted for the major."
- The seven: architecture, business, engineering and computing, humanities and arts, music, natural sciences, social sciences.

So Rice reads a file **against the school and areas chosen**, but admits to the university and (outside Architecture and Music) lets students move freely. Modelled as seven `undergradSchools` with a `placementNote` that says this, one calibration, and no per-school rate. Architecture and Music are true admission into a school.

**Majors** are from the 2026–27 General Announcements, every "Bachelor of … Degree with a Major in …" grouped by the school that owns the department (https://ga.rice.edu/programs-study/departments-programs/), with concentrations and BA/BS variants merged. Not verified: the Common App drop-down itself (which also offers minors and pre-professional tracks, and may allow areas from another school); whether "Undecided" is offered. We ask for up to three, from the chosen school's list.

## Architecture

- "Applicants interested in the Rice School of Architecture must submit a portfolio of creative work." It "should demonstrate creative potential and is not expected to be architectural in focus nor professional in quality. It may include examples of sketches, paintings, photography, models, etc. Architectural or design work may be included, but examples of mechanical or computer drafting are discouraged."
- One PDF, up to 10 pages after a title page, captions with title, media, year and setting.
- Two extra essays, verbatim:
  1. "Why are you determined to study architecture? Please explain your motivation and describe how your past experiences have led you to apply to the Rice School of Architecture in particular. Have you had an opportunity outside of school—such as an internship, building project, architecture summer program or other experience—that strengthened your interest in the field? If so, please describe how the experience further compels you to pursue a career in architecture. 250 words."
  2. "Describe a building, place, or city that you have encountered and found especially compelling. What specifically captured your attention, and why? In your response, reflect on how this experience has shaped your understanding of architecture and the built environment. 250 words."
- Not found: who reviews the portfolio and how much it counts (arch.rice.edu's admissions page returned 404). The portfolio is modelled as required and described only; because Rice says it needn't be professional, it caps a decision at the middle outcome when the description doesn't show creative work, and never rejects by itself.

## Shepherd School of Music

- All materials by December 1, including a "Shepherd School of Music Preliminary Submission or Audition Profile Form"; "The preliminary submission includes a prescreening audition or requirement"; "Music applicants must select Music as the academic school on their Rice application to be considered for a live audition"; "The Shepherd School of Music does not admit through Early Decision I or II or Questbridge." https://music.rice.edu/admissions/undergraduate/undergraduate-application
- "Admitted students must pursue the music program for at least one year before changing schools."
- Degrees (General Announcements): BMus in performance (bassoon, cello, clarinet, double bass, flute, harp, horn, oboe, organ, percussion, piano, trombone, trumpet, tuba, viola, violin, voice), composition, music history, music theory and orchestral conducting; BA in Music.
- Not found (the audition and FAQ pages returned 404): prescreening repertoire by area, audition dates, how the faculty's and the admission office's judgments combine, studio sizes. Modelled like Vanderbilt's Blair and Northwestern's Bienen: a required audition, description only, and no Accept unless the description shows conservatory-level preparation.

## Department of Art (optional portfolio)

"Applicants interested in the Department of Art under the School of Humanities may submit a portfolio of creative work." Up to 10 files, captions required. This is the only optional arts material Rice describes, so the arts portfolio is offered only to Humanities and Arts applicants and only as visual art. Other additional materials "are not required or expected".

## Personal statement

Common App essay, 650 words.

## Rice supplement, verbatim ("Essay Prompts (2026-2027)")

1. "Please explain what draws you to the academic areas you selected above and how you hope to explore them at Rice University. 150 word limit."
2. "Based upon your exploration of Rice University, what elements of the Rice experience appeal to you? 150 word limit."
3. "Please respond to one of the following prompts to explore how you will contribute to the Rice community:"
   - "The Residential College System is at the heart of Rice student life and is heavily influenced by the particular cultural traditions and unique life experiences each student brings. What life experiences and/or unique perspectives are you looking forward to sharing with fellow Owls in the residential college system? 500 word limit."
   - "Rice is strengthened by its diverse community of learning and discovery that produces leaders and change agents across the spectrum of human endeavor. What perspectives shaped by your background, experiences, upbringing, and/or cultural identity inspire you to join our community of change agents at Rice? 500 word limit."

Second source for the wording and limits this cycle: https://gradpilot.com/news/rice-supplemental-essays-2026-2027 (checked against Rice's page on 24 Sep 2026) **(secondary)**; it notes that "and how you hope to explore them at Rice University" is new this cycle.

### The Rice Box

"One of Rice's long-standing traditions is "The Box," a question on our application where we ask all of our applicants to share an image of something that appeals to them. The Box gives you the opportunity to present us with an image that shares something about yourself, your interests or what is meaningful to you. **This image is not used for evaluative purposes in the application**, but allows you to put your stamp on the application about who you are aside from what you have achieved. Be sure to choose an image that speaks for itself and does not need an explanation. The Box must be a two-dimensional image that is uploaded in the Common App or uploaded in the Rice Admission Student Portal."

**In our model:** we can't see images. The form offers an optional box to describe the image in a sentence or two (our 60-word limit; Rice asks for no caption). Readers and the chair are told that the image wasn't seen, that Rice doesn't use it to evaluate, and that it must not move any rating or the decision in either direction; a blank one means nothing. It needed one new general supplement field (`unseen`), because an ordinary short answer would have been read and scored as writing, and would have switched on the essays reader by itself.

## Programs decided at admission

- **Rice/Baylor Medical Scholars: ended.** "Rice admitted its last class of Rice-Baylor College of Medicine Medical Scholars this year, and it has since elected to terminate the program" (Thresher, 24 Aug 2022). https://ricethresher.org/article/2022/08/rice-baylor-program-ends-after-34-years Nothing on the 2026–27 application page mentions a medical or joint program.
- No other program decided with first-year admission was found on the application page, the FAQ or the General Announcements chapter. Not modelled: merit scholarships (automatic consideration, decided with admission), QuestBridge match, the direct-entry BArch option listed in the catalog (not described on the admission page; unverified how it is applied to).
