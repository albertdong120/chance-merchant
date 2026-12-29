# Chance Merchant: working notes

A **mock admissions committee** that runs on the user's own computer with their own AI keys. The user fills in a Common App-shaped application. Specialist AI readers (each section read independently by **Claude and OpenAI**) write notes live. A **chair** model then weighs them in context and returns:
- **School-specific reader ratings + a decision** when the college has a `readerRubric`: each school's scales are listed in **COLLEGES.md**. 1 = strongest except Penn (1–9) and Duke (1–5), where the high end is strongest.
- otherwise an **overall X.XX/10**.

No admit percentages anywhere.

To add a school, follow **ADDING_A_COLLEGE.md**. Per-school notes (rubrics, config fields, calibration, numbers) are in **COLLEGES.md**.

## Paid model calls: ask first

**Ask the user before running anything that calls a paid model API** (Anthropic, OpenAI), whether the keys come from `.env` or `data/settings.json`: evaluations, autofill, transcript or PDF uploads through the dev server, scripts that import `lib/llm`, `lib/eval/run.ts`, `lib/autofill.ts` or `lib/transcript.ts`, and direct calls to the vendors.
- Say what you want to run and how many runs it is, with a cost estimate in dollars for the whole batch (a full committee run is ≈40–50¢, a single reader call ≈1–2¢), then wait for a yes. A yes covers that batch only.
- Start with the smallest test that answers the question, and don't run batches in parallel.
- No need to ask for anything that calls no model: typecheck, `computeFacts`, `buildReport` on a canned chair reply, the form.

## Run

```bash
npm install
npm run dev        # http://localhost:3025
npm run typecheck
npm run build
```

## Architecture

```
proxy.ts                         refuses requests not addressed to localhost, cross-site writes and oversized bodies
next.config.ts                   security headers (CSP: only this app)
app/globals.css, app/layout.tsx  design tokens (bone/ink/acid #d4ff3a/hot/sun), shared @keyframes cm-*, reduced motion, fonts
app/portal/portal.css            all page styles, scoped under .portal (square, 2–3px ink borders, hard shadows, mono labels)
app/portal/ApplicationForm.tsx   the form; one saved draft per college (debounced PUT /api/application). Like the Common App, the profile is
                                 shared: switching college keeps it and swaps in only that school's round, majors, supplements and
                                 school-named hooks (forCollege). Form-only state is saved in application.ui, which readers never see
app/portal/RunDialog.tsx         asked before every run ("Get chanced" and "Run again")
app/portal/history, history/[id] past runs; one run: live feed (polls every 1s) → report; reload-safe
app/portal/history/[id]/shareCard.ts  the result as a PNG drawn in the browser. The "AI estimate… not from <school>" line is mandatory
app/portal/settings              API keys. The browser gets "set" and the last 4 characters, never a key
app/api/*                        application (autosave), evaluations (start, poll, delete), transcript, autofill, import, settings
lib/store.ts                     all storage: JSON files under data/ (git-ignored). Synchronous on purpose, so there are no races in one process
lib/keys.ts                      API keys: .env first, then data/settings.json
lib/errors.ts                    fail() for error replies; vendorProblem() turns a vendor error into something the user can act on
lib/types.ts                     zod Application schema
lib/validate.ts                  missingFields(): required-to-submit rules (client + server)
lib/colleges/                    per-college config (one file per school, `index.ts` = the only way to read it)
lib/eval/agents.ts               specialist definitions + shared reader guidance + output formats
lib/eval/facts.ts                deterministic facts (SAT-equiv, TEST rating, rigor, hours) + application renderer
lib/eval/run.ts                  orchestrator: agents × providers in parallel → chair → report
lib/eval/report.ts               chair prompt (weighting rules), report shape + enforcement (allowed decisions, scales)
lib/eval/events.ts               batched event writer + streaming splitters for the live feed
lib/llm/providers.ts             fetch-based streaming clients (Claude, OpenAI; Gemini supported but unused), model ids, PRICES
```

