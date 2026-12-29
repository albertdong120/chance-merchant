# Yale reader rating model — our reconstruction

**Yale has never published its reader rating scales.** The only internal details that have surfaced are:
- the 2020 DOJ findings, which concern race and describe no scales;
- consultant claims of "Academic 1–4 and Personal 1–4", which are unverified;
- one alumnus's account of his own file: an academic index on 240, recommendations scored 1–9, and a personal/extracurricular score.

The rubric in `lib/colleges/yale.ts` is ours, and the report says so (`readerRubric.note`).

## What's public about how Yale reads
- **Initial review:** an experienced officer checks the transcript, scores and basics. A file either goes on to a full read or is "moved to the side". Source: podcast, "What Yale Looks For, Part 1" (2026-09-01).
- **Full read:** by the regional (area) officer, who knows the school's context. Most files also get a second read, and the most competitive get "two, three, four" more. Some go to a colleague with relevant expertise.
- **Reader card:** a "roadmap of the application" ending in "a pithy little remark". Ratings exist as "indicators", "never… a number or a digit in a vacuum".
  - Sources for these two points: https://admissions.yale.edu/posts/episode-1-reading-transcript and the Mythbusters episodes.
- **Committee:** five people around a table (admissions officers, Yale College deans, faculty) decide every file. Faculty respond to applicants who ask questions and pose ideas.

## Our scales (1 = strongest; plus-stronger modifiers, as at Harvard and MIT)
| ID | Rating | Scale | Basis |
|---|---|---|---|
| ACAD | Academic | 1–4 | "make the most of Yale's resources"; the transcript is the most important document; necessary but not sufficient; major/coursework fit |
| EC | Extracurricular & talent | 1–4 | CDS: extracurriculars and talent both Very Important; "exceptional ability in a particular endeavor" |
| PERS | Personal & community | 1–4 | "contribute most significantly to the Yale community"; character Very Important |
| SUP | Support | 1–4 | recommendations Very Important; teachers show "intellectual flavor" |
| OVR | Overall | 1–4 | the five-person committee's holistic view |

All scales are 1–4 to match the shape reported for Yale (an academic and a personal axis), while EC and SUP are added because the CDS rates both as Very Important. ACAD anchors: 2 = SAT ≈1500+ / ACT 34+, around the 25th–50th percentile of enrolled students. 4 = scores well below Yale's range; Yale itself flags scores near the 50th percentile of all test takers.

## Decision calibration
- **Admit rate:** ≈4.2% (Class of 2030). OVR 1/2+ → Accept. OVR 2 → Accept only with a profile 1 or a clear institutional need.
- **SCEA:** ≈70% denied and ≈18% deferred, so OVR 3+ or worse → Reject even early. Defer only for OVR 2/2−.
- **Waitlist:** ≈1,000+ offered and few or none admitted, so Waitlist = admit-worthy with no room.
- **STEM tip:** substantive STEM/engineering work (YES-Scholars-type research, a strong research supplement) is an institutional-need tip at OVR 2. Checking a major box isn't.
- **"A lot of little things":** no single number decides a file.

Recalibrate against real Yale outcomes as they come in.
