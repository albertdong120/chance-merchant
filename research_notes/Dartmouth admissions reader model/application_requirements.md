# Dartmouth: the application, 2026–27 (Class of 2031)

Source tags are the ones listed at the top of `stats_and_values.md`, plus:
- **[WS]** Writing Supplement, "Updated July 22, 2026": https://admissions.dartmouth.edu/glossary-term/writing-supplement
- **[KOP]** a consultant's copy of the prompts, 8 Aug 2026 (secondary; second dated source): https://www.koppelmangroup.com/blog/2026/8/8/how-to-write-the-dartmouth-supplement-2026-2027
- **[REC]** Recommendations: https://admissions.dartmouth.edu/glossary-term/recommendations
- **[PEER]** Peer Recommendation: https://admissions.dartmouth.edu/glossary-term/peer-recommendation
- **[PORT]** Portfolio: https://admissions.dartmouth.edu/glossary-term/portfolio
- **[SUPP]** Supplemental Materials: https://admissions.dartmouth.edu/glossary-term/supplemental-materials
- **[INT]** Alumni Interview: https://admissions.dartmouth.edu/glossary-term/alumni-interview

## Rounds
- **Early Decision**, binding: apply by November 1, decision by mid-December. "ED admission is binding: students who apply through this process are committing to attend Dartmouth if admitted (barring extenuating circumstances such as unforeseen financial hardship)." Other applications are allowed only to "early programs that are neither restricted nor binding". [EDP]
- **Regular Decision:** January 2 on the apply page (January 1 in the December 2025 news story for the previous cycle); decisions in late March.
- One application a cycle: a denied ED applicant can't reapply in RD [FAQ].
- QuestBridge National College Match is a third route; not modelled.

## Application
- Common App (QuestBridge Finalists may use that application instead). Personal statement required (650 words). Ten activities. No Dartmouth-only activities form.
- **Major:** "A student is admitted to Dartmouth College without a major designation" [FAQ]. The application asks for academic interests; how many it takes couldn't be seen from outside the Common App, so `majorChoices: 3` is **unverified**.
- **No school choice.** One College. Engineering (Thayer) is a department within it: the A.B. in Engineering Sciences is an ordinary major, and the Bachelor of Engineering is a further professional degree taken after it, not something applied to. Nothing is decided at admission, so no `undergradSchools` or `programs`.

## Testing
Required. See `stats_and_values.md` §4. US schools: SAT or ACT. Schools abroad: also AP ×3, IB, A-Levels or a national exam, which we don't collect; an applicant from a school abroad who uses one of those can't be entered on our form (validation asks for an SAT or ACT). Not modelled.

## Recommendations [REC]
- Counselor evaluation (required), in the Secondary School Report.
- Two teacher evaluations (required) "from instructors of academic courses".
- **Peer recommendation: "strongly encouraged", not required.** Still offered for 2026–27.
  - "A peer recommendation is strongly encouraged for us to get a better understanding of your interests and character from another perspective." [PEER]
  - "completed by anyone the applicant considers a peer. It should not be someone who is in a supervisory or oversight role in the applicant's life. A few examples are a teammate; sibling or cousin; a co-worker; a friend met at summer school or summer camp; lab or debate partner, or a classmate—even if they are also applying to Dartmouth." [PEER]
  - "No, we are not grading the peer evaluation!" and "We don't want another letter from a teacher, coach, or other supervisory presence in your life; we have enough of those." [FAQ]
  - Accepted after the deadline; most useful within ten days of it. [PEER]
  - "Dartmouth is one the few colleges to invite applicants to submit a peer letter of recommendation." [PEER]
- One additional letter is optional, plus an arts instructor's letter with an art supplement. [REC]

How we model the peer letter: a `peer` recommender type, offered on the form only where the school sets `peerRecommendation`. Never in `requiredRecommenders`. The recommendations reader is told it is optional, speaks to character and interests rather than academics, isn't judged on writing, and that its absence is never a gap.

