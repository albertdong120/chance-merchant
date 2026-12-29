# Northwestern: application requirements (2026–27 cycle, entering Fall 2027)

Researched Oct 9, 2026. Main source: https://admissions.northwestern.edu/apply/requirements.html (labelled "Northwestern 2026–27 First-Year Writing Supplements").

## Rounds
- **Early Decision** (binding): deadline November 1, decisions mid-December. **Regular Decision**: deadline January 4, 2027, decisions late March. No Early Action, no ED II for first-years — CDS 2025–26 C21–C22 (https://www.enrollment.northwestern.edu/data/2025-2026.pdf); June 2026 counselor update (https://admissions.northwestern.edu/docs/summer_2026_counselor_update.pdf).
- ED outcomes: admit, defer, deny. A denied ED applicant "may not reapply in the same year"; deferred applicants are reviewed in RD, and "a small number" are admitted (https://admissions.northwestern.edu/docs/northwestern-early-decision-context-2025.pdf).
- RD outcomes: admit, waitlist, deny. The waitlist is unranked (https://admissions.northwestern.edu/docs/northwestern-regular-decision-context-2026.pdf).
- Platforms: Common Application, Coalition with Scoir, or QuestBridge.
- A new Early Decision *Transfer* round started in 2026 (not modelled; we cover first-years).

## Testing
- **Test-optional for 2026–27**: "Northwestern is test-optional for the 2026–27 admissions cycle" (June 2026 update). "Applying without an SAT or ACT score will not impact our review process or your chances of admission"; if scores are sent, "we will continue to weigh them alongside all of their other application materials" — https://admissions.northwestern.edu/faqs/standardized-testing-policy/ (deadlines on the page: Nov 1, 2026 and Jan 4, 2027).
- SAT is superscored. ACT: report the official MyACT superscore; the Science section isn't required. Self-reporting is allowed; enrolling students send official scores.
- No section is singled out.

## Recommenders
- "We require two letters of recommendation. One letter should come from your high school counselor… The second letter should come from one of your teachers who can address your strengths as a student in the classroom; this recommender should most likely be a teacher from one of your core subject areas, in your junior or senior year." Supplemental letters are accepted: "It is in your best interest that each letter provides new or different information about you." (requirements page)
- Bienen applicants add a **music teacher** letter through the Bienen School Supplement.

## Interviews and videos
- "Northwestern no longer offers alumni interviews as an optional part of the application process." 'Cat Chats with alumni are informational.
- Optional: a 60–90 second **Glimpse** video (US high schools) or an **InitialView** interview (international high schools); students without one "are at no disadvantage". We don't collect either.

## Personal statement
- **Optional.** "…the Common/Coalition Application personal essay, which we no longer require." "Because we have a required writing component to our supplement, we made the personal essay optional." "If I choose to submit my personal essay, will you still see it? Yes!" — requirements page and https://admissions.northwestern.edu/faqs/writing-supplements/
- Config: `personalStatementMaxWords: 650` with `personalStatementOptional: true`.

## Supplements (verbatim)
**Required** for Common App and Coalition applicants (optional for QuestBridge), 300 words or fewer:
> We want to be sure we're considering your application in the context of your personal experiences: What aspects of your background (your identity, your school setting, your community, your household, etc.) have most shaped how you see yourself engaging in Northwestern's community, be it academically, extracurricularly, culturally, politically, socially, or otherwise?

**Optional:** "We encourage you to answer at least one and no more than two of the following questions. Please respond in fewer than 200 words per question":
1. Painting "The Rock" is a tradition at Northwestern that invites all forms of expression—students promote campus events or extracurricular groups, support social or activist causes, show their Wildcat spirit (what we call "Purple Pride"), celebrate their culture, and more. What would you paint on The Rock, and why?
2. Northwestern fosters a distinctively interdisciplinary culture. We believe discovery and innovation thrive at the intersection of diverse ideas, perspectives, and academic interests. Within this setting, if you could dream up an undergraduate class, research project, or creative effort (a start-up, a design prototype, a performance, etc.), what would it be? Who might be some ideal classmates or collaborators?
3. Community and belonging matter at Northwestern. Tell us about one or more communities, networks, or student groups you see yourself connecting with on campus.
4. Northwestern's location is special: on the shore of Lake Michigan, steps from downtown Evanston, just a few miles from Chicago. What aspects of our location are most compelling to you, and why?
5. Northwestern is a place where people with diverse backgrounds from all over the world can study, live, and talk with one another. This range of experiences and viewpoints immeasurably enriches learning. How might your individual background contribute to this diversity of perspectives in Northwestern's classrooms and around our campus?

- "You may answer 0–2 optional questions… responding to more optional questions will not carry any extra 'weight'. We'll give equal consideration to students who answer 0, 1, or two" (writing supplements FAQ).
- There is **no "Why Northwestern" essay** and **no school-specific essay** this cycle. Consultant guides that still list a 300-word "Why Northwestern" prompt describe earlier cycles.
- Second source for the prompts: the writing supplements FAQ (same cycle) describes "a required short answer… along with some optional short answers"; the wording above is from the requirements page.
- Config: one required prompt (`northwestern_background`, 300) and the five optional ones (`northwestern_rock`, `_idea`, `_community`, `_location`, `_perspectives`, 199 words = "fewer than 200"), each marked optional in the prompt text.

## Other materials
- "Northwestern does not accept unsolicited supplemental items, such as artwork, portfolios, recordings… These items will not be reviewed" — https://admissions.northwestern.edu/faqs/application-process/. So `acceptsArtsPortfolio: false`; the only arts materials are Bienen's and the Music Theatre portfolio below.
- Schoolhouse.world certificates and the **Dialogues** portfolio are accepted through the portal after applying (same FAQ; first accepted in 2025–26 per the Daily Northwestern). Not modelled; a student can mention them in Additional information.

## Undergraduate schools
"Northwestern requires all applicants to apply to one of the six undergraduate schools" — https://admissions.northwestern.edu/apply/advice/academic-path.html. The six (admissions site, Student Success menu):
1. Weinberg College of Arts and Sciences
2. McCormick School of Engineering (and Applied Science)
3. Medill School of Journalism, Media, Integrated Marketing Communications
4. School of Communication
5. School of Education and Social Policy (SESP)
6. Bienen School of Music

- **Equally competitive, same criteria:** "There is no strategic advantage to applying to any specific school, as we use the same admission review criteria for all Northwestern undergraduate applicants."
- **One major:** "You only need to select one area of study at the time of your application." "You may apply undecided to the Weinberg College of Arts and Sciences, the McCormick School of Engineering and Applied Sciences and the School of Education and Social Policy. In fact, 'Undecided' is the most common major among our applicants."
- **Admitted to a different school than the one chosen?** Northwestern says nothing about reassigning applicants, so we assume the decision is for the chosen school only (**open question**).
- **Changing schools after enrolling:** an Inter-School Transfer process exists; the receiving school approves (McCormick requires a meeting and course plan; Medill requires JOUR 201/202 with a B or better; Bienen requires its supplement and possibly an audition) — https://www.registrar.northwestern.edu/registration-graduation/transfer-and-test-credit/interschool-transfer.html. Students in the five specialized schools can also add a second major in Weinberg (https://admissions.northwestern.edu/academics/degree-options.html).

### Coursework
From https://admissions.northwestern.edu/faqs/high-school-courses/:
- Weinberg, Medill, SESP, Bienen and Communication "require that entering students complete a minimum of 16 courses (most applicants present more)": foreign language ≥2 years of one language; history and social science ≥2; laboratory science ≥2; mathematics ≥3; 1–3 more in those areas. (English 4 is in CDS C5.)
- **McCormick** "encourages strong preparation in mathematics and science": laboratory science ≥3, "chemistry and physics preferred"; mathematics 3.5–4, "calculus preferred, if available" (minimum 2 years of algebra, 1 of plane geometry, 1 semester of trigonometry); 5–6 more including foreign language, history and social sciences.

### Majors by school
From the admissions majors table (https://admissions.northwestern.edu/academics/majors-minors/index.html, "Major" options only; adjunct majors need a second major and are left out of the form):
- **Weinberg (+ Undecided):** American Studies; Anthropology; Art History; Art Theory and Practice; Asian American Studies; Asian Languages and Cultures; Biological Sciences; Black Studies; Chemistry; Classics; Cognitive Science; Comparative Literary Studies; Data Science; Earth and Planetary Sciences; Economics; English: Creative Writing; English: Literature; Environmental Policy and Culture; Environmental Sciences; French; Gender and Sexuality Studies; German; History; Integrated Science Program; Italian; Jewish Studies; Latina and Latino Studies; Legal Studies; Linguistics; Mathematical Methods in the Social Sciences; Mathematics; Middle East North African Studies; Neuroscience; Philosophy; Physics and Astronomy; Political Science; Psychology; Religious Studies; Russian and East European Studies; Russian Language, Literature, and Culture; Sociology; Spanish; Statistics. Adjunct majors (not listed in the form): African Studies, Global Health Studies, International Studies, Science in Human Culture.
- **McCormick (+ Undecided):** Applied Mathematics; Artificial Intelligence (new, Fall 2026); Biomedical Engineering; Chemical Engineering; Civil Engineering; Computer Engineering; Computer Science; Electrical Engineering; Environmental Engineering; Industrial Engineering; Integrated Engineering Studies; Manufacturing and Design Engineering; Materials Science and Engineering; Mechanical Engineering. (The table also lists "Computer Science BA-CS", the BA version of computer science; the form keeps one Computer Science entry under McCormick.)
- **Medill (1):** Journalism. The form doesn't ask.
- **School of Communication (6):** Communication Studies; Dance; Human Communication Sciences; Performance Studies; Radio/Television/Film; Theatre. (The table's two part-time majors belong to the School of Professional Studies and are left out.)
- **SESP (5 + Undecided):** Human Development in Context; Learning and Organizational Change; Learning Sciences; Secondary Teaching; Social Policy.
- **Bienen (13):** Music Performance: Brass, Jazz Studies, Percussion, Piano, Strings, Voice & Opera, Woodwinds; Music Studies: Cognition, Composition, Music Education, Musicology, Music Theory; Combined Music and Communication Program. Bienen's own audition page groups these as Bachelor of Music programs by instrument plus a Bachelor of Arts in Music — https://www.music.northwestern.edu/admission/undergraduate/auditions/programs

## Bienen School of Music: supplement, prescreening and audition
Sources: requirements page; https://www.music.northwestern.edu/admission/undergraduate/application-timeline (Fall 2027 timelines).
- "All undergraduate applicants to the Bienen School of Music must submit a Bienen School Supplement… Bienen School applicants also register for auditions via the Supplement."
- Supplement materials: "Music prescreening and/or portfolio materials" (prescreening recordings where the program requires them, composition portfolios for BM composition, Bachelor of Arts in Music materials), a required **music teacher recommendation**, and a **music résumé**. "ALL Bienen School applicants, regardless of chosen major, must complete this application component."
- ED: Supplement due **October 15**, auditions completed by November 23. RD: Supplement due **December 1**, on-campus auditions February 5–14, 2027.
- Admitted Bienen students "will be expected to maintain their music major enrollment… for a minimum of one full academic year."
- How the audition is weighed against the academic file isn't published. We treat it as a gate (like Cornell's B.Arch portfolio and Vanderbilt's Blair audition): the reader sees only the student's description and says it can't hear the audition.

## School of Communication: Music Theatre Certificate (optional portfolio)
- "Students applying to the… School of Communication Theatre Major who are interested in pursuing admittance to the Northwestern University Music Theatre Certificate Program are encouraged to submit an optional Music Theatre Supplemental Portfolio": a video personal statement, a video performance selection and optional supporting materials (requirements page; details at https://communication.northwestern.edu/academics/theatre/undergraduate-programs/music-theatre-certificate.html).
- Config: an **optional** portfolio for the Theatre major (`portfolios[].optional`). It's for the certificate; nothing says it changes the admission decision, so the reader is told it's never a gate.

## Special programs: what's part of admission and what isn't
| Program | Status this cycle | Part of the admission decision? | Modelled? |
|---|---|---|---|
| **Honors Program in Medical Education (HPME)** | **Discontinued.** The faculty ended it in 2020 "for all future cycles"; the catalog says it is "no longer accepting new students" — https://dailynorthwestern.com/?p=245362, https://catalogs.northwestern.edu/undergraduate/dual-graduate-undergraduate-degrees/honors-program-medical-education | — | No |
| **Integrated Science Program (ISP)** | Active; a separate ISP application (Weinberg) | **No.** "The application processes to Northwestern and to ISP are separate… the status of your ISP application will not affect your Northwestern general acceptance decision." ISP decides in March (ED applicants) or April (RD), after Northwestern's decision — https://www.isp.northwestern.edu/admissions/deadlines.html. Expects 4 years of math including calculus and 4 of science including chemistry and physics — https://www.isp.northwestern.edu/admissions/qualifications.html | No (notes; listed as a Weinberg major) |
| **Mathematical Methods in the Social Sciences (MMSS)** | Active; a separate MMSS application (Weinberg) | **No**, same wording as ISP. "Approximately 30 first-year and 15 sophomore students admitted each year"; a year of calculus required — https://www.mmss.northwestern.edu/admission/ | No (notes; listed as a Weinberg major) |
| **Bienen dual degrees** (with Weinberg, McCormick, Medill, Communication, SESP; five years) | Active | Yes: "a student must apply for and be admitted to both schools" — https://www.music.northwestern.edu/academics/dual/music-liberal-arts. What happens when only one school admits isn't published. | **No (your decision):** students pick one school; notes only |
| **Music Theatre Certificate** | Active | Optional portfolio at application | As an optional portfolio (above) |
| **NUPSP** (early acceptance to Feinberg) | Active | No: applied to in junior year — https://admissions.northwestern.edu/apply/advice/academic-path.html | No |
| Kellogg certificates, Medill IMC certificate, Segal Design, Murphy Scholars and other certificates | Active | No: after enrolling **(not individually verified)** | No |
