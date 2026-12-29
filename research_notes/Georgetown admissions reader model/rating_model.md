# Georgetown University: how files are read, and the model we built (Oct 2026)

## What is public

**The process, from one account.** ABC News Nightline was given access to Georgetown's deliberations (dateline 1 Feb 2003; https://abcnews.com/amp/Nightline/story?id=128422) **(secondary, 23 years old)**:
- "all the applications from any given high school go to the same admissions officer for a first look"; there were 14 officers.
- Officers decide most files themselves: "The admissions officers make the first cut on applications, to either admit or defer, choosing almost 80 percent of those granted early admission. The rest of the slots, the ones they are unsure about, go to one of nine committees."
- "Each admissions committee consists of a faculty member, a dean, a student and a member of the admissions staff."
- "The committee ranks each student according to a 10-point scale. Each member of the committee must come within a two-point range… The scores for each candidate get added up. The top half of their pool will get in, and the bottom half will be deferred to be considered in the spring." One applicant's four scores were 9, 8.3, 9 and 8.5, a total of 34.8 against a cut-off of 33.8.
- "Each member of the committee typically determines the student's rating based on SAT score, GPA and extracurricular activities and intangibles."

**Still true in outline.** Dean Deacon in January 2024 spoke of "both our staff and their reviewing files and the admissions committees — on which students sit, by the way" (The Hoya, https://thehoya.com/news/georgetown-admits-first-early-action-class-without-race-based-affirmative-action/). Georgetown's pages speak of "the Admissions Committee" and "the Committee on Admissions" throughout. Whether there are still nine committees, whether they are organized by school, and whether the 10-point score survives is not published. (The request for this work mentioned "school-based committees": plausible, since applicants are admitted by school, but we found no source that says so.)

**What the committee weighs**, in Georgetown's words: "The central part of any application to Georgetown is the student's academic record"; the committee "is far more concerned with school record, academic program, and rank in class than with test scores. There are no cut-off scores"; it "is most interested in the quality of a student's work, general promise, and seriousness of purpose". CDS C7 puts rigor, rank, GPA, scores, essay, recommendations, talent and character at Very Important and the interview and activities at Important.

## Reader scales

Not published, and nothing has surfaced in litigation that we could find. The only scale ever described is the 10-point committee score above: one holistic number per member, no anchors, for the files officers couldn't decide. That can't be turned into a reader card, so the rubric is a **reconstruction** and `readerRubric.note` says so on the report.

## The scales we chose

Cornell's shape (Georgetown, like Cornell, admits into a school and asks an essay about it), `plus-stronger` signs:

| Rating | Scale | Why |
|---|---|---|
| ACAD Academic | 1–4 | "The central part of any application". Rigor, rank and GPA first, scores last, as the Bulletin says. Anchored on single-sitting scores because Georgetown doesn't superscore (CDS C9: SAT 1405/1480/1530, ACT 32/34/35) and on the "top 4%" of the class that early admits ranked in. Coursework is read against the chosen school's stated preparation. |
| EC Activities and commitment | 1–4 | "commitment to school and community"; one of the four essays is about the activity the student has been most involved in. Activities are "Important", talent "Very Important". |
| PERS Personal qualities | 1–4 | Character is "Very Important"; Deacon's "Does this person come alive to me? Does this person have curiosity?"; the differing-viewpoints essay. The Jesuit values are read as qualities, never as religion (religious affiliation is "Not Considered"). |
| FIT Fit with the chosen school | 1–4 | Applicants are "considered only for" the school they choose and write 500 words on it. Interest in Georgetown as such is "Not Considered", so FIT is preparation and purpose for the school, not visits or contact. |
| OVR Overall | 1–4 | Ours; the decision follows it. |

No letters rating (letters can't be read; the recommendations reader gives an effect) and no interview rating (not collected).

The ACAD score bands are our anchors: 2 at ≈1450+ / 33+ (the enrolled median is 1480 / 34), 2− down to ≈1400 / 32 (the 25th percentile), 1 at ≈1540+ / 35+ with recognition beyond school. They are the first thing to recheck against real outcomes.

## Decision calibration

Numbers to reproduce (Class of 2029 unless noted; `stats_and_values.md` §1):
- Overall ≈13% (13.5% with the waitlist), the highest of our selective schools; yield ≈44%.
- Early Action 11.1% admitted, 88.9% deferred, nobody denied.
- Spring review: ≈9% of files admitted, ≈10% offered the waitlist, about one waitlist offer in eight ends in admission.

The rule (`decide` in `lib/colleges/georgetown.ts`; `decisionGuide` says the same in words):

| | Regular Decision | Early Action |
|---|---|---|
| ACAD 3+ or worse | Reject, unless a hook or need applies | Defer |
| OVR 1 or 2+ | Accept | Accept |
| OVR 2 | Accept when FIT is 2 or better and the application isn't generic; otherwise Waitlist | Accept only with FIT 2 or better and a 1 in ACAD, EC, PERS or FIT; otherwise Defer |
| OVR 2− | Waitlist when FIT is 2 or better and not generic; otherwise Reject | Defer |
| OVR 3+ or worse | Reject | Defer |

Why this shape:
- **Regular Decision is Cornell's baseline rule.** Georgetown's overall rate is above Cornell's and Carnegie Mellon's and its top-tenth share sits between Cornell's and Rice's, so an admit-worthy file with a real case for its school is admitted without needing something rare. The "generic" downgrade is kept because the school essay asks why this field at Georgetown.
- **Early Action is stricter at Overall 2, not looser.** Georgetown says early admission goes to "those whom the Admissions Committee is certain they would offer admission" on three years of record, holds the early rate to the previous year's overall rate, and calls the early pool "the top of our class, basically". So at Overall 2 an early Accept needs a profile 1; the same file is an Accept in the spring. That is the opposite of the binding-ED schools and is deliberate.
- **Hooks do nothing in Early Action.** Deacon: "any extra attention, such as a recruited athlete or a legacy… would all always happen at the regular decision". `decide` ignores the chair's `tip` in the early round.
- **No Reject in Early Action.** `decisions.early` is `["Accept", "Defer"]`. A round with two outcomes is handled generally (`roundNeverDenies` in `lib/colleges/index.ts`): the pool sentence says nobody is denied, the chair's standard line says Defer is the normal outcome, and a program's fallback can't produce a denial.
- **Waitlist** is the middle outcome for admit-worthy files without a strong enough case for the school, which matches a list that is as large as a tenth of the pool and admits about one in eight.
- **One rule for all six schools.** The per-school rates (our estimates from two early rounds) only scale the pool sentence. The gaps are small and the health schools' pools tiny; no tier is defensible.

Checks run without a model (11 Oct 2026): thirteen canned chair replies through `buildReport` in both rounds gave only Accept or Defer in Early Action and Accept, Waitlist or Reject in Regular Decision, matching the table above; out-of-range ratings were clamped; the pool sentence and the chair prompt for every other school are byte-identical to before the two-outcome change.

## Not verified against the models

No evaluation has been run on Georgetown. Things to look at first when one is:
- whether readers and the chair really write "Defer" reasoning (not denial reasoning) for a weak early file;
- whether Overall 2 is given too freely in Regular Decision, which would overshoot ≈9% (tighten the OVR and FIT anchors, not the chair prompt);
- whether the single-sitting note stops readers from marking down a 1420 that is inside the range;
- whether the Jesuit vocabulary leaks into credit for religious activity as such.

## Things we chose not to model

- The alumni interview ("Important", required when assigned): not collected, never held against the student.
- A boost for Early Action over the whole year (the 15% of deferred applicants later admitted): see the inconsistency in `stats_and_values.md` §1.
- Tips for rural applicants, D.C. residents, service, faith or any field: values or context without a published mechanism.
- Business & Global Affairs, International Business, Language & Culture, Early Assurance to the medical school, and Georgetown University in Qatar.
