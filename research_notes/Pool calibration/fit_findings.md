# Fit: the "Why this school" reader was re-reading coursework (Oct 2026)

## What happened

On a test application, a Princeton B.S.E. fit note (no essays) listed the student's high-school courses, said "nothing in the file is specific to Princeton" and called the fit strong.

## What test runs showed

- Without essays, every fit read came out solid+ to strong+, with nothing about the school in the file to support it.
- The first strength in those notes was nearly always the course list; the second was usually something the activities reader had already rated.
- The context reader's band tracked the academics band in every run.
- At Vanderbilt the chair gave FIT 1 without essays. In Regular Decision an Overall 2 there is Accept only with FIT 1 or a hook, so a decision could rest on that rating.

## Cause

- `schoolFitLine` and `noWhyUsFit` told the reader to judge "coursework and activities" against the school.
- "Band: fit." had no anchors; `noWhyUsFit` called solid the usual case.
- `intent: specific` led with "names programs, people or traditions".
- Vanderbilt's FIT 1 was "preparation and activities already point at the school's work".
- Yale and Vanderbilt ask nothing about themselves and didn't set `noWhyUsEssay`.

## What admissions offices say

Only Yale's is first-party; the rest found was consultant advice.

- "A lot of responses to our Why Yale question that mention Yale professors and courses are just obviously the product of some very hurried googling." Instead: "show us why it's important to you and what you're doing now that has kind of led you to look into that professor or that work."
- A closing paragraph about joining an organization or lab "falls into the classic trap of telling instead of showing".
- Yale dropped "Why Yale" for 2026–27: answers "didn't tell us anything new or interesting about the applicant", and "connecting the dots between you and Yale is more our job than it is your job".

So fit is the reader's inference from what the student has done, and a stricter penalty for a weak "why us" isn't supported.

## Not measured

- Any effect on the overall rating at schools without a FIT rating (needs paired runs).
- FIT 1 from essays that name programs at Brown, Cornell, Georgetown, Northwestern, Rice and UChicago (no stored essay runs there).
- The new prompts, cap and clamp against the models.

## Sources

- https://admissions.yale.edu/posts/episode-47
- https://admissions.yale.edu/posts/2026-08-17-application-update-2026-2027
- https://gradpilot.com/news/why-this-college-essay-mistakes (consultant)
- https://www.ivycoach.com/the-ivy-coach-blog/college-essays/name-dropping-college-essays (consultant)
