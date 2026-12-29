# Penn State reader rating model

Sources for every quote and figure are in stats_and_values.md and application_requirements.md.

## What's public about how Penn State reads files
- **Nothing about scales.** No reader card, rating sheet or reading procedure has been published or surfaced. Any "Penn State index" or GPA cut-off on a consultant site is **unverified** and wasn't used.
- **What Penn State says:** "The most important piece of our review is your academic record" (courses, grades and levels for years 9–11); no minimum GPA or score; "Additional factors may include an audition, a portfolio review, the personal statement, and the activities list"; admission is to a campus, not a program.
- **CDS C7** is the starkest of any school we model: academic GPA is the only Very Important factor, rigor is Important, test scores, talent and residence are Considered, and **everything else is Not Considered**, including the essay, recommendations, activities, character, first generation and legacy.
- **"Approximately two-thirds"** of the decision is the GPA according to Penn State campus pages (seen as search excerpts only; see stats_and_values.md).
- **Process facts:** over 100,000 applications to University Park; Early Action answers by December 24; no interviews; no letters. Nothing on the number of reads per file or on committees. A volume like this with a self-reported academic record points to a largely record-driven review, which is our inference.

## Rubric or overall X.XX/10?
A reconstructed rubric, for the reasons that applied to Pitt: the overall scale's anchors were written for ≈4% schools; Penn State issues outcomes a number can't express (summer session, alternate campus); and the inputs exist (a factor order and an enrolled GPA distribution). `readerRubric.note` tells the student the scales are ours.

| Rating | Why it exists | Anchor logic |
|---|---|---|
| ACAD 1–5 | GPA Very Important, rigor Important, and Penn State's own "most important piece" | Anchored to the **enrolled** University Park GPA distribution (C11: 46% at 3.75+, 29% at 3.50–3.74, 16% at 3.25–3.49, 8% below; average 3.67). 2 = a typical admit; 3 = the lower edge; 4 = below University Park but college-ready, the range the other campuses admit. No score is never a penalty. |
| PERS 1–4, `secondary` | Activities, character, work and the essay are Not Considered in the general decision, but Penn State says the statement and activities "may" be additional factors | It describes the file and is shown collapsed. `decide` never reads it; the chair may let it move OVR by one ± step for a file exactly on the edge. No cap without essays. |
| OVR 1–5 | Drives the decision | Follows ACAD, moved by at most one ± step. |

No fit rating (no "why Penn State" question, interest Not Considered) and no letters rating (none are read).

**The GPA bands are ours and the least certain part.** They come from enrolled students, not admitted ones (yield is 15.5%, so the admitted group is probably stronger), and the CDS doesn't say whether the GPAs are weighted. Penn State's admitted middle 50% is published as a chart we could not read. Replace the bands with it first.

Scales are `plus-stronger`, as in our other reconstructions.

## Decision calibration

### Targets (University Park)
- **≈55% admitted** (55.3% Fall 2025, 60.6% Fall 2024, 54.2% Fall 2023), summer-session offers included.
- **Waitlist:** small, about 2% of applicants offered a place (2,109 in 2025, 46 admitted; 1,818 in 2024, 654 admitted).
- **Alternate campus and summer session:** real, common by Penn State's own description, and uncounted.
- **Early Action:** 70.3% admitted against 42.8% of everyone else in Fall 2023; no deferred/denied split.
- **By college:** nothing published.

### Decisions
Early Action: Accept / Summer session / Defer / Alternate campus / Reject. Rolling review: Accept / Summer session / Waitlist / Alternate campus / Reject. These are the outcomes Penn State lists for each round.

### Mapping (`decide`, and `decisionGuide` in the same words)
| OVR | Early Action | Rolling review |
|---|---|---|
| 1, 2, 3+ | Accept | Accept |
| 3 | Accept (Nursing: only with ACAD 2 or better, else as the rolling column with Defer) | Accept with ACAD 2 or better; otherwise Summer session if asked for, else Waitlist |
| 3− | Summer session if asked for, else Defer | Summer session if asked for, else Alternate campus |
| 4 | Alternate campus | Alternate campus |
| 5 | Reject | Reject |

If no alternate campus was named (validation requires one), Alternate campus becomes Reject.