### The committee
- **Specialists** (each runs on Claude *and* OpenAI independently): Activities & honors (level/leadership/years/spike), Academics (a bar, not a ranking), Context & rigor, Essays (only if provided), Why this school, Recommendations (assumes letters are positive; infers what each corroborates), Arts portfolio (description only; media isn't reviewed), Maker & research portfolio (MIT-style `extraPortfolios`; description only), Program fit (only for a coordinated/specialized program applicant, e.g. Penn's M&T; reads the program essays against `programs[].note`).
- **Chair**: Claude Opus (`CHAIR_MODEL`, default `claude-opus-5-5`); falls back to OpenAI if Claude declines or isn't configured. Sees the application, deterministic facts and every specialist read, and resolves disagreements.
- **Weighting** (in the chair prompt, `chairGuide`):
  - heaviest: activity depth/spike, essays, fit;
  - medium: context/rigor;
  - lightest but a gate: GPA/tests. Clearing the bar is ~neutral; clearly below it is serious.
  - Hooks shift the read. Sibling attendance is noted, not weighted.
- **Tone rules** (`READER_GUIDE`, repeated in `chairGuide`):
  - Be candid, not cynical, and don't hunt for flaws.
  - Something weaker than the student's best but objectively good is *not* padding.
  - Take the student at their word (`TAKE_AT_WORD` in agents.ts, used by readers and chair): a level, selectivity, result or role the student states is a fact of the file. Nothing needs a letter or a recording to be real, and readers never write "unsupported", "self-asserted" or "of uncertain selectivity".
  - No invented pool facts: readers and chair don't state who gets admitted or denied beyond the numbers in the prompt.
  - Common App hours are busiest-period estimates, so never call them inflated. That's also why no hrs×weeks total is computed.
  - Without a transcript, assume courses not listed as AP/IB were standard, and say so.
  - Without essays, assume they're typical of the school's applicant pool (`noEssaysAssumption` in agents.ts, used by every reader and the chair): never a weakness, but no credit for writing nobody has seen, so essay-dependent ratings get the value of an ordinary competitive applicant unless the rest of the file shows more, and unwritten essays are never the reason for a top rating or an Accept. Pitt (`poolTier: "broad"`) keeps the older wording (typical of the file). The form and the report tell the student so, and suggest adding essays if theirs are a strength.
  - Letters are assumed positive, which is true of nearly every applicant: that is standard support, not a distinction.
