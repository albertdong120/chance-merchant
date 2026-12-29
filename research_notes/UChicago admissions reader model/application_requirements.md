# UChicago: application requirements (2026–27 cycle, Class of 2031)

Researched Oct 9–10, 2026 from the admissions site's own page data unless noted. One College, no school choice.

## Application
- Common Application or Apply Coalition (powered by Scoir), "both of which include the University of Chicago Supplement… We treat both equally"; QuestBridge finalists use the QuestBridge application — https://collegeadmissions.uchicago.edu/apply/application/required-materials/
- Fee $90; none for anyone applying for need-based aid.
- Entry in Autumn Quarter only.

## Rounds
"The University of Chicago offers first-year applicants a choice of four application plans. Your application will go through the same careful review process no matter which of these plans you choose" — https://collegeadmissions.uchicago.edu/apply/application/

| Plan | Binding? | Deadline | Decision | Reply | Outcomes |
|---|---|---|---|---|---|
| Early Action | No, and not restrictive (CDS C22: restrictive = No) | Nov 2, 2026 | mid-December | May 1 | admit / defer / deny (**outcomes not listed on the current site**; standard for the plan) |
| Early Decision I | Yes | Nov 2, 2026 | mid-December | mid-January | "admit, deny, or defer" (older UChicago page, via search excerpt) |
| Early Decision II | Yes | Jan 4, 2027 | mid-February | mid-March | "admit, deny, or waitlist" (older UChicago page, via search excerpt): **no deferral** |
| Regular Decision | No | Jan 4, 2027 | late March | May 1 | Admit / Waitlist / Deny — https://collegeadmissions.uchicago.edu/what-decisions-mean/ |

- **Changing plans:** "our deadline for decision plan change from Early Action to Early Decision I is December 1. Our deadline for deferred Early Action candidates or students who previously selected Regular Decision as their decision to change to Early Decision II is January 15." So a deferred EA applicant can move into binding ED II.
- The outcome wording for ED I and ED II comes from a UChicago page (`/node/340`) that the rebuilt site no longer serves; we saw it only as search excerpts. Re-verify when decisions are released.
- **Denials are final:** "There is no process for appealing admissions decisions." Whether an early denial can reapply in RD isn't stated on the current site; consultants say it can't (**unverified**).
- **Waitlist:** "UChicago's waitlist is not ranked." Waitlisted files are told the application "is a strong one". Counts are unpublished.