Checks and choices:
- **Share admitted.** OVR 3+ or better has to cover a little over half the pool. A typical applicant is admitted, which is why `poolTier: "broad"` is needed.
- **The solid file.** 3.7 unweighted, some honors/AP courses, a job, no score, no essay, Liberal Arts → ACAD 2, OVR 2 to 3+ → Accept in either round. Intended.
- **Summer session** sits between Accept and the other outcomes because Penn State calls it "slightly less competitive than fall admission". It is offered only to a student who said yes; the size of "slightly" is ours (one row).
- **Alternate campus vs Reject.** Alternate campus = admissible to Penn State, not competitive for University Park; Reject = the record doesn't show readiness. With no counts, the boundary (OVR 4 vs 5) is our judgement, as it is at Pitt.
- **Waitlist** is used for one cell only, matching its small size.
- **Defer** is used for one cell (and Nursing's borderline). No split is published, so this reproduces nothing; it follows Penn State's description of a deferral as a file not yet decided.

### The Early Action edge
Evidence: Penn State's statement (more flexibility early, more competitive later, "particularly at the University Park campus") and one year of counts. Against: the early pool is probably stronger, and the counts stopped after Fall 2023. Encoded as **one cell**: OVR 3 without ACAD 2 is an Accept in Early Action and Summer session / Waitlist later. It never moves a file below University Park's range. The size is ours; it is the second thing to recheck.

### By college
One calibration, by Penn State's statement that it reviews for the campus. Two differences, both from its own words:
- the five colleges with the higher mathematics requirement get a closer mathematics read inside ACAD (text only);
- **Nursing** (enrollment-limited, direct admission) gets no Early Action edge at OVR 3. Architecture is named alongside it but is a major, not a college, and `decide` sees only the college: noted in the college's text, not coded.

Majors with a prescreen, an audition or creative work are required `portfolios`: one that doesn't read as ready from its description holds an Accept at Defer / Waitlist.

### Residency, hooks
No tip for residency (3–5 points, uncontrolled, and international applicants highest), legacy (Not Considered), first generation (Not Considered) or field. A recruited athlete is a plus only in the prose (`hookPolicy`), labelled our reading; the broad-tier chair returns no `tip`, so `decide` can't act on it.

## Schreyer Honors College outlook
- **likely:** a record at the very top of the pool in the most demanding program available, with real leadership or recognition outside class.
- **possible:** near that.
- **unlikely:** otherwise, and always when the decision is Defer, Waitlist or Reject (enforced in `buildReport`). Summer session and Alternate campus keep the outlook: Schreyer needs "an offer of admission from Penn State", and first-year Scholars can start at any campus (the second is from a campus page, secondary).
- Test scores never move it. The Schreyer essays and letters aren't collected, so the outlook is a judgement on half of what Schreyer reads, and the chair is told to say so.
- About 300 of ≈9,100 first-years; the applicant count is unverified.

## General changes this school needed (all optional, no school id)
| Field | What it does | Used by |
|---|---|---|
| `readerRubric.alternativeOffers` | names the decisions that are offers of admission other than the one applied for; `ask` (a yes/no or a pick list on the form, saved in `application.offers`) and `honors` | Penn State (two offers), Pitt (its Regional campus, tagged, nothing asked) |
| `holdDecision` | the round's "not yet" outcome: the first decision after the best that isn't an alternative offer. It replaces "the second decision" where the code caps a decision (a required portfolio not ready) or resolves a program | every school; equal to the second decision everywhere else |
| `DecideCtx.open(decision)` | whether an offer can be made to this student | Penn State |
| `programs[].testing`, `programs[].noEarly` | a program's own SAT/ACT rule and its exclusion from the early round | the B.S./M.D. program |
| the chair's `portfolioReady` at a broad school | a broad-tier chair returned no pool answers, so a required audition had no gate | Penn State's music, theatre and graphic design majors |

Every existing school's prompts, rendered files, facts, validation and decisions were snapshotted before and after (4,692 sections, 25.6 MB): byte-identical, Pitt included.

## Not modelled, and why
- **Entrance to major** (Smeal, Engineering, Science, IST, Advertising/PR): after admission, on college grades.
- **Timing inside the rolling review:** no numbers.
- **An offer in another major** at University Park: Penn State mentions flexibility in "campus (and perhaps major) choices" but describes no such decision.
- **Nursing at the alternate campus:** only some campuses offer it; the report says so in a caveat instead of modelling campus by major.
- **Millennium Scholars, merit scholarships, World Campus, the spring term.**
- **Applying with another campus as first choice:** this config is University Park.

## To check when real outcomes or better data come in
1. The admitted middle 50% chart → the ACAD bands.
2. The Early Action cell.
3. Where Summer session, Alternate campus and Reject begin.
4. Whether Nursing (and Architecture) need more than one cell.
5. The Schreyer outlook against real decisions.
6. The majors lists against what University Park offers.

**Untested against the models:** typecheck, the snapshot, the rendered form and `buildReport` on canned chair replies were checked. No evaluation has been run on Penn State.
