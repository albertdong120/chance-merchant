# Duke: application requirements, 2026–27

Source for everything here unless noted: https://admissions.duke.edu/apply/ ("The information below represents the 2026-27 admission cycle requirements and deadlines"), read Oct 2026. FAQ = https://admissions.duke.edu/resources/.

## Application and rounds

- Common Application, or the QuestBridge Application for eligible students. The Coalition application is no longer accepted for first-years (https://dukechronicle.com/article/duke-university-early-decision-admissions-numbers-class-of-2030-20251218).
- **Early Decision**: due November 2, decisions mid-December. "Early Decision is a binding program for students whose top choice is Duke." Families can be released "in the rare instances when students ultimately cannot afford to attend" (FAQ).
- **Regular Decision**: due January 4, decisions late March / early April.
- No Early Action and no ED II.
- ED decisions: admit, defer to Regular Decision, deny. Deferred applicants can change their test preference by February 13 (FAQ).

## School choice

"When you apply to Duke, you must apply to either the Trinity College of Arts & Sciences or the Pratt School of Engineering. The application will also ask you to indicate your preliminary academic interests so we can get to know you intellectually… It is not easier or harder to be admitted to one program or another; pick the school and academic fields that best match your interests." (FAQ)

No alternate school, no dual-degree programme applied to at entry.

## Coursework

"Enroll in the best available and most challenging courses. We recommend four years of English and at least three years of mathematics, natural sciences, world language, and social studies. We generally expect students to enroll in five academic courses per year, and if a student does not take four years in a particular subject area, it should be replaced with an academic course of equal rigor. **For students applying to the Pratt School of Engineering, we require coursework in calculus and strongly recommend physics.** We also encourage students to enroll in advanced-level work in as many areas as reasonable, regardless of your intended major. For some students, this will include AP or IB courses, whereas for others it will include honors, accelerated, or college courses."

CDS 2025–26 C5 (recommended units): English 4, mathematics 3, science 3, foreign language 3, social studies 3 (https://ir.provost.duke.edu/sites/default/files/CDS_PDF_2025-2026-20260622-website-published-version.pdf).

Transcript: "We look at the courses you've taken from what's available to you, individual grades in academic courses, overall GPA, and class rank (when available)." First-quarter grades are required of ED applicants; midyear grades of everyone.

## Testing

Test-optional for 2026–27; see stats_and_values.md §4 for the quotes. AP and IB scores are considered if reported.

## Recommendations

"We require three letters of recommendation for each applicant: one from your school counselor and two from teachers who have taught you in major academic courses (English, mathematics, social studies, sciences, world languages), preferably within the last two years of secondary school. If you are applying to the Pratt School of Engineering, at least one recommendation should be from a math or science teacher." One optional Personal Recommendation "from an employer, mentor, or anyone else who knows you well".

## Activities

"The application includes space for up to 10 extracurricular activities. Use as few or as many spaces as you need. Be sure to include school, community, family, and work commitments on your list. Keep in mind that we are more interested in seeing sustained commitment rather than a long list." No résumés: "Duke does not accept resumes, research abstracts, and media files."

So: the standard 10 Common App slots, jobs not separate, and **no research or maker supplement**.

## Essays

"The Common Application includes a one-page personal essay and short essay questions specific to Duke." The personal statement is required (650 words, Common App).

### Required of all first-year applicants (250 word limit each), verbatim

1. "What is your impression of Duke as a university and community, and why do you believe it is a good match for your goals, values, and interests? If there is something specific that attracts you to our academic offerings in Trinity College of Arts and Sciences or the Pratt School of Engineering, or to our co-curricular opportunities, feel free to include that, too."
2. "We all belong to communities defined by place, faith, family, culture, interests or shared experience. Tell us about a community that has shaped who you are, any way it has set you apart, and what you've learned from being part of it that you hope to bring to Duke."

### Optional (250 word limit), verbatim

"We want to emphasize that the following questions are optional. We invite you to answer one of the three if you believe that doing so will add something meaningful that is not already addressed elsewhere in your application."

- **Viewpoints and experiences**: "We believe a wide range of viewpoints and experiences is essential to maintaining Duke's vibrant living and learning community. Please share anything in this context that might help us better understand you and your potential contributions to Duke."
- **Difference of opinion**: "Meaningful dialogue often involves respectful disagreement. Provide an example of a difference of opinion you've had with someone you care about. What did you learn from it?"
- **Something you are excited about**: "What's the last thing that you've been really excited about?"

Changes from 2025–26, as third-party guides describe them (the prior year's page wasn't archived by us): the community essay became required, the optional set went from four prompts to three, and the one-year AI prompt was dropped. The Chronicle confirms the AI prompt existed in the 2025–26 cycle (https://dukechronicle.com/article/duke-chronicle-admissions-officers-discuss-enrollment-targets-challenges-in-arts-and-sciences-council-diversity-artificial-intelligence-transfers-academics-20260410). Second dated source for this cycle's set: https://www.collegeessayadvisors.com/supplemental-essay/duke-university-supplemental-essay-prompt-guide/ **(secondary)**, which agrees on two required essays at 250 words.

How skipping the optional essay is weighed: Duke's only words are the ones above ("We want to emphasize that the following questions are optional… if you believe that doing so will add something meaningful that is not already addressed elsewhere"). Nothing says a blank one hurts, so our readers are told it is never a negative.

How we model "answer one of the three": three optional prompts, each marked that Duke invites at most one. The form doesn't block a second answer (the same as Northwestern's optional set).

Also on the application but **not collected by us**: a 150-word note of interest in Duke Embark ("not an application to the program"), gap-year interest ("will not negatively affect your admissions decision"), Glimpse videos, Schoolhouse certifications.

## Interviews

"Alumni interviews are an optional component of the Duke application process… we are unable to interview all applicants. The Admissions Office will prioritize interviews for students for whom we need additional information. Not being offered an interview does not affect your chances of admission… nor can students request an interview." InitialView is considered for international applicants.

## Arts supplement

"If you intend to continue your arts activity at Duke, you may submit one (1) optional arts supplement to be evaluated by a Duke University faculty member in that program or department. We accept one supplement per applicant in cinematic arts, dance, music, photography, theater, or visual arts. Arts supplements should reflect a level of commitment that goes beyond typical high school experiences, such as advanced training, public performances, original creative work, or state/national awards." Submitted through SlideRoom; same deadlines as the application. → `acceptsArtsPortfolio: true`, for both schools.

## Majors

Scraped Oct 2026 from https://admissions.duke.edu/academic-possibilities/ ("Majors, Minors & Certificates": "69 majors, 59 minors, and 23 certificates"), keeping the entries marked B.A., B.S., B.S.E. or Co-major.

- **Pratt** (B.S.E.): Biomedical Engineering; Civil Engineering; Electrical & Computer Engineering; Environmental Engineering; IDEAS: Interdisciplinary Engineering & Applied Science; Mechanical Engineering.
- **Trinity** (B.A./B.S.): the 46 in `TRINITY_MAJORS` in `lib/colleges/duke.ts`, including Global Health (a co-major, so it needs a second major), the Interdepartmental Major and Program II (a self-designed degree).
- That page lists Theater Studies, Visual Arts, Visual & Media Studies, Cinematic Arts and Creative Writing as minors only, so they are not in the list. Recheck against the Trinity catalog; this may be the page's shorthand.
- The application asks for "preliminary academic interests", not a declared major, and students declare later. We could not see the Common App drop-down, so `majorChoices: 3` and "majors only" are assumptions: **unverified**. If the drop-down includes minors and certificates, add them as was done for Stanford.

## Per-cycle checks

- The Apply page each summer (prompts and counts changed in 2026–27).
- The test policy: Duke announces it one cycle at a time.
- Whether Duke publishes ED counts and a deferral number again.
