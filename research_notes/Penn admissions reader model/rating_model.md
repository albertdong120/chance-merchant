# Penn reader rating model

## What's real: Penn's own admissions-record fields
Penn's data-warehouse documentation for its student records system (SRS) defines the admissions table fields: https://provider.www.upenn.edu/computing/da/dw/student/srsadmission.e.html

The page is **undated**. It still refers to SAT Critical Reading and notes that ACT fields were empty before 2006, so it describes the system before the 2016 SAT redesign. The fields are:
| Field | Definition (verbatim, condensed) | Values |
|---|---|---|
| Academic_Rating_1 / _2 | "Academic rating assigned by the first [second] reader of the student's application. '1' is lowest; '9' is highest." | 1–9 |
| Non_Academic_Rating_1 / _2 | "The non-academic rating assigned by the first [second] reader… '1' is lowest; '9' is highest." | 1–9 |
| Reader_Action_1 / _2 | "The admissions action recommended by the first [second] reader" | Admit / Unclear / Reject |
| Academic_Index | "A score that summarizes the academic performance of applicants" | 1–9 |
| Class_Component | "An attribute that may be a contributing factor in the decision to admit" | Top Quarter, 60 percent, High Personal, Special Interest, Athlete, Socio/Economic, Alumni, Faculty/Staff |
| Alumni_Affiliation | type of alumnus the student is related to | Graduate/Professional, Undergraduate, Both |
| Division | "the admitting academic division" (the undergraduate school) | |

So, at least then, every file had **two readers**, each giving **two ratings on a 1–9 scale with 9 the best**, plus a recommendation. Admission was tracked **by school** (Division).

What isn't public:
- the meaning of each value;
- the Academic Index formula;
- how ratings combined into a decision;
- whether the system is unchanged today.

Penn's current description is consistent with it: "Our admissions committee meets in teams to discuss all parts of your application" (https://admissions.upenn.edu/how-to-apply/what-penn-looks-for), and the process is "committee-based, contextual, and holistic" (https://admissions.upenn.edu/supporting-your-student/counselors/about-the-application). Consultant descriptions of a "1–5 Penn rating" or a "primary/secondary regional reader" are generic Ivy material and **unverified**.

Older DP reporting describes officers reading in pairs ("teams of two… come to a consensus") under a past dean. We saw that only through a secondary summary, so it isn't encoded.

## Our rubric (`lib/colleges/penn.ts`)
- **Scales: Penn's own.** `ACAD` (Academic) and `NONACAD` (Non-Academic), 1–9, with `best: "high"` so 9 is strongest as on Penn's card. We use whole numbers only (`modifiers: "none"`): a 9-point scale doesn't need + and −, and Penn's field holds integers.
- **Not added:** an Overall rating, a Support rating or a program rating. They aren't on Penn's card. Letters and essays fold into NONACAD, which is also where CDS puts them (essay, recommendations and character are all Very Important).
  - The program outcome is a separate yes/no decision from the chair (see below).
- **Academic Index:** not modelled; its formula isn't public. Test scores reach the chair as deterministic facts (SAT-equivalent vs. middle 50%).
- **Anchors: ours.** `note` says so on the report. The calibration points:
  - ACAD 8 = top grades in the most rigorous program plus SAT ≈1500+ / ACT 34+, typical of admits. 63% of the Class of 2030's SATs were 1500+.
  - ACAD 7 clears the bar (≈1450–1490). ACAD 9 is rare (≈1%).
  - Course fit with the chosen school uses Penn's own lists (calculus and physics for Engineering, calculus for Wharton, chemistry and biology for Nursing). Missing them when offered costs ≈1 point.
  - NONACAD 8 = an admit-level case: impact beyond school, contribution to others ("service to society"), a precise why-this-school.
  - NONACAD 7 = competitive but like many denied applicants. NONACAD 9 is singular.
  - Penn says well-rounded and "pointy" students contribute equally, so no anchor requires a spike.
  - Without essays, NONACAD is capped at 7.

## Decision mapping (`decisionGuide`)
The guide mirrors the real reader action: **Admit → Accept, Unclear → Waitlist (RD) / Defer (ED), Reject → Reject**.

| | Regular Decision (≈3.7%) | Early Decision (≈13%, binding) |
|---|---|---|
| NONACAD 9 + ACAD 7+ | Accept | Accept |
| NONACAD 8 + ACAD 8+ | Accept | Accept |
| NONACAD 8 + ACAD 7, or NONACAD 7 + ACAD 8+ | Accept only with a strong hook or standout fit; otherwise Waitlist | **Accept** (the ED half-step) |
| NONACAD 7 + ACAD 7 | Waitlist only if something specific stands out; else Reject | Defer |
| 6 or lower on either | Reject | Reject |

Checks against the numbers:
- **Scarcity.** Accept needs at least one 8+ and the other at 8+, or a 9. Most files in a ≈60–70k pool should land at 7 or lower on NONACAD.
- **The ED half-step** reproduces a meaningfully higher unhooked ED rate (≈2× RD per the secondary estimate) without lifting weak files.
- **ED rejects most.** Only the 7/7 band defers, matching the last published ≈26% deferred / ≈74% denied split among ED non-admits (dated).
- **Waitlist:** Penn offers ≈3,250 spots, about as many as it admits, so Waitlist isn't rare in RD. But only 60 were admitted (≈2%), so the RD text says Waitlist means admit-worthy with no room.

## Program outcome (coordinated dual-degree and specialized programs)
- A dedicated **Program fit** specialist (`program` agent) reads the program essays against `programs[].note`.
- The chair returns `program.admitted` (true / false / null) with the decision. `buildReport` enforces Penn's rules:
  - Program denied, alternate reviewed in the same round → the decision is the single-degree decision for the alternate. Applying to a program "does not diminish your chances" (M&T FAQ).
  - Program denied, alternate held for RD (ED only) → **Defer**, because Penn defers the alternate's review to RD.
  - Program denied and no alternate → **Reject**.
  - A deferred or waitlisted file has no program offer yet (`admitted: null`).
- The report shows "Admitted to M&T" or "Not admitted to M&T · admitted to the Wharton School (single degree)" under the decision.

## What would improve this
- Real Penn reader files (from FOIA, litigation or applicants' FERPA requests), to calibrate the 1–9 anchors as Stanford's were.
- Current per-school or per-program admit rates.
- Panel stability runs on Penn files (see the CLAUDE.md roadmap).
