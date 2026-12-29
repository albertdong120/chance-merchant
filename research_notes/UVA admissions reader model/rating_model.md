# University of Virginia: rating model

## What is public about the read
- "Every application is read by at least one member of our evaluation team"; about 60 readers a year, assigned to teams by region of the state, country or world [RP].
- Pools: Virginians (by high school or region), other U.S. applicants, and international applicants are "separate and distinct application pools"; each first-year school is its own pool too [RP, CQ].
- "We do not use a formula, equation, or algorithm during our review" [RP]; no GPA, test or course-count thresholds [CQ].
- Reader scales, a rubric or a committee structure: **never published.** No litigation record or reader card has surfaced. So the rubric is a reconstruction (`readerRubric.note` says so on the report).

## Ratings (ours; Yale's shape, 1–4, `plus-stronger`)
| Id | What | Why |
|---|---|---|
| ACAD | the record in context | rigor, rank and GPA are all "Very Important" (CDS C7). Anchors use the enrolled ranges (SAT 1410–1520, ACT 32–35, ≈84–90% top tenth, 90.5% at 4.0). Test-optional: never marked down for no score |
| EC | activities and talent | both "Important"; UVA reads "how these activities… have shaped their character" and doesn't count clubs |
| PERS | character | "Very Important"; UVA's three named qualities (purpose and service, kindness and integrity, determination) |
| OVR | overall, for the school applied to | residency-blind: the decision rule handles the pools |

No FIT rating: UVA asks no "why UVA" question, has no supplement for most applicants and doesn't track interest (`noWhyUsEssay`). No letters rating (letters can't be read). `academicsRead: "primary"` and a `weighting` block follow the CDS order (academics and character first), as at Berkeley.

Without essays: every reader and the chair use the shared `noEssaysAssumption` (essays typical of UVA's pool, neutral). No rating has `fromEssays`, and nothing is capped for missing essays.

## The decision (`decide` = `decisionGuide`)
Three levels, from the rates by pool and round (stats_and_values.md §2):

| Level | Who | Rate it reflects |
|---|---|---|
| (a) | a Virginian in ED or EA | ≈23–25% |
| (b) | a Virginian in RD; a non-Virginian in ED | ≈8–11% (VA RD, our estimate for 2030 and 11% for 2029); ≈21–23% (OOS ED) |
| (c) | a non-Virginian (international included) in EA or RD | ≈9% (EA) and ≈7% (RD) |

- ACAD 3 or worse without a hook or need → Reject.
- Overall 1 or 2+ → Accept.
- Overall 2 → (a) Accept; (b) Accept with a profile 1 (ACAD, EC or PERS), a hook or need, or a named case, else Defer/Waitlist; (c) Accept with a hook or need, or a profile 1 together with a named case, else Defer/Waitlist.
- Overall 2- → Defer (early) / Waitlist (RD).
- Overall 3+ or worse → Reject.

Why (b) holds both a Virginian in RD and a non-Virginian in ED: the non-Virginian ED rate (23%) is far above the non-Virginian EA rate (9%), while UVA says no plan has an advantage. The gap could be the pool (a small self-selected group), hooks (unpublished) or yield. Reading it as one step at Overall 2 is our size. It is the only place the round changes the outcome beyond the pool line, and it never raises a rating.

International applicants are read with out-of-state ones: the press releases count them together for each round, and their overall rate (11.6%) is close to the out-of-state rate (13.0%).

### Calibration checks (canned replies, `buildReport`, 14 Oct 2026)
| Round | Pool | OVR 1 | 2+ | 2 plain | 2 + EC 1 | 2 + EC 1 + case | 2 + tip | 2- | 3+ | ACAD 3 |
|---|---|---|---|---|---|---|---|---|---|---|
| ED | VA | A | A | A | A | A | A | Defer | R | R |
| ED | OOS / intl | A | A | Defer | A | A | A | Defer | R | R |
| EA | VA | A | A | A | A | A | A | Defer | R | R |
| EA | OOS / intl | A | A | Defer | Defer | A | A | Defer | R | R |
| RD | VA | A | A | Waitlist | A | A | A | Waitlist | R | R |
| RD | OOS / intl | A | A | Waitlist | Waitlist | A | A | Waitlist | R | R |

Echols (A&S) and Rodman (Engineering) outlooks come back with an Accept and are forced to "unlikely" otherwise; Nursing, Architecture and Kinesiology have none.

### Pool lines (what readers and the chair are told)
- EA, Virginian: about 23 admitted, 27 deferred, 50 denied of 100 (deferred share scaled from the round's, our estimate).
- EA, out-of-state or international: about 9 / 11 / 80.
- RD, Virginian: about 8 / 38 / 54; out-of-state or international: about 7 / 31 / 62 (all estimated: the RD-round pool is new RD applications plus the EA deferrals).
- ED: no line (no deferred/denied split). The selectivity line still gives the pool's ED rate (25% Virginians, 23% others).

## Honors outlooks
`undergradSchools[].honorsCollege` (a new general field, read through `honorsFor`): the Echols Scholars Program for the College, the Rodman Scholars Program for Engineering. The admission office picks both from the same application with nothing extra submitted, so the chair gives likely / possible / unlikely, and anything but an Accept forces "unlikely". The Echols class is ≈200 of ≈3,000 College first-years (≈6–7%, our arithmetic); Rodman is "the top 5 percent" of Engineering.

## General fields added for this school
- `residency.groups[g].rounds`: a group's own admit rate in a round, keyed by early round id, `"early"` or `"regular"`. When set, `outcomeShare` scales the round's split by group-rate-in-round ÷ round rate, and `selectivity` adds the round figure. A split scaled by residency is now always marked estimated. Berkeley's split was already marked estimated, so its text doesn't change.
- `undergradSchools[].honorsCollege` and `honorsFor(college, app)`: an honors program per school; report.ts reads honors only through it.
- Check: every prompt, reader focus, chair guide, chair shape, fact block, rendered file, pool line, selectivity line and validation result was snapshotted for all 22 other schools (2,064 cases: every round × school/program × four residencies × with/without essays) before and after. The outputs are byte-identical.

## Not tested
No evaluation has been run on UVA: no model call was made. Checked: typecheck; the snapshot; `buildReport` on canned replies; the form, rendered in headless Chrome from a production build with a temporary preview page (five states: ED/EA/RD, all five schools, Virginia, New Jersey and India; no hydration errors). The form was not clicked through, and the signed-in `/portal` page was not opened (the running dev server's server-side bundle didn't pick up the new file until rebuilt).

## Recheck first
1. CDS 2025–26 section C (C1 by residency, C2, C9, C21–22), then CDS 2026–27 for the Class of 2030 by residency and round.
2. The RD-by-residency estimates (8.3% / 6.8%) and the ED step for non-Virginians.
3. The Nursing prompt wording and word limit, inside the Common App.
4. Whether UVA extends test-optional past Fall 2027.
