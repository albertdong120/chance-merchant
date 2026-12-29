# Rice University: how files are read, and the model we built (Oct 2026)

## What is public

- **Committee-Based Evaluation (CBE), since 2017.** "each application is evaluated by pairs of admission officers who are assessing the strength of the student's file, articulation and alignment to their academic areas of interests, and knowledge of the Rice undergraduate experience. In the CBE process one admission officer will focus on the academic components of an application, such as transcripts, school profiles and letters of recommendation. This officer is typically the territory manager… a second admission officer will focus on the personal components of an application, such as activities, honors and awards, essays and any additional elements of the application." https://admission.rice.edu/apply/application-philosophy
- "We are careful not to emphasize any single academic metric, such as class rank, grade point average or test scores."
- "The application has many areas of evaluation, and we are careful not to weigh any one section over the rest in our contextual review." https://admission.rice.edu/apply/class-profile
- CDS C7: nine factors "Very Important" (rigor, rank, GPA, scores, essay, recommendations, activities, talent, character); interest, interview, first generation, legacy, geography, work and volunteering "Considered".

## Reader scales

**None has surfaced.** No rating names, scales or reader card for Rice were found in Rice's pages, the Thresher, litigation or federal records. Consultant descriptions of a Rice "rubric" cite no source and are not used.

So the rubric is **our reconstruction**, and `readerRubric.note` says so on the report.

## The scales we chose

Four ratings, 1–4 (1 strongest), `plus-stronger` signs, the shape used for Vanderbilt:

| Rating | Why it exists | Source |
|---|---|---|
| ACAD (Academic) | the first officer's read: transcripts, school profile, rigor, rank, GPA, scores if sent | CBE description; C7 |
| PERS (Personal) | the second officer's read: activities, honors, essays, character | CBE description; C7 |
| FIT (Fit with Rice and the school of study) | the two things Rice says both officers assess besides the file's strength: "articulation and alignment to their academic areas of interests" and "knowledge of the Rice undergraduate experience" | CBE description; FAQ ("assessed on their preparedness and alignment to the majors they selected") |
| OVR (Overall) | ours; the decision follows it | – |

No letters rating (letters can't be read here). No test rating: scores are read inside ACAD and a missing one never lowers it.

ACAD anchors use the CDS ranges: 2 = SAT ≈1510+ / ACT 34+ if sent (the 25th percentile of submitters) with top-tenth standing (90% of ranked enrollees). For natural sciences and engineering, Rice's stated minimum (precalculus or trigonometry, chemistry and physics) is a floor.

Without essays, PERS and FIT are rated from the activities on the shared no-essay assumption (`noEssaysAssumption`): never a weakness, never a credit, and nothing is capped.

## Decision calibration

Targets (Class of 2029, CDS; see stats_and_values.md): RD ≈7.2% admitted and ≈10.3% waitlisted; ED I 13.2%; ED II 6%; no deferred/denied split.

The rule (`decide` in `lib/colleges/rice.ts`; the `decisionGuide` says the same in words):

- ACAD 3+ or worse without a hook or need → Reject, every round.
- **Regular Decision:** OVR 1 or 2+ → Accept. OVR 2 → Accept with a 1 in ACAD, PERS or FIT, or a hook or need; otherwise Waitlist. OVR 2− → Waitlist if FIT is 2 or better, otherwise Reject. OVR 3+ or worse → Reject. A generic application makes OVR 2 a Waitlist and OVR 2− a Reject.
- **Early Decision I:** OVR 1, 2+ → Accept. OVR 2 → Accept if FIT is 2 or better (the 1 isn't needed; that is the whole ED I plus); otherwise Defer. OVR 2− → Defer if FIT is 2 or better, otherwise Reject. Below → Reject.
- **Early Decision II:** the Regular Decision rule with Defer in place of Waitlist (no plus).
- Shepherd: no audition-level preparation in the description → Reject. Architecture: a portfolio description that doesn't show creative work caps the decision at the middle outcome (the shared gate in `buildReport`).

Why this shape:
- The RD rule is Northwestern's (RD 5.8%), which is the closest pool; Rice's RD rate is a little higher and its waitlist a little larger than its admitted group, which the wide OVR 2 → Waitlist band reproduces.
- The ED I plus is deliberately smaller than Vanderbilt's or Northwestern's (where every OVR 2 is an ED Accept): Rice's ED I rate is 1.8× RD, theirs 3.5–4×, and Rice itself answers "Not necessarily".
- With no deferral data, Defer vs Reject below OVR 2 is our choice (competitive and well-matched files are deferred, the rest denied), stated as ours in the round text.

## Not verified against the models

No evaluation has been run on the Rice config (each costs ≈45¢). First checks to make: a strong unhooked file in RD (expect Waitlist or Accept, more often Accept than at the ≈4% schools), the same file in ED I and ED II, a weak file (Reject), a Shepherd file with and without serious training, and a file with only a Box description (no rating should mention it).
