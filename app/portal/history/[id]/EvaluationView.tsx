"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AGENTS } from "@/lib/eval/agents";
import { formatRating, type Report } from "@/lib/eval/report";
import { getCollege, type CollegeConfig } from "@/lib/colleges";
import { roundLabel } from "@/lib/colleges/rounds";
import CountUp from "@/app/_ui/CountUp";
import RunDialog from "../../RunDialog";
import ShareDialog from "./ShareDialog";
import { READER_LABEL } from "@/lib/eval/labels";
import { placementLine } from "@/lib/share-view";

type Ev = { id: number; agent: string; provider: string | null; kind: "status" | "thinking" | "result" | "error"; content: string };
type Evaluation = {
  id: string;
  college_id: string;
  status: "queued" | "running" | "done" | "error";
  report: Report | null;
  error: string | null;
  cost_usd: number | null;
  input: { round?: "early" | "regular"; earlyRound?: string; hasEssays?: boolean } | null;
  created_at: string;
};

/** reader scores: up to two decimals ("7.25", "8") */
const fmtScore = (n: number) => String(Math.round(n * 100) / 100);
/** letters and the arts portfolio can't be read or heard, so their readers give an effect instead of a score */
const EFFECT_LABEL: Record<string, string> = { boost: "Boost", neutral: "Neutral", negative: "Negative" };
const AGENT_LABEL: Record<string, string> = { ...Object.fromEntries(AGENTS.map((a) => [a.id, a.label])), chair: "Committee chair" };

interface Stream {
  key: string;
  agent: string;
  provider: string | null;
  text: string;
  result?: { score?: number; effect?: string; summary: string };
  error?: string;
}

