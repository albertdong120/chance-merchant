# Caltech reader rating model — our reconstruction

**No Caltech reader card or rating scale has surfaced.** Searches on 2026-10-10 (Caltech's admissions pages, The California Tech, litigation and civil-rights records, consultant sites) found no published or leaked scale. We found no trial exhibit or federal review that quotes one. The rubric in `lib/colleges/caltech.ts` is ours, and the report says so (`readerRubric.note`).

## What's public about how Caltech reads
Source: https://www.admissions.caltech.edu/apply/what-we-look-for/how-we-review unless noted.
- **Three stages.** "Admissions Professionals -- Applications are reviewed by admissions professionals who consider the full record… A regional admissions officer brings additional knowledge of the student's school". "Faculty Perspective -- Caltech faculty participate in the review of our most competitive applicants." "Committee Discussion -- The most competitive applications are considered by an admissions committee composed of admissions professionals and faculty members… Final decisions reflect collective judgment rather than the opinion of a single reader."
- **Faculty read.** "every student admitted to Caltech receives a positive review from a professor"; "After the staff review all completed applications, 20+ faculty do a full read" — https://www.admissions.caltech.edu/apply/what-we-look-for/faculty-the-admissions-process . For the Class of 2030, "25 professors spent hundreds of hours reading files, discussing applicants" (Tamuz) — https://studentaffairs.caltech.edu/news/caltech-offers-admission-to-the-incoming-class-of-2030 . The faculty set admissions policy under Caltech's bylaws (The California Tech, https://tech.caltech.edu/2024/11/athletics-admissions-recap/).
- **Threshold, then the rest.** "Students must first demonstrate that they are prepared to thrive in Caltech's demanding curriculum… Once that preparation is established, we look across the application". "Meeting Caltech's academic readiness standard does not guarantee admission. It establishes that a student can be seriously considered". After the threshold, "admission is not determined simply by increasingly polished academic credentials or small differences in grades, test scores, coursework, or awards" (What We Look For).
- **Test scores are seen as buckets**, so readers literally cannot rank a 780 against an 800 (application_requirements.md §2).
- **Three named qualities**: Capacity for Caltech Rigor, Scholarly Character, Scientific Drive. "No application component belongs to only one quality."

The shape is the same as MIT's (an academic axis that works as a threshold, then non-academic axes that decide), and here the school names the axes itself.

## Our scales (1 = strongest; plus-stronger modifiers, as for MIT and Yale)
| ID | Rating | Scale | Basis |
|---|---|---|---|
| ACAD | Capacity for Caltech rigor | 1–5 | Caltech's first quality; the coursework requirement (calculus, physics, chemistry or a listed substitute); the testing buckets; the core every student takes |
| DRIVE | Scientific drive | 1–5 | Caltech's third quality: self-directed pursuit, building, depth over count; the Scientific Drive essays; research and portfolio submissions |
| CHAR | Scholarly character | 1–5 | Caltech's second quality: integrity, resilience, generosity, collaboration; the Scholarly Character essay; character is Very Important on the CDS |
| SUP | Support | 1–4 | one STEM and one humanities/social-science teacher; recommendations are Very Important on the CDS; "faculty… want to know about your performance in our core courses" |
| OVR | Overall | 1–5 | holistic; the decision follows it |

Why three profile ratings and no separate EC rating: Caltech's own framework has three qualities, and it says activities are read for drive and character, not counted ("We do not evaluate these experiences by counting activities"). Extracurriculars are only Important on the CDS and talent only Considered.

### ACAD anchors
- The gate is Caltech's, not ours: the three required subjects (or an accepted substitute) and "mastery". A file without calculus, physics or chemistry and without a listed substitute cannot be rated above 4, because Caltech says "There will be no exceptions."
- Testing: buckets A and B both clear ("small" and "larger, but still relatively small" differences in Caltech grades). Bucket C in math (under 750 / ACT 33) is where Caltech found "a sizable difference", so it needs "very clear, additional evidence"; reading & writing is flagged only under 700.
- A 1 needs evidence beyond grades and buckets, since those can't separate applicants at the top (the enrolled 25th percentile for SAT Math is 790).
- Share reaching each value isn't published. Our working assumption: most of this self-selected pool rates 2–3.

### No-essay rule
DRIVE and CHAR are essay-heavy at Caltech, and both carry the shared sentence "Without essays, rate from activities on the no-essay assumption (typical essays, neutral), with no cap." Nothing is capped; `noEssaysAssumption` in `lib/eval/agents.ts` applies unchanged.

## Decision calibration
- **Scarcity.** 428 admits from 11,285 (3.8%, Class of 2029), for ≈245 seats. That is the lowest rate we model alongside Stanford's, in a pool where 99.5% of enrolled students scored 700+ on each SAT section. So OVR 3 = "ready and like most of the pool", and Accept needs OVR 1 or 2+, or OVR 2 with a 1 on DRIVE or CHAR. The mapping is the MIT one; the admit rate is a little lower and the pool narrower, so it isn't loosened.
- **Faculty positive review.** Every admit has one. The OVR 2 anchor is written as "a file a faculty reader would back in committee".
- **REA.** No counts are published. Caltech's words: deferrals are for "a select few", it is "very judicious" with them, and it reserves "most of our admissions offers for Regular Decision". → Reject is the normal outcome for an early file that isn't an admit; Defer only for a file the committee is "very interested in learning more about" (our mapping: OVR 2 or 2−). This is the Stanford/Yale pattern, stated by the school and not derived from a split. Recheck if counts ever appear.
- **A denied REA applicant can't reapply in RD; a deferred one is only admitted or denied in March.**
- **Waitlist.** 0 of 213, 41 of 206, 1 of 263 admitted over three classes (CDS C2). Usually nobody, occasionally a real number. → Waitlist is for admit-worthy files that lost out on room, not a soft reject (OVR 2 without a distinctive 1, and 2−).
- **No single achievement** makes an Accept ("No single grade, test score, course, essay, activity, award, or recommendation determines an admission decision").
- **No tips encoded**: gender (no selection mechanism published; stats_and_values.md §7), athletics (preference being phased out; §6), legacy and interest (Not Considered), field of interest ("no obligation"; no evidence it changes the read).

## Things to recheck against real outcomes
- The share of OVR 2 files that are admitted.
- Whether bucket B really reads the same as bucket A in practice.
- The REA defer rate.
- How a research submission moves a file (42% of the Class of 2030 sent one, so it is common among admits but far from required).
