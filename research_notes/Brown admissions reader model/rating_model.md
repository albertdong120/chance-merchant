# Brown: the rating model

Source keys are in stats_and_values.md §11 and application_requirements.md.

## What is public about how files are read

- "All decisions will be made collectively by the admission committee." Brown describes its review as "individualized and contextual" and names three things it evaluates: "academic profile, extracurricular pursuits and potential fit" [FAQ-PROC] [APPLY].
- Visual art and music supplements go to faculty in those departments; PLME files the College finds admissible go to the PLME Advisory Selection Board; Brown|RISD files admitted by both schools go to a joint committee in March.
- **No reader scale has surfaced.** Nothing we found in Brown's pages, the 2024 committee summary or the Herald gives rating names, scale sizes or cut-offs, and we found no litigation record with Brown reader cards. Consultant descriptions of Brown's ratings were not searched for systematically; any that exist would be unverified and are not used.
- So the rubric is a reconstruction, like MIT's, Yale's and Cornell's, and `readerRubric.note` says so on every report.

## Scales we chose

Yale's shape plus a fit rating, all 1–4 with Harvard-style signs (`plus-stronger`). No letters rating: letters can't be read, and the recommendations reader returns an effect instead.

| Rating | Why it exists |
|---|---|
| ACAD (Academic) | "The most important consideration in the admission process is your high school performance and preparedness." Rigor, rank, GPA and scores are all Very Important on the CDS. It is a bar: 93–97% of the class is in the top tenth. |
| EC (Extracurricular) | One of Brown's three named areas ("extracurricular pursuits"). Activities are Important and talent Very Important on the CDS. |
| PERS (Personal) | Character is Very Important; the growing-up, teaching and joy essays exist to show it; the Paxson quote lists the qualities. |
| FIT (Open Curriculum fit) | Brown's third named area ("potential fit", "potential to thrive within the unique offerings of Brown University") and the subject of its first essay. Self-direction, curiosity beyond requirements, collaboration. |
| OVR (Overall) | Ours; the decision follows it. |

Anchors:
- ACAD 2 = clears the bar: near the top of the class in the most demanding program available, SAT ≈1500+ / ACT 34+ (Brown's median is 1520 / 35). ACAD 3 = SAT ≈1420–1490 / ACT 31–33 or several B's. Scores are read in the context Brown describes: a score under the range that is at the top of the applicant's school is not a 3 by itself. The coursework should fit the intended concentration (calculus for STEM, laboratory sciences for a prospective Sc.B.), and a student is never marked down for what the school doesn't offer.
- FIT 1 needs evidence in the file of a student who has already shaped their own learning (independent projects, courses sought out beyond requirements, work across fields) and an Open Curriculum answer that could only be this student's. FIT 2 is the positive, ordinary case. Without essays FIT is rated from the activities and intended fields on the shared no-essay rule (typical of the pool, so usually a 2− or 3+ unless the activities show the pattern themselves). Demonstrated interest is Not Considered: visits and contact never enter FIT.
- EC and PERS follow Yale's anchors.

## Decision calibration

Targets: ≈5.4% admitted on decision day; RD ≈3.9–4.0%; ED 16.5–17.9% with ≈18% deferred and ≈62% denied; ≈120–300 admitted from a waitlist of unpublished size.

`decide` (and the `decisionGuide` text, which says the same):

| Overall | Regular Decision | Early Decision |
|---|---|---|
| 1 or 2+ | Accept | Accept |
| 2 | Accept with a profile 1 (ACAD, EC, PERS or FIT) or a hook, unless the application is generic; otherwise Waitlist | Accept with a profile 1, a hook, or something named that sets the file apart; otherwise Defer |
| 2− | Waitlist; Reject if generic | Defer if ACAD is 2 or better; otherwise Reject |
| 3+ or worse | Reject | Reject |

- The only difference between the rounds at the margin is the Overall 2 row: in ED "something that sets the file apart" is enough. That is the tie-breaker described in stats_and_values.md §2, smaller than the half step at Penn, Cornell, Northwestern, Duke, Vanderbilt and Hopkins, where Overall 2 is an Accept in ED outright.
- ED maps to Reject for anything at 3+ or worse and for 2− files below the academic bar, which reproduces "mostly denied".
- `outcomeShares`: RD admit 3.9%, waitlist taken as equal to it (offers unpublished, `estimated`); ED admit 16.5%, deferred 18% (`estimated`, because the split is the Class of 2029's).
- "Generic" (the `intent` answer) applies in RD only, as everywhere. Brown asks about itself in the Open Curriculum essay, so `noWhyUsEssay` is not set.

## Programs

Both are `programs` with `addOn`, attached to the single school entry (`college`): the student is read for the College, and the program is decided on top without ever lowering the College decision. That is Brown's rule in its own words for PLME ("no candidate… denied solely on the basis of the degree program") and for Brown|RISD ("to Brown only" is a possible outcome).

- **PLME.** The chair answers `program.admitted` from the Program fit reader. Calibration is in the program's `size` and `note` (≈4,700 applicants for ≈50 places; reviewed by the PLME Advisory Selection Board after the College finds the file admissible). An ED student admitted without PLME gets the caveat that they are bound to Brown and reconsidered for PLME in RD.
- **Brown|RISD.** Three general fields added for it (see `SpecialProgram` in lib/colleges/index.ts):
  - `portfolio`: the RISD portfolio, required, description only; `program.portfolioReady` gates the program outcome and nothing else;
  - `dependsOn`: RISD's own admission and the joint committee, shown as a caveat whenever the program outcome isn't a plain no;
  - `decidedInRegular`: in Early Decision the program outcome is always "not decided yet".
  A positive outcome therefore reads "Brown's side supports the Dual Degree", never "admitted to Brown|RISD".

## What to recheck first against real outcomes

1. The ED tie-breaker (is Overall 2 with a named case too generous, or should ED get nothing at all?).
2. ACAD's score bands once the CDS 2026–27 shows the second test-required class.
3. FIT without essays: whether 2− is the right ordinary value.
4. PLME: with no criteria published, the Program fit reading is the least supported part of the model.