export default function EvaluationView({ id }: { id: string }) {
  const router = useRouter();
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [events, setEvents] = useState<Ev[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const lastId = useRef(0);

  // Poll for new events until the job finishes. Reloading just replays from event 0.
  useEffect(() => {
    let stop = false;
    let timer: ReturnType<typeof setTimeout>;
    async function tick() {
      try {
        const res = await fetch(`/api/evaluations/${id}?after=${lastId.current}`, { cache: "no-store" });
        const j = await res.json();
        if (!res.ok) throw new Error(j.error);
        if (j.events.length) {
          lastId.current = j.events[j.events.length - 1].id;
          setEvents((xs) => [...xs, ...j.events]);
        }
        setEvaluation(j.evaluation);
        if (j.evaluation.status === "done" || j.evaluation.status === "error") return;
      } catch (e: any) {
        setLoadError(e.message ?? String(e));
      }
      if (!stop) timer = setTimeout(tick, 1000);
    }
    tick();
    return () => {
      stop = true;
      clearTimeout(timer);
    };
  }, [id]);

  const { streams, status } = useMemo(() => {
    const map = new Map<string, Stream>();
    let status = "";
    for (const e of events) {
      if (e.kind === "status") {
        status = e.content;
        continue;
      }
      if (e.agent === "committee") {
        if (e.kind === "error") status = e.content;
        continue;
      }
      const key = `${e.agent}|${e.provider}`;
      const s = map.get(key) ?? { key, agent: e.agent, provider: e.provider, text: "" };
      if (e.kind === "thinking") s.text += e.content;
      if (e.kind === "result") s.result = JSON.parse(e.content);
      if (e.kind === "error") s.error = e.content;
      map.set(key, s);
    }
    return { streams: [...map.values()], status };
  }, [events]);

  const college = evaluation ? getCollege(evaluation.college_id) : undefined;
  const running = !evaluation || evaluation.status === "queued" || evaluation.status === "running";
  const readers = streams.filter((s) => s.agent !== "chair");
  const chair = streams.find((s) => s.agent === "chair");

  // "Run again" is a new run: it asks first, like the form's button.
  const [confirming, setConfirming] = useState(false);
  const runAgain = () => setConfirming(true);
  const [sharing, setSharing] = useState(false);

  // Two clicks: the first arms the button, the second deletes.
  const [del, setDel] = useState<"idle" | "armed" | "busy">("idle");
  async function deleteRun() {
    if (del === "idle") return setDel("armed");
    setDel("busy");
    const res = await fetch(`/api/evaluations/${id}`, { method: "DELETE", headers: { "content-type": "application/json" }, body: "{}" }).catch(() => null);
    if (res?.ok) return router.push("/portal/history");
    const j = await res?.json().catch(() => ({}));
    setDel("idle");
    setLoadError(j?.error ?? "Couldn't delete this run");
  }

  const feed = (
    <>
      <div className="feed">
        {readers.map((s) => (
          <ThinkingCard key={s.key} s={s} live={running} />
        ))}
      </div>
      {chair && <ThinkingCard s={chair} live={running} wide />}
    </>
  );

  return (
    <>
      <div className="entryhead">
        <Link href="/portal/history" className="btn">← All history</Link>
        {evaluation && (
          <span className="tag">
            {college?.name ?? evaluation.college_id} · {roundLabel(college, evaluation.input)} ·{" "}
            {new Date(evaluation.created_at).toLocaleString(undefined, { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })}
          </span>
        )}
        <Link href="/portal" className="btn">Edit application</Link>
      </div>
      {loadError && <div className="warn">⚠ {loadError}</div>}
      {confirming && evaluation?.input && <RunDialog application={evaluation.input} collegeName={college?.name} onClose={() => setConfirming(false)} />}
      {sharing && evaluation?.report && (
        <ShareDialog
          report={evaluation.report}
          collegeName={college?.name ?? ""}
          round={roundLabel(college, evaluation.input)}
          placement={evaluation.report.placement ? placementLine(evaluation.report.placement, evaluation.report.decision) : undefined}
          onClose={() => setSharing(false)}
        />
      )}

      {running && (
        <section className="card">
          <h2>
            <span>The committee is reading{college ? ` for ${college.name}` : ""}</span>
            <span className="live"><i />Live</span>
          </h2>
          <Progress readers={readers} chair={chair} />
          <p className="muted">
            {status || "Starting…"} This run is saved in your History — you can reload, leave, or go back to History; it keeps running and the results will be waiting here.
          </p>
        </section>
      )}

      {evaluation?.status === "error" && (
        <div className="warn">
          <strong>The evaluation failed.</strong> {evaluation.error}
          <div style={{ marginTop: 10 }}>
            <button onClick={runAgain}>↻ Run again</button>
          </div>
        </div>
      )}

      {evaluation?.status === "done" && evaluation.report && <ReportView r={evaluation.report} college={college} noEssays={evaluation.input?.hasEssays === false} cost={evaluation.cost_usd} onShare={() => setSharing(true)} />}

      {running ? (
        feed
      ) : (
        streams.length > 0 && (
          <details className="card">
            <summary>How the committee got here — every reader’s notes</summary>
            <div style={{ marginTop: 16 }}>{feed}</div>
          </details>
        )
      )}

      {!running && (
        <p className="delrun">
          <button type="button" className="danger" onClick={deleteRun} disabled={del === "busy"} onBlur={() => del === "armed" && setDel("idle")}>
            {del === "busy" ? "Deleting…" : del === "armed" ? "Click again to delete for good" : "Delete this run"}
          </button>
          <span className="muted small">Removes this run&apos;s saved copy of your application, the reader notes and the report.</span>
        </p>
      )}
    </>
  );
}

function ThinkingCard({ s, live, wide }: { s: Stream; live: boolean; wide?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const writing = live && (s.agent === "chair" || (!s.result && !s.error));
  useEffect(() => {
    if (live && box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [s.text, live]);
  return (
    <div className={`think${wide ? " wide" : ""}${writing ? " active" : ""}`}>
      <div className="thinkhead">
        <span>
          {AGENT_LABEL[s.agent] ?? s.agent}
          {s.agent !== "chair" && <> · {READER_LABEL[s.provider as keyof typeof READER_LABEL] ?? "Reader"}</>}
        </span>
        {s.result && <span className="score">{s.result.score != null ? `${fmtScore(s.result.score)}/10` : EFFECT_LABEL[s.result.effect ?? ""] ?? "—"}</span>}
        {s.error && <span className="failed">failed</span>}
        {writing && !s.result && !s.error && <span className="writing">writing…</span>}
      </div>
      <div className="thinkbody" ref={box}>
        {s.text}
        {writing && <span className="cursor" aria-hidden="true" />}
        {s.error && <p className="muted">({s.error})</p>}
      </div>
    </div>
  );
}

function ReportView({ r, college, noEssays, cost, onShare }: { r: Report; college?: CollegeConfig; noEssays?: boolean; cost: number | null; onShare: () => void }) {
  const collegeName = college?.name ?? "";
  // reader columns in Reader 1, Reader 2 order, from whoever actually read
  const readerCols = (Object.keys(READER_LABEL) as (keyof typeof READER_LABEL)[]).filter((p) => r.agents.some((a) => a.reads.some((x) => x.provider === p)));
  return (
    <>
      <section className="card">
        <div className="result-hero">
          <div className={`stamp ${r.decision ? `decision-${r.decision.toLowerCase().replace(/\W+/g, "-")}` : ""}`}>
            {r.mode === "rubric" ? r.decision?.toUpperCase() : (
              <>
                <CountUp to={r.overall ?? 0} decimals={2} />
                <small>/10</small>
              </>
            )}
          </div>
          <div>
            <div className="hero-school">{collegeName}</div>
            <p className="muted small" style={{ margin: "2px 0 0" }}>An AI estimate from our mock committee. Not an admissions decision, and not from {collegeName}.</p>
            {r.placement && <p className="hero-placement">{placementLine(r.placement, r.decision)}</p>}
            {r.honors && (
              <>
                <p className="hero-placement">{r.honors.name.replace(/^the /, "")}: {r.honors.outlook}</p>
                {r.honors.why && <p className="muted small" style={{ margin: "4px 0 0" }}>{r.honors.why} A separate decision, made after admission.</p>}
              </>
            )}
            <p className="hero-headline">{r.headline}</p>
            <p className="hero-share">
              <button type="button" onClick={onShare}>Share this read ↗</button>
              {cost != null && <span className="muted small">This read cost about ${cost.toFixed(2)} in API calls.</span>}
            </p>
          </div>
        </div>
      </section>

      {r.ratings && (
        <section className="card">
          <h2>
            Reader ratings <small>{ratingsKey(college?.readerRubric)}</small>
          </h2>
          <RatingsTable rows={r.ratings.filter((x) => !x.secondary)} />
          {r.total && (
            <p style={{ margin: "12px 0 0" }}>
              <strong>{r.total.label}: {r.total.value} / {r.total.max}</strong>{" "}
              <span className="muted small">({college?.readerRubric?.total?.of.join(" + ")})</span>
            </p>
          )}
          {r.ratings.some((x) => x.secondary) && (
            <details style={{ marginTop: 12 }}>
              <summary className="muted small">Other ratings (weigh less in the decision)</summary>
              <RatingsTable rows={r.ratings.filter((x) => x.secondary)} />
            </details>
          )}
          {college?.readerRubric?.note && <p className="muted small" style={{ marginTop: 12 }}>{college.readerRubric.note}</p>}
        </section>
      )}

      <section className="card">
        <h2>Reader’s comment</h2>
        <p className="readercomment">{r.readerComment}</p>
        <div className="cols" style={{ marginTop: 20 }}>
          <div className="pos"><strong>Strengths</strong><ul className="tight">{r.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul></div>
          <div className="neg"><strong>Concerns</strong><ul className="tight">{r.concerns.length ? r.concerns.map((s, i) => <li key={i}>{s}</li>) : <li>None significant.</li>}</ul></div>
        </div>
        <div className="changeit">
          <strong>What would change this</strong>
          <ul className="tight">{r.whatWouldChangeIt.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
      </section>

      <section className="card">
        <h2>
          Specialist reads <small>each section read by two models independently</small>
        </h2>
        <table>
          <thead>
            <tr>
              <th>Section</th>
              {readerCols.map((p) => <th key={p} style={{ textAlign: "right" }}>{READER_LABEL[p]}</th>)}
            </tr>
          </thead>
          <tbody>
            {r.agents.map((a, i) => (
              <tr key={a.id}>
                <td>
                  {a.label}
                  {/* each reader's own summary: one summary beside two different scores read as a contradiction */}
                  {a.reads.map((read) => (
                    <div className="muted small" key={read.provider}>
                      {a.reads.length > 1 && <strong>{READER_LABEL[read.provider]}: </strong>}
                      {read.summary}
                    </div>
                  ))}
                </td>
                {readerCols.map((p) => {
                  const read = a.reads.find((x) => x.provider === p);
                  return (
                    <td className="num" key={p} title={read?.summary}>
                      {!read ? "—" : read.score != null ? `${fmtScore(read.score)}/10` : EFFECT_LABEL[read.effect ?? ""] ?? "—"}
                      {read?.score != null && <span className="scorebar"><i style={{ "--w": `${read.score * 10}%`, "--i": i } as React.CSSProperties} /></span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        {r.caveats.length > 0 && (
          <div style={{ marginTop: 14 }}>
            <strong>What this read couldn’t see</strong>
            <ul className="tight muted">{r.caveats.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
        )}
        {noEssays && (
          <p className="notice">
            No essays were submitted, so the readers assumed yours are typical of {college?.name ?? "the school"}&apos;s applicants: neutral, not held against you and not counted in your favor. If your essays are a strength, add them and run again for a more accurate read.
          </p>
        )}
        <p className="muted small" style={{ marginTop: 14 }}>
          Each section is read independently by {readerCols.map((p) => READER_LABEL[p]).join(" and ")}; the chair weighs every read and makes the call. This is an AI simulation of a committee read, not a real admissions decision.
        </p>
      </section>
    </>
  );
}

/** How to read this school's scale: which end is strongest and what + / − mean. */
function ratingsKey(rubric: CollegeConfig["readerRubric"]) {
  const best = rubric?.best === "high" ? `${Math.max(...rubric.ratings.map((x) => x.max))} = strongest` : "1 = strongest";
  if (rubric?.modifiers === "none") return best;
  return `${best} · ${rubric?.modifiers === "plus-stronger" ? "+ a bit stronger, − a bit weaker" : "− a bit stronger, + a bit weaker"}`;
}

function RatingsTable({ rows }: { rows: NonNullable<Report["ratings"]> }) {
  return (
    <table>
      <tbody>
        {rows.map((x) => (
          <tr key={x.id}>
            <td style={{ width: 76 }}><span className="ratingid">{x.id}</span></td>
            <td>
              {x.label}
              {x.why && <div className="muted small">{x.why}</div>}
            </td>
            <td className="num">
              <span className="rating">
                {Array.from({ length: x.max }, (_, i) => (
                  <i key={i} className={i + 1 === x.value ? "on" : ""} style={{ "--i": i } as React.CSSProperties} />
                ))}
              </span>
              <strong>{formatRating(x)}</strong> / {x.max}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Readers that have reported vs. started, plus the chair, as a segmented strip. */
function Progress({ readers, chair }: { readers: Stream[]; chair?: Stream }) {
  const done = readers.filter((s) => s.result || s.error).length;
  return (
    <>
      <div className="progress" aria-hidden="true">
        {readers.map((s) => <i key={s.key} className={s.result || s.error ? "done" : "writing"} />)}
        {readers.length === 0 && <i className="writing" />}
        <i className={chair ? "writing" : ""} />
      </div>
      <span className="progress-label">
        {readers.length ? `${done}/${readers.length} readers in` : "Assembling the committee"}
        {chair ? " · chair deciding" : ""}
      </span>
    </>
  );
}

