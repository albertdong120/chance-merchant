# Pitt reader rating model

## What's public about how Pitt reads files
- **Nothing about scales.** No reader card, rating sheet or reading procedure has been published, leaked or surfaced in litigation. Any "Pitt index" on a consultant site is **unverified** and wasn't used.
- **What Pitt does say** (sources in stats_and_values.md):
  - "a holistic review by taking traditional measures of academic achievement into account, while also looking for what makes you unique and a good fit";
  - "a comprehensive individual review", with test-optional and score-submitting applicants given "equal consideration";
  - "a solid senior year curriculum";
  - grade trends, rigor and advanced courses, activities and responsibilities, and the personal statement carry more when there's no score.
- **CDS C7** gives an explicit order: rigor, GPA and essay are Very Important; talent, character, volunteer work, work experience and interest are Important; rank, tests, recommendations and extracurricular activities are only Considered.
- **Process facts:** rolling decisions in about 8–10 weeks; no interviews; no required letters; no committee description published. We don't know the number of reads per file.

## Rubric or overall X.XX/10?
A reconstructed rubric, for three reasons:
1. **The overall scale would misread Pitt.** Its anchors ("9 = near-certain admit, 7 and below = a toss-up at best") were written for ≈4% schools. At a ≈59% school a typical admit would land at 7 and be told it's a toss-up.
2. **Pitt issues an outcome the number can't express:** the Options Program's regional-campus offer, which is an admission to Pitt, not a denial.
3. **The inputs for a reconstruction exist:** a published factor order (C7) and admitted ranges for every school.

`readerRubric.note` tells the student the scales are ours. It claims less than Yale's or Cornell's reconstructions do: three ratings, no support rating (letters are optional and only Considered), no fit rating (Pitt asks no "why us" question).

| Rating | Why it exists | Anchor logic |
|---|---|---|
| ACAD 1–5 | Rigor and GPA are Very Important; Pitt's review "starts" with academic achievement | Anchored to the **chosen school's admitted middle 50%** (class profile) and the enrolled GPA distribution (C11: 92% at 3.5+ weighted). 2 = inside the range, a typical admit. 4 = below Pittsburgh's range but college-ready: the Options band. No score is never a penalty (Pitt: "will not impact your likelihood of acceptance"). |
| PERS 1–4 | Character, talent, volunteer and paid work are Important; essay Very Important when present; activities only Considered | 2 = sustained involvement or responsibility, typical of admits. Work and family duties count like captaincies (Kane). No cap without essays. |
| OVR 1–5 | Drives the decision | Follows ACAD, moved about half a step by PERS, context and the essay. |

**The unweighted GPA bands in ACAD are ours.** Pitt publishes weighted GPAs only (3.74–4.34 at Dietrich; 4.06 average enrolled), and our form usually collects an unweighted one. The mapping used (2 ≈ 3.6–3.9 unweighted with honors/AP courses; 3 ≈ 3.3–3.6; 4 ≈ 3.0–3.3) is an estimate of where those weighted ranges fall for a student taking a typical share of weighted courses. It is the least certain part of the model and the first thing to check against real outcomes.

Scales are `plus-stronger` (2+ > 2 > 2−), the convention used for our other reconstructions.

## Decision calibration

### Targets
- **≈59% admitted** to the Pittsburgh campus (59.4% Fall 2025, 58.1% Fall 2024).
- **Waitlist:** large and unpredictable (6,245 offered / 84 admitted in 2025; 9,657 / 3,754 in 2024). About 10–16% of applicants are offered a place.
- **Options:** real but uncounted. Pitt publishes no number of regional-campus offers.
- **By school:** no admit rates; Nursing and Swanson have the highest admitted GPA ranges, Swanson and SCI the highest scores and the lowest test-optional shares.

### Mapping (`decisionGuide`)
| OVR | Decision |
|---|---|
| 1, 2, 3+ | Accept |
| 3 | Accept with ACAD 2 or better, or a clear personal strength; otherwise Waitlist |
| 3− | Waitlist if the academics are inside the range but thin for the school; Regional campus if under it |
| 4 | Regional campus |
| 5 | Reject |

