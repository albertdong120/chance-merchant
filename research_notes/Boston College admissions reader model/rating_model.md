# Boston College — rating model and decision calibration

## What is public about how files are read
- **No reader scales, reader cards or committee procedure** have been published by Boston College, and none has surfaced in litigation or reporting (searched Oct 2026: BC's admissions site, The Heights, BC News).
- **What BC says** it reads:
  - "grades, standardized test scores, what you do outside of school, teachers' and others' appraisals, and how you express yourself through writing" (Apply page);
  - "holistic", selecting "based on their academic talents and preparation" with the goal of "a class filled with various types of scholars, learning styles, talents, and personalities" (stats page);
  - ED applicants should "fit the profile of currently enrolled Boston College students" (ED page).
- **Division review:** each applicant is "only considered for admission to the division to which they applied" (Apply page). How the divisions' pools are read (separate committees? one committee with targets?) isn't published, and nothing is published by division.
- **CDS C7** (stats_and_values.md §3): rigor and GPA are the only Very Important factors. Rank, test scores, the essay, recommendations, activities, talent, character and volunteer work are Important.

So the rubric is **our reconstruction** (`readerRubric.note` says so), in the shape used for Cornell and Carnegie Mellon (ACAD / EC / PERS / FIT / OVR, 1–4, Harvard-style signs, `plus-stronger`).

## The ratings and why
- **ACAD (Academic)** carries the two Very Important factors and the Important ones that sit beside them (rank, tests).
  - Anchors are score bands from BC's own Class of 2030 submitter quartiles (1440 / 1480 / 1510; ACT 33 / 34 / 35):
    - 2 = near-top grades in the most demanding program available and, if submitted, SAT ≈1440+ / ACT 33+ (the bottom of the middle half; BC's admits are 95% top tenth);
    - 1 = rare (top of the pool, academic work recognized beyond school, ≈1510+ / ACT 35+);
    - 3 = some B's in core subjects, less than the most demanding program, or ≈1350–1430 / ACT 30–32;
    - 4 = readiness in question.
  - Test-optional: no score is never a weakness and never lowers ACAD.
  - Coursework fit for the division (our reading from first-year curricula, labelled so): calculus for Carroll and HCE, chemistry and biology for Nursing, physics for HCE.
- **EC (Involvement):** activities and talent (both Important) and volunteer work (Important, above where most schools put it), so service gets a real place here. Work and family responsibilities count. The low-activity line ("not a negative if work, family obligations or a long commute take the time") applies.
- **PERS (Personal):** character and the essay (Important), read for what BC names: reflection, care for others, the three Be's, formation of the whole person ("intellectually, spiritually, ethically, and socially"). Without essays: rate from activities on the no-essay assumption (essays typical of the pool: neutral). Faith is context only, never a requirement.
- **FIT (Division fit):**
  - Fit with the division applied to (BC considers the file only there) and with an education built on the Core, reflection and service.
  - BC asks no "why BC" essay and doesn't track interest (`noWhyUsEssay`), so FIT rests on what the student has done, not on an answer about BC.
  - It is **not** `fromEssays`: no essay is the basis of its top value. Its anchors say preparation and coursework alone are a 2, and a 1 needs a record that already points at the division's work (or, for HCE, at engineering for people).
  - This is the Carnegie Mellon / Vanderbilt reading of fit, which avoids the Oct 2026 problem of FIT 1 from preparation alone (`research_notes/Pool calibration/fit_findings.md`).
- **OVR (Overall):** the decision follows it, read with FIT.

No letters rating (letters can't be read; the recommendations reader gives an effect). No TEST rating (deterministic TEST is Stanford's).

## Decision calibration
Numbers (stats_and_values.md §1): ≈12.7% on decision day overall, ≈10% in Regular Decision (Class of 2029, derived), ≈30% in ED I + II (33.4% for the Class of 2028), and a waitlist of ≈7,400 offers with ≈300–550 admitted a year.

**Rule (one for all four divisions; `decide` and `decisionGuide` say exactly this):**
- **Regular Decision:** Overall 1 or 2+ → Accept. Overall 2 → Accept with FIT 2 or better (not 2−), otherwise Waitlist. Overall 2− → Waitlist with FIT 2 or better, otherwise Reject. Overall 3+ or worse → Reject.
- **Early Decision I and II** add about half a step: Overall 1, 2+ or 2 → Accept. Overall 2− → Accept with FIT 1, Defer with FIT 2 or 2+, otherwise Reject. Overall 3+ or worse → Reject.
- In Regular Decision a generic application (intent `generic`) makes Overall 2 a Waitlist and Overall 2− a Reject. At BC this rarely applies: with `noWhyUsEssay`, a missing "why BC" is never generic, and only what the student chose to say about Boston College (Prompt 4's "enrich the BC community", for instance) can make it so.

**Why this rule:**
- **It is Cornell's baseline tier, unchanged.** BC's RD rate (≈10%) sits between Cornell's (7.6%) and Georgetown's spring review (≈9% of a pool that includes deferred files), and its ED/RD ratio (≈3×) matches Cornell's (≈2.75×). Georgetown's and Carnegie Mellon's baseline schools use the same shape.
- **Share check:** for ≈10% of the RD pool to be admitted, Overall 2 or better (with FIT 2) has to be about one file in ten. The anchors make Overall 2 "admit-worthy and competitive", and the shared pool sentence tells every reader that about 90% of the round is turned down. The `outcomeShares` pool line holds the chair's standing to that.
- **Early:**
  - BC says it defers "highly competitive candidates" and denies those "who would not be competitive in our Regular Decision process". No split is published, so no default is assumed (no `outcomeShares.early`). The rule defers a competitive Overall 2− with FIT 2 or better and denies the rest.
  - The ED plus (Overall 2 → Accept regardless of FIT, and Overall 2− → Accept with FIT 1) is the half step, BC's stated "Yes" with no size given. The size is ours and the same as Cornell's.
- **Waitlist:** BC admits hundreds from it (352 for Fall 2024; ≈315 for 2030 by subtraction), more than most schools we model. Still, it is for admit-worthy files that lost out on room, not a soft reject: 352 of 4,139 who accepted a place is ≈8.5%.
- **No per-division calibration:** nothing is published by division (the stats page's "Enrollment by Academic Division" was empty in Oct 2026, and admit rates by division have never been published). HCE has about 50 places a year (Fall 2022 page), and its outcome is a separate program line (a major decided at admission) that never lowers the Morrissey decision.
- **Tips:** the rule doesn't read `tip`, as at Cornell's baseline. A recruited athlete or a legacy shifts the OVERALL rating as the hook text says, and the decision follows OVR.

## Untested
No evaluation has been run on Boston College. Checked without model calls: typecheck, the canned `buildReport` cases for ED I, ED II and RD (with an HCE program applicant), and that every other school's prompts and facts are byte-identical.
