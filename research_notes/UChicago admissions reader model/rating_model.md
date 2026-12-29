# UChicago reader rating model — our reconstruction

**UChicago has never published its reader ratings, and none have surfaced in litigation.** What exists:
- consultant accounts of a three-part card — "Academic 1–6, Personal A–E, Intellectual W–Z" — said to come from former officers and from alumni who requested their files (https://www.ivyscholars.com/how-admissions-officers-score-applicants/). **Unverified**: no document, no named source. We don't use the scales. The only thing we take from it is weak corroboration that intellectual engagement is judged separately from academics, which UChicago's own essay design already implies;
- the 2025 Early Decision class action (32 schools) and the 2022 financial-aid settlement, neither of which describes reader cards.

The rubric in `lib/colleges/uchicago.ts` is ours, and the report says so (`readerRubric.note`).

## What's public about how UChicago reads
- **Regional readers:** "Each area of the country is assigned a counselor who travels to and reads applications from this region." — admissions site, contact section
- **Contextual review:** "Each application to UChicago goes through the same contextual review process"; "every student is reviewed specifically within the high school they attend". — https://collegeadmissions.uchicago.edu/apply/uchicago-admissions-faq/
- **Committee:** "Decisions are made over a long period of time by a number of people and take into account the entire applicant pool." Merit awards are "determined by committee". — https://collegeadmissions.uchicago.edu/what-decisions-mean/ and the FAQ
- **No single factor:** "there's no one piece of information… that alone determines whether you would be a good fit for the College."
- **The extended essay is an evaluation tool:** it "gives Admissions counselors a way to evaluate how students will navigate" unfamiliar problems (Peter Wilson) and "reveal[s] much about the qualities of mind of our students" (John Boyer) — https://news.uchicago.edu/story/unique-uchicago-essay-questions-spark-students-creativity
- Number of reads per file, committee size and voting: **not published**.

## Our scales (1 = strongest; plus-stronger modifiers, as at Harvard, MIT and Yale)
| ID | Rating | Scale | Basis |
|---|---|---|---|
| ACAD | Academic | 1–4 | CDS: rigor Very Important; GPA, rank and scores only Considered. "Challenged yourself productively… and done well". Read in the school's context. No Harm testing |
| EC | Activities & talent | 1–4 | CDS: extracurriculars and talent both Very Important; "what's meaningful, worthwhile, or interesting to you" |
| MIND | Intellectual engagement | 1–4 | The extended essay and what it's for: "qualities of mind", "novel ways of thinking and solving problems", "take a little risk"; "an inclination to ask good questions" |
| FIT | Fit with the College | 1–4 | Question 1 ("with some specificity"); the Core; "a good fit for the College" |
| PERS | Personal | 1–4 | CDS: character Very Important; "show us who you are in your own voice" |
| SUP | Support (secondary) | 1–4 | CDS: recommendations Very Important; two academic-subject teachers |
| OVR | Overall | 1–4 | the committee's holistic view |

Why this shape:
- It's Yale's reconstructed shape (ACAD/EC/PERS/SUP/OVR, 1–4) plus **MIND** and **FIT**, because UChicago asks for exactly two supplement essays and each has one job: the extended essay shows how the student thinks, and Question 1 shows why this College. They're rated separately because they fail differently: a brilliant, playful file with a generic "why" is a different case from a well-researched "why" with nothing behind it.
- **ACAD anchors** (score bands apply only when a score was sent and helps): 2 = clears the bar — near-top grades in a demanding program, SAT ≈1500+ / ACT 34+ if submitted (the 25th percentile of enrolled submitters). 3 = below the typical range. Unlike our other schools' anchors, **a missing or unhelpful score never lowers ACAD**.
- **No essays:** MIND, FIT and PERS all say "Without essays, rate from activities on the no-essay assumption (typical essays, neutral), with no cap", and every reader and the chair get the shared `noEssaysAssumption`. Because the essays carry more weight here than anywhere else we cover, the form's suggestion to add them matters more at UChicago, but the rule is unchanged.

## Decision calibration
- **Admit rate ≈4.5%** (Classes of 2028 and 2029), in the Harvard/Yale/MIT/Penn band. So: OVR 1 or 2+ → Accept; OVR 2 → Accept only with a MIND 1 or FIT 1 backed by something distinctive (or a hook); OVR 2− → Waitlist/Defer; 3+ or worse → Reject.
- **Why MIND/FIT is the tie-breaker at OVR 2, and whether that's evidence-based:** it follows the CDS weights (essay Very Important; the numbers only Considered) and the stated purpose of the essays. It's the equivalent of "a profile 1" in the Harvard/Yale guides, pointed at the two things UChicago's own application singles out. It is **not** an extra boost: no evidence shows a separate "intellectual fit" tip beyond the read itself, so none is added.
- **Regular Decision:** ≈4% in the one year reported (Class of 2022) and certainly lower than the overall rate now. Accept ≈ OVR 1/2+.
- **Binding rounds (ED I, ED II, SSEN):** about half a step at the margin: OVR 2 → Accept; OVR 2− → Accept only with MIND 1 or FIT 1, otherwise Defer (ED I, SSEN) or Waitlist (ED II, which has no deferral).
- **Early Action:** no boost; same mapping as Regular Decision with Defer in place of Waitlist.
- **Defer vs Reject:** no split is published. Defer is for OVR 2/2− files; 3+ or worse is a Reject. A deferral rarely converts in Regular Decision (0.5% for the Class of 2022), and the guide says so to keep Defer from being read as encouraging.
- **Waitlist:** counts unpublished; UChicago tells waitlisted students their file "is a strong one". Waitlist = admit-worthy, no room; not a soft reject.
- **No hook-like tips** for field, gender, demonstrated interest, Odyssey or QuestBridge (see `stats_and_values.md` §3 and §7).

## Things to check once real outcomes come in
- Whether half a step is the right size for ED (the true gap may be larger; C21 is blank).
- Whether MIND/FIT 1 at OVR 2 admits too many or too few unhooked files.
- The p25 cut used for No Harm (ours).