## Interview [INT][FAQ]
Optional alumni interviews, by alumni availability; "both informative and evaluative"; "not having an interview will not put you at a disadvantage in the admissions process." Not collected.

## Writing supplement, verbatim [WS] (checked against [KOP])

"Dartmouth's writing supplement requires that applicants write brief responses to three supplemental essay prompts as follows:"

1. "Required of all applicants. Please respond in 100 words or fewer:
   As you seek admission to Dartmouth's Class of 2031, what aspects of the college's academic program, community, and/or campus environment attract your interest? How is Dartmouth a good fit for you?"

2. "Required of all applicants, please respond to one of the following prompts in 250 words or fewer:"
   - A. "There is a Quaker saying: Let your life speak. Describe the environment in which you were raised and the impact it has had on the person you are today."
   - B. "'Be yourself,' Oscar Wilde advised. 'Everyone else is taken.' Introduce yourself."

3. "Required of all applicants, please respond to one of the following prompts in 250 words or fewer:"
   - A. "What excites you?"
   - B. "Labor leader and civil rights activist Dolores Huerta recommended a life of purpose. 'We must use our lives to make the world a better place to live, not just to acquire things,' she said. 'That is what we are put on the earth for.' In what ways do you hope to make—or are you already making—an impact? Why? How?"
   - C. "In an Instagram post, best-selling British author Matt Haig cheered the impact of reading. 'A good novel is the best invention humans have ever created for imagining other lives,' he wrote. How have you experienced such insight from reading? What did you read and how did it alter the way you understand yourself and others?"
   - D. "The social and family interactions of wild chimpanzees have been the focus of Dame Jane Goodall's research for decades. Her understanding of animal behavior prompted the English primatologist to see a lesson for human communities as well: 'Change happens by listening and then starting a dialogue with the people who are doing something you don't believe is right.' Channel Dame Goodall: Tell us about a moment when you engaged in a difficult conversation or encountered someone with an opinion or perspective that was different from your own. How did you find common ground?"
   - E. "Celebrate your nerdy side."
   - F. "'It's not easy being green…' was the frequent refrain of Kermit the Frog. How has difference been a part of your life, and how have you embraced it as part of your identity, outlook, or sense of purpose?"

On our form: three supplements (`dartmouth_why` 100 words, `dartmouth_intro` 250, `dartmouth_choice` 250). The two choose-one questions each list their options in one prompt and ask the student to say which, as at Yale. The only wording we add is "Choose ONE and say which".

## Optional materials
- **Arts portfolio** [PORT]: "We welcome fine art materials, vocal and instrumental recordings, performance videos, and other visual materials from first-year applicants who wish to demonstrate extraordinary talent in the fine or performing arts." Review: "Portfolios may be examined by faculty members from a relevant department, but there is no guarantee that an expert will be able to evaluate these materials… our faculty will consider your potential to deeply engage with the arts at Dartmouth… Studio art portfolios are reviewed by the admissions committee only." "A lack of submission will not count against you." So `acceptsArtsPortfolio: true`, kinds: music, visual art, dance, theater, film. Creative writing, architecture and design aren't named.
- **Research and other materials** [SUPP][FAQ]: updates, résumés, "single page research abstracts"; "we are unable to review lengthy submissions… Please do not submit full research papers". No research or maker supplement with its own review, so no `extraPortfolios`.
- Athletic videos: not accepted [FAQ].

## Majors
From the admissions Areas of Study page [STUDY], which lists "Majors/Minors" by area. Because the application asks for interests and a student is admitted without a major, the whole list is offered, minus "Bachelor of Engineering" (a post-A.B. professional degree). "Human-Centered Design" and "Materials Science" are minors there, kept as interests, as Stanford's minor-only fields are. Check against the ORC catalog and the Common App drop-down each cycle.