Checks:
- **Share admitted.** OVR 3+ or better has to cover roughly the top 55–60% of the pool. A "typical applicant" is admitted here, which is why the shared prompts needed a `poolTier: "broad"` branch: the elite text ("most excellent applicants are still denied", "Accept needs something distinctive") would push the same file to Waitlist.
- **The solid file.** 3.8 unweighted, some AP/honors, ordinary activities, no score, applying to Dietrich → ACAD 2, PERS 2–3, OVR 2 to 3+ → Accept. That is the intended result.
- **Waitlist** is kept for files near the edge, not used as a hedge; its yield doesn't support reading it as either a likely admit or a soft reject.
- **Regional campus vs Reject.** Pitt's words for Options are "students whose academic profile suggests they could benefit" from Pitt. So Regional campus = admissible to the university, not competitive for Pittsburgh; Reject = the record doesn't show readiness. With no published counts, the boundary (ACAD 4 vs 5) is our judgement.

### Per-school shift (`undergradSchools[].decisionGuide`)
Set only where the admitted range is clearly higher than the university's:
- **Nursing** (weighted GPA 4.10–4.44): OVR 3 → Waitlist unless ACAD 2+ with the required chemistry, biology and math.
- **Swanson** (3.97–4.46; 1320–1470; 63% send scores): OVR 3 → Accept only with ACAD 2+ and a strong math/science record.
- **SCI** (Math 670–740; 64.5% send scores): OVR 3 → Accept only with ACAD 2+ and strong math.
- Dietrich, Business and Public Health use the guide as written.

These shifts rest on the admitted ranges alone. Without admit rates by school we can't size them, so they are deliberately small (one row of the table).

## Changes to the shared prompts (general, config-driven)
The elite-pool assumptions in `READER_GUIDE` and `chairGuide` were moved behind config so Pitt files are judged against Pitt's pool. Existing schools take the unchanged default path.

| Shared text | Elite default (unchanged) | `poolTier: "broad"` |
|---|---|---|
| Reader calibration | "nearly everyone is strong… A 5/10 is a typical applicant" | calibrate to the school's admitted students; a typical applicant is usually admitted; 7 = a comfortable admit |
| Reader strictness | "strict in scores… National-level honors are common… Reserve 9–10" | fair in scores; national honors and spikes are uncommon and a plus, never expected |
| Academics reader | "a BAR, not a ranking" | the main part of the read, compared with the school's admitted ranges; no score isn't a weakness |
| Chair standard | "Most excellent applicants are still denied here… Accept needs something distinctive" | a solid file inside the admitted range is a typical admit; don't hold back an Accept |
| Chair weighting | activities/spike, essays, fit heaviest; GPA/tests lightest but a gate | `weighting` from C7: record and essay heaviest; character, work, service medium; activities list, rank, tests, letters lightest |

Other general changes Pitt needed:
- **No early round:** `earlyRoundName: null`, `regularRoundName`.
- **Test-optional facts:** with no score at a test-optional school, the facts line says it isn't a weakness.
- **No "why us" question:** the fit reader judges preparation for the chosen school instead of interest, and never marks down a missing answer.
- **`essayNote`:** the essay is optional or conditional; a missing one is normal. The shared `noEssaysAssumption` still applies and nothing is capped.
- **`honorsCollege`:** a separate outlook on the report.

## Frederick Honors College outlook
- **likely:** clearly at or above the stated average (1450–1500 SAT or 34 ACT if sent, 3.80 unweighted in a demanding program) with real involvement.
- **possible:** near it.
- **unlikely:** otherwise, and always when the decision isn't Accept (enforced in `buildReport`).
- About 700 of ≈5,200–5,900 first-years enter (≈12–13% of the class), from a pool of admits we can't size. The outlook is a judgement against the stated average, not a calibrated rate, and assumes a file complete by December 1 with interest indicated.

## Not modelled, and why
- **Timing within the rolling cycle:** Pitt says earlier "can increase your chances" but gives no size.
- **Guaranteed Admissions Programs** and **merit scholarships:** separate selections, some decided by other schools months later.
- **In-state status:** no admit numbers by residency.
- **Demonstrated interest:** "Important" on C7, but not observable in the file.
- **"More information requested":** unverified.
- **Reassignment to another Pittsburgh school:** no evidence.

## To check when real outcomes come in
- The unweighted GPA bands in ACAD.
- Where Regional campus stops and Reject starts.
- Whether Nursing, Swanson and SCI need a bigger shift.
- The Honors outlook against real Frederick decisions.
