# Dartmouth: how files are read, and the rubric we use

Source tags are the ones listed at the top of `stats_and_values.md`.

## 1. What is public about the read

Almost everything specific comes from one interview with the then dean of admissions and financial aid, Maria Laskaris '84, in the Dartmouth Alumni Magazine, May–June 2011 [DAM11]. It is first-hand and on the record, and it is fifteen years old. Lee Coffin has been dean since 2016 and Kathryn Bezella is dean of undergraduate admissions; neither has described the rating scheme in anything we found.

- **The ratings:** "Each application is reviewed multiple times. We have a 1-5 rating system we apply to four different areas: academic achievement, extracurricular accomplishment, intellectual qualities and personal qualities. The real art of what we do is trying to understand a student's intangible intellectual qualities as well as their intangible personal qualities."
- **The shape of the pool:** "A small percentage rises to the top right away. The same is true at the other end of the spectrum. That takes care of two very small chunks of the pool, which allows us to focus on the kids who fall in the middle. These are students with good academic records, who are really engaged out of the classroom and who could all be wonderful students—but we can take only one in 10." (One in ten was 2011's rate; it is about one in seventeen now.)
- **What is looked for:** "curiosity, perseverance, authenticity, genuineness, whatever the opposite of cynicism is. The students are very open and inquisitive, risk-taking, interdisciplinary thinkers… That's the nuance we try to tease out from recommendations and interviews, letters from peers and a student's own essay."
- **Readers:** "Files are read by admissions officers and a group of readers hired and trained specifically for this part of our process." First reads by territory, second reads "distributed in a more random way"; the dean is "the final arbiter on all of the files where the recommendation is to admit a student."
- **Context:** "The understanding of context is one of the pillars of our review process… We may be looking at a student who's coming from a school that's sending only 10 percent of its graduates on to four-year colleges… We need to understand what the student has done relative to what's been available."
- **Legacies** get "at least one additional review"; **athletes'** credentials are pre-read from July.

Not public: which end of the 1–5 scale is strongest, whether half-steps or signs are used, any anchor, any overall rating, how ratings become a decision, and whether the scheme survives today.

Other accounts, not used:
- A consultant describes two ratings, academic and personal, on a 1–9 scale with 9 highest (https://www.solomonadmissions.com/undergrad/schools/dartmouth-college) (secondary, **unverified**; it matches a 1990s account by a former Dartmouth officer, so it may describe an earlier system). It contradicts the dean's own 2011 description, so we follow the dean.
- No Dartmouth reader card has surfaced in litigation.

## 2. The scales we use

Level of claim, in the playbook's terms: a real card shape, old and from one interview, with our anchors. The same level as Princeton, a step below Duke (whose dean's description is from 2024).

| Rating | Scale | Source of the name | What it covers |
|---|---|---|---|
| ACAD, Academic achievement | 1–5 | Laskaris 2011 | rigor, rank, GPA, scores (all Very Important on the CDS), read in the school's context; scores against the school's norm |
| EC, Extracurricular accomplishment | 1–5 | Laskaris 2011 | activities, work, family responsibilities (ECs Very Important, talent Important) |
| INTEL, Intellectual qualities | 1–5 | Laskaris 2011 | curiosity, openness, risk-taking, interdisciplinary thinking; the third essay |
| PERS, Personal qualities | 1–5 | Laskaris 2011 | character (Very Important), what the student brings to a small residential community, the match ("Why Dartmouth"), the peer letter |
| OVR, Overall | 1–5 | ours | the whole file; the decision follows it |

Ours, and said so in `readerRubric.note`:
- **1 = strongest.** Not stated by Dartmouth. We chose it to match our other cards.
- **The + and − signs** (`plus-stronger`). Not described by Dartmouth. Without them OVR has too few steps to separate a 6% school's admits from its near-misses.
- **Every anchor.** Written from the CDS weights, Dartmouth's stated values and its admitted-class figures (96% top tenth; SAT 1440–1550).
- **OVR and the decision mapping.**

No letters rating: nobody can read the letters (the project-wide rule). No FIT rating: the "Why Dartmouth" answer is 100 words, too little to carry a rating of its own, so it sits in PERS and in the fit reader's `intent`.

INTEL is where a strong transcript with nothing chosen by the student gets a 3. That follows the dean's distinction between the record and "intangible intellectual qualities".

## 3. Decision calibration

Numbers to reproduce (stats_and_values.md): ≈6% overall; RD 3.8% admitted and ≈10% offered the waitlist; ED 21.6% admitted, about 14–17% for an unhooked applicant on our estimate; no deferred/denied split.

The rule (`decide` in `lib/colleges/dartmouth.ts`; `decisionGuide` says the same in words):

| | Regular Decision | Early Decision |
|---|---|---|
| ACAD 4 or 5 | Reject | Reject |
| OVR 1, 2+ | Accept | Accept |
| OVR 2 | Accept with a 1 on ACAD, EC, INTEL or PERS, or a hook or need; otherwise Waitlist. Generic application: Waitlist | Accept |
| OVR 2− | Waitlist. Generic application: Reject | Defer if ACAD is 2 or better, otherwise Reject |
| OVR 3+ or worse | Reject | Reject |

Why this shape:
- **RD** copies the rule used for the ≈4% Regular Decision rounds (Yale, Brown, Johns Hopkins): OVR 2 is common among strong files and only becomes an offer with something distinctive.
- **ED adds half a step**, as at Penn and Johns Hopkins: OVR 2 is an Accept without a further condition. This is the measured gap for unhooked applicants (about 4×) expressed in the smallest unit the scale has. Dartmouth's own word is "slightly", so nothing larger is used, and ACAD is never raised.
- **No early default.** With no split published, an early file is deferred only when it is competitive (OVR 2−, ACAD 2 or better) and rejected otherwise. Dartmouth's "5 to 10 percent of candidates deferred… are typically admitted" says deferral is a live second look, which fits reserving it for competitive files.
- **Hook or need** (`tip`): a recruited athlete; first-gen/low-income, rural or northern New England background with standout achievement in that setting. The last comes from Dartmouth's own statement that it "is prioritizing students from northern New England" through STARS and calls broad representation "an admissions priority". No size is published, so it acts only at OVR 2 in RD, where a tip already decides, and never by itself.
- **Waitlist:** large in offers (≈10% of the RD pool), small in admits (0–41 a year): admit-worthy files without room.

Not yet checked against real outcomes. The first things to recheck: whether ED OVR 2 as a plain Accept is too generous for unhooked files, and whether RD's waitlist band (OVR 2−) is wide enough for a school that waitlists about one applicant in ten.

## 4. Testing against the school's norm: what the app does

Dartmouth's rule is in `stats_and_values.md` §4. It is specific enough to compute, so:

- The form asks, at Dartmouth only, for "your school's average SAT (or ACT)", optional. It is saved in the shared profile as `schoolTestAvg`, in the same test the student reports.
- `computeFacts` adds one line for schools with `localNormsTesting`:
  - with an average: "SAT 1350 is 410 points above the average at the student's high school (SAT 940, as the student reports it)", followed by Dartmouth's rule in its own words;
  - without one: the school's norm isn't known, the comparison is approximate, use the school context, don't assume either way.
- The code sets **no threshold**. Dartmouth's only number is "several hundred points above the mean", an example, not a cut-off; the reader applies it.
- ACAD's anchor says a score under Dartmouth's range that is far above the school's average is never by itself the reason for a 3.

Limits, stated to readers:
- Dartmouth's benchmark is the 75th percentile of the school's test-takers. Students seldom know that; the average is on most school profiles. So we collect the average and call the comparison approximate.
- The average is self-reported and unverified, like everything else on the form.
- For every other school `localNormsTesting` is unset: no field on the form, no line in the facts, nothing rendered. Verified by comparing every existing school's facts, application text, reader guide, reader jobs and chair prompt before and after the change (183 cases, identical).

Whether other schools should use it: Brown describes the same idea ("scores that fall below the Brown median but which are at the very top of the range for their particular school"). It could set the same field later; that would be a deliberate change to Brown's facts and isn't made here.

## 5. The peer recommendation

- New recommender type `peer`, offered on the form only at schools with `peerRecommendation` (Dartmouth). A peer row saved in the shared profile is not shown to another school's readers.
- Never required: it isn't in `requiredRecommenders`, and the note given to the recommendations reader says a file without one is complete.
- The reader is told it speaks to character and interests, not academics, and that Dartmouth doesn't grade it. Like every letter it can't be read, so it only informs the reader's `effect` (boost / neutral / negative); its absence is never "negative".