- **Rank before rating** (elite tier only; `eliteStandard` in report.ts, `eliteCalibration` in agents.ts):
  - Why: until Oct 2026 the prompts described quality in the abstract, so a strong file with nothing wrong in it got the "typical admit" value on every scale and the middle decision.
  - Each school's `outcomeShares` (admitted / waitlisted or deferred, per round) becomes one sentence (`poolLine`) in every reader's and the chair's prompt: "Of every 100 applicants in this round, about 4 are admitted, about 1 waitlisted and about 95 denied." Reject is described as the normal outcome for a strong file.
  - Readers' 1–10 scores have outcome anchors: 5 = typical applicant (denied), 7 = stronger than most but like many denied files, 8.5+ = stands out among admits.
  - The chair returns `standing` (top 1% … lower half, in this round's pool) and `caseFor` (the one thing that sets the file apart, or "none") before the decision. Both are stored in the report and not shown.
  - Where the waitlist is unpublished (Harvard RD, UChicago, Duke, Northwestern, Vanderbilt) it is taken to be as large as the admitted group; early rounds with no split (Caltech, Princeton, JHU, Northwestern, UChicago) get no sentence and no enforcement.
  - No tips were added for gender or field of study: the evidence is in `research_notes/Pool calibration/findings.md`.
  - `standing` is a ranking step only; it no longer gates the decision (two gates made cliffs).
- **The decision is computed, not chosen** (`readerRubric.decide` in each school file, helpers in `lib/colleges/decide.ts`, applied by `computedDecision` in report.ts):
  - Why: two Stanford REA runs of one file had identical ratings (Eval 2−) and came back Accept and Defer, because the chair picked the decision freely and the guides said "usually".
  - The chair returns ratings plus `tip` (a hook or need the school acts on applies), `caseFor`, `intent` and, where a portfolio is required, `portfolioReady`. It returns no decision. `decide` maps those to the decision, so the same ratings always give the same result.
  - Each `decisionGuide` states exactly what its `decide` does, with no "usually". Change them together.
  - A required portfolio that doesn't read as ready caps the decision at the middle outcome (Blair: Reject).
  - Runs are never reused: every submission is read again.
- **Intent** ("applying just to apply"): the fit reader answers `intent: specific | generic | unknown` from what the application says about this school, the chair confirms it, and `generic` lowers the conditional bands in Regular Decision only (a conditional Accept becomes the middle outcome; the weakest middle case becomes Reject). No essays, or a school that asks nothing about itself, is `unknown` and changes nothing. Stanford, Harvard, Yale (which dropped "Why Yale" for 2026–27), Vanderbilt, Johns Hopkins and Carnegie Mellon set `noWhyUsEssay`, so a missing "why here" is never generic there. `specific` means the answer connects something the student has done to something at the school; courses, professors or programs named with nothing of the student's own attached are `generic` (`INTENT_RULE` in agents.ts, one text for the fit reader and the chair).
- **Fit is what the student has done, not their classes** (`fitEvidence`, `fitBands` and the fit reader's `cap` in agents.ts; `fromEssays` and `essayCap` in report.ts; findings in `research_notes/Pool calibration/fit_findings.md`):
  - Why: until Oct 2026 the fit reader was told to weigh "coursework and activities", so it listed the student's courses, repeated the activities and gave strong (≈8.2) to no-essay files that said nothing about the school. Vanderbilt's FIT came back 1 because its top anchor was "preparation and activities already point at the school's work", and in Regular Decision an Overall 2 there is Accept only with FIT 1 or a hook.
  - The fit reader reads what the student has done against what the school is distinctively for. Coursework is the Academics reader's; fit mentions it only for a missing requirement. Its own bands make "typical" the usual case.
  - It returns `basis: record | answers | preparation`, and `runAgent` caps the band: `preparation` at solid, no essays at strong. Pitt (`poolTier: "broad"`) keeps the older reading and no cap.
  - A rubric rating with `fromEssays` (FIT at Brown, Cornell, Georgetown, Northwestern, Rice and UChicago; UChicago's MIND) can't be better than 2 when the file has no essays: `buildReport` clamps it. Carnegie Mellon's and Vanderbilt's FIT don't rest on an essay, so their top anchor says preparation alone is a 2.
  - The chair is told to count each thing once: the fit and context notes aren't more evidence of rigor or accomplishment.
  - No extra penalty for a weak "why us": most of these schools don't consider interest. Left alone: the context reader's band, which follows the academics band (Stanford's HSR and Duke's CURR need rigor in context).
- **Reader bands**: readers pick `exceptional | strong | solid | typical | below` (optionally ±) and `runAgent` computes the 1–10 score from it (`parseBand`), because the two models used a free 1–10 scale differently (Reader 2 ran 1–2.4 points higher; academics was 7.6 vs 10 on the same file). When two readers are a band apart the chair is told to say whose reading it follows. The report shows each reader's own summary.
- **Letters and arts portfolio have no rating**: nobody can read or hear them. Their readers return `effect: boost | neutral | negative`, worked out from the file (letters: assumed positive; strength follows the strength of the file and how well the writer knows the work). The chair applies an effect as at most one ± step. No school card has a letters rating (SUP removed everywhere; Duke's REC removed and its total is out of 15). Princeton's REC is the reader's recommendation, not letters. The maker/research portfolio reader still gives a band.
- **Naming**: the pages say "Reader 1" (Claude), "Reader 2" (OpenAI) and "the chair" (`lib/eval/labels.ts`), and so do the note headings in the chair's prompt, so its comment doesn't name a vendor. Settings and the README say which is which.
- **Reader scores** are computed from the reader's band (see Reader bands below); letters and arts portfolio readers give an effect and no score.
- **Round** (`roundPolicy` in each college config) tells the chair and every reader how the round changes the read at that school. Stanford: REA is held to the same standard as RD (no early boost; the early pool is stronger), Defer is rare and only for genuinely competitive but undecided files, and Waitlist isn't a soft reject.
- **Transcript** (optional): extracted once at upload into `application.transcript.text`. The student can edit it, and the academics and context readers use it for course-by-course rigor.
- **± ratings** (`readerRubric.modifiers`, parsed by `parseRating` in report.ts):
  - Stanford (`minus-stronger`, default): `"3+"` = between 3 and 4, `"2-"` = between 1 and 2, `"1-"` = best possible.
  - Harvard (`plus-stronger`, its real convention): 2+ > 2 > 2−, and 1− still beats 2+.
- **Per-school calibration** (Stanford, Harvard, and every other school's rubric source, round default, testing and quirks): COLLEGES.md.
- **Cost**: every call's token usage, including hidden reasoning, is saved with the run (`cost_usd` and `usage` in `data/runs/<id>.json`) and the total is shown on the report. A full run is ≈40–50¢ with both keys.
  - Readers run at effort `low` and the chair (Opus) at `medium`. At `high`, Opus's billed thinking was the largest cost.
  - Prices are in `PRICES` (providers.ts).
  - **Prompt caching**: readers' prompts are ordered shared-first (system = `READER_GUIDE` + format, then file + facts, essays, and the reader's own job last) so Claude can cache the start; keep anything reader-specific out of the shared start. One essay-reading Claude reader starts first and the others wait for it to begin streaming (`CACHE_LEAD_MS`), because a cache entry can only be read from then on. OpenAI caches automatically. The chair isn't cached.
- **Autofill** (`lib/autofill.ts`, one `gpt-6-luna` call, target <½¢): pasted text → activity/honor rows, copied verbatim by default.
  - The code cuts the paste into numbered segments (`segmentPaste`), the model says which segments make up each field, and the code joins them (`fromSegments`), so nothing is reworded. Rough notes and résumés use `rewrite` mode, where the model writes the fields.
  - Text pasted with the Common App's own labels never reaches the model (`parseLabelledActivities`).
  - Results fill blank rows and never replace what was typed. Test several layouts after any prompt change.
- **PDF import** (`lib/import.ts`, `lib/commonapp-pdf.ts`): the Common App's own PDF preview is read by its layout, with no model; one small call only pairs its college questions with ours. Any other PDF is read by one model call. The file is never stored.
- **Enforced in code**:
  - the TEST rating is computed (`facts.ts`), never by the LLM;
  - the decision must be allowed for the round;
  - ratings are clamped to their scales;
  - a rubric's `total` (Duke's four rated categories) is summed from the clamped ratings, never by the LLM;
  - the decision itself (`readerRubric.decide`), from the clamped ratings and the chair's yes/no answers;
  - reader scores, from the band each reader picks.

### "Thinking out loud" (live feed)
- **OpenAI** writes reader notes as prose, then `===JSON===`, then JSON. The prose streams to the run's events file.
- **Claude** returns JSON whose first field `notes` is its written reader comment. `notesSplitter` streams that field as it arrives.
- **Do not** ask Claude to "think out loud" or narrate its reasoning before answering. That trips Anthropic's `reasoning_extraction` safety filter (every reader was refused in testing). A written reader comment as part of the deliverable is fine.
- Events are buffered and flushed every ~750ms. The page polls, so reloading or leaving and coming back just replays them.

### Background execution
`after()` runs the committee after the POST responds (a typical run takes ~35–60s). If the server stops mid-run, `failIfStale` marks the run failed after 4 minutes without activity and the page offers "Run again". One run at a time.

### Security
There is no sign-in, so whoever can reach the server can read every application and spend the keys. What prevents that:
- `npm run dev` and `npm start` listen on 127.0.0.1 only.
- `proxy.ts` refuses any Host but localhost (this stops DNS rebinding) and any write whose Origin isn't the app itself.
- Keys are never sent to the browser or written to a log. Files under `data/` are readable by their owner only.
- Run ids and college ids are checked before they become file paths (`lib/store.ts`).
- Prompt injection: `FILE_IS_DATA` (agents.ts) is in every reader's and the chair's prompt, and bands, ratings and the decision are checked or computed outside the model.

Don't loosen these to make hosting easier: a hosted version needs accounts and per-user storage first.

## Conventions
- Required-field rules live only in `lib/validate.ts` (used by both the form and the API).
- Rubric anchors (`lib/colleges/<school>.ts`) and the chair weighting (`lib/eval/report.ts`) define what results mean; change them deliberately.
- Model ids are in `lib/llm/providers.ts` and can be overridden with env vars (`.env.example`).
- Claude calls use `fallbacks: "default"` (beta `server-side-fallback-2026-07-01`) and adaptive thinking; `stop_reason: "refusal"` throws `RefusalError`.
- Per-school numbers and what to recheck each cycle: COLLEGES.md.
- Supplement ids are prefixed per school (`bc_*`, `yale_*`…), since each draft keys its supplements by id.
- Never commit a real application, a report or a key, and don't use real people's details as examples.
