# Penn application requirements (2026–27 cycle)

Researched October 2026 from Penn's admissions site. Every prompt below was copied from the Writing page and checked against our config by script.

## Rounds
- **Early Decision (binding):** deadline November 1, 2026; decisions in December.
  - "Our Early Decision program is binding, meaning that if you are admitted, you are required to accept our offer of admission and enroll at Penn."
  - The student, a parent/guardian and the counselor sign the ED agreement.
  - Source: https://admissions.upenn.edu/how-to-apply/first-year-applicants
- **Regular Decision:** deadline January 5, 2027; decisions in late March (Ivy common date).
- **ED outcomes:** Admit / Defer / Deny.
  - A deferred applicant is released from the binding commitment and reconsidered in RD: https://admissions.upenn.edu/how-to-apply/resources-programs/glossary
  - Deferred ED applicants send a Mid-Year Report by February 15: https://admissions.upenn.edu/how-to-apply/first-year-applicants/application-requirements
- **Ivy agreement:** one ED or EA application within the Ivy League; likely letters for recruited athletes from Oct 1 to Mar 15: https://admissions.upenn.edu/how-to-apply/first-year-applicants/student-athletes
- No Early Action (glossary).
- **Our decisions:** early `Accept / Defer / Reject`, regular `Accept / Waitlist / Reject`. That's exactly what Penn issues.

## Choosing a school or program
- "When you apply to Penn, you'll be asked to choose one of our undergraduate schools or specialized programs as your home base": https://admissions.upenn.edu/how-to-apply/preparing-your-application/high-school-preparation
- Program applicants may list "a secondary choice of a single-degree program". In ED they "may choose to be considered as an Early Decision applicant for both the specialized degree and the single-degree, or just for the specialized degree": https://admissions.upenn.edu/academics/exploring-academics/specialized-degree-programs
  - If the alternate is held for RD and the program says no, the alternate's "review… will be deferred to the regular decision round": https://ask.admissions.upenn.edu/support/solutions/articles/157000361119-how-does-early-decision-work-for-coordinated-dual-degrees-cdds-can-i-apply-early-decision-to-a-cdd
- Internal transfer into most programs is possible but "not guaranteed"; Huntsman takes first-year applicants only.

## Majors
- "we've stopped asking applicants to indicate an intended major during the application process for most programs. The one exception is Penn Engineering." College students declare at the end of sophomore year; Wharton students choose concentrations; Nursing students all earn a BSN. Source: https://admissions.upenn.edu/academics/exploring-academics/majors-minors
- **Encoded:** only Penn Engineering (and a program applicant whose alternate is Penn Engineering) gets a major question, with one choice. The list comes from the same page:
  - BSE: Artificial Intelligence, Bioengineering, Chemical and Biomolecular Engineering, Computer Engineering, Computer Science, Electrical Engineering, Materials Science and Engineering, Mechanical Engineering and Applied Mechanics;
  - BAS: Biomedical Science, Computer Science.
  - VIC is reached as a program instead.

## Testing
- SAT or ACT required, with a hardship waiver available, superscored, self-reported. The last test is October (ACT) or November (SAT) for ED and December for RD.
- Recruited athletes must send official scores.
- Source: https://admissions.upenn.edu/how-to-apply/preparing-your-application/testing

## Recommendations
- **Required:** the school counselor and "a teacher in a core subject area (such as math, science, history, English, or foreign language)", ideally from junior or senior year: "not necessarily the ones who gave you the best grade".
- **Optional:** one more letter, either a second teacher (avoid the same subject) or "a supervisor at work, mentor, coach, arts or music instructor, spiritual leader, or cultural leader". Penn reviews only one extra letter: "Your application will not be negatively impacted should you choose not to submit an additional letter".
- Source: https://admissions.upenn.edu/how-to-apply/preparing-your-application/letters-of-recommendation
- **Encoded:** `requiredRecommenders: { counselor: 1, teacher: 1 }`.

## Interview
None. Alumni interviews were dropped in 2023–24 and non-evaluative alumni conversations ended in 2025–26: https://www.thedp.com/article/2025/12/penn-class-of-2030-early-decision-admissions-results. Interview is Not Considered on CDS C7.

## Personal statement
- Common App, Coalition or QuestBridge personal statement (650 words on the Common App): https://admissions.upenn.edu/how-to-apply/preparing-your-application/writing

## Penn short answers, verbatim (2026–27)
Source: https://admissions.upenn.edu/how-to-apply/preparing-your-application/writing. "There are two prompts we ask every Penn applicant to complete. Additionally, there is a school-specific prompt based on the undergraduate school or dual-degree program to which you are applying… the Penn short answer prompts should address your single-degree or single-school choice."

**All applicants**
1. `penn_thanks`: "Write a short thank-you note to someone you have not yet thanked and would like to acknowledge. (We encourage you to share this note with that person, if possible, and reflect on the experience!)" (50–200 words)
2. `penn_community`: "How will you explore community at Penn? Consider how Penn will help shape your perspective, and how your experiences and perspective will help shape Penn." (50–200 words)

