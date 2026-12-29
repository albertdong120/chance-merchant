# MIT reader rating model — our reconstruction

**MIT has never published reader rating scales.** Unlike Harvard (SFFA trial exhibits), there is no official MIT reader card. The rubric in `lib/colleges/mit.ts` is ours and the report says so (`readerRubric.note`).

## What's public about how MIT reads
- Selection page: a senior officer reads each file first, holistically and in context; strong files go to more readers who summarize for committee; committees of staff and faculty; at least a dozen people discuss every admit. https://mitadmissions.org/apply/process/selection/
- McGann, "Selection begins" (2005): subcommittees of ~3, consensus admit/defer/deny, no formal vote. Ch'ng, "The Room(s) Where It Happens" (2019): multiple iterations; admits seen by nearly all officers.
- Schmill (MIT News, 2024): only applicants meeting "our extremely high threshold of academic readiness" are considered → threshold first, then match.

## Secondhand scale reports (not official)
- Tom Stagliano, MIT Educational Counselor (Quora / TIME 2015): a quantitative 1–10 ("able to do the work at MIT") and a qualitative 5–10 ("what the person offers to the MIT community"); "a 9,10 … will get in over a 10,9." https://time.com/3767996/how-mit-rates-applicants/
- 2003 mailing-list post: a "Numeric Index" (academic) and a "Personal Rating". Historical.
- Solomon Admissions (consultancy): three 1–5 scales. Unverified.

The consistent shape: **an academic axis that works as a threshold, and a personal/match axis that decides among the qualified.**

## Our scales (1 = strongest; plus-stronger modifiers)
| ID | Rating | Scale | Basis |
|---|---|---|---|
| ACAD | Academic readiness | 1–5 | threshold for the calculus/physics core; math section singled out (Schmill 2022) |
| INIT | Initiative & hands-on creativity | 1–5 | initiative, risk-taking, hands-on creativity, intensity; Maker/Research portfolios |
| MATCH | Match & character | 1–5 | "match… drives our selection process"; character the only CDS Very Important factor |
| SUP | Support | 1–4 | letters: math/science + humanities teacher recommended |
| OVR | Overall | 1–5 | holistic |

## Decision calibration
- Overall admit ≈4.6%; most qualified files are denied → OVR 3 = "highly qualified, like most of the pool".
- EA: ≈65% deferred, ≈23% rejected → Defer is the default for any ready, plausible file; Reject for not ready / clearly not competitive.
- Only ≈2–3% of deferred EA applicants are admitted in RA.
- Waitlist: 0–32 admitted per year from ~560–760 → Waitlist ≈ admit-worthy but no room.
- "No golden ticket" → no single achievement gives Accept.

Recalibrate against real MIT outcomes as they come in.
