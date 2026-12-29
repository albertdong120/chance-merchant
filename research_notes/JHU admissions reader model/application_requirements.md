# Johns Hopkins: application requirements, 2026–27

Researched Oct 2026. Source keys are the ones listed at the top of `stats_and_values.md`.

## Application and rounds

- Common Application or Coalition on Scoir [REQ]. Fee $70 [REQ][CDS25 C13].
- "Admission is only offered through the Early Decision and Regular Decision plans"; no Early Action, no rolling admission [ED].

| | Early Decision I | Early Decision II | Regular Decision |
|---|---|---|---|
| Application deadline | November 1, 2026 | January 2, 2027 | January 2, 2027 |
| Decision release | December 11, 2026 | February 12, 2027 | March 24, 2027 |
| Reply by | January 15, 2027 | February 26, 2027 | May 1, 2027 |
| Binding | yes | yes | no |
| Outcomes | admit, defer, deny | admit, waitlist, deny | admit, waitlist, deny |

All from [REQ] and [ED]. Both ED rounds need a signed Early Decision Agreement (student, parent or guardian, counselor). A student may apply ED to only one college at a time; Early Action elsewhere is allowed, but an ED admit must enroll at Hopkins [ED]. A denied ED applicant cannot reapply that year [ED].

In the config: `earlyRounds` `ed1` (Accept/Defer/Reject) and `ed2` (`decisions: ["Accept", "Waitlist", "Reject"]`), the mechanism added for Vanderbilt and UChicago.

## What you apply to

"When you applied to Hopkins, you applied to the full university, and not to a specific school or major (except in the case of biomedical engineering). Upon matriculating, you can choose any major you're interested in pursuing across the Krieger School of Arts & Sciences and Whiting School of Engineering. You are not bound to the major you listed on your application" [FAQ].