**School-specific** (one, for the single-degree school; for a program applicant, the alternate's)
- `penn_college`: "The College of Arts and Sciences is designed to foster discovery and connection. Describe something you are curious about—something you'd like to learn more about or find a new approach to—and how you might pursue that curiosity in the College." (50–200 words)
- `penn_wharton`: "Wharton prepares its students to make an impact by applying business methods and economic theory to real-world problems, including economic, political, and social issues. Discuss a current issue of importance to you and how you hope a Wharton education would help you explore it." (50–200 words)
- `penn_seas`: "Penn Engineering prepares its students to become leaders in technology by combining a strong foundation in the natural sciences and mathematics with depth of study in focused disciplinary majors. Describe how you plan to pursue your engineering interests at Penn, particularly within the intended major you selected." (50–200 words)
- `penn_nursing`: "Penn Nursing intends to meet the health needs of society in a global and multicultural world by preparing its students to impact healthcare by advancing science. Why are you applying to Nursing, where do you see yourself professionally in the future, and how will you contribute to our mission of promoting equity in healthcare?" (50–200 words)

**Programs** (in addition to the two all-applicant prompts)
- **Huntsman** (three responses):
  - `penn_huntsman_language` (select): "Applicants to the Huntsman Program in International Studies and Business must choose one of eleven target languages. Please select your target language."
  - `penn_huntsman_language_exp`: "Describe your experience with the target language you selected. You may wish to share the length of time you've studied or used this language, how you've learned it, the skills you've acquired, and/or the skills you still wish to develop. Please also explain why you are interested in studying this language and the region(s) of the world where it is spoken." (50–200 words)
  - `penn_huntsman_why`: "The Huntsman Program supports the development of globally-minded scholars who become engaged citizens, creative innovators, and ethical leaders in the public, private, and non-profit sectors in the United States and around the world. What draws you to a dual degree in international studies and business, and how would you use what you learn to address a global issue where these two domains intersect?" (50–400 words)
- **LSM**: `penn_lsm`: "The Vagelos Life Sciences & Management (LSM) program brings together two powerful modes of understanding—scientific inquiry and strategic thinking—to prepare students to engage thoughtfully and creatively with some of the most complex challenges of our time. What questions, problems, or opportunities would you hope to explore through LSM, and how might the integration of life sciences and management shape your approach to them? Focus on the ideas, values, or questions that draw you to this intersection, rather than how LSM might advance your career, and make sure this essay is distinct from your single-degree application." (50–400 words)
- **M&T**:
  - `penn_mt_why`: "Explain how you will use the M&T program to pursue problems or opportunities that require both engineering and business perspectives." (50–400 words)
  - `penn_mt_built`: "Describe something you created, designed, improved, or built. What motivated you, and what did you learn from the process?" (50–200 words)
- **NHCM**: `penn_nhcm`: "Describe your interest in nursing and health care management, and how Penn's coordinated dual-degree program in nursing and business would help you meet your goals. Please ensure that this essay is distinct from your single-degree application, if applicable." (50–400 words)
- **VIPER**:
  - `penn_viper_majors`: "VIPER students pursue dual degrees in science or math and engineering. Which major combination(s) interest you most right now and why? Your response to this prompt is not binding; students often shift majors as they learn more through the program. See available VIPER majors on our website." (50–200 words)
  - `penn_viper_why`: "Describe your interest in the VIPER program, including how any past experiences (academic, research, extracurricular, etc.) have shaped your interest in energy science and technology, and how you envision participation in VIPER fitting into your future goals." (50–400 words)
- **VIC**: `penn_vic`: "Discuss how your interests align with the Visual and Interactive Computing (VIC) program at the University of Pennsylvania." (50–400 words; we added the final period)

**Adaptations to our form:**
- We record the upper word limit only.
- Huntsman's language is a select, not an essay. It's required once Huntsman is chosen, like any application field.

Second source for the prompts: Penn's counselor page confirms that the Community and Gratitude prompts "remain the same" and that the school- and program-specific prompts are still required, "some… updated this year": https://admissions.upenn.edu/supporting-your-student/counselors/about-the-application

## Portfolios and supplementary materials
- "Most students who apply to Penn do not submit any supplemental materials."
- Portfolios are reviewed **only** for VIC applicants (recommended: 5–12 pieces or up to 5 minutes of video, no generative-AI pieces) and second-year Architecture transfers.
- Source: https://admissions.upenn.edu/how-to-apply/preparing-your-application/supplementary-materials
- **Encoded:** `acceptsArtsPortfolio: false` at the school level and `acceptsArtsPortfolio: true` on the VIC program. No maker or research supplement.

## Activities
- The standard Common App list of 10 activities; work and family responsibilities count equally: https://admissions.upenn.edu/how-to-apply/preparing-your-application/activities
