# UC Berkeley: how files are read, and the model we built (Oct 2026)

## What is public

**1. The 2004 cycle** (Michael Hout, "Berkeley's Comprehensive Review Method for Making Freshman Admissions Decisions: An Assessment", a report to the Academic Senate's Committee on Admissions, Enrollment, and Preparatory Education, May 2005: https://academic-senate.berkeley.edu/sites/default/files/hout_report_2005.pdf; text extracted from the PDF, so check quotes against it):

- Each file gets one "read score": "The reader then assigns a unitary score of 1, 2, 2.5, 3, 3.5, 4, or 5 or marks the applicant 'N: not eligible' – a score of 1 is best."
- Two readers; "The two scores are averaged unless they differ by more than 1.0; in which case they receive a third reading by an experienced reader" (2.2% of cases). "Admission decisions are based on the average of the two scores."
- "The modal score is 4 (by a large margin)… A score of 4 means 'UC-qualified but not Berkeley-qualified.'"
- "The read scores completely determine about 89% of admissions decisions"; the rest went through tie-breaking and augmented review.
- Cut-offs that year (≈30% admitted): "A score of 2.5 or better almost guaranteed Californians regular fall admission… Out-of-state and foreign applicants had to score 2.25 or better."
- What moved scores: "Academic considerations predominated. Readers gave applicants' grades the most weight in assigning read scores. They also considered how difficult the courses were"; readers gave "some weight (less than the weight they gave to academics) to the barriers to achievement that some applicants face"; "judgments about applicants' leadership potential and character… matter".
- Before 2002 readers gave a separate academic score and comprehensive score; the single score replaced them (search summary of the same report).

**2. The 2015–16 cycles** (Jesse Rothstein, "The Impact of Letters of Recommendation on UC Berkeley Admissions", California Policy Lab, July 2017: https://www.capolicylab.org/wp-content/uploads/2017/07/Recommendation-Letters-UC-Berkeley-July-11-2017.pdf): "every Berkeley application was evaluated by two separate readers. Each reader scored the applications on a three-point scale – Yes, Possible, or No." The second reader was more experienced and saw the first reader's score and comments.

**3. Now.** Berkeley says only that review is holistic, with criteria that "carry no pre-assigned weights". No current scale was found on Berkeley's pages, in Academic Senate documents reached by search, or in the student paper. A 2023–24 admissions guide says files are read at least twice and each reader "makes a recommendation" **(search summary; not read)**.

## Level of claim

"Real but old", like Dartmouth and Princeton: the one-score shape and the 1–5 scale are documented, for a cycle twenty-two years ago; a coarser three-point scale replaced it by 2015; the current one is unknown. `readerRubric.note` says this on the report.

## The scales we chose

| Rating | Scale | Status |
|---|---|---|
| READ (Holistic read score) | 1–5, 1 strongest, `plus-stronger` signs | the 2004 scale; its half points (2.5, 3.5) are written 3+ / 2− style with our signs. Anchors ours, except 4 = "UC-qualified but not Berkeley-qualified" |
| ACAD (Academic) | 1–5 | ours. Berkeley's readers give no separate academic score today (they did before 2002). It exists so the report shows what READ rests on, and because the decision rule needs it |
| PERS (Personal) | 1–4 | ours, on Berkeley's own words for personal qualities and achievement in context |

No TEST rating (test-blind). No FIT rating (no "why Berkeley" question; interest Not Considered). No letters rating.

**ACAD anchors** use the published admitted middle 50% (3.90–4.00 unweighted, 4.36–4.72 weighted, fall 2026) and CDS C11 (four in ten enrolled students at 4.0; nine in ten at 3.75 or above). 2 = inside the admitted range with the hardest program available; 3 = just under it or lighter rigor; 5 = under the UC minimum or missing A–G courses. The unweighted bands for 3 and 4 (3.75–3.9, 3.5–3.75) are ours.

**READ anchors**: about one applicant in ten is admitted, so 2 or better is scarce; 3 = competitive, like most denied applicants; 4 keeps the report's own definition.

Without the personal insight questions, PERS is rated from the activities on the shared no-essay assumption (`noEssaysAssumption`): never a weakness, never a credit, nothing capped.

## Decision calibration

Targets: 10.5% admitted, ≈7.2% offered the waitlist (a year old), the rest denied; by college 5.2%–18.1% (fall 2025); by residency 12.4 / 10.0 / 5.4%.

The rule (`decide` in `lib/colleges/berkeley.ts`; `decisionGuide` says the same in words). Colleges are in three groups: most selective (Haas, Engineering, CDSS, Environmental Design: 5–8%), baseline (Letters and Science, Chemistry: 12–14%), most open (Rausser: 18%). An international applicant is read one group stricter.

| READ | Most open | Baseline | Most selective | International at most selective |
|---|---|---|---|---|
| 1 | Accept | Accept | Accept | Accept |
| 2+ | Accept | Accept | Accept with ACAD 1, a hook, or something that sets the file apart; else Waitlist | Accept with ACAD 1 and (a hook or something that sets it apart); else Waitlist |
| 2 | Accept if ACAD ≤ 2+; else Waitlist | Accept if ACAD 1 and (California resident, a hook, or something that sets it apart); else Waitlist | Accept only with ACAD 1 and a hook; else Waitlist | Waitlist |
| 2− | Waitlist | Waitlist | Waitlist | Waitlist |
| 3+ | Waitlist | Waitlist | Reject | Reject |
| 3 or worse | Reject | Reject | Reject | Reject |

Checked by running `buildReport` on canned chair replies for every cell (13 Oct 2026): the table above is what the code returned.

### Why these choices

- **Colleges.** Berkeley: "selectivity varies among colleges", and its own dashboard shows a 3.5-fold spread. Three groups, not seven separate rules, because one year of rates doesn't support finer distinctions (CDSS moved from 4.4% to 7.3% in a year).
- **Residency changes the bar.** Evidence: the published counts (12.4 / 10.0 / 5.4%); C7 "State residency: Considered"; the UC "compare favorably" policy; different minimum GPAs (3.0 / 3.4); and in 2004 a quarter-point stricter cut-off for non-Californians. Against it: the pools differ in ways the rates don't show (out-of-state applicants may be stronger on average), so the raw gap overstates the preference. Encoded as: California residency is one of the things that tips READ 2 at a baseline college (out-of-state applicants need a hook or a distinctive case there); international applicants are read one group stricter because their rate is half. Both sizes are our reading. The pool sentence every reader gets is also scaled by the group's rate.
- **Rates by college and residency together aren't published.** `outcomeShare` multiplies the two ratios, which assumes they are independent (a California applicant to Letters and Science: about 15 in 100; an international applicant to Haas: about 2–3 in 100). Treat those as rough.
- **No intent effect.** No question about Berkeley and interest Not Considered, so "generic" never changes a decision.
- **Hooks.** Only athletics is a tip. First generation, low income and school context shape the ratings (Berkeley's own method) and are not a separate tip. No tip for gender, ethnicity or field: Proposition 209, and no evidence of any field preference.
- **High-demand majors** don't enter the rule: Berkeley describes a guarantee after admission, not a different admission standard.
- **Waitlist.** READ 2− and, outside the most selective colleges, 3+. Nobody came off the fall 2025 waitlist, so the round text says a Waitlist usually ends as a denial.
- **Programs.** M.E.T. and GMP are decided on top of the college read (`addOn`): M.E.T. denied → the Engineering decision stands; GMP denied → the Letters and Science decision stands. Haas has no fallback.

## General fields added for this school

`testBlind`, `ucGpa` (+ `application.ucGpa`), `academicsRead`, `residency` (+ `DecideInput.residency`, `residencyGroup`), `noLetters`, `activitiesForm`, `supplementGroups` / `SupplementPrompt.group`, `shortResponseNote`, `UndergradSchool.admitRateOf`. None reads a college id, and with none of them set every prompt is unchanged: the prompts, rendered files, facts and validation for all 19 other schools were snapshotted before and after and are byte-identical.

## Not tested

No evaluation has been run on Berkeley: no model call was made. Typecheck, the facts, the rendered file, validation, the form (rendered server-side, not clicked through in a browser) and the decide table were checked.

## Recheck first

1. The size of the residency effect and the international step, once real outcomes exist.
2. The college groups, when fall 2026 rates by college are published.
3. The ACAD GPA bands for 3 and 4.
4. Whether readers lean on the academic record too much now that `academicsRead: "primary"` and `weighting` both push that way.