So Hopkins does **not** admit into Krieger or Whiting. We still ask which school the first-choice major is in, through `undergradSchools` with `placementLabel: "School of your first-choice major"` and a `placementNote` quoting the sentence above (Princeton's A.B./B.S.E. pattern): the choice picks the majors list and the school note and changes nothing in the bar. No per-school `admitRate` or `decisionGuide`.

## Biomedical Engineering: decided at admission

- "You must indicate BME as your first-choice major on your application for undergraduate admission. No separate application is required. Students are admitted specifically into the BME major based on evaluation of credentials and space available. Students can be admitted to Hopkins without being admitted to the BME major" [BME].
- The portal shows "your letter of acceptance to the university, and a letter from the Whiting School of Engineering that indicates whether or not you were admitted specifically to the BME major" [BME].
- Not admitted to BME: "you may select any other intended major in the Whiting School of Engineering or Krieger School of Arts & Sciences" [REQ].
- In Early Decision: "The vast majority of students still choose to attend Hopkins… you may enroll under your second-choice major or select a different major… If you choose not to enroll, you'll be released from your Early Decision agreement and your application will be withdrawn" [BME].
- Deferred ED I applicants are "reviewed for admission to both the university and the BME major" in Regular Decision; "your chances for admission depend on the competitiveness of the overall and BME applicant pools" [BME].
- No later entry: "Students may not apply to enter the program in their second year or as transfer applicants" [BME].
- **Not published**: BME's admit rate, the number of places, the number of applicants, any criteria beyond "credentials and space available". Consultant figures exist; **unverified**, not used.

Modelled as a `programs` entry (`bme`) with the new general field `major` on `SpecialProgram`: a major decided at admission rather than a degree program. The student is always reviewed for the university as well, so the alternate school (where the second-choice major sits) is required and is never held for Regular Decision; the report can say "Not admitted to BME · admitted to the Whiting School of Engineering", with the ED release rule as a caveat. BME is left out of Whiting's majors list so it can only be chosen this way. What BME "looks for" beyond the quotes is our reading and says so in the config.

## Peabody Institute: not modelled

- "If you're interested in applying to the Peabody Institute, visit peabody.jhu.edu for application requirements and deadlines" [REQ]: its own application, office, audition and decision.
- Double Degree: "Students must be admitted independently to Peabody by way of audition and to one of the Homewood schools… Submit separate applications to the university and the Peabody Institute… You will receive three separate decisions": Johns Hopkins, Peabody, the Double Degree Program. Early Decision I or Regular Decision only; "Peabody does not offer an Early Decision II plan." "If you apply ED to the university and are admitted, you are still bound to enroll in the undergraduate program at Hopkins regardless of your Peabody decision" [PDD].

Unlike Vanderbilt's Blair or Northwestern's Bienen, Peabody is not a school chosen on the university's application, so there is nothing to add to the Homewood form: a double-degree applicant's Homewood decision is exactly the decision we already model, and the Peabody and program decisions rest on an audition and an application we don't have. Left out.

## Direct Matriculation Programs: not modelled

Optional applications, made after the admissions application, to a master's program (International Health, International Relations, MBA) with its own essay in the applicant portal; "You may only apply for admission to one DMP" [REQ]. Separate selections with no stated effect on undergraduate admission.

## Coursework

- "Hopkins does not require any specific courses for a student to be eligible for admission" [PREP].
- Recommended: "4 years of English… 4 years of math… 4 years of laboratory sciences… 4 years of social sciences… these are not requirements" [PREP]. The FAQ adds four years of foreign language and "five core academic courses each year" [FAQ]. CDS C5 recommended units: English 4, mathematics 4, science 4, foreign language 4, social studies 2, history 2 [CDS25].
- "Students should pursue the most rigorous curriculum that is available to them within their high school" [FAQ].
- **Engineering**: no extra requirement is stated. "If admitted to Hopkins, you'll have the opportunity to take required math courses, including calculus, if your major requires it" [PREP]. So Whiting's note sets no course gate; reading engineering readiness from mathematics and science through the highest level offered is our reading and is labelled so.

## Testing

Required (SAT or ACT), superscored, self-reported accepted; see `stats_and_values.md` §4. `testRequired: true`.

## Recommendations

- Secondary school report "which includes your counselor recommendation, transcript, and high school profile" [REQ].
- "Two teacher evaluations… from teachers of two different academic subjects who can provide insight into you and your work" [REQ].
- Mid-year report in mid-February [REQ].
- `requiredRecommenders: { counselor: 1, teacher: 2 }`.

## Activities

The Common App's activities list, "inclusive of family or work responsibilities" [REQ]. Ten slots, jobs not separate.

## Essays

- The Common App personal statement (650 words) is required: "We require two essays in the application—the supplemental and the personal statement" [ESSAY].
- **One supplemental essay**, new for 2026–27, verbatim from [REQ] and [ESSAY] (two Hopkins pages dated this cycle):

> At Johns Hopkins, community is built through dialogue, collaboration, and a willingness to engage across differences.
>
> Whether on campus or in the broader world, community depends on bridge builders who can listen to differing perspectives, challenge their own assumptions, or work together toward shared goals.
>
> Drawing on your own experiences, what have you learned about engaging across differences and how has it shaped the way you think about building bridges, enhancing community, and working with others? (350-word limit)

- What it is read for: "it helps an admissions committee determine if your values align with those of their institution"; "Focus on the process, rather than the outcome… not necessarily resolving them or changing someone's mind"; "thoughtfulness, genuine reflection, and authentic growth" [ESSAY].
- "A supplemental essay prompt can change year to year" [ESSAY]: recheck each August.
- A consultant page lists three 250-word Hopkins essays for 2026–27: wrong, contradicted by both Hopkins pages.
- No "why Hopkins" essay and no BME essay.
- Without essays our readers use the shared `noEssaysAssumption` (typical essays, neutral, no cap), and the MATCH anchor says so.

## Interviews

None: "we do not offer interviews as part of our admissions process and are unable to grant meeting requests" [FAQ]. CDS C7 leaves Interview blank [CDS25].

## Arts and other supplementary material

- No arts supplement and no research supplement is described. "Additional Materials (Optional)… additional recommendations, your Schoolhouse portfolio, resume, or any academic/activity updates" go in the applicant portal [REQ]; the FAQ adds that "additional materials may include pictures of art, research abstracts, etc." and asks that they "contribute in a substantive way" [FAQ].
- No faculty review, format or weight is stated for any of it, so `acceptsArtsPortfolio: false` and no `extraPortfolios`: our form offers neither for Hopkins. Research and creative work belong in the activities list.

## Majors

- Scraped from https://apply.jhu.edu/academics/majors-minors-programs/ (Oct 2026): the 54 entries marked "Major".
- That page doesn't name the awarding school. Whiting's are taken from its catalogue, https://e-catalogue.jhu.edu/engineering/full-time-residential-programs/degree-programs/ : Applied Mathematics and Statistics, Biomedical Engineering, Chemical and Biomolecular Engineering, Civil Engineering, Computer Engineering, Computer Science, Electrical Engineering, Environmental Engineering, General Engineering, Materials Science and Engineering, Mechanical Engineering, Systems Engineering. The other 42 are Krieger's (by elimination; the Krieger catalogue page was too long to read to the end).
- Engineering Mechanics is in the Whiting catalogue but not on the admissions list; left out.
- **Unverified**: how many majors the application asks for (Hopkins' pages mention a first-choice and a second-choice major, so we use two), and whether "Undecided" is offered (we include it; the listed major isn't binding).

## Per-cycle checks

- The supplemental essay prompt and limit (August).
- Deadlines and decision dates ("Updated dates are made public in August each year" [REQ]).
- The testing page, in case the requirement or accepted tests change.
- The majors list, and the Whiting/Krieger split against both catalogues.
- The BME page, for any published numbers or change in the ED release rule.
