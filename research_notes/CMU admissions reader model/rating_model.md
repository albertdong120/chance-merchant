# Carnegie Mellon: how files are rated, and how we model it

Source keys are the ones listed at the top of `stats_and_values.md`.

## 1. What is public

- **Admission is by college.** "You apply directly to a college or school within Carnegie Mellon" [CONS]; "most applicants will only be selected for their highest-choice college to which they're admissible" [CAT].
- **What each group is read for** [CAT]: Engineering, Science, Computer Science and Tepper on "academic performance, with emphasis on strength in mathematics and science"; Dietrich and Information Systems "with emphasis on reading and comprehension abilities along with mathematics coursework"; Architecture, Art and Design on the portfolio "but also on their academic performance"; Drama and Music "based primarily on a pre-screen, audition or … portfolio review". Everyone on "their ability to communicate thoughts and ideas in writing".
- **Holistic.** "No single grade, factor, score or activity will automatically gain or deny you admission" [CONS].
- **Committees**, plural, that "consider only two recommendations" [CONS]. Fine-arts faculty review portfolios and auditions [CFA].
- **CDS C7** [CDS25]: rigor, rank, GPA, activities, character and volunteer work Very Important; essay, recommendations, talent and first generation Important; scores, geography and work Considered; interview, legacy and interest Not Considered.

## 2. What is not public

- Any rating scale, its size, labels or anchors. Nothing has surfaced in litigation, an agency review or reporting (searched Oct 2026).
- How many readers see a file, how committees are organised by college, or how decisions are taken.
- How a second choice is reviewed (by whom, and when).
- How BXA is decided after the fine-arts school's offer.
- Rates by college since Fall 2020, and the Early Decision deferred/denied split.

Consultant pages describe Carnegie Mellon "scores" and per-college cut-offs. None cites a source: **unverified**, not used.

## 3. What we built, and why

A **reconstruction**, flagged on the report through `readerRubric.note`. Five ratings, 1–4, 1 strongest, `plus-stronger`: Cornell's shape, because Cornell is the other university here that admits into a college and is calibrated by college.

| Rating | Basis |
|---|---|
| **ACAD** Academic | C7's three Very Important academic factors; the emphasis differs by college as the catalog says; the college's required courses are part of it |
| **EC** Involvement | C7: activities and volunteer work Very Important, talent Important; [CONS]'s list includes part-time jobs and hobbies |
| **PERS** Personal | C7: character Very Important; [CONS]'s "leadership, motivation, passion and perseverance, concern and advocacy for others" |
| **FIT** College fit | Ours. Admission is into a college, and the first short answer asks why this field. For the fine-arts schools FIT is the art as far as the description shows it |
| **OVR** Overall | Ours. The decision follows it, read with FIT |

No letters rating (the playbook: letters can't be read; the recommendations reader reports an effect). No separate arts rating: a rating that applied to five schools out of eleven would need new machinery, and the faculty's review can't be seen here anyway. Instead every fine-arts decision is gated on the chair's `portfolioReady` answer and carries a caveat.

### Anchors (ours)

- **ACAD 2** = near-top grades in a demanding program, and where a score was sent SAT ≈1500+ / ACT 34+ (the enrolled 25th percentile [CDS25]); SAT Math ≈770+ for the quantitative colleges. A missing SAT or ACT never lowers ACAD outside Computer Science. At the fine-arts schools ACAD 2 is any record that shows the student can do the coursework ("primarily" the audition; Fall 2020 admitted GPA 3.77 against 3.87–3.95 elsewhere).
- **Required courses**: missing one the school offered costs about half a step (Cornell's rule).
- **FIT** never drops for not naming Carnegie Mellon: no "why us" question, interest Not Considered.
- **PERS / FIT without essays**: the shared no-essay assumption (essays typical of the pool: neutral), no cap.

### Decision calibration

Targets: 11.1% overall, 10.3% in Regular Decision, waitlist offers about twice the admits and almost no waitlist admits, and the relative rates by college in `stats_and_values.md` §2.

The rule (`readerRubric.decide`; the `decisionGuide` says the same in words). It is the same in both rounds, with Defer in place of Waitlist:

| | Baseline: Engineering, Science, Tepper, Information Systems, Dietrich, Art | Most selective: Computer Science, Design, Drama | Portfolio- or audition-led: Architecture, Music |
|---|---|---|---|
| OVR 1 or 2+ | Accept | Accept | Accept |
| OVR 2 | Accept with FIT 2 or better, else Waitlist | Accept only with FIT 1 and something that sets the file apart (or a hook or need), else Waitlist | Accept |
| OVR 2− | Waitlist with FIT 2 or better, else Reject | Waitlist with FIT 2 or better, else Reject | Accept with FIT 1; Waitlist with FIT 2 or 2+; else Reject |
| OVR 3+ or worse | Reject | Reject | Reject |

- **Tiers** come from the Fall 2020 rates relative to the university's: Computer Science 0.41, Drama 0.23 and Design 0.64 of the overall rate; Architecture and Music nearly double it; the rest 1.2–1.5. The baseline is Cornell's baseline rule; Carnegie Mellon's baseline colleges are estimated at 13–17% against 8–10% for Cornell's, so it is if anything slightly strict for them. Recheck against real outcomes.
- **Per-college pool**: each school's estimated `admitRate` also scales the "of every 100 applicants" line readers and the chair see (`outcomeShare`), so the same file is ranked against a tighter pool at Computer Science than at Dietrich.
- **Early Decision: no boost**, on Carnegie Mellon's statement and four years of data (`stats_and_values.md` §3). No default between Defer and Reject is enforced; the text says deferral happens "in some cases" and that Reject is normal for a file that isn't competitive.
- **`intent` is unused**: interest is Not Considered and no "why us" question is asked, so "generic" never changes a decision here (unlike Cornell).
- **Fine-arts gate**: `portfolioReady` false caps the outcome at Waitlist/Defer (existing code for required portfolios).
- **Second choice** (new, general): the chair returns `secondChoice.ratings` for the second school; the same rule runs again with that school's id and its own gate; the result replaces the first-choice outcome only when it is better. Ratings the chair leaves out keep their first-choice value.
- **BXA** (new `addOn` flag): the fine-arts school's decision is computed as for any applicant; `program.admitted` is the chair's separate answer; "admitted to the school without BXA" adds a caveat.

### What would change this

- Any rate by college newer than Fall 2020: replace the estimates and re-derive the tiers.
- An Early Decision deferred/denied split: add `outcomeShares.early`.
- Real outcomes, especially for Computer Science against Dietrich with the same file, and for the fine-arts schools, where our read is weakest because the deciding material is invisible to us.
