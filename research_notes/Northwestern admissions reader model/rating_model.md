# Northwestern: rating model

Researched Oct 9, 2026. Figures and URLs are in `stats_and_values.md`; this file explains the choices in `lib/colleges/northwestern.ts`.

## What's public about how files are read
- "Each application is reviewed carefully by several members of our admission committee" — https://admissions.northwestern.edu/faqs/admission-decisions/. Nothing more is published about the number of reads, committee or voting.
- The six schools use "the same admission review criteria" and are "all equally competitive" — https://admissions.northwestern.edu/apply/advice/academic-path.html
- Bienen applicants are also heard by the music faculty (audition or portfolio). How the two reviews combine isn't published.
- **Reader scales: none have surfaced.** No litigation exhibit, reading procedure or student-paper report gives Northwestern's rating categories. Consultant descriptions of a Northwestern "rating system" are **unverified** and not used.

## The scales we chose (a reconstruction; `readerRubric.note` says so)
Cornell's reconstructed shape (itself Yale's plus FIT), 1 = strongest, 1–4, `plus-stronger`:

| Rating | Why it's there |
|---|---|
| ACAD | C7: rigor, **class rank** and **GPA** are all Very Important; test scores only Considered, and optional in 2026–27. |
| EC | C7: extracurriculars and talent Very Important. "Standouts in their high school and community settings." |
| PERS | C7: character Very Important. "Character and demonstrated potential for impact." |
| FIT | Northwestern's own language: "sum of merits and **vision for college**"; "fit is a story you tell us about how you see yourself thriving on campus"; the one required essay asks how the student sees themself "engaging in Northwestern's community". It also covers fit with the chosen school. |
| SUP (secondary) | C7: recommendations Very Important; only two letters are required (counselor + one core teacher). |
| OVR | The overall recommendation; the decision follows it. |

Anchors:
- **ACAD 2** = near the top of the class in a demanding program, and SAT ≈1520+ / ACT 34+ *if sent* (the CDS 25th percentiles of submitters). A file without scores is rated on the transcript alone, with no penalty ("Applying without an SAT or ACT score will not impact our review").
- **ACAD 3** = some B's in core subjects, noticeably less than the most demanding program, or submitted scores around 1450–1510 / 32–33.
- For **McCormick**, missing calculus, chemistry or physics that the high school offered costs about half a step (McCormick's stated preparation). For **Bienen**, the audition is separate from ACAD.
- PERS and FIT: "Without essays, rate from activities on the no-essay assumption (typical essays, neutral), with no cap." A missing personal statement is never a gap (it's optional at Northwestern).
- The 1 anchors are described as rare; no shares of applicants are quoted because Northwestern publishes none.

## Decision calibration
Targets (Fall 2025 CDS): overall 7.5%, ED 20.4%, RD ≈5.8% (derived); ED rejects most non-admits; 55–167 waitlist admits a year.

| | Cornell (RD 7.6%) | **Northwestern (RD ≈5.8%)** |
|---|---|---|
| RD, Overall 2 | Accept when FIT ≤ 2 | Accept only with FIT 1 or something distinctive (a 1 elsewhere, a hook); otherwise Waitlist |
| RD, Overall 2- | Waitlist if FIT ≤ 2 | Waitlist if FIT ≤ 2, otherwise Reject |
| ED, Overall 2 | Accept | Accept |
| ED, Overall 2- | Defer, or Accept with FIT 1 | Accept with FIT 1; Defer only if competitive and still undecided; otherwise Reject |

Penn (RD ≈3.7%) is stricter still but uses a different card (two 1–9 ratings), so it isn't in the table.

- **RD:** Overall 1 or 2+ → Accept. Overall 2 → Accept only with FIT 1 or a distinctive strength. This is stricter than Cornell because Northwestern's RD rate is lower and its RD pool overlaps the most selective schools' (RD yield ≈34%).
- **ED (about half a step):** Overall 2 → Accept. Overall 2- → Accept with FIT 1; otherwise Reject, with Defer kept for files that are competitive and would be settled by senior grades or the full pool. Northwestern "admitted or denied far more students than we deferred".
- **Waitlist:** for admit-worthy files that lost out on room (55–167 admitted a year), never a soft reject.
- **Schools:** one guide for all six, since Northwestern says they are equally competitive. Bienen adds a gate: no Accept unless the description of the prescreening/audition (or composition portfolio) shows preparation for a conservatory-level program; with it, the guide applies unchanged. The reader states that the audition itself can't be heard.

## What we deliberately did not encode
- Per-school admit rates or "easier schools" (Northwestern says there are none; nothing is published).
- A legacy boost in ED, a STEM/humanities tip, or a gender-by-field tip (no evidence).
- Demonstrated interest beyond ED and the essays (we collect no visit data; the mechanism is unverified).
- ISP, MMSS, HPME, NUPSP and the Bienen dual degrees (see application_requirements.md).

## To check with real outcomes
- Whether Overall 2 in RD should be Accept more often (if strong unhooked files that were admitted are coming back as Waitlist).
- Whether the ED half-step is the right size for unhooked files.
- The Bienen gate, which rests on a description only.
