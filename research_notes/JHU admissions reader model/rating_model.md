# Johns Hopkins: how files are rated, and how we model it

Source keys are the ones listed at the top of `stats_and_values.md`.

## 1. What is public

- **Three things considered.** "When reviewing applications, we look for academic character, impact and initiative, and overall match across your application materials" [FAQ]. Each comes with where Hopkins finds it [WWLF]:
  - Academic Character: "transcripts, activities list, recommendations, and test scores";
  - Impact & Initiative: "activities list, recommendations, and essays";
  - Overall Match: "supplemental essay, personal statement, and overall application".
- **Holistic and contextual.** "We consider many different aspects of your experience, academic achievement, involvements, and personal qualities when deciding if you're a match for Hopkins" [WWLF]; "we take your personal context—as well as your school's—into account" [PREP].
- **Who reads.** Applicants have a "regional admissions counselor… a member of our admissions committee who is familiar with your high school's general region" (first-generation students page, https://apply.jhu.edu/first-generation-students/). Decisions are described as the admissions committee's.
- **CDS C7** [CDS25]: rigor, rank, GPA, test scores, essay and recommendations Very Important; activities, talent, character, volunteer work and work experience Important.
- **Biomedical Engineering** gets its own decision, "based on evaluation of credentials and space available", communicated in a separate letter from the Whiting School [BME].

## 2. What is not public

- Any rating scale, its size, direction, labels or anchors. Nothing has surfaced in litigation, an agency review or reporting (searched Oct 2026).
- Whether the three named qualities are scored at all, or are only a way of describing the review to applicants.
- The number of reads, committee size or how decisions are taken.
- Who decides BME (the admissions committee, the department or both) and on what criteria.
- The deferred/denied split in ED I.

Consultant pages describe Hopkins "scores" and cut-offs. None cites a source; **unverified**, not used.

## 3. What we built, and why

A **reconstruction**, flagged on the report through `readerRubric.note`. Five ratings, 1–4, 1 strongest, `plus-stronger` modifiers (the shape used for Yale, Cornell, Northwestern and Vanderbilt):

| Rating | Basis |
|---|---|
| **ACAD** Academic character | Hopkins' name and definition. Record plus engagement beyond the classroom |
| **IMPACT** Impact & initiative | Hopkins' name and definition |
| **MATCH** Overall match | Hopkins' name and definition; the supplemental essay and personal statement |
| **SUP** Support | Ours. Recommendations are Very Important on the CDS and Hopkins names them as evidence for two of its three qualities, but we never see the letters, so they get their own inferred rating instead of being folded in |
| **OVR** Overall | Ours. The decision follows it |

Only the three names and their definitions are Hopkins'. That they are 1–4 scales, every anchor, SUP, OVR and the decision mapping are ours.

### Anchors (ours), with the reasoning

- **ACAD.** Hopkins defines it as more than the record: how a student "engage[s] with your interests beyond the classroom". So a perfect record with nothing beyond it is a 2 at best. Score bands follow the enrolled class [CDS25]: SAT 1530/1550/1565 and ACT 35 flat, the highest floor of our schools, so 2 ≈ SAT 1530+ / ACT 35 and 3 ≈ SAT 1450–1520 / ACT 32–34. These come from a test-optional year in which 57% sent an SAT, so they overstate the class; recheck against the first test-required class. Essentially every ranked student is in the top tenth and 66% have a 4.0 unweighted [CDS25], so ACAD 2 means nearly all A's in the most demanding program.
  - Research: explicitly "not required" [PREP]. It can be the evidence for engagement beyond class, and its absence is not a weakness.
  - Engineering: Hopkins states no prerequisite, so there is no course gate. Fit of coursework to the intended field costs nothing unless the mismatch is plain.
- **IMPACT.** "Quality over quantity", "no preference for what type", "the difference you're making" [PREP]. Family responsibilities and paid work count in full.
- **MATCH.** Hopkins asks no "why Hopkins" essay and doesn't track interest, so the anchor forbids marking a file down for not naming Hopkins programs. It reads the supplemental essay the way [ESSAY] describes. Without essays: the shared no-essay assumption (typical essays, neutral), no cap.
- **SUP.** Inferred from who writes and what they've seen.

### Decision calibration

Targets (`stats_and_values.md` §1–2, §9): ≈5% on decision day (≈6% after the waitlist), RD ≈4.2%, ED ≈10.5%, about three-fifths of the class from ED, waitlist 30–107 admits a year.

- **RD**: OVR 1 or 2+ → Accept. OVR 2 → Accept only with a 1 in ACAD, IMPACT or MATCH, or a hook; otherwise Waitlist. OVR 2− → Waitlist if ACAD ≤ 2, else Reject. OVR 3+ or worse → Reject. This is Northwestern's RD rule tightened slightly (Northwestern's RD is 5.8%) and close to Vanderbilt's.
- **ED** (+ about half a step): OVR 1, 2+ or 2 → Accept. OVR 2− → ED I: Defer if the full pool or senior grades would settle it, else Reject; ED II: Waitlist only if admit-worthy but for room, else Reject (ED II has no deferral). OVR 3+ or worse → Reject.
- **ACAD 3 or worse** without context or a hook → Reject in every round. With scores this high across the class, the academic bar is a gate.
- **No default between Defer and Reject in ED I**: the split isn't published, and Hopkins describes deferral as something it does "in some cases". The text tells the chair to defer competitive, undecided files and reject uncompetitive ones.
- **BME**: `program.admitted` is true only for a standout fit with the major; the university decision is made on its own and never lowered by naming BME (Hopkins: students "can be admitted to Hopkins without being admitted to the BME major"). With no rate published, we can't check how often our BME verdict should be yes.

### The half-step for ED
From 10.5% vs 4.2%, the share of the class filled early, the 45% yield and Hopkins' own encouragement to apply early. It is an estimate: no hook breakdown of early admits exists, and Hopkins states no size. Never applied to ACAD.

## 4. To recheck

- Whether real reader cards or scales ever surface (litigation, an alumni reader's account, the News-Letter).
- ACAD score bands after the first test-required class is reported.
- The RD mapping against real outcomes once we have consented results: Hopkins' RD yield is so low that it admits deeper into the pool than a 4.2% rate suggests at schools with high yield; if strong unhooked RD files come out as Waitlist too often, loosen OVR 2 → Accept before touching the chair prompt.
- Whether ED I really denies more than it defers.
- BME: any number at all.
