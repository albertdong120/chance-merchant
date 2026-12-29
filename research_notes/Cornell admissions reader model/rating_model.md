# Cornell reader rating model

## What's public about how Cornell reads files
- **Selection is decentralized.** "Selection is managed almost entirely within the colleges/schools", and "admissions staff in each of the colleges and schools review thousands of applications in the process of making admissions decisions" — Presidential Task Force on Undergraduate Admissions, final report: https://www.president.cornell.edu/_files/presidential-task-force-on-undergraduate-admissions/presidential-task-force-on-undergraduate-admissions-final-report.pdf
  - Older press says the same ("a decentralized admissions approach lending a great deal of autonomy to the undergraduate colleges") — https://cornellsun.com/2013/08/28/admissions-official-leaves-cornell/ **(secondary, dated)**.
- **Each college says what it reads for,** in nearly the same five headings:
  - academic preparation;
  - personal attributes / character;
  - involvement / community engagement;
  - reasons for choosing Cornell;
  - reasons for choosing *this college*.
  - Since 2026–27, the college's essay is the only Cornell essay, because "the college- and school-specific essays were enough to assess fit" (Daily Sun, Aug 2026).
- **CDS C7:**
  - Very Important: rigor, essay, recs, activities, talent, character.
  - Important: GPA, rank.
  - Considered: tests.
- **Reader scales:** none published, leaked or reported. No trial record (unlike Harvard) and no records documentation (unlike Penn) exists for Cornell. Consultant descriptions of a Cornell "1–5 scale" or "academic index" are generic Ivy material and **unverified**.

## Our rubric (`lib/colleges/cornell.ts`): reconstructed
`readerRubric.note` tells the student it's our reconstruction. The shape follows Yale's reconstruction (1–4, `plus-stronger`), with one addition you approved: **FIT**.

| Rating | Why it exists | Anchor logic |
|---|---|---|
| ACAD 1–4 | "Academic preparation"; rigor is Very Important | 2 ≈ Cornell's enrolled middle 50% (SAT 1490+ / ACT 33+) with near-top grades in a demanding program. The **chosen college's required coursework** must be met where offered (Engineering calculus/physics/chemistry; Dyson calculus if offered, chemistry and biology; Human Ecology four science; Nolan chemistry and pre-calculus); missing it costs about half a step. |
| EC 1–4 | "Involvement / community engagement"; ECs and talent are Very Important | 2 = sustained leadership or impact at school/regional level (typical of admits); 1 = beyond the school (rare). Work and family count ("There is no right or wrong activity"). |
| PERS 1–4 | Character is Very Important; the colleges list curiosity, open-mindedness, persistence, initiative, collaboration, leadership | Capped at 3+ without essays. |
| **FIT 1–4** | Every college asks "your reasons for choosing" it, and each college decides its own admits | 1 = the college is an obvious, specific home; 2 = a clear, informed case (typical admit); 3 = generic, or the interests belong in another college; 4 = mismatch. Capped at 3+ without essays. |
| SUP 1–4 (`secondary`) | Recs are Very Important, but we can't read them | Engineering's math/science/CS-teacher rule feeds 3 = "poorly placed". |
| OVR 1–4 | Drives the decision | Rated against the **chosen college's** pool. |

Scales are 1–4 because nothing about Cornell justifies finer resolution, and ± gives effectively 10 steps (1, 2+, 2, 2−, 3+…), as at Yale.

## Decision calibration

### Targets
- **Overall:** ≈9.2% (2026) / ≈8.4% (2025). **RD** ≈7.6%. **ED** ≈21%.
- **ED non-admits** mostly denied (≈69% of non-admits in the last published split).
- **Waitlist** admits few (24–362 a year from 5,500–6,600 accepting).
- **Per college (Fall 2025):** Dyson 5.4%, Engineering 6.6%, A&S 7.9%, Human Ecology 9.6%, Brooks ≈10.1%, AAP 10.4%, CALS 12.1%, ILR 15.7%, Nolan 22.3%.

### Baseline `decisionGuide` (RD)
- OVR 1 or 2+ → Accept.
- OVR 2 → Accept if FIT ≤ 2, otherwise Waitlist.
- OVR 2− → Waitlist if FIT ≤ 2, otherwise Reject.
- 3+ or worse → Reject.

### ED: about half a step
- OVR 2 → Accept.
- OVR 2− → Accept with FIT 1, Defer with FIT 2.
- 3+ or worse → Reject.
- This reproduces "rejects most non-admits" and Defer only for competitive files.

### Per-college tiers (`UndergradSchool.decisionGuide`, appended in the chair prompt)
| Tier | Colleges | Change |
|---|---|---|
| Most selective | Dyson ≈5.4%, Engineering ≈6.6% (close to Penn's 4.9%) | OVR 2 needs FIT 1 **and** something distinctive (or a hook); otherwise Waitlist/Defer. 2− is Waitlist at best. |
| Baseline | A&S ≈7.9%, Human Ecology ≈9.6%, Brooks ≈10%, AAP ≈10.4% | As written. AAP's Architecture/Fine Arts and Human Ecology's design majors are gated by the required portfolio. |
| Fit-driven | CALS ≈12%, ILR ≈16%, Nolan ≈22% | OVR 2 → Accept; 2− → Accept with FIT 1 (Nolan: FIT ≤ 2). The text says these pools self-select, so the **academic** bar is unchanged (ACAD 3 still needs context). |

### Why this is defensible (and where it's a judgment)
- The tier boundaries follow the published per-college rates. We have **no** per-college reader data, no per-college ED rates and no per-college test ranges, so the size of each shift is our judgment, not a measured quantity.
- **The cross-school check:** a strong, unhooked file that is Waitlist or Reject at Stanford (Eval ≈2/2−) should land at Cornell around ACAD 2+, EC 2, PERS 2, FIT 2, OVR 2. That gives Accept at A&S and the fit-driven colleges and Waitlist at Dyson or Engineering, unless the fit is exceptional. The chair prompt says this explicitly, using the CDS comparison:
  - admit rate ≈2× Harvard/Stanford/Yale/MIT;
  - top-tenth share 84% vs 97%;
  - yield 63% vs 68–86%.
- We can't verify the share of files each OVR value covers. Check with real outcomes (roadmap) and the panel-stability runs.

## Round and hooks (summary; full sources in stats_and_values.md)
- **ED is a real plus:** the ED/RD gap is ≈2.75×, much of it hooks (athletes, legacies told to apply ED). We give about half a step at the margin, like Penn, and never a lift for an uncompetitive file.
- **Legacy:** "Considered", a moderate plus, mostly in ED (2018 statements; current policy unconfirmed).
- **NY residency:** State residency is "Considered", and NY residents are admitted at 13.3% vs 9.0% out-of-state. The mechanism is unpublished and the gap likely compositional, so it's a **tie-breaker only, at contract colleges** (CALS, Human Ecology, ILR, Dyson, Brooks).
- **Demonstrated interest:** Not Considered. **Interviews:** only the B.Arch video.
- **International:** need-aware (not modelled).

## What to recheck
- When the Factbook publishes Fall 2026 by college, update each `admitRate` and the tier assignments; Human Ecology has been falling fast.
- Recalibrate ACAD's anchors when the Class of 2030 (first test-required class) gets C9 data.
- If Cornell publishes ED defer/deny numbers again, recheck the ED mapping.
