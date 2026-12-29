import Link from "next/link";
import { getCollege } from "@/lib/colleges";
import { roundLabel } from "@/lib/colleges/rounds";
import { failIfStale } from "@/lib/eval/stale";
import { isLive, listRuns } from "@/lib/store";
import AutoRefresh from "./AutoRefresh";

const STATUS: Record<string, string> = { queued: "Starting…", running: "In committee…", error: "Failed" };

export default function History() {
  const past = listRuns().map(failIfStale);

  return (
    <>
      <section className="card">
        <AutoRefresh active={past.some(isLive)} />
        <h2>
          Your chances <small>{past.length} evaluations</small>
        </h2>
        {!past.length && (
          <p className="muted">
            No evaluations yet. <Link href="/portal">Fill in your application</Link> and hit Get chanced.
          </p>
        )}
        {!!past.length && (
          <div className="pastlist">
            {past.map((e, i) => {
              const college = getCollege(e.college_id);
              const round = roundLabel(college, e.input);
              // Penn-style program applicants: show which program the run was for
              const program = college?.programs?.find((p) => p.id === e.input.program)?.short;
              const live = isLive(e);
              const result =
                e.status === "done" ? e.report?.decision ?? (e.report?.overall != null ? `${e.report.overall.toFixed(2)}/10` : "Done") : STATUS[e.status];
              return (
                <Link key={e.id} href={`/portal/history/${e.id}`} className={`pastrow${live ? " live-row" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                  <span className="pastidx">{String(past.length - i).padStart(3, "0")}</span>
                  <span>
                    {college?.name ?? e.college_id} <span className="muted small">· {round}{program ? ` · ${program}` : ""}</span>
                    {e.report?.headline && <span className="muted small pasthead">{e.report.headline}</span>}
                  </span>
                  <span className="muted mono small pastdate">{new Date(e.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</span>
                  <strong className={`result-tag ${live ? "running" : `decision-${String(result).toLowerCase().replace(/\W+/g, "-")}`}`}>{result}</strong>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
