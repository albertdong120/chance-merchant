# Northeastern: rating model

Oct 18, 2026. Numbers and sources: stats_and_values.md; the application: application_requirements.md.

## 1. What's public about how files are read
- "a multitiered file review process by our staff" (counselor resources). No reader card, rating scale or committee procedure has been published, in litigation or otherwise. Nothing turned up in The Huntington News either.
- Every applicant is considered for every first-year program ("all applicants are considered for every available avenue of admission"), and the program ranking is "taken into account by the admissions committee". Which program a student gets is therefore part of the decision, not a separate selection.
- N.U.in selection traits: "academic independence and an adventurous spirit"; admission to it "reflects a student's strong character and potential" (N.U.in FAQ).
- CDS C7 (2024–25): rigor, GPA, test scores and recommendations Very Important; activities, talent, character, volunteer work and work Important; rank, the essay, first generation, geography and interest Considered.
- No supplement, no interview, test-optional, about half the class from binding ED.

## 2. Rubric or overall X.XX/10?
**Reconstructed rubric**, `readerRubric.note` set (MIT/Yale/UVA pattern): ACAD / EC / PERS / OVR, 1–4, `plus-stronger`.
- Why EC is its own rating: activities, talent, volunteer work and work are four "Important" lines, and experiential learning is Northeastern's identity. The activities list is the main non-academic evidence in a file with no supplement.
- PERS covers character ("Important"), what the likely letters corroborate ("Very Important", no rating; the recommendations reader's effect applies) and the one essay ("Considered"), with the N.U.in traits as Northeastern's own words for what it looks for.
- **No FIT rating** and no `fromEssays`: Northeastern asks no "why Northeastern" question and nothing else to rest a fit rating on (UVA's shape). `noWhyUsEssay` keeps the fit reader from marking a file down for not explaining why Northeastern. The fit reader's `intent` stays "unknown" in practice, and the decide rule doesn't read it.
- `weighting` (Pitt's/Berkeley's field) replaces the elite default (activities, essays and fit heaviest; GPA and tests lightest), because the CDS puts the record and the letters first and the essay only at Considered. The text says the record is first a bar (86.8% of enrolled students reported a 4.0), so activities still separate files, without contradicting the CDS. `academicsRead: "primary"` is NOT set: with near-universal 4.0s the record doesn't rank this pool the way it does Berkeley's.

## 3. Decision calibration

### Targets
| | Figure | Source |
|---|---|---|
| Boston fall, overall | ≈5.6% (Class of 2029); 5.2% (2028) | HN; CDS |
| ED I + II | 43% (1,492 / 3,466, Fall 2024) | CDS C21 |
| Everyone else (EA + RD) | ≈3.8% | CDS, by subtraction |
| Programs outside Boston | enroll ≈1.1× Boston (3,170 vs 2,820, Fall 2026); offers ≈5–9% of applicants (our estimate) | NGN |
| Waitlist, defer/deny splits | unpublished | |

### Decisions
- ED I, ED II, EA: Accept / Oakland campus / New York City Scholars / London Scholars / N.U.in / Defer / Reject.
- RD: Accept / the four programs / Waitlist / Reject.
- **Accept = Boston in the fall**, the offer the admit rate counts. The four programs are `alternativeOffers`, listed between Accept and the round's "not yet" outcome. `holdDecision` therefore gives Defer/Waitlist, and every place that took `decisions[1]` as that outcome now uses `holdDecision`, with byte-identical output for every other school.

### Which program: the ranking (`offerRanking`, new and general)
Northeastern asks for a ranked top three of its five first-year programs, or "open to all opportunities". The ranking never closes an offer, unlike Penn State's `ask`. The decide rule gets two values:
- `c.first`: the student's first choice. Boston (Accept) when ranked first, when "open to any" was picked, or when nothing was ranked; otherwise the ranked-first program.
- `c.alt`: the offer for a file one level below a Boston admit. The highest-ranked program other than Boston, else the fallback.
- **Fallback = N.U.in** (our choice): the largest program by enrollment (Fall 2026: N.U.in 1,130, Oakland 920, London Scholars 790, NYC Scholars 330). Northeastern doesn't say how it places a student who is open to any program.
- An Accept-level file whose first choice is London Scholars is admitted to London Scholars. Northeastern's own statement "Early Decision applicants will be bound to enrolling if admitted to their top-choice enrollment program" shows students do get their top-choice programs; the rest is our reading.

### Mapping (`decide`, and `decisionGuide` in the same words)
- ACAD 3+ or worse without a hook or need → Reject (every round).
- Overall 1 or 2+ → `c.first`.
- **ED I / ED II** (binding; about one step more lenient):
  - Overall 2 → `c.first`;
  - Overall 2- → `c.first` with a named `caseFor`, else `c.alt`;
  - Overall 3+ → Defer;
  - worse → Reject.
- **EA and RD** (same standard):
  - Overall 2 → `c.first` with a tip or a profile 1 (EC or PERS), else `c.alt`;
  - Overall 2- → `c.alt` with a named case or a tip, else Defer (EA) / Waitlist (RD);
  - Overall 3+ or worse → Reject.

Why these sizes (ours):
- **The ED step.** 43% vs ≈3.8% is the largest ED/RD gap we model; Vanderbilt is 11.9% vs 2.8% and gets half a step. Part of the gap is the pool, the athletes, and the fact that ED applicants are Northeastern's first-choice students. A full step at the margin (Overall 2 is an admit, 2- an admit with a case) still keeps ED below "everyone who applies". The rule never touches ACAD.
- **EA gets no boost:** it's non-binding, no count is published, and Northeastern says ED had the highest rate "than any other round".
- **The alternative level.** Overall 2 without the extra, and 2- with a case, land in a program. With program offers about as numerous as Boston admits, the band just below Accept is where they belong.
- **Defer vs Reject in ED** is our rule: no split is published.
- **Waitlist:** no counts at all, so it is described as "an admit-worthy file that lost out on room" and used only at 2- without a case.

### By college
ONE calibration. Nothing is published by college. Only one course rule exists (Engineering: physics, chemistry and precalculus, "must have taken"), and it sits in ACAD: missing one the school offered → ACAD 3 at best → Reject without a hook.

### Honors outlook (John Martinson Honors Program)
`honorsCollege`, Boston admits only: no alternative offer sets `honors`, so `buildReport` forces "unlikely" unless the decision is Accept. The caveat and the chair's line say "admitted to Northeastern University Boston" (`mainAdmission`, general). N.U.in students reach Boston in January; whether they can be selected is an open question.

### Pool line
`outcomeShares.regular` and Early Action's own entry both use the pooled EA + RD rate (≈3.8% admitted, waitlist/defer taken as equal, `estimated`). ED has no split → no line. For a default-tier school with alternative offers, `poolLine` adds that "admitted" means the main admission and that the other offers come on top, uncounted ("some of the applicants counted as denied receive one of them").

## 4. General changes this school needed (all optional, no school id)
- `ReaderRubric.offerRanking` (`OfferRanking` in index.ts): a ranked question across several offers.
  - Helpers: `offerRanks`, `firstChoice`, `bestAlternative`, `mainAdmission`.
  - `DecideCtx.first` / `DecideCtx.alt`, which default to A / M.
  - `binding`: the caveat when an ED offer is a lower choice.
  - The form: three ranked selects plus "open to any".
  - The rendered file line, and the chair's paragraph (`rankingGuide` in report.ts).
- `holdDecision` in `poolLine`, `eliteStandard` and `programGuide`, and the uncounted-offers clause in `poolLine`.
- Decision styles in portal.css and share-view.ts for the four program decisions.
- Checked: every other school's reader guides, facts, rendered files, pool lines, standing limits, missing-field lists, chair guides and chair shapes are byte-identical (7,572 snapshot sections). Their decisions, caveats and honors outlooks are also identical over 35,340 canned chair replies.

## 5. Not modelled, and why
- Campus-exclusive offerings (NYC Performing Arts with its audition, D'Amore-McKim in NYC, Oakland Engineering Design, London UK degrees): applied to directly. We cover them in notes only.
- NU Immerse (English-language year) and Foundation Year (selected Boston-area students): narrow programs with their own criteria.
- Spring admission for first-years: CDS C15 says yes, but no current page offers it.
- Merit scholarships (automatic consideration), the résumé upload, InitialView/Vericant videos.

## 6. To check when real outcomes or better data come in
- The ED step and the alternative band (a full step and "about as many program offers as Boston admits" are ours).
- The N.U.in fallback for "open to any".
- Whether Accept-level students who rank a program first really get that program.
- Any EA count, ED/EA defer-deny split or waitlist count.
- Legacy (Not Considered in 2024–25 after Considered).
- The 2026–27 Common App writing section (no supplement assumed).
- Untested against the models as of Oct 18, 2026: typecheck, the snapshots, 28 canned `buildReport` cases and the form were checked; no evaluation was run.
