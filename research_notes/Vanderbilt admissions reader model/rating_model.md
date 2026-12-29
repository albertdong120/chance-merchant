# Vanderbilt: rating model

Researched Oct 9, 2026. This explains the scales in `lib/colleges/vanderbilt.ts` and what they rest on.

## 1. What's public about how files are read
**Vanderbilt has never published reader scales, and none have leaked** (no litigation record, no reading procedures).

What exists:
- **The rating categories, from the dean.** At USC's CERPP 2022 conference ("Best Practices in Test-Optional Admissions", Session 2), Douglas Christiansen presented "Equitable Admissions Processes in the Test-Optional Era", covering Vanderbilt's "admissions philosophy and holistic review" for fall 2021. The slide deck (https://cerpp.usc.edu/wp-content/uploads/2022/10/Session-2-CERPP-Conference-2022-Slides.pdf) describes four ratings:
  - **Academic Rating** – "Comprises academic achievement (considering high school curriculum, rigor, trend, real or estimated rank, contextually based) and standardized testing."
  - **Personal Rating** – a quick summary of involvement and likely contribution to the community.
  - **School Fit Rating** – "An evaluation of how likely the applicant is to make a valuable contribution to their chosen school/program."
  - **Overall Rating** – the applicant's potential impact.

  **Caveat:** the CERPP site now redirects and the PDF isn't in the Wayback Machine. The two quoted definitions and the two paraphrased ones are from a search index's extract of the deck (Oct 9, 2026). We couldn't read the slides ourselves, and they give no scale. Treat the names as reported, not confirmed.
- **The review, in Vanderbilt's words:** "Our process primarily includes review of applicants' academic achievement, community engagement and leadership, personal essay, short answer, and letters of recommendation." (https://admissions.vanderbilt.edu/apply/first-year-process/)
- **CDS C7** (stats_and_values.md §4): rigor, rank, GPA, essay, activities and character are Very Important; tests, recommendations and talent are Important.
- **The dean on what decides:** admitted and denied applicants look alike on "test scores, class rank, number of AP, IB, honors [and] number of extracurricular activities"; "the differentiator now in the admissions process is their essay, their short answer" ([Hustler, Feb 2026](https://vanderbilthustler.com/2026/02/17/early-decision-acceptance-rate-down-to-11-9-for-class-of-2030/)).
- **Reader count and committee process:** nothing published.
- Consultant descriptions of a five-factor Vanderbilt rubric are **unverified** and not used.

Level of claim (ADDING_A_COLLEGE.md §4): reported labels, **our scales and anchors**. `readerRubric.note` says so on the report.

## 2. The scales we chose
Four ratings, matching the reported card, each 1–4 with `plus-stronger` modifiers (2+ > 2 > 2−), the same shape as our Yale and Cornell reconstructions so that reports read alike.

| Rating | Covers | Why |
|---|---|---|
| ACAD | curriculum, rigor, trend, real or estimated rank, scores if sent | the dean's definition; rank, GPA and rigor are all Very Important |
| PERS | involvement, leadership, character, likely contribution | the dean's "personal rating"; ECs and character are Very Important. No separate EC rating, because the reported card has none |
| FIT | contribution to the chosen school/program | the dean's "school fit rating"; applicants are admitted into one school |
| OVR | potential impact, everything weighed | the dean's "overall rating"; the decision follows it |

No support (letters) rating: recommendations are only "Important" and the reported card has none. The recommendations reader still feeds the chair.

### Anchors
- **ACAD 2 = "clears the bar".**
  - Rank: the dean says over 95% of admits with a rank are in the top tenth and the average RD admit is in the top 3.8% (Hustler, Mar 2026); the CDS has 91.4% of enrolled students in the top tenth.
  - GPA: 35% of the class at 4.0 and 57% at 3.75–3.99 (CDS C11).
  - Scores, only if sent: SAT 1510+ / ACT 34+ is the enrolled 25th percentile among submitters (CDS C9).
- **ACAD 3:** outside the top tenth, several B's, or a submitted score around 1400–1500 / 31–33 (98% of submitters are at 1400+).
- **No score is never a markdown:** "will not advantage or disadvantage the application review" (testing page).
- **Engineering's recommended courses** (calculus, calculus-based physics, chemistry) cost about half a step if the school offered them and they're missing. The half step is our size, as at Cornell.
- **PERS 2 = typical admit:** the dean says 100% of admits had "significant honors" or "major leadership positions", so those are the baseline.
- **FIT:** there's no "why this school" essay, so fit is read from coursework, activities, major and what the two essays show.
- Missing essays aren't capped anywhere (the shared `noEssaysAssumption` rule handles them).

## 3. Round policy
Evidence and reasoning are in stats_and_values.md §1. In short:
- **Early Decision I and II** (`earlyRounds`): the same binding commitment and the same stated standard. About half a rating step on **OVR** at the margin, never on ACAD.
  - For: ≈11.9% vs ≈2.8%; half the class from a seventh of the applications; an RD pool that includes students turned down early elsewhere, so the ED pool is no stronger.
  - Against: the dean says ED isn't easier and that it's "the same student".
  - Reconciled: admits' test scores are the same across rounds, so the academic bar doesn't move; what moves is how far down the overall read Vanderbilt admits. That is how the chair is told to apply it.
  - ED II gets the same plus and no more. Its lower published rate (10.3% vs 24.1%, Class of 2026) is put down to its pool and fewer open places.
- **Default for ED non-admits: Reject** (≈89% of non-admits denied for the Class of 2027; "We defer very little"). Defer only for a file with "a true chance of being admitted in the regular pool".
- **Regular Decision:** the baseline, read as strictly as Stanford's or Harvard's.
- **Waitlist:** a real outcome (140–279 admits a year, ≈10% of the class), still only for admit-worthy files.

Allowed decisions: ED I and ED II → Accept / Defer / Reject; RD → Accept / Waitlist / Reject. That is what Vanderbilt issues (application_requirements.md §1).

## 4. OVR → decision
| OVR | Regular Decision | Early Decision I / II |
|---|---|---|
| 1, 2+ | Accept | Accept |
| 2 | Accept with FIT 1 or a hook; otherwise Waitlist | Accept |
| 2− | Waitlist if FIT ≤ 2; otherwise Reject | Defer with FIT 1; otherwise Reject |
| 3+ or worse | Reject | Reject |

ACAD 3 or worse without strong context or a hook is a Reject in any round.

### Checks against the numbers
- **RD ≈2.8%.** Accept needs OVR 2+ or better, or OVR 2 with FIT 1 or a hook. OVR 2 ("admit-worthy and competitive") has to be scarce for this to hold, which is why PERS 2 and ACAD 2 are defined as typical of admits, not of applicants.
- **ED ≈12%.** Admitting all of OVR 2 in ED is the half step. If ED runs hot in testing (unhooked files admitted too easily), tighten OVR 2 in ED to "FIT 2 or better" before touching anything else.
- **ED defer/deny.** Only OVR 2− with FIT 1 defers, so most non-admits are Rejects, in line with ≈89% denied.
- **Waitlist.** RD OVR 2 without FIT 1, and 2− with FIT ≤ 2, are waitlisted: a wider band than at Stanford, consistent with a waitlist that supplies ≈10% of the class.
- **Against our other schools.** A strong unhooked file that is a Waitlist at Stanford (Eval 2−) should also be a Waitlist or Reject here in RD, and can be an Accept in ED. That's the intended difference from Cornell, where the same file is often an RD admit.

## 5. Per school
No per-school `admitRate` or tier: Vanderbilt publishes nothing by school, and the only figures are a consultant's (stats_and_values.md §2). Schools differ only through:
- their notes (what each says it offers and asks for; Engineering's recommended courses);
- Peabody's educator question for the three education majors;
- **Blair's `decisionGuide`:** the faculty prescreening and live audition decide musical admissibility and can't be heard here. The decision is the one the rest of the read supports *if* the audition matches the description, with that condition stated in the caveats. No Accept without described serious training, and the academic bar still applies.
- CCC: a first-year class with no history; calibrated like the rest.

## 6. Hooks in the model
- Recruited D-I (SEC) athlete: strong.
- Legacy: at most a tie-breaker ("merely one data point", "does not hold spots").
- Faculty/staff child, Tennessee residency, rural background: no tip (no evidence of one); context only.
- First-gen/low-income: changes how achievements are read.
- Demonstrated interest and interviews: not considered / not offered.

Sources for each are in stats_and_values.md §6.

## 7. What to test when evaluations are run (ask first; ≈11–15 calls each)
- A strong unhooked Arts and Science file: expect Waitlist or Reject in RD, Accept or a close call in ED I and ED II.
- A weak file in ED: expect Reject, not Defer.
- An exceptional file: Accept in every round, with 1s that are earned.
- A Blair file with a strong audition description: the caveat about the audition appears; one with no real training described: Reject.
- A file with no test score: ACAD not marked down for it.