### Early-notification tracks inside ED I
Neither is a separate plan; the student's plan is ED I and the commitment is binding.
- **Summer Student Early Notification (SSEN, called "ED0" informally):** for applicants "in their final year of high school [who] have participated in a UChicago Pre-College Summer Session program" (select partner programs from 2026). Apply Sept 1–Oct 15, 2026; decision "within three weeks (or before November 1) after completing their full application"; "binding… under the Early Decision I plan". First offered for the Class of 2029. Possible decisions aren't listed — https://summer.uchicago.edu/pre-college/admitted-students/ssen/
  - The university "maintains that SSEN's only benefit is a condensed decision timeline" (Maroon editorial, Apr 2026: https://chicagomaroon.com/51541/viewpoints/editorial/ed0-makes-admissions-less-equitable-and-less-transparent/). Summer programs cost up to $15,200.
- **CPS Early Notification:** applicants from qualifying Chicago Public Schools and charter high schools who apply ED I between Sept 1 and Oct 15 "will receive an admissions decision three weeks after completing their full application" — https://collegeadmissions.uchicago.edu/apply/application/chicago-public-schools/

On the form we list SSEN as its own early round, because students know it by name and ask for it; it reads exactly like ED I. CPS Early Notification is mentioned in the ED I text.

## Testing
- "Submitting an SAT or ACT is optional and not required for admission. In addition to being test-optional, UChicago practices a 'No Harm' policy… Any SAT or ACT score submitted will only be used in review if it will positively affect an applicant's chance of admission. Test scores that may negatively impact an admission decision will not be considered in review." — required-materials page and FAQ
- "Your test score will only be considered if it benefits your application; that benefit will be based in part on your individual context and other details of your academic preparation." No cut-off is published.
- Superscores both SAT and ACT; self-reported scores accepted; official report only on enrolling.
- "Testing can be useful to see evidence of academic achievement that exists outside of [the school's] context."
- AP, predicted IB or A-Level results may be self-reported optionally.
- Test-optional since 2018 (Empower Initiative) — https://news.uchicago.edu/story/uchicago-launches-test-optional-admissions-process-expanded-financial-aid-scholarships
- **In the config:** `testRequired: false`, `noHarmTesting: true`. The facts line treats a score below the 25th percentile of enrolled students as one that wouldn't help and tells readers to set it aside. That cut is **our reading**: UChicago publishes none.

## Recommenders
- **Two teacher recommendations**, required: "from teachers who have taught you in an academic subject… mathematics, social studies, history, science, English or literature, foreign language, and other courses in which you are doing substantial amounts of reading, writing, or class discussion." Pick "someone who best knows your academic personality", not necessarily the best grade.
- **Counselor:** the Secondary School Report and transcript are required, but "UChicago does not officially require a letter of recommendation from your counselor… If they do, that letter will be considered".
- One supplemental letter is allowed (a coach, employer, religious leader, group adviser); "not an expectation".
- Mid-year report by Feb 1.

## Interview and video
- No interviews: "UChicago does not offer on-campus or alumni interviews as part of the application process, but will accept Glimpse or InitialView interviews in lieu of the UChicago video profile."
- Optional two-minute video profile, "highly recommended"; "the focus will be on the content of the video rather than on production quality"; no penalty for not sending one. Not collected by ChanceMe.

## Personal statement
The Common App / Coalition personal statement (650 words on the Common App) is part of the first-year application: "Your personal statement is your chance to present yourself and your ideas in your own words." It's optional only for **transfer** applicants.

## Majors
- No major is chosen at admission and no program is decided at admission. "All of the University of Chicago's nearly 70 majors and 60 minors… are part of one undergraduate College." First-years are listed as "Common Year"; majors can be declared from the eighth week of spring quarter and must be declared by the end of the second year (College Catalog) — the admissions site says third-year spring; the catalog is the authority.
- **List of Majors, College Catalog 2026–27** (56) — http://collegecatalog.uchicago.edu/thecollege/programsofstudy/:
  Anthropology · Archaeology · Art History · Astrophysics · Biological Chemistry · Biological Sciences · Chemistry · Cinema and Media Studies · Classical Studies · Climate and Sustainable Growth · Cognitive Science · Comparative Human Development · Comparative Literature · Computational and Applied Mathematics · Computer Science · Creative Writing · Data Science · East Asian Languages and Civilizations · Economics · English Language and Literature · Environmental Science · Environment, Geography, and Urbanization · Fundamentals: Issues and Texts · Gender and Sexuality Studies · Geophysical Sciences · Germanic Studies · Global Studies · History · History, Philosophy, and Social Studies of Science and Medicine · Human Rights · Inquiry and Research in the Humanities · Jewish Studies · Latin American and Caribbean Studies · Law, Letters, and Society · Linguistics · Mathematics · Media Arts and Design · Medieval Studies · Middle Eastern Studies · Molecular Engineering · Music · Neuroscience · Philosophy · Physics · Political Science · Psychology · Public Policy Studies · Race, Diaspora, and Indigeneity · Religious Studies · Romance Languages and Literatures · Russian and East European Studies · Sociology · South Asian Languages and Civilizations · Statistics · Theater and Performance Studies · Visual Arts
- How many interests the UChicago application asks for is **unverified**; the config uses three.

## UChicago Supplement, 2026–27 (verbatim)
Source: https://collegeadmissions.uchicago.edu/apply/essay/ ("Introducing the 2026-2027 essay prompts"), read Oct 9, 2026. Second dated source for the cycle: GradPilot's check of the page on Sept 24, 2026 (https://gradpilot.com/news/uchicago-supplemental-essays-2026-2027, **secondary**), which matches Question 1 and the first three options.

Length: "there are no strict word limits on the UChicago supplemental essays. In general 500-700 words for the extended essay and 300-600 words for the 'Why UChicago?' essay are good benchmarks, but these are rough guidelines and by no means requirements." (FAQ)

**Question 1 (Required)**
> How does the University of Chicago, as you know it now, satisfy your desire for a particular kind of learning, community, and future? Please address with some specificity your own wishes and how they relate to UChicago.

**Question 2: Extended Essay (Required; Choose one)**
1. > Food for thought: How do thoughts eat?
   — Inspired by Ernest Leong, Class of 2026
2. > The James Webb Space Telescope, launched in 2021, utilized origami-inspired techniques to compactly store and deploy its sunshield in space. Choose an artistic practice and use its principles to propose an elegant solution to a problem.
   — Inspired by Akhil Korra, Class of 2028
3. > Sometimes metaphors get mixed up. For one reason or another, one could say, "we'll burn that bridge when we get there" or "the world is your china shop". Make up your own mixed metaphor. Explain how it could make sense, be understood, or even applied.
   — Inspired by Julia Nieberg, Class of 2029
4. > The Olympics have long celebrated the pinnacle of human athletic achievement. But what if they expanded to honor the mundane? Imagine a new Olympic event built around an everyday activity like speed dishwashing or competitive grocery bagging. How is it scored, officiated, and judged? Why is it a worthy addition?
   — Inspired by Ewan Smith, Class of 2028
5. > AI: Allen Iverson. NASA, or the North American Saxophone Alliance. Share a potentially confounding, comedic, or captivating example of MIA (Mistaken Identity of Acronym) and tell us its backstory.
   — Inspired by Jeeho Byun, Class of 2030
6. > And, as always… the classic choose your own adventure option! In the spirit of adventurous inquiry, choose one of our past prompts (or create a question of your own). Be original, creative, thought provoking. Draw on your best qualities as a writer, thinker, visionary, social critic, sage, citizen of the world, or future citizen of the University of Chicago; take a little risk, and have fun!
   (The page's card for this option is titled "Essay Option 7"; there are six.)

**In the config** (ids prefixed `uchicago_`): `uchicago_why` (600 words), `uchicago_extended_prompt` (a pick-one: which option) and `uchicago_extended` (700 words). The word counts are UChicago's upper benchmarks, not limits, and the prompts say so. A student who picks option 6 is asked to start the essay with the prompt they answered.

## Optional materials
- "Students may submit supplemental material representing a significant talent, passion, or achievement… creative writing projects, highlights from music/dance/visual art/theater performance, school capstone projects such as AP Capstone or the equivalent, research projects, business plans, or other work of note." — https://collegeadmissions.uchicago.edu/apply/application/optional-materials/
- "The most effective supplements share a representative sample… One to two minutes of a recorded work, two or three high-quality prints of a work of art, the best paragraph or page of a creatively written work, or an abstract of original research… choosing not to send any supplemental materials will not disadvantage your application in any way." (FAQ)
- Schoolhouse.world certifications and Dialogues portfolios are accepted.
- **In the config:** `acceptsArtsPortfolio: true` and `extraPortfolios: ["research"]`.

## Financial aid (context only)
Meets 100% of demonstrated need without loans; free tuition under $250,000 family income and free tuition, fees, housing and meals under $125,000 (typical assets). International applicants must apply for aid before admission if they'll ever need it.
