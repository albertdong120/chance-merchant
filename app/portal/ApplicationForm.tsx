"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import RunDialog from "./RunDialog";
import Combo from "@/app/_ui/Combo";
import { COLLEGES, alternativeOffers, groupProgress, residencyFor, activeSupplements, artsPortfolioKinds, chosenProgram, earlyBlocked, extraPortfolio, getCollege, majorsFor, offersSecondChoice, programKeepsSchool, recommenderGuidance, recommenderTypesFor, requiredFor, requiredPortfolio, reviewsArtsPortfolio, roundName, roundValue, roundsFor, secondChoicePortfolio, secondChoiceSchool, singleDegreeSchool, splitRound, testingFor, type CollegeConfig, type SchoolHook, type SupplementPrompt } from "@/lib/colleges";
import {
  ACTIVITY_GRADES,
  ACTIVITY_TYPES,
  ApplicationSchema,
  PARENT_EDUCATION,
  PORTFOLIO_KINDS,
  RECOMMENDER_TYPES,
  type Application,
  type Parent,
  type PortfolioKind,
  type RecommenderType,
  type Transcript,
} from "@/lib/types";
import { missingFields } from "@/lib/validate";
import type { ImportResult } from "@/lib/import";

type Timing = "" | "school_year" | "school_break" | "all_year";
type Act = {
  type: string;
  description: string;
  organization: string;
  hasRole: boolean | null;
  role: string;
  grades: number[];
  timing: Timing;
  hoursPerWeek: string;
  weeksPerYear: string;
};
type Hon = { name: string; level: "school" | "regional" | "state" | "national" | "international"; grades: number[] };
type Rec = { type: RecommenderType; subject: string; relationship: string };

type Form = {
  collegeId: string | null;
  round: "early" | "regular";
  earlyRound: string; // which early round, at schools with several (earlyRounds)
  // schools with undergradSchools/programs (Penn); saved per school like round and majors
  undergradSchool: string;
  program: string;
  alternateSchool: string;
  alternateEarly: boolean;
  // answers the application needs before another offer of admission can be made (AlternativeOffer.ask); saved per school
  offers: Record<string, string>;
  // universities that take a second choice (Carnegie Mellon); saved per school too
  secondSchool: string;
  secondMajor: string;
  secondPortfolio: string;
  majors: string[];
  gpaType: "unweighted" | "weighted";
  gpa: string;
  gpaScale: string;
  // the University of California's own GPA; asked only where college.ucGpa, saved in the shared profile
  ucGpa: { unweighted: string; capped: string; weighted: string };
  testType: "sat" | "act" | "none";
  testScore: string;
  mathScore: string; // SAT Math / ACT Math, matching testType
  schoolTestAvg: string; // the high school's average on the same test; asked only where college.localNormsTesting
  classRankPercent: string;
  apIbCoursesTaken: string;
  apIbCoursesOffered: string;
  transcript: Transcript | null;
  schoolType: Application["schoolType"];
  country: string;
  state: string;
  schoolContext: string;
  schoolChange: string;
  parents: Parent[];
  hooks: { firstGen: boolean; lowIncome: boolean; legacy: boolean; facultyStaffChild: boolean; recruitedAthlete: boolean; siblingAttends: boolean };
  acts: Act[];
  hons: Hon[];
  recs: Rec[];
  portfolioOn: boolean;
  portfolio: { kind: PortfolioKind; url: string; description: string };
  makerOn: boolean;
  maker: { url: string; description: string };
  researchOn: boolean;
  research: { url: string; mentor: string; description: string };
  paper: { course: string; grade: string; description: string };
  additional: string;
  hasEssays: boolean;
  ps: string;
  supps: Record<string, string>;
  // form-only state (application.ui), saved so a reload restores it
  folded: { acts: boolean; hons: boolean; recs: boolean; essays: boolean };
  transcriptOpen: boolean;
};

// Common App character limits (+ our own for the MIT-style portfolios)
const LIMIT = { description: 150, organization: 100, role: 50, honor: 100, recSubject: 60, recRelationship: 200, portfolio: 1000, maker: 1500 };
const TIMINGS: [Timing, string][] = [["school_year", "During the school year"], ["school_break", "During school break"], ["all_year", "All year"]];
const GRADE_LABEL = (g: number) => (g === 13 ? "After graduating high school" : `${g}th grade`);
const ORDINAL = ["1st", "2nd", "3rd", "4th", "5th"];
const wc = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);
const str = (n: number | undefined) => (n == null ? "" : String(n));

const blankAct = (): Act => ({ type: "", description: "", organization: "", hasRole: null, role: "", grades: [], timing: "", hoursPerWeek: "", weeksPerYear: "" });
const blankHon = (): Hon => ({ name: "", level: "school", grades: [] });
const blankRec = (type: RecommenderType = "teacher"): Rec => ({ type, subject: "", relationship: "" });

// Autofill and the Common App import add rows the same way: what the student typed stays, new rows take the place
// of blank ones (up to the Common App's 10 and 5), and a row already in the list isn't added twice.
const rowKey = (...xs: string[]) => xs.join("|").toLowerCase().replace(/\s+/g, " ").trim();
function mergeActs(acts: Act[], list: Application["activities"]) {
  const kept = acts.filter((a) => a.type || a.description.trim() || a.organization.trim() || a.role.trim());
  const have = new Set(kept.map((a) => rowKey(a.organization, a.description)));
  const news = list.filter((a) => !have.has(rowKey(a.organization, a.description)));
  const add: Act[] = news.slice(0, 10 - kept.length).map((a) => ({ ...a, timing: a.timing as Timing, hasRole: a.role ? true : null, hoursPerWeek: str(a.hoursPerWeek), weeksPerYear: str(a.weeksPerYear) }));
  return { rows: [...kept, ...add], found: list.length, fresh: news.length, added: add.length };
}
function mergeHons(hons: Hon[], list: Application["honors"]) {
  const kept = hons.filter((h) => h.name.trim());
  const have = new Set(kept.map((h) => rowKey(h.name)));
  const news = list.filter((h) => !have.has(rowKey(h.name)));
  const add = news.slice(0, 5 - kept.length);
  return { rows: [...kept, ...add], found: list.length, fresh: news.length, added: add.length };
}

/**
 * The formatted copy of a paste (from Google Docs, Word, Pages…) as plain text with bold marked **…**, so autofill
 * can tell a headline from a description. Null when nothing in it is bold. Google Docs wraps a whole paste in
 * <b style="font-weight:normal">, so the style decides before the tag does.
 */
function markBold(html: string): string | null {
  const doc = new DOMParser().parseFromString(html, "text/html");
  let out = "", any = false;
  const BLOCK = /^(P|DIV|LI|TR|H[1-6]|BLOCKQUOTE|UL|OL|TABLE)$/;
  const weight = (el: HTMLElement, inherited: boolean) => {
    const w = el.style.fontWeight;
    if (w) return w === "bold" || w === "bolder" || Number(w) >= 600;
    return inherited || /^(B|STRONG|H[1-6])$/.test(el.tagName);
  };
  const walk = (n: Node, bold: boolean) => {
    if (n.nodeType === Node.TEXT_NODE) {
      const t = (n.textContent ?? "").replace(/\s+/g, " ");
      if (!t.trim()) return void (out += t);
      if (bold) any = true;
      out += bold ? t.replace(/^(\s*)(.*?)(\s*)$/, "$1**$2**$3") : t;
      return;
    }
    if (!(n instanceof HTMLElement)) return;
    if (n.tagName === "BR") return void (out += "\n");
    if (/^(STYLE|SCRIPT|HEAD|TITLE)$/.test(n.tagName)) return;
    const b = weight(n, bold);
    n.childNodes.forEach((c) => walk(c, b));
    if (BLOCK.test(n.tagName)) out += "\n";
    else if (n.tagName === "TD") out += "\t";
  };
  walk(doc.body, false);
  if (!any) return null;
  // neighbouring bold runs ("**Org,** **Role**") join into one
  return out.replace(/\*\*(\s*)\*\*/g, "$1").replace(/[ \t]*\n[ \t]*/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

const blankForm = (): Form => ({
  collegeId: null,
  round: "regular",
  earlyRound: "",
  undergradSchool: "",
  program: "",
  alternateSchool: "",
  alternateEarly: true,
  offers: {},
  secondSchool: "",
  secondMajor: "",
  secondPortfolio: "",
  majors: ["", "", ""],
  gpaType: "unweighted",
  gpa: "",
  gpaScale: "",
  ucGpa: { unweighted: "", capped: "", weighted: "" },
  testType: "sat",
  testScore: "",
  mathScore: "",
  schoolTestAvg: "",
  classRankPercent: "",
  apIbCoursesTaken: "",
  apIbCoursesOffered: "",
  transcript: null,
  schoolType: "public",
  country: "United States",
  state: "",
  schoolContext: "",
  schoolChange: "",
  parents: [{ occupation: "", education: "" }, { occupation: "", education: "" }],
  hooks: { firstGen: false, lowIncome: false, legacy: false, facultyStaffChild: false, recruitedAthlete: false, siblingAttends: false },
  acts: [blankAct(), blankAct(), blankAct()],
  hons: [blankHon()],
  recs: [blankRec("counselor"), blankRec("teacher"), blankRec("teacher")],
  portfolioOn: false,
  portfolio: { kind: "music", url: "", description: "" },
  makerOn: false,
  maker: { url: "", description: "" },
  researchOn: false,
  research: { url: "", mentor: "", description: "" },
  paper: { course: "", grade: "", description: "" },
  additional: "",
  hasEssays: false,
  ps: "",
  supps: {},
  folded: { acts: false, hons: false, recs: false, essays: false },
  transcriptOpen: false,
});

/**
 * Like the real Common App, one profile is shared by every school. Only these
 * are saved per school: round, school/program choice, majors, supplements, and the hooks that name a
 * specific school (legacy *at Harvard* isn't legacy at Stanford). Schools with
 * their own application (MIT) still read the shared profile; they just skip
 * what they don't ask for (e.g. the personal statement), which stays saved.
 */
const SCHOOL_HOOKS: readonly SchoolHook[] = ["legacy", "facultyStaffChild", "recruitedAthlete", "siblingAttends"];

/** The shared profile from `shared` + `id`'s own school-specific answers (blank for a new school). */
function forCollege(shared: Form, id: string, own: Form | null): Form {
  const s = own ?? blankForm();
  const hooks = { ...shared.hooks };
  for (const k of SCHOOL_HOOKS) hooks[k] = s.hooks[k];
  const { round, earlyRound, undergradSchool, program, alternateSchool, alternateEarly, offers, secondSchool, secondMajor, secondPortfolio, majors, supps } = s;
  return { ...shared, collegeId: id, round, earlyRound, undergradSchool, program, alternateSchool, alternateEarly, offers, secondSchool, secondMajor, secondPortfolio, majors, supps, hooks };
}

/** UI form → the raw object ApplicationSchema parses (numbers may still be strings). */
function toPayload(f: Form) {
  return {
    collegeId: f.collegeId ?? "stanford",
    round: f.round,
    earlyRound: f.earlyRound,
    undergradSchool: f.undergradSchool,
    program: f.program,
    alternateSchool: f.alternateSchool,
    alternateEarly: f.alternateEarly,
    offers: f.offers,
    secondSchool: f.secondSchool,
    secondMajor: f.secondMajor,
    secondPortfolio: f.secondPortfolio,
    majors: f.majors.filter(Boolean),
    gpaUnweighted: f.gpaType === "unweighted" ? f.gpa : "",
    gpaWeighted: f.gpaType === "weighted" ? f.gpa : "",
    gpaWeightedScale: f.gpaType === "weighted" ? f.gpaScale : "",
    ucGpa: f.ucGpa,
    satTotal: f.testType === "sat" ? f.testScore : "",
    actComposite: f.testType === "act" ? f.testScore : "",
    satMath: f.testType === "sat" ? f.mathScore : "",
    actMath: f.testType === "act" ? f.mathScore : "",
    schoolTestAvg: f.testType === "none" ? "" : f.schoolTestAvg,
    classRankPercent: f.classRankPercent,
    apIbCoursesTaken: f.apIbCoursesTaken,
    apIbCoursesOffered: f.apIbCoursesOffered,
    transcript: f.transcript,
    schoolType: f.schoolType,
    country: f.country,
    state: f.state,
    schoolContext: f.schoolContext,
    schoolChange: f.schoolChange,
    parents: f.parents.filter((p) => p.occupation.trim() || p.education),
    ...f.hooks,
    activities: f.acts.map((a) => ({ ...a, role: a.hasRole ? a.role : "" })),
    honors: f.hons,
    recommenders: f.recs,
    portfolio: f.portfolioOn ? f.portfolio : null,
    makerPortfolio: f.makerOn ? f.maker : null,
    researchSupplement: f.researchOn ? f.research : null,
    gradedPaper: f.paper.course.trim() || f.paper.grade.trim() || f.paper.description.trim() ? f.paper : null,
    additionalInfo: f.additional,
    hasEssays: f.hasEssays,
    essays: { personalStatement: f.ps, supplements: f.supps },
    ui: { gpaType: f.gpaType, testType: f.testType, folded: f.folded, transcriptOpen: f.transcriptOpen },
  };
}

/** Saved Application → UI form. */
function fromApplication(a: Application): Form {
  const f = blankForm();
  const pad = <T,>(xs: T[], n: number, make: () => T) => (xs.length >= n ? xs : [...xs, ...Array.from({ length: n - xs.length }, make)]);
  return {
    ...f,
    collegeId: a.collegeId,
    round: a.round,
    earlyRound: a.earlyRound,
    undergradSchool: a.undergradSchool,
    program: a.program,
    alternateSchool: a.alternateSchool,
    alternateEarly: a.alternateEarly,
    offers: a.offers,
    secondSchool: a.secondSchool,
    secondMajor: a.secondMajor,
    secondPortfolio: a.secondPortfolio,
    majors: pad(a.majors, 3, () => ""),
    // the saved choice; drafts from before it was saved fall back to whichever value is filled in
    gpaType: a.ui.gpaType ?? (a.gpaUnweighted == null && a.gpaWeighted != null ? "weighted" : "unweighted"),
    gpa: str(a.gpaUnweighted ?? a.gpaWeighted),
    gpaScale: str(a.gpaWeightedScale),
    ucGpa: { unweighted: str(a.ucGpa.unweighted), capped: str(a.ucGpa.capped), weighted: str(a.ucGpa.weighted) },
    testType: a.ui.testType ?? (a.satTotal == null && a.actComposite != null ? "act" : "sat"),
    testScore: str(a.satTotal ?? a.actComposite),
    mathScore: str(a.satTotal != null ? a.satMath : a.actMath),
    schoolTestAvg: str(a.schoolTestAvg),
    classRankPercent: str(a.classRankPercent),
    apIbCoursesTaken: str(a.apIbCoursesTaken),
    apIbCoursesOffered: str(a.apIbCoursesOffered),
    transcript: a.transcript,
    schoolType: a.schoolType,
    country: a.country,
    state: a.state,
    schoolContext: a.schoolContext,
    schoolChange: a.schoolChange,
    parents: pad(a.parents, 2, () => ({ occupation: "", education: "" })),
    hooks: {
      firstGen: a.firstGen,
      lowIncome: a.lowIncome,
      legacy: a.legacy,
      facultyStaffChild: a.facultyStaffChild,
      recruitedAthlete: a.recruitedAthlete,
      siblingAttends: a.siblingAttends,
    },
    // lists load exactly as saved: one the student emptied stays empty (a new draft's blank rows come from blankForm)
    acts: a.activities.map((x) => ({ ...x, timing: x.timing as Timing, hasRole: x.role ? true : x.hasRole, hoursPerWeek: str(x.hoursPerWeek), weeksPerYear: str(x.weeksPerYear) })),
    hons: a.honors,
    recs: a.recommenders,
    portfolioOn: !!a.portfolio,
    portfolio: a.portfolio ?? f.portfolio,
    makerOn: !!a.makerPortfolio,
    maker: a.makerPortfolio ?? f.maker,
    researchOn: !!a.researchSupplement,
    research: a.researchSupplement ?? f.research,
    paper: a.gradedPaper ?? f.paper,
    additional: a.additionalInfo,
    hasEssays: a.hasEssays,
    ps: a.essays.personalStatement,
    supps: a.essays.supplements,
    folded: a.ui.folded,
    transcriptOpen: a.ui.transcriptOpen,
  };
}

export interface SavedDraft {
  collegeId: string;
  data: unknown;
}

/**
 * One saved draft per college (applications table). Opens on the most recently
 * edited one. Switching colleges saves the current draft first, then keeps the
 * shared profile and swaps in the other college's own answers (forCollege), so
 * every draft picks up the latest shared profile when it's opened.
 */
export default function ApplicationForm({ drafts }: { drafts: SavedDraft[] }) {

  // collegeId → latest saved Application (newest first, as the server sorts them)
  const saved = useRef<Map<string, Application>>(new Map());
  const lastSaved = useRef<Map<string, string>>(new Map());
  const [form, setForm] = useState<Form>(() => {
    for (const d of drafts) {
      const p = ApplicationSchema.safeParse(d.data);
      if (!p.success) continue;
      saved.current.set(d.collegeId, p.data);
      lastSaved.current.set(d.collegeId, JSON.stringify(toPayload(fromApplication(p.data))));
    }
    const newest = saved.current.values().next().value;
    return newest ? fromApplication(newest) : blankForm();
  });
  const set = (patch: Partial<Form>) => setForm((f) => ({ ...f, ...patch }));
  const college: CollegeConfig | null = form.collegeId ? getCollege(form.collegeId) ?? null : null;
  const majors = college ? majorsFor(college, form) : { list: [], choices: 0 };
  const reqPortfolio = college ? requiredPortfolio(college, form) : undefined;
  // the SAT/ACT rule can be the chosen school's own (Carnegie Mellon)
  const testing = college ? testingFor(college, form) : null;
  // the kinds this college's arts supplement takes; a saved kind it doesn't take stays in the draft for other colleges
  const artsKinds = college ? artsPortfolioKinds(college, form) : [];
  const artsLimited = artsKinds.length < Object.keys(PORTFOLIO_KINDS).length;
  const artsKindNames = artsKinds.map((k) => PORTFOLIO_KINDS[k].toLowerCase());


  // ---- autosave ----
  // Saves ~0.8s after typing pauses, at least every 4s while typing nonstop,
  // immediately when switching college, and on tab close / navigation away.
  // Saves run one at a time so an older save can never land after a newer one, and
  // they coalesce: while a save is in flight, newer edits wait as ONE snapshot per
  // college (the newest), so a long typing burst never builds a backlog of stale saves.
  const [saveState, setSaveState] = useState<"idle" | "pending" | "saving" | "saved" | "error">("idle");
  const latest = useRef(form);
  latest.current = form;
  const chain = useRef<Promise<void>>(Promise.resolve());
  const waiting = useRef<Map<string, { f: Form; keepalive: boolean }>>(new Map());
  const dirtySince = useRef<number | null>(null);
  const retryTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const isDirty = (f: Form) => !!f.collegeId && JSON.stringify(toPayload(f)) !== lastSaved.current.get(f.collegeId);

  function saveNow(f: Form = latest.current, opts: { keepalive?: boolean } = {}): Promise<void> {
    const id = f.collegeId;
    if (!id) return chain.current;
    const queued = waiting.current.get(id);
    waiting.current.set(id, { f, keepalive: !!opts.keepalive || !!queued?.keepalive });
    if (queued) return chain.current; // the save already queued for this college will send this newer snapshot
    chain.current = chain.current.then(async () => {
      const next = waiting.current.get(id);
      waiting.current.delete(id);
      if (!next || !isDirty(next.f)) return;
      dirtySince.current = null; // the 4s max-wait restarts from this save
      const body = JSON.stringify(toPayload(next.f));
      setSaveState("saving");
      // keepalive lets the request finish even if the tab is closing; the timeout keeps a hung request from blocking every later save
      const res = await fetch("/api/application", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body,
        keepalive: next.keepalive,
        signal: AbortSignal.timeout(15000),
      }).catch(() => null);
      if (res?.ok) {
        lastSaved.current.set(id, body);
        const p = ApplicationSchema.safeParse(JSON.parse(body));
        if (p.success) saved.current.set(id, p.data);
        setSaveState(isDirty(latest.current) ? "pending" : "saved");
      } else {
        setSaveState("error");
        clearTimeout(retryTimer.current);
        retryTimer.current = setTimeout(() => void saveNow(), 5000); // retry with whatever is newest
      }
    });
    return chain.current;
  }

  useEffect(() => {
    if (!isDirty(form)) return;
    setSaveState("pending");
    dirtySince.current ??= Date.now();
    const wait = Math.max(0, Math.min(800, 4000 - (Date.now() - dirtySince.current)));
    const t = setTimeout(() => void saveNow(form), wait);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form]);

  // flush on tab hide/close and when leaving the portal page
  useEffect(() => {
    const flush = () => {
      if (isDirty(latest.current)) void saveNow(latest.current, { keepalive: true });
    };
    const onHide = () => document.visibilityState === "hidden" && flush();
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!isDirty(latest.current)) return;
      flush();
      e.preventDefault(); // browser asks "leave site?" only if a save is still outstanding
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", flush);
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", flush);
      window.removeEventListener("beforeunload", onBeforeUnload);
      clearTimeout(retryTimer.current);
      flush(); // unmount = client-side navigation (History, an evaluation…)
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function pickCollege(id: string) {
    if (id === form.collegeId) return;
    void saveNow(form); // don't lose edits still waiting on the debounce
    const own = saved.current.get(id);
    setForm(forCollege(form, id, own ? fromApplication(own) : null));
  }

  // ---- transcript upload ----
  const [upload, setUpload] = useState<{ busy: boolean; error: string | null }>({ busy: false, error: null });
  async function uploadTranscript(file: File) {
    setUpload({ busy: true, error: null });
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/transcript", { method: "POST", body }).catch(() => null);
    const j = await res?.json().catch(() => ({}));
    if (!res?.ok) return setUpload({ busy: false, error: j?.error ?? "Upload failed" });
    set({ transcript: { fileName: j.fileName, text: j.text } });
    setUpload({ busy: false, error: null });
  }
  async function removeTranscript() {
    const kept = form.transcript;
    if (!kept) return;
    set({ transcript: null });
    setUpload({ busy: false, error: null });
    // the transcript is part of the shared profile, so it's gone from every draft
    const res = await fetch("/api/transcript", { method: "DELETE", headers: { "content-type": "application/json" }, body: "{}" }).catch(() => null);
    if (res?.ok) return;
    // never show it as removed while a draft still has it
    set({ transcript: kept });
    setUpload({ busy: false, error: "Couldn't delete the transcript. It is still saved; try again." });
  }

  // ---- Common App import: one PDF fills every blank field it can; the file isn't stored anywhere ----
  const [imp, setImp] = useState<{ busy: boolean; error: string | null; note: string | null }>({ busy: false, error: null, note: null });
  async function importApplication(file: File) {
    setImp({ busy: true, error: null, note: null });
    const body = new FormData();
    body.append("file", file);
    body.append("collegeId", latest.current.collegeId ?? "");
    const res = await fetch("/api/import", { method: "POST", body }).catch(() => null);
    const j: ImportResult & { error?: string } = await res?.json().catch(() => ({}));
    if (!res?.ok) return setImp({ busy: false, error: j?.error ?? "Import failed", note: null });

    // only blank fields are filled: nothing the student typed is replaced
    const f = latest.current;
    const patch: Partial<Form> = {};
    const filled: string[] = [];
    const blank = (v: string) => !v.trim();
    if (j.gpa && blank(f.gpa)) {
      Object.assign(patch, { gpaType: j.gpa.weighted ? "weighted" : "unweighted", gpa: String(j.gpa.value), gpaScale: j.gpa.weighted && j.gpa.scale ? String(j.gpa.scale) : f.gpaScale });
      filled.push("GPA");
    }
    if (blank(f.testScore) && (j.satTotal || j.actComposite)) {
      const sat = !!j.satTotal;
      Object.assign(patch, { testType: sat ? "sat" : "act", testScore: String(sat ? j.satTotal : j.actComposite), mathScore: str(sat ? j.satMath : j.actMath) });
      filled.push(sat ? "SAT" : "ACT");
    }
    if (j.classRankPercent && blank(f.classRankPercent)) (patch.classRankPercent = String(j.classRankPercent)), filled.push("class rank");
    // the school's type and country have defaults, so they count as untouched while the state is still blank
    if (blank(f.state) && j.state) {
      Object.assign(patch, { state: j.state, ...(j.country && { country: j.country }), ...(j.schoolType && { schoolType: j.schoolType }) });
      filled.push("school");
    }
    if (j.schoolChange && blank(f.schoolChange)) (patch.schoolChange = j.schoolChange), filled.push("school changes");
    if (j.parents.length && f.parents.every((p) => !p.occupation.trim() && !p.education)) {
      patch.parents = [0, 1].map((i) => j.parents[i] ?? { occupation: "", education: "" });
      filled.push("parents");
    }
    const acts = mergeActs(f.acts, j.activities);
    if (acts.added) (patch.acts = acts.rows), filled.push(`${acts.added} ${acts.added === 1 ? "activity" : "activities"}`);
    const hons = mergeHons(f.hons, j.honors);
    if (hons.added) (patch.hons = hons.rows), filled.push(`${hons.added} ${hons.added === 1 ? "honor" : "honors"}`);
    if (j.personalStatement && blank(f.ps)) (patch.ps = j.personalStatement), filled.push("your personal statement");
    const supps = Object.fromEntries(Object.entries(j.supplements).filter(([id]) => blank(f.supps[id] ?? "")));
    const nSupps = Object.keys(supps).length;
    if (nSupps) (patch.supps = { ...f.supps, ...supps }), filled.push(`${nSupps} ${college?.name ?? "college"} ${nSupps === 1 ? "essay" : "essays"}`);
    if (patch.ps || nSupps) patch.hasEssays = true;
    if (j.additionalInfo && blank(f.additional)) (patch.additional = j.additionalInfo), filled.push("additional information");

    if (filled.length) set(patch);
    setImp({
      busy: false,
      error: null,
      note: filled.length
        ? `Filled in ${filled.join(", ")}. Check it over: AI can misplace things.`
        : "Nothing new to fill: everything we found is already in your form, or the file had nothing we could use.",
    });
  }

  // ---- autofill: a paste box each for activities and honors (one cheap model call per use, billed to the user) ----
  type FillKind = "activities" | "honors";
  const blankFill = { text: "", busy: false, error: null as string | null, note: null as string | null };
  const [fill, setFillState] = useState<Record<FillKind, typeof blankFill>>({ activities: blankFill, honors: blankFill });
  const setFill = (kind: FillKind, patch: Partial<typeof blankFill>) => setFillState((s) => ({ ...s, [kind]: { ...s[kind], ...patch } }));
  async function autofill(kind: FillKind) {
    setFill(kind, { busy: true, error: null, note: null });
    const res = await fetch("/api/autofill", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind, text: fill[kind].text }) }).catch(() => null);
    const j = await res?.json().catch(() => ({}));
    if (!res?.ok) return setFill(kind, { busy: false, error: j?.error ?? "Autofill failed" });

    // keep what the student typed; new rows take the place of blank ones, up to the Common App's 10 and 5
    const f = latest.current;
    let found = 0, fresh = 0, added = 0;
    if (kind === "activities") {
      const m = mergeActs(f.acts, j.activities ?? []);
      if (m.added) set({ acts: m.rows });
      [found, fresh, added] = [m.found, m.fresh, m.added];
    } else {
      const m = mergeHons(f.hons, j.honors ?? []);
      if (m.added) set({ hons: m.rows });
      [found, fresh, added] = [m.found, m.fresh, m.added];
    }
    const one = kind === "activities" ? "activity" : "honor";
    const max = kind === "activities" ? 10 : 5;
    const note = added
      ? `Added ${added} ${added === 1 ? one : kind}. Check ${added === 1 ? "it" : "them"} over: AI can misplace things.${fresh > added ? ` ${fresh - added} more didn't fit (the limit is ${max}).` : ""}`
      : fresh
        ? `Your list is already full (${max} ${kind}). Remove a row to make room.`
        : found
          ? "Those are already in your list."
          : `No ${kind} found in that.`;
    setFill(kind, added ? { ...blankFill, note } : { busy: false, note });
  }
  const autofillBox = (kind: FillKind) => {
    const s = fill[kind];
    return (
      <div className="field" style={{ marginTop: 0 }}>
        <span className="lbl">Autofill with AI (optional)</span>
        <textarea
          style={{ minHeight: 72 }}
          maxLength={8000}
          disabled={s.busy}
          value={s.text}
          placeholder={`Paste your ${kind === "activities" ? "activities list" : "honors and awards"} here (from your Common App, a doc or notes)`}
          onChange={(e) => setFill(kind, { text: e.target.value })}
          onPaste={(e) => {
            // keep the document's bold (headline = organization and position) by pasting it as **…**
            if (kind !== "activities") return;
            const marked = markBold(e.clipboardData.getData("text/html"));
            if (!marked) return;
            e.preventDefault();
            const el = e.currentTarget;
            const text = (el.value.slice(0, el.selectionStart) + marked + el.value.slice(el.selectionEnd)).slice(0, 8000);
            setFill(kind, { text });
          }}
        />
        <div>
          <button disabled={s.busy || !s.text.trim()} onClick={() => void autofill(kind)}>
            {s.busy ? "Reading…" : `Fill in ${kind}`}
          </button>
        </div>
        {s.error && <span className="req small">{s.error}</span>}
        <span className="muted small">
          {s.note ??
            `Fills the empty rows below and never replaces what you've typed. Text already written to fit is copied word for word.${kind === "activities" ? " Bold in your document comes through as **…** and marks each activity's organization and position." : ""}`}
        </span>
      </div>
    );
  };

  // ---- autocomplete: everything typed before, across all saved applications ----
  const suggestions = useMemo(() => {
    const apps = [...saved.current.values()];
    const uniq = (xs: string[]) => [...new Set(xs.map((x) => x.trim()).filter(Boolean))].slice(0, 50);
    return {
      org: uniq(apps.flatMap((a) => a.activities.map((x) => x.organization))),
      role: uniq(apps.flatMap((a) => a.activities.map((x) => x.role))),
      honor: uniq(apps.flatMap((a) => a.honors.map((x) => x.name))),
      rec: uniq(apps.flatMap((a) => a.recommenders.map((x) => x.subject))),
      state: uniq(apps.map((a) => a.state)),
      country: uniq(apps.map((a) => a.country)),
    };
    // recomputed when a save lands (saveState flips) or the college changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [saveState, form.collegeId]);

  // ---- validation ----
  const parsed = useMemo(() => ApplicationSchema.safeParse(toPayload(form)), [form]);
  const missing = useMemo(() => {
    if (!college) return ["College"];
    if (!parsed.success) return parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`);
    return missingFields(parsed.data, college);
  }, [parsed, college]);

  // ---- submit ----
  // The button opens RunDialog; the run starts from there.
  const [confirming, setConfirming] = useState(false);
  function submit() {
    if (missing.length || !parsed.success) return;
    void saveNow();
    setConfirming(true);
  }

  const req = <span className="req">*</span>;
  const { acts: foldActs, hons: foldHons, recs: foldRecs, essays: foldEssays } = form.folded;
  const setFold = (patch: Partial<Form["folded"]>) => setForm((f) => ({ ...f, folded: { ...f.folded, ...patch } }));
  // the fold arrow is hidden for an empty list, so the next row added to it must start open
  useEffect(() => {
    if (!form.acts.length && foldActs) setFold({ acts: false });
    if (!form.hons.length && foldHons) setFold({ hons: false });
    if (!form.recs.length && foldRecs) setFold({ recs: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.acts.length, form.hons.length, form.recs.length]);
  const setAct = (i: number, patch: Partial<Act>) => set({ acts: form.acts.map((x, j) => (j === i ? { ...x, ...patch } : x)) });
  const setHon = (i: number, patch: Partial<Hon>) => set({ hons: form.hons.map((x, j) => (j === i ? { ...x, ...patch } : x)) });
  const setRec = (i: number, patch: Partial<Rec>) => set({ recs: form.recs.map((x, j) => (j === i ? { ...x, ...patch } : x)) });
  const toggle = (xs: number[], g: number, on: boolean) => (on ? [...xs, g].sort((a, b) => a - b) : xs.filter((x) => x !== g));

  return (
    <>
      {(Object.entries(suggestions) as [string, string[]][]).map(([k, xs]) => (
        <datalist key={k} id={`sg-${k}`}>
          {xs.map((x) => <option key={x} value={x} />)}
        </datalist>
      ))}
      <div className="savestate" aria-live="polite">
        {saveState !== "idle" && (
          <span key={saveState === "pending" ? "saving" : saveState} className={`savepill${saveState === "saving" || saveState === "pending" ? " busy" : saveState === "error" ? " err" : ""}`}>
            <i />
            {saveState === "saving" || saveState === "pending" ? "Saving…" : saveState === "saved" ? "All changes saved" : "Couldn’t save — retrying…"}
          </span>
        )}
      </div>

      {/* COMMON APP IMPORT */}
      <section className="card">
        <h2>Have your Common App? <small>optional</small></h2>
        <div className="field" style={{ marginTop: 0 }}>
          <label className="upload">
            <input
              type="file"
              accept="application/pdf"
              disabled={imp.busy}
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) void importApplication(file);
              }}
            />
            {imp.busy ? "Reading your application…" : "Upload your Common App PDF (max 4 MB) to fill everything in"}
          </label>
          {imp.error && <span className="req small">{imp.error}</span>}
          {imp.note && <span className="small">{imp.note}</span>}
          <span className="muted small">
            In the Common App, open a college&apos;s Review and Submit page and download the PDF preview. We read the file once to fill in
            the empty parts of this form and don&apos;t store it. What gets filled in is saved like anything you type, and you can change it.
          </span>
        </div>
      </section>

      {/* COLLEGE */}
      <section className="card">
        <h2>College {req}</h2>
        <Combo
          className="big"
          aria-label="College"
          value={form.collegeId ?? ""}
          onChange={pickCollege}
          placeholder="Search colleges…"
          emptyText="Not covered yet. More schools are on the way."
          options={COLLEGES.map((c) => ({ value: c.id, label: c.name, hint: `${saved.current.has(c.id) ? "saved draft · " : ""}${c.location}`, keywords: [c.id, c.location] }))}
        />
        {college && (
          <p className="muted" style={{ fontSize: 13, margin: "8px 0 0" }}>
            Admit rate ≈ {(college.admitRate * 100).toFixed(1)}%
            {singleDegreeSchool(college, form)?.admitRate != null && <> ({cap(singleDegreeSchool(college, form)!.name)} ≈ {(singleDegreeSchool(college, form)!.admitRate! * 100).toFixed(1)}%{singleDegreeSchool(college, form)!.admitRateEstimated ? ", our estimate" : ""})</>}
            {college.sat && <>{" "}· SAT {college.sat.p25}–{college.sat.p75}</>}
            {college.testBlind && <>{" "}· SAT/ACT not used</>}
          </p>
        )}
        {college && (
          <p className="muted small" style={{ marginTop: 8 }}>
            Everything below is shared by all your schools, like the Common App. Round, majors, supplements and school-specific hooks are saved separately for each school. Anything this school doesn’t ask for (like MIT and the personal statement) stays saved for the others.
          </p>
        )}
        {college && (
          <>
            <div className="grid" style={{ marginTop: 16 }}>
              {roundsFor(college).length > 1 ? (
                <label>
                  <span>Round {req}</span>
                  <Combo
                    value={roundValue(college, form)}
                    onChange={(v) => set(splitRound(v))}
                    options={roundsFor(college)}
                  />
                </label>
              ) : (
                // one round only (rolling admission): nothing to choose
                <div className="field">
                  <span className="lbl">Round</span>
                  <p className="muted small" style={{ margin: 0 }}>{roundName(college, "regular")} — {college.name} has no early round.</p>
                </div>
              )}
            </div>
            {/* what the application asks so that another offer of admission can be made (a summer start, an alternate campus) */}
            {alternativeOffers(college, form).filter((o) => o.ask).map((o) => {
              const ask = o.ask!;
              return ask.kind === "optIn" ? (
                <div key={ask.id} style={{ marginTop: 12 }}>
                  <label className="check">
                    <input type="checkbox" checked={form.offers[ask.id] === "yes"} onChange={(e) => set({ offers: { ...form.offers, [ask.id]: e.target.checked ? "yes" : "" } })} />
                    {ask.label}
                  </label>
                  {ask.note && <p className="muted small" style={{ margin: "4px 0 0" }}>{ask.note}</p>}
                </div>
              ) : (
                <div className="grid" key={ask.id} style={{ marginTop: 12 }}>
                  <label>
                    <span>{ask.label}{ask.required ? <> {req}</> : " (optional)"}</span>
                    <Combo
                      value={ask.options?.includes(form.offers[ask.id] ?? "") ? form.offers[ask.id] : ""}
                      onChange={(v) => set({ offers: { ...form.offers, [ask.id]: v } })}
                      placeholder="Select…"
                      options={(ask.options ?? []).map((x) => ({ value: x, label: x }))}
                    />
                    {ask.note && <small className="muted">{ask.note}</small>}
                  </label>
                </div>
              );
            })}
            {/* a ranking of the school's first-year programs (Northeastern): it never rules an offer out, it says which to prefer */}
            {(() => {
              const r = college.readerRubric?.offerRanking;
              if (!r) return null;
              const vals = (form.offers[r.id] ?? "").split(",").filter(Boolean);
              const any = vals[0] === r.any.value;
              const save = (next: string[]) => set({ offers: { ...form.offers, [r.id]: next.filter((x, j, all) => x && all.indexOf(x) === j).join(",") } });
              return (
                <div style={{ marginTop: 12 }}>
                  <p className="prompt">{r.label} (optional)</p>
                  <div className="grid">
                    {Array.from({ length: any ? 1 : r.max }, (_, i) => (
                      <label key={i}>
                        <span>{["1st", "2nd", "3rd"][i] ?? `${i + 1}th`} choice</span>
                        <Combo
                          value={vals[i] ?? ""}
                          onChange={(v) => (v === r.any.value ? save([v]) : save(Object.assign([...vals], { [i]: v }).slice(0, r.max)))}
                          placeholder="Select…"
                          options={[
                            ...(i === 0 ? [{ value: r.any.value, label: r.any.label }] : [{ value: "", label: "—" }]),
                            ...r.choices.filter((ch) => !vals.slice(0, i).includes(ch.value)).map((ch) => ({ value: ch.value, label: ch.label })),
                          ]}
                        />
                      </label>
                    ))}
                  </div>
                  <small className="muted">{r.note}</small>
                </div>
              );
            })()}
            {college.undergradSchools && <Placement college={college} form={form} set={set} req={req} />}
            {majors.choices > 0 && (
            <>
            <p className="prompt">
              {chosenProgram(college, form)?.major
                ? `Majors if you're not admitted to ${chosenProgram(college, form)!.short}${majors.choices > 1 ? `, ranked (${majors.choices} max)` : ""}`
                : majors.choices > 1 ? `Intended majors, ranked (${majors.choices} max)` : "Intended major"}
            </p>
            <div className="grid">
              {Array.from({ length: majors.choices }, (_, i) => {
                const taken = form.majors.filter((m, j) => j !== i && m && m !== "Undecided");
                const locked = i > 0 && (!form.majors[i - 1] || form.majors[i - 1] === "Undecided");
                return (
                  <label key={i}>
                    <span>{ORDINAL[i]} choice{i === 0 ? <> {req}</> : " (optional)"}</span>
                    <Combo
                      value={form.majors[i] ?? ""}
                      disabled={locked}
                      placeholder={i === 0 ? "Select a major…" : "None"}
                      onChange={(v) => {
                        const next = [...form.majors];
                        next[i] = v;
                        // undecided / cleared → later choices no longer make sense
                        if (!v || v === "Undecided") for (let j = i + 1; j < next.length; j++) next[j] = "";
                        set({ majors: next });
                      }}
                      options={[
                        ...(i > 0 ? [{ value: "", label: "None" }] : []),
                        ...majors.list.filter((m) => !taken.includes(m) && (i === 0 || m !== "Undecided")).map((m) => ({ value: m, label: m })),
                      ]}
                    />
                  </label>
                );
              })}
            </div>
            </>
            )}
          </>
        )}
      </section>

      {!college ? (
        <p className="muted footnote">Pick a college to start — your application saves automatically as you type.</p>
      ) : (
      <>
      {/* ACADEMICS */}
      <section className="card">
        <h2>Academics</h2>
        <div className="grid">
          <label>
            <span>GPA type {req}</span>
            <Combo
              value={form.gpaType}
              onChange={(v) => set({ gpaType: v as Form["gpaType"] })}
              options={[{ value: "unweighted", label: "Unweighted (4.0 scale)" }, { value: "weighted", label: "Weighted" }]}
            />
          </label>
          {form.gpaType === "weighted" && (
            <label>
              <span>Weighted scale max</span>
              <input inputMode="decimal" value={form.gpaScale} onChange={(e) => set({ gpaScale: e.target.value })} placeholder="5.0" />
            </label>
          )}
          <label>
            <span>{form.gpaType === "unweighted" ? "Unweighted" : "Weighted"} GPA{college.ucGpa ? " (your school’s)" : <> {req}</>}</span>
            <input inputMode="decimal" value={form.gpa} onChange={(e) => set({ gpa: e.target.value })} placeholder={form.gpaType === "unweighted" ? "3.95" : "4.5"} />
          </label>
          {college.ucGpa &&
            ([["unweighted", "UC GPA, unweighted", "3.95"], ["capped", "UC GPA, weighted and capped", "4.25"], ["weighted", "UC GPA, fully weighted", "4.60"]] as const).map(([k, label, hint]) => (
              <label key={k}>
                <span>{label}</span>
                <input inputMode="decimal" value={form.ucGpa[k]} onChange={(e) => set({ ucGpa: { ...form.ucGpa, [k]: e.target.value } })} placeholder={hint} />
              </label>
            ))}
          <label>
            <span>Class rank (top %)</span>
            <input inputMode="decimal" value={form.classRankPercent} onChange={(e) => set({ classRankPercent: e.target.value })} placeholder="blank if unranked" />
          </label>
          <label>
            <span>AP/IB taken {req}</span>
            <input inputMode="numeric" value={form.apIbCoursesTaken} onChange={(e) => set({ apIbCoursesTaken: e.target.value })} placeholder="0 if none" />
          </label>
          <label>
            <span>AP/IB offered at school</span>
            <input inputMode="numeric" value={form.apIbCoursesOffered} onChange={(e) => set({ apIbCoursesOffered: e.target.value })} />
          </label>
          {!testing?.blind && (
          <label>
            <span>Test{testing?.required && <> {req}</>}</span>
            <Combo
              value={form.testType}
              onChange={(v) => v !== form.testType && set({ testType: v as Form["testType"], testScore: "", mathScore: "", schoolTestAvg: "" })}
              options={[{ value: "sat", label: "SAT" }, { value: "act", label: "ACT" }, ...(!testing?.required ? [{ value: "none", label: "Not submitting" }] : [])]}
            />
          </label>
          )}
          {!testing?.blind && form.testType !== "none" && (
            <label>
              <span>{form.testType === "sat" ? "SAT total" : "ACT composite"}{testing?.required && <> {req}</>}</span>
              <input inputMode="numeric" value={form.testScore} onChange={(e) => set({ testScore: e.target.value })} placeholder={form.testType === "sat" ? "1550" : "35"} />
            </label>
          )}
          {!testing?.blind && form.testType !== "none" && (
            <label>
              <span>{form.testType === "sat" ? "SAT Math" : "ACT Math"} (optional{college.mathSection ? `, weighed by ${college.name}` : ""})</span>
              <input inputMode="numeric" value={form.mathScore} onChange={(e) => set({ mathScore: e.target.value })} placeholder={form.testType === "sat" ? "790" : "35"} />
            </label>
          )}
          {college?.localNormsTesting && form.testType !== "none" && (
            <label>
              <span>Your school’s average {form.testType === "sat" ? "SAT" : "ACT"} (optional)</span>
              <input inputMode="numeric" value={form.schoolTestAvg} onChange={(e) => set({ schoolTestAvg: e.target.value })} placeholder={form.testType === "sat" ? "1080" : "21"} />
            </label>
          )}
        </div>
        {college?.localNormsTesting && form.testType !== "none" && (
          <p className="muted small">
            {college.name} reads your score against your own high school’s. If you know your school’s average {form.testType === "sat" ? "SAT total" : "ACT composite"} (it’s usually on the school profile; your counselor will know), enter it and readers will see the comparison. Leave it blank if you don’t: readers are told it’s unknown.
          </p>
        )}
        {college.ucGpa && (
          <p className="muted small">
            {college.name} reads the UC GPA, not the one on your transcript. {college.ucGpa.note} Enter the versions you know (the UC application works them out from your self-reported grades); if you enter none, readers are told your GPA is your school’s and compare it only roughly. One of the two is required.
          </p>
        )}
        {testing?.blind && (
          <p className="muted small">
            No test scores here. {testing.policy}
            {form.testScore.trim() ? ` The score saved for your other schools stays saved; ${college.name}’s readers never see it.` : ""}
          </p>
        )}
        {testing?.required && <p className="muted small">* Required by {testing.who}. {testing.policy}</p>}
        {college && testing && !testing.required && testing.who !== college.name && <p className="muted small">{testing.policy}</p>}
        {college?.noHarmTesting && <p className="muted small">{college.testPolicy}</p>}

        <div className="field" style={{ marginTop: 16 }}>
          <span className="lbl">Transcript (optional, highly recommended)</span>
          {form.transcript ? (
            <>
              <div style={{ display: "flex", gap: 12, alignItems: "baseline", flexWrap: "wrap" }}>
                <span className="chip">{form.transcript.fileName}</span>
                <button className="link" onClick={removeTranscript}>remove</button>
              </div>
              <details open={form.transcriptOpen} onToggle={(e) => e.currentTarget.open !== form.transcriptOpen && set({ transcriptOpen: e.currentTarget.open })}>
                <summary>What the readers will see (edit if anything was misread)</summary>
                <textarea
                  style={{ minHeight: 200, marginTop: 8, fontFamily: "var(--mono)", fontSize: 12 }}
                  maxLength={12000}
                  value={form.transcript.text}
                  onChange={(e) => set({ transcript: { ...form.transcript!, text: e.target.value } })}
                />
              </details>
            </>
          ) : (
            <label className="upload">
              <input
                type="file"
                accept="application/pdf,image/png,image/jpeg,image/webp"
                disabled={upload.busy}
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void uploadTranscript(f);
                  e.target.value = "";
                }}
              />
              {upload.busy ? "Reading your transcript…" : "Upload PDF or photo (max 4 MB) — lets readers judge rigor course by course"}
            </label>
          )}
          {upload.error && <span className="req small">{upload.error}</span>}
          {!form.transcript && !upload.busy && <span className="muted small">Without a transcript, readers assume classes not listed as AP/IB were standard.</span>}
          {!form.transcript && !upload.busy && <span className="muted small">Before uploading, cover anything we don&apos;t need: student ID or Social Security number, date of birth, home address.</span>}
        </div>
      </section>

      {/* CONTEXT */}
      <section className="card">
        <h2>Context</h2>
        <div className="grid">
          <label>
            <span>School type {req}</span>
            <Combo
              value={form.schoolType}
              onChange={(v) => set({ schoolType: v as Form["schoolType"] })}
              options={["public", "private", "charter", "magnet", "homeschool", "international"].map((s) => ({ value: s, label: s[0].toUpperCase() + s.slice(1) }))}
            />
          </label>
          <label><span>Country {req}</span><input list="sg-country" value={form.country} onChange={(e) => set({ country: e.target.value })} /></label>
          <label><span>State{college.residency && <> {req}</>}</span><input list="sg-state" value={form.state} onChange={(e) => set({ state: e.target.value })} /></label>
        </div>
        {college.residency && (
          <p className="muted small">
            {residencyFor(college, form)
              ? <>Read as {residencyFor(college, form)!.label}, from the country and state above. </>
              : <>Enter your state: </>}
            {college.name} admits {college.residency.state} residents, other U.S. applicants and international applicants at different rates. Use where you live, not where your school is, if they differ.
          </p>
        )}
        <label style={{ marginTop: 12 }}>
          <span>About your school (optional)</span>
          <textarea
            style={{ minHeight: 60 }}
            maxLength={1000}
            value={form.schoolContext}
            onChange={(e) => set({ schoolContext: e.target.value })}
            placeholder="e.g. 8 APs offered, no BC Calc, most students don't go to 4-year colleges"
          />
        </label>
        <label style={{ marginTop: 12 }}>
          <span>Changed high schools? (optional)</span>
          <input maxLength={300} value={form.schoolChange} onChange={(e) => set({ schoolChange: e.target.value })} placeholder="e.g. moved from a public school to a private school in 11th grade" />
        </label>
        <div className="grid" style={{ marginTop: 12 }}>
          {form.parents.map((p, i) => {
            const setParent = (patch: Partial<Parent>) => set({ parents: form.parents.map((x, j) => (j === i ? { ...x, ...patch } : x)) });
            return (
              <div key={i} style={{ display: "contents" }}>
                <label>
                  <span>Parent {i + 1} occupation (optional)</span>
                  <input maxLength={100} value={p.occupation} onChange={(e) => setParent({ occupation: e.target.value })} placeholder="e.g. Nurse, County Hospital" />
                </label>
                <label>
                  <span>Parent {i + 1} highest education</span>
                  <Combo
                    value={p.education}
                    placeholder="—"
                    onChange={(v) => setParent({ education: v as Parent["education"] })}
                    options={[{ value: "", label: "—" }, ...PARENT_EDUCATION.map((x) => ({ value: x, label: x }))]}
                  />
                </label>
              </div>
            );
          })}
        </div>
        <div className="grid" style={{ marginTop: 14 }}>
          {(
            [
              ["firstGen", "First-generation"],
              ["lowIncome", "Low-income / fee waiver"],
              ["legacy", `Legacy at ${college.name}`],
              ["facultyStaffChild", `${college.name} faculty/staff child`],
              ["recruitedAthlete", `Recruited by ${college.name} athletics`],
              ["siblingAttends", `Sibling attends / attended ${college.name}`],
            ] as const
          )
            // a school can relabel its own hooks, or hide ones it doesn't consider (MIT: legacy)
            .map(([k, l]) => [k, k in (college.hookLabels ?? {}) ? college.hookLabels![k as SchoolHook] : l] as const)
            .filter((x): x is readonly [keyof Form["hooks"], string] => x[1] != null)
            .map(([k, l]) => (
            <label className="check" key={k}>
              <input type="checkbox" checked={form.hooks[k]} onChange={(e) => set({ hooks: { ...form.hooks, [k]: e.target.checked } })} />
              {l}
            </label>
          ))}
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="card">
        <h2>
          <span>Activities {req}</span> <small>{form.acts.length}/10</small>
          {form.acts.length > 0 && <FoldToggle folded={foldActs} onToggle={() => setFold({ acts: !foldActs })} what="activities" />}
        </h2>
        {autofillBox("activities")}
        {college.activitiesForm && <p className="muted small" style={{ marginTop: 0 }}>{college.activitiesForm.formNote}</p>}
        {college.activitySlots && (
          <p className="muted small" style={{ marginTop: 0 }}>
            {college.name}’s own application has room for only {college.activitySlots} activities{college.jobsSeparate ? ", plus a separate section for jobs" : ""}. Its readers see your first {college.activitySlots}
            {college.jobsSeparate ? " (not counting Work (Paid), which goes under jobs)" : ""}, so put the ones that mean the most to you first. Your full list stays saved for your other schools.
          </p>
        )}
        {form.acts.map((a, i) => {
          const offForm = !!college.activitySlots && !(college.jobsSeparate && a.type === "Work (Paid)") &&
            form.acts.slice(0, i + 1).filter((x) => !(college.jobsSeparate && x.type === "Work (Paid)")).length > college.activitySlots;
          const move = (d: -1 | 1) => {
            const next = [...form.acts];
            [next[i], next[i + d]] = [next[i + d], next[i]];
            set({ acts: next });
          };
          return (
          <div className={`row foldable${offForm ? " off" : ""}${foldActs ? " folded" : ""}`} key={i}>
            <div className="rowhead">
              <span>
                Activity {i + 1}{a.type && ` · ${a.type}`}
                {foldActs && (a.organization || a.role || a.grades.length > 0) && (
                  <small className="muted sum"> · {[a.organization, a.hasRole && a.role, gradeSpan(a.grades)].filter(Boolean).join(" · ")}</small>
                )}
                {offForm && <small className="muted"> · not on {college.name}’s form</small>}
              </span>
              <span>
                {i > 0 && <button className="link" aria-label="Move up" onClick={() => move(-1)}>↑</button>}
                {i < form.acts.length - 1 && <button className="link" aria-label="Move down" onClick={() => move(1)}>↓</button>}
                <button className="link" onClick={() => set({ acts: form.acts.filter((_, j) => j !== i) })}>remove</button>
              </span>
            </div>
            <RowBody folded={foldActs}>
            <label>
              <span>Activity or experience type</span>
              <Combo value={a.type} onChange={(v) => setAct(i, { type: v })} options={ACTIVITY_TYPES.map((t) => ({ value: t, label: t }))} />
            </label>
            <label style={{ marginTop: 10 }}>
              <span>Describe this activity, including what you accomplished and any recognition you received</span>
              <textarea style={{ minHeight: 56 }} maxLength={LIMIT.description} value={a.description} onChange={(e) => setAct(i, { description: e.target.value })} />
            </label>
            <Count n={a.description.length} max={LIMIT.description} />
            <label>
              <span>Organization or group (if applicable)</span>
              <input list="sg-org" maxLength={LIMIT.organization} value={a.organization} onChange={(e) => setAct(i, { organization: e.target.value })} />
            </label>
            <Count n={a.organization.length} max={LIMIT.organization} />
            <div className="field">
              <span className="lbl">Did you have a specific position or leadership role?</span>
              <div className="toggle">
                <button className={a.hasRole === true ? "on" : ""} onClick={() => setAct(i, { hasRole: true })}>Yes</button>
                <button className={a.hasRole === false ? "on" : ""} onClick={() => setAct(i, { hasRole: false })}>No</button>
              </div>
            </div>
            {a.hasRole && (
              <>
                <label style={{ marginTop: 10 }}>
                  <span>What was your role?</span>
                  <input list="sg-role" maxLength={LIMIT.role} value={a.role} onChange={(e) => setAct(i, { role: e.target.value })} />
                </label>
                <Count n={a.role.length} max={LIMIT.role} />
              </>
            )}
            <div className="field">
              <span className="lbl">When did you participate?</span>
              <div className="checks">
                {ACTIVITY_GRADES.map((g) => (
                  <label className="check" key={g}>
                    <input type="checkbox" checked={a.grades.includes(g)} onChange={(e) => setAct(i, { grades: toggle(a.grades, g, e.target.checked) })} />
                    {GRADE_LABEL(g)}
                  </label>
                ))}
              </div>
            </div>
            <div className="field">
              <span className="lbl">Time of year</span>
              <div className="toggle">
                {TIMINGS.map(([v, l]) => (
                  <button key={v} className={a.timing === v ? "on" : ""} onClick={() => setAct(i, { timing: a.timing === v ? "" : v })}>{l}</button>
                ))}
              </div>
            </div>
            <div className="grid" style={{ marginTop: 12 }}>
              <label>
                <span>Hours spent per week</span>
                <input inputMode="decimal" value={a.hoursPerWeek} onChange={(e) => setAct(i, { hoursPerWeek: e.target.value })} title="Typical hours during the busiest parts of the year. A best guess is fine." />
              </label>
              <label>
                <span>Weeks spent per year</span>
                <input inputMode="numeric" value={a.weeksPerYear} onChange={(e) => setAct(i, { weeksPerYear: e.target.value })} />
              </label>
            </div>
            </RowBody>
          </div>
          );
        })}
        {form.acts.length < 10 && (
          <button style={{ marginTop: 12 }} onClick={() => set({ acts: [...form.acts, blankAct()] })}>+ Add activity</button>
        )}
      </section>

      {/* HONORS */}
      <section className="card">
        <h2>
          Honors <small>{form.hons.length}/5</small>
          {form.hons.length > 0 && <FoldToggle folded={foldHons} onToggle={() => setFold({ hons: !foldHons })} what="honors" />}
        </h2>
        {autofillBox("honors")}
        {form.hons.map((h, i) => (
          <div className={`row foldable${foldHons ? " folded" : ""}`} key={i}>
            <div className="rowhead">
              <span>
                Honor {i + 1}
                {foldHons && h.name.trim() && <small className="muted sum"> · {[h.name.trim(), h.level, gradeSpan(h.grades)].filter(Boolean).join(" · ")}</small>}
              </span>
              <span>
                {i > 0 && <button className="link" aria-label="Move up" onClick={() => set({ hons: form.hons.map((x, j) => (j === i - 1 ? h : j === i ? form.hons[i - 1] : x)) })}>↑</button>}
                {i < form.hons.length - 1 && <button className="link" aria-label="Move down" onClick={() => set({ hons: form.hons.map((x, j) => (j === i + 1 ? h : j === i ? form.hons[i + 1] : x)) })}>↓</button>}
                <button className="link" onClick={() => set({ hons: form.hons.filter((_, j) => j !== i) })}>remove</button>
              </span>
            </div>
            <RowBody folded={foldHons}>
            <div className="grid" style={{ gridTemplateColumns: "1fr 180px" }}>
              <label>
                <span>Honors title</span>
                <input list="sg-honor" maxLength={LIMIT.honor} value={h.name} onChange={(e) => setHon(i, { name: e.target.value })} />
              </label>
              <label>
                <span>Level of recognition</span>
                <Combo
                  value={h.level}
                  onChange={(v) => setHon(i, { level: v as Hon["level"] })}
                  options={["school", "regional", "state", "national", "international"].map((l) => ({ value: l, label: l[0].toUpperCase() + l.slice(1) }))}
                />
              </label>
            </div>
            <Count n={h.name.length} max={LIMIT.honor} />
            <div className="field" style={{ marginTop: 4 }}>
              <span className="lbl">Grade level</span>
              <div className="checks">
                {ACTIVITY_GRADES.map((g) => (
                  <label className="check" key={g}>
                    <input type="checkbox" checked={h.grades.includes(g)} onChange={(e) => setHon(i, { grades: toggle(h.grades, g, e.target.checked) })} />
                    {g === 13 ? "Post-graduate" : `${g}th`}
                  </label>
                ))}
              </div>
            </div>
            </RowBody>
          </div>
        ))}
        {form.hons.length < 5 && <button style={{ marginTop: 12 }} onClick={() => set({ hons: [...form.hons, blankHon()] })}>+ Add honor</button>}
      </section>

      {/* RECOMMENDATIONS */}
      {college.noLetters ? (
      <section className="card">
        <h2><span>Recommendations</span> <small>not part of this application</small></h2>
        <p className="muted small" style={{ marginTop: 0 }}>
          {college.noLetters.note}
          {form.recs.some((r) => r.subject.trim()) ? ` The recommenders saved for your other schools stay saved; ${college.name}’s readers don’t see them.` : ""}
        </p>
      </section>
      ) : (
      <section className="card">
        <h2>
          <span>Who’s writing your recommendations?{(!college || Object.keys(college.requiredRecommenders).length > 0) && <> {req}</>}</span> <small>{form.recs.length}/10</small>
          {form.recs.length > 0 && <FoldToggle folded={foldRecs} onToggle={() => setFold({ recs: !foldRecs })} what="recommenders" />}
        </h2>
        {college && (
          <p className="muted small" style={{ marginTop: 0 }}>
            {Object.keys(college.requiredRecommenders).length > 0 ? (
              <>
                {college.name} requires{" "}
                {Object.entries(college.requiredRecommenders).map(([t, n]) => `${n} ${RECOMMENDER_TYPES[t as RecommenderType].toLowerCase()}${n > 1 ? "s" : ""}`).join(" and ")}.
              </>
            ) : (
              <>{college.name} doesn’t require recommendation letters; add any you plan to send.</>
            )}{" "}
            The AI can’t read the letters — it assumes they’re positive and infers what each one likely confirms.
            {recommenderGuidance(college, form) && <> {recommenderGuidance(college, form)}</>}
          </p>
        )}
        {form.recs.map((r, i) => (
          <div className={`row foldable${foldRecs ? " folded" : ""}`} key={i}>
            <div className="rowhead">
              <span>
                Recommender {i + 1}
                {foldRecs && <small className="muted sum"> · {[RECOMMENDER_TYPES[r.type], r.subject.trim()].filter(Boolean).join(" · ")}</small>}
              </span>
              <button className="link" onClick={() => set({ recs: form.recs.filter((_, j) => j !== i) })}>remove</button>
            </div>
            <RowBody folded={foldRecs}>
            <div className="grid" style={{ gridTemplateColumns: "200px 1fr" }}>
              <label>
                <span>Type</span>
                <Combo
                  value={r.type}
                  onChange={(v) => setRec(i, { type: v as RecommenderType })}
                  options={recommenderTypesFor(college).map((k) => ({ value: k, label: RECOMMENDER_TYPES[k] }))}
                />
              </label>
              <label>
                <span>Subject, lab or name</span>
                <input
                  list="sg-rec"
                  maxLength={LIMIT.recSubject}
                  value={r.subject}
                  onChange={(e) => setRec(i, { subject: e.target.value })}
                  placeholder={r.type === "teacher" ? "AP Biology" : r.type === "research_mentor" ? "University biology lab" : r.type === "counselor" ? "Ms. Lee" : r.type === "peer" ? "Debate partner" : ""}
                />
              </label>
            </div>
            <label style={{ marginTop: 8 }}>
              <span>How do they know you? (optional)</span>
              <input maxLength={LIMIT.recRelationship} value={r.relationship} onChange={(e) => setRec(i, { relationship: e.target.value })} placeholder="Had them 2 years; supervised my independent project" />
            </label>
            </RowBody>
          </div>
        ))}
        {form.recs.length < 10 && <button style={{ marginTop: 12 }} onClick={() => set({ recs: [...form.recs, blankRec()] })}>+ Add recommender</button>}
      </section>
      )}

      {/* PORTFOLIO */}
      {college && reviewsArtsPortfolio(college, form) && (
        <section className="card">
          {reqPortfolio?.optional ? (
            <>
              <h2>
                {reqPortfolio.label} <small>optional</small>
              </h2>
              <p className="muted small" style={{ marginTop: 0 }}>
                Optional {requiredFor(college, reqPortfolio, form)}. {reqPortfolio.note}
              </p>
              <label className="check">
                <input type="checkbox" checked={form.portfolioOn} onChange={(e) => set({ portfolioOn: e.target.checked })} />
                I’m submitting it
              </label>
            </>
          ) : reqPortfolio ? (
            <>
              <h2>
                {reqPortfolio.label} {req}
              </h2>
              <p className="muted small" style={{ marginTop: 0 }}>
                Required {requiredFor(college, reqPortfolio, form)}. {reqPortfolio.note}
              </p>
            </>
          ) : (
            <>
              <h2>
                Arts portfolio <small>optional</small>
              </h2>
              <label className="check">
                <input type="checkbox" checked={form.portfolioOn} onChange={(e) => set({ portfolioOn: e.target.checked })} />
                {artsKinds.length === 1
                  ? `I’m submitting a ${artsKindNames[0]} supplement`
                  : `I’m submitting an arts portfolio (${artsLimited ? artsKindNames.join(", ") : "music, art, dance…"})`}
              </label>
            </>
          )}
          {(form.portfolioOn || (reqPortfolio && !reqPortfolio.optional)) && (
            <>
              <div className="grid" style={{ marginTop: 12, gridTemplateColumns: "200px 1fr" }}>
                <label>
                  <span>Kind</span>
                  <Combo
                    value={form.portfolio.kind}
                    onChange={(v) => set({ portfolioOn: true, portfolio: { ...form.portfolio, kind: v as PortfolioKind } })}
                    options={artsKinds.map((k) => ({ value: k, label: PORTFOLIO_KINDS[k] }))}
                  />
                </label>
                <label>
                  <span>Link (optional)</span>
                  <input value={form.portfolio.url} onChange={(e) => set({ portfolioOn: true, portfolio: { ...form.portfolio, url: e.target.value } })} placeholder="YouTube, SoundCloud, SlideRoom…" />
                </label>
              </div>
              <label style={{ marginTop: 10 }}>
                <span>Describe it {req}</span>
                <textarea
                  maxLength={LIMIT.portfolio}
                  value={form.portfolio.description}
                  onChange={(e) => set({ portfolioOn: true, portfolio: { ...form.portfolio, description: e.target.value } })}
                  placeholder={reqPortfolio?.describe ?? (reqPortfolio ? "The pieces you’re submitting (medium, scale, how made), what each shows, and the process behind them" : "Instrument, years of training, repertoire on the recording, competitions, ensembles, teachers")}
                />
              </label>
              <Count n={form.portfolio.description.length} max={LIMIT.portfolio} />
              <p className="muted small">The AI can’t listen to or view your work — it reads your description only.</p>
              {!artsKinds.includes(form.portfolio.kind) && (
                <p className="muted small">
                  {college.name} doesn’t review {PORTFOLIO_KINDS[form.portfolio.kind].toLowerCase()} portfolios, so readers won’t see this one here. Pick a kind it takes, or leave it for
                  your other colleges.
                </p>
              )}
            </>
          )}
        </section>
      )}

      {/* MAKER PORTFOLIO / RESEARCH SUPPLEMENT (MIT; other schools rename them through extraPortfolioInfo) */}
      {!!college.extraPortfolios?.length && (
        <section className="card">
          <h2>
            {college.extraPortfolios.map((k) => extraPortfolio(college, k).heading).join(" & ")} <small>optional</small>
          </h2>
          <p className="muted small" style={{ marginTop: 0 }}>
            {college.name} says these are truly optional: send one only for work that is significant to you. Saved in your profile, but only schools that accept them will see them.
          </p>
          {college.extraPortfolios.includes("maker") && (
            <div className="row">
              <label className="check">
                <input type="checkbox" checked={form.makerOn} onChange={(e) => set({ makerOn: e.target.checked })} />
                {extraPortfolio(college, "maker").check}
              </label>
              {form.makerOn && (
                <>
                  <label style={{ marginTop: 10 }}>
                    <span>Link (optional)</span>
                    <input value={form.maker.url} onChange={(e) => set({ maker: { ...form.maker, url: e.target.value } })} placeholder={extraPortfolio(college, "maker").linkHint} />
                  </label>
                  <label style={{ marginTop: 10 }}>
                    <span>Describe your projects {req}</span>
                    <textarea
                      maxLength={LIMIT.maker}
                      value={form.maker.description}
                      onChange={(e) => set({ maker: { ...form.maker, description: e.target.value } })}
                      placeholder="What you made, how you built it, what went wrong and how you iterated, what you’d do differently, who helped"
                    />
                  </label>
                  <Count n={form.maker.description.length} max={LIMIT.maker} />
                </>
              )}
            </div>
          )}
          {college.extraPortfolios.includes("research") && (
            <div className="row">
              <label className="check">
                <input type="checkbox" checked={form.researchOn} onChange={(e) => set({ researchOn: e.target.checked })} />
                {extraPortfolio(college, "research").check}
              </label>
              {form.researchOn && (
                <>
                  <div className="grid" style={{ marginTop: 10 }}>
                    <label>
                      <span>Mentor (optional)</span>
                      <input maxLength={200} value={form.research.mentor} onChange={(e) => set({ research: { ...form.research, mentor: e.target.value } })} placeholder="Dr. Lee, university biology lab" />
                    </label>
                    <label>
                      <span>Abstract / poster link (optional)</span>
                      <input value={form.research.url} onChange={(e) => set({ research: { ...form.research, url: e.target.value } })} />
                    </label>
                  </div>
                  <label style={{ marginTop: 10 }}>
                    <span>Describe the project {req}</span>
                    <textarea
                      maxLength={LIMIT.maker}
                      value={form.research.description}
                      onChange={(e) => set({ research: { ...form.research, description: e.target.value } })}
                      placeholder="The question, what you did yourself vs. the lab, methods, results, any paper or competition"
                    />
                  </label>
                  <Count n={form.research.description.length} max={LIMIT.maker} />
                </>
              )}
            </div>
          )}
          <p className="muted small">The AI can’t open links or view media — it reads your descriptions only.</p>
        </section>
      )}

      {/* GRADED WRITTEN PAPER (Princeton) */}
      {college.gradedPaper && (
        <section className="card">
          <h2>
            Graded written paper <small>{college.gradedPaper.required ? `asked of every ${college.name} applicant` : "optional"}</small>
          </h2>
          <p className="muted small" style={{ marginTop: 0 }}>
            {college.gradedPaper.note} The AI can’t read the paper itself, so describe it. If you leave this blank, readers assume typical writing and don’t mark you down.
            Saved in your profile; only schools that ask for one see it.
          </p>
          <div className="grid">
            <label>
              <span>Course</span>
              <input maxLength={100} value={form.paper.course} onChange={(e) => set({ paper: { ...form.paper, course: e.target.value } })} placeholder="AP English Language, 11th grade" />
            </label>
            <label>
              <span>Grade it received (optional)</span>
              <input maxLength={30} value={form.paper.grade} onChange={(e) => set({ paper: { ...form.paper, grade: e.target.value } })} placeholder="A-" />
            </label>
          </div>
          <label style={{ marginTop: 10 }}>
            <span>Describe the paper</span>
            <textarea
              maxLength={LIMIT.portfolio}
              value={form.paper.description}
              onChange={(e) => set({ paper: { ...form.paper, description: e.target.value } })}
              placeholder="The prompt, your thesis and how you argued it, length, the teacher’s comments"
            />
          </label>
          <Count n={form.paper.description.length} max={LIMIT.portfolio} />
        </section>
      )}

      {/* ADDITIONAL INFO */}
      <section className="card">
        <h2>Additional information <small>optional</small></h2>
        <textarea value={form.additional} onChange={(e) => set({ additional: e.target.value })} placeholder="Hardship, family responsibilities, anything a reader should know" />
      </section>

      {/* ESSAYS */}
      <section className="card">
        <h2>
          <span>Essays</span> <small>optional · recommended</small>
          {form.hasEssays && <FoldToggle folded={foldEssays} onToggle={() => setFold({ essays: !foldEssays })} what="essays" />}
        </h2>
        <div className="toggle">
          <button className={!form.hasEssays ? "on" : ""} onClick={() => set({ hasEssays: false })}>Not written yet</button>
          <button className={form.hasEssays ? "on" : ""} onClick={() => set({ hasEssays: true })}>I have essays</button>
        </div>
        {!form.hasEssays && (
          <p className="notice">
            No essays yet? Our readers will assume yours are typical of {college?.name ?? "the school"}&apos;s applicants. They count as neutral: not held against you, and not counted in your favor either. If your essays are a strength, add them — the result will be more accurate.
          </p>
        )}
        {college.essayNote && <p className="muted small">{college.essayNote}</p>}
        {form.hasEssays && (
          <>
            {college.personalStatementMaxWords != null ? (
              <EssayRow
                label="Personal statement"
                prompt={<>Common App personal statement{college.personalStatementOptional && <small> optional — {college.name} no longer requires it</small>}</>}
                value={form.ps}
                maxWords={college.personalStatementMaxWords}
                minHeight={220}
                folded={foldEssays}
                onChange={(ps) => set({ ps })}
              />
            ) : (
              <p className="notice">
                {college.name} uses its own application with short essays instead of a personal statement.
                {form.ps.trim() ? ` Your Common App personal statement is still saved for your other schools; ${college.name}’s readers won’t see it.` : ""}
              </p>
            )}
            {(college.supplementGroups ?? []).map((g) => {
              const { prompts, written } = groupProgress(college, { ...form, essays: { personalStatement: form.ps, supplements: form.supps } }, g);
              return (
                <p className="notice" key={g.id}>
                  {g.label}: answer {g.answer} of the {prompts.length} below. {g.note ? `${g.note} ` : ""}
                  <strong className={written > g.answer ? "req" : ""}>{written} of {g.answer} written{written > g.answer ? ` — remove ${written - g.answer}` : ""}.</strong>
                </p>
              );
            })}
            {supplementGroups(college, form).map((g) => (
              <Fragment key={g.title}>
                {g.title && <h3 className="subhead">{g.title}</h3>}
                {g.prompts.map((s) => (
                  <EssayRow
                    key={s.id}
                    label={s.unseen ? "Not an essay (optional)" : s.group ? college.supplementGroups?.find((g) => g.id === s.group)?.label.replace(/s$/, "") ?? "Essay" : s.kind === "short_answer" ? "Short answer" : "Essay"}
                    prompt={s.unseen ? `${s.prompt} The AI can’t see it, so only this description reaches the readers. ${s.unseen}` : s.prompt}
                    summary={s.prompt}
                    value={form.supps[s.id] ?? ""}
                    maxWords={s.maxWords}
                    minHeight={s.kind === "short_answer" ? 60 : 140}
                    folded={foldEssays}
                    onChange={(v) => set({ supps: { ...form.supps, [s.id]: v } })}
                  />
                ))}
              </Fragment>
            ))}
          </>
        )}
      </section>

      {missing.length > 0 && (
        <div className="warn">
          <strong>Still needed before you can submit:</strong>
          <ul className="tight">{missing.map((m) => <li key={m}>{m}</li>)}</ul>
        </div>
      )}
      <button className="primary" onClick={submit} disabled={missing.length > 0}>
        Get chanced <span className="arrow">→</span>
      </button>
      <p className="muted small footnote">
        Uses your own API keys. You&apos;ll be asked before anything is sent.
      </p>
      {confirming && parsed.success && <RunDialog application={parsed.data} collegeName={college?.name} onClose={() => setConfirming(false)} />}
      </>
      )}
    </>
  );
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * For universities that admit into one undergraduate school (Penn): pick a
 * school, or a coordinated/specialized program plus an optional single-degree
 * alternate (in the early round, also whether that alternate is binding).
 * Pick-one program questions (Huntsman's target language) live here too, since
 * they're part of the application, not essays.
 */
function Placement({ college, form, set, req }: { college: CollegeConfig; form: Form; set: (p: Partial<Form>) => void; req: React.ReactNode }) {
  const schools = college.undergradSchools ?? [];
  const program = chosenProgram(college, form);
  const value = program ? `program:${program.id}` : schools.some((s) => s.id === form.undergradSchool) ? `school:${form.undergradSchool}` : "";
  const pick = (v: string) => {
    const [kind, id] = v.split(":");
    if (kind === "school") return set({ undergradSchool: id, program: "" });
    const p = college.programs?.find((x) => x.id === id);
    if (!p) return set({ undergradSchool: "", program: "" });
    // a major decided at admission always has a fallback school, so start on the first one
    set({ program: id, alternateSchool: p.alternateSchools.includes(form.alternateSchool) ? form.alternateSchool : programKeepsSchool(p) ? p.alternateSchools[0] ?? "" : "" });
  };
  const nameOf = (id: string) => cap(schools.find((s) => s.id === id)?.name ?? id);
  const questions = activeSupplements(college, form).filter((s) => s.options);
  const label = college.placementLabel ?? (college.programs?.length ? "School or program" : "College or school");
  // a major finds the schools that offer it ("computer" → A&S, Engineering)
  const options = [
    ...schools.map((s) => ({ value: `school:${s.id}`, label: cap(s.name), hint: s.admitRate != null ? `≈${(s.admitRate * 100).toFixed(1)}% admit${s.admitRateEstimated ? " (est.)" : ""}` : college.programs?.some((p) => !programKeepsSchool(p)) ? "single degree" : undefined, keywords: s.majors ?? [] })),
    ...(college.programs ?? []).map((p) => ({ value: `program:${p.id}`, label: p.name, hint: p.major ? "major decided at admission" : p.addOn && p.alternateSchools.length > 1 ? "added to a school" : "program", keywords: p.major ? [p.major.name] : [] })),
  ];
  return (
    <>
      <div className="grid" style={{ marginTop: 16 }}>
        <label>
          <span>{label} {req}</span>
          <Combo
            value={value}
            onChange={pick}
            placeholder={`Search ${options.length} options, or type a major…`}
            emptyText={`No ${label.toLowerCase()} matches.`}
            options={options}
          />
        </label>
        {/* a program that goes with exactly one school (Brown's PLME, with the College) has nothing to pick here */}
        {program && !(programKeepsSchool(program) && program.alternateSchools.length === 1) && (
          <label>
            <span>{program.major ? `If not admitted to ${program.short}, my second-choice major is in` : program.addOn ? `School I'm applying to with ${program.short}` : `If not admitted to ${program.short}, consider me for`}</span>
            <Combo
              value={program.alternateSchools.includes(form.alternateSchool) ? form.alternateSchool : ""}
              onChange={(v) => set({ alternateSchool: v })}
              options={[...(programKeepsSchool(program) ? [] : [{ value: "", label: `No alternate (only ${program.short})` }]), ...program.alternateSchools.map((id) => ({ value: id, label: nameOf(id) }))]}
            />
          </label>
        )}
      </div>
      {program?.major && (
        <p className="muted small">
          {program.degrees} · {program.size}. {program.major.name} is decided at admission, separately from admission to {college.name}; pick your second-choice major below. {program.major.ifNotAdmitted}
        </p>
      )}
      {program?.addOn && (
        <p className="muted small">
          {program.degrees} · {program.size}. You apply to {program.alternateSchools.length === 1 ? schools.find((s) => s.id === program.alternateSchools[0])?.name ?? "the school" : "the school"}, and {program.short} is decided on top of that
          {program.decidedInRegular ? ", in the spring" : ""}. {program.addOn.ifNotAdmitted} {program.dependsOn}
          {program.supplements.some((s) => !s.options) ? " Its essays appear under Essays." : ""}
        </p>
      )}
      {program && !programKeepsSchool(program) && (
        <p className="muted small">
          {program.degrees} · {program.size}. Programs are reviewed separately; their essays appear under Essays
          {singleDegreeSchool(college, form) ? `, along with the prompt for your alternate, ${singleDegreeSchool(college, form)!.name}` : ""}.
        </p>
      )}
      {program && !programKeepsSchool(program) && form.round === "early" && singleDegreeSchool(college, form) && (
        <div className="checks" style={{ marginTop: 8 }}>
          <label className="check">
            <input type="radio" name="alternateEarly" checked={form.alternateEarly} onChange={() => set({ alternateEarly: true })} />
            Review my alternate in {roundName(college, form)} too (binding)
          </label>
          <label className="check">
            <input type="radio" name="alternateEarly" checked={!form.alternateEarly} onChange={() => set({ alternateEarly: false })} />
            Hold my alternate for Regular Decision
          </label>
        </div>
      )}
      {earlyBlocked(college, form) && <p className="muted small" style={{ color: "var(--hot)" }}>{earlyBlocked(college, form)}</p>}
      {college.secondChoice && offersSecondChoice(college, form) && <SecondChoice college={college} form={form} set={set} req={req} />}
      {college.secondChoice && !program && !college.secondChoice.rounds.includes(form.round) && (
        <p className="muted small">{college.secondChoice.note}</p>
      )}
      {questions.length > 0 && (
        <div className="grid" style={{ marginTop: 16 }}>
          {questions.map((s) => (
            <label key={s.id}>
              <span>{s.prompt} {(!s.optionsFor || form.supps[s.optionsFor]?.trim()) && req}</span>
              <Combo value={form.supps[s.id] ?? ""} onChange={(v) => set({ supps: { ...form.supps, [s.id]: v } })} options={s.options!.map((o) => ({ value: o, label: o }))} />
            </label>
          ))}
        </div>
      )}
    </>
  );
}

/**
 * An optional second choice (CollegeConfig.secondChoice, Carnegie Mellon): the school, its major or option, and a
 * description of the portfolio or audition it requires. Shown only in the rounds and for the placements that allow one.
 */
function SecondChoice({ college, form, set, req }: { college: CollegeConfig; form: Form; set: (p: Partial<Form>) => void; req: React.ReactNode }) {
  const sc = college.secondChoice!;
  const options = (college.undergradSchools ?? []).filter((s) => sc.schools.includes(s.id) && s.id !== form.undergradSchool);
  const second = secondChoiceSchool(college, form);
  const need = secondChoicePortfolio(college, form);
  return (
    <>
      <div className="grid" style={{ marginTop: 16 }}>
        <label>
          <span>Second choice (optional)</span>
          <Combo
            value={second ? form.secondSchool : ""}
            onChange={(v) => set({ secondSchool: v, secondMajor: "" })}
            options={[{ value: "", label: "No second choice" }, ...options.map((s) => ({ value: s.id, label: cap(s.name), keywords: s.majors ?? [] }))]}
          />
        </label>
        {second?.majors?.length ? (
          <label>
            <span>Major or option in {second.name} {req}</span>
            <Combo value={second.majors.includes(form.secondMajor) ? form.secondMajor : ""} onChange={(v) => set({ secondMajor: v })} placeholder="Select…" options={second.majors.map((m) => ({ value: m, label: m }))} />
          </label>
        ) : null}
      </div>
      <p className="muted small">{sc.note}</p>
      {second && need && (
        <div className="field" style={{ marginTop: 8 }}>
          <span className="lbl">{need.label} {!need.optional && req}</span>
          <p className="muted small" style={{ margin: "0 0 6px" }}>{need.optional ? "Invited" : "Required"} for your second choice. {need.note} The AI can’t see or hear it, so describe it.</p>
          <textarea
            style={{ minHeight: 90 }}
            maxLength={1000}
            value={form.secondPortfolio}
            onChange={(e) => set({ secondPortfolio: e.target.value })}
            placeholder={need.describe ?? "The pieces you’re submitting (medium, scale, how made), what each shows, and the process behind them"}
          />
        </div>
      )}
    </>
  );
}

/**
 * The arrow in a list section's header (activities, honors, recommenders) that
 * folds every row down to its one-line summary, or opens them all again. UI-only:
 * kept out of the form so folding never marks the draft dirty.
 */
function FoldToggle({ folded, onToggle, what }: { folded: boolean; onToggle: () => void; what: string }) {
  return (
    <button className={`foldall${folded ? " folded" : ""}`} aria-expanded={!folded} aria-label={`${folded ? "Expand" : "Collapse"} all ${what}`} title={folded ? "Expand all" : "Collapse all"} onClick={onToggle}>
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
      </svg>
    </button>
  );
}

/** A row's body that slides shut when its section is folded (inert while shut, so Tab skips it). */
function RowBody({ folded, children }: { folded: boolean; children: React.ReactNode }) {
  return (
    <div className={`rowbody${folded ? " folded" : ""}`} inert={folded}>
      <div>
        <div>{children}</div>
      </div>
    </div>
  );
}

/** One essay as a foldable row: folded, the head keeps the start of the prompt and the word count. */
function EssayRow({ label, prompt, summary, value, maxWords, minHeight, folded, onChange }: {
  label: string;
  prompt: React.ReactNode;
  summary?: string;
  value: string;
  maxWords: number;
  minHeight: number;
  folded: boolean;
  onChange: (v: string) => void;
}) {
  const count = `${wc(value)} / ${maxWords} words`;
  const clipped = summary && summary.length > 70 ? `${summary.slice(0, 70).trimEnd()}…` : summary;
  return (
    <div className={`row foldable${folded ? " folded" : ""}`}>
      <div className="rowhead">
        <div>
          {label}
          {folded && <small className="muted sum"> · {[clipped, count].filter(Boolean).join(" · ")}</small>}
        </div>
      </div>
      <RowBody folded={folded}>
        <p className="prompt">{prompt}</p>
        <textarea style={{ minHeight }} value={value} onChange={(e) => onChange(e.target.value)} />
        <div className={`wc ${wc(value) > maxWords ? "over" : ""}`}>{count}</div>
      </RowBody>
    </div>
  );
}

const gradeSpan = (gs: number[]) => {
  if (!gs.length) return "";
  const g = (x: number) => (x === 13 ? "PG" : `${x}th`);
  const sorted = [...gs].sort((a, b) => a - b);
  return sorted.length === 1 ? g(sorted[0]) : `${g(sorted[0])}–${g(sorted[sorted.length - 1])}`;
};

/**
 * Essay prompts in the order the application asks them. Schools with
 * undergraduate schools/programs (Penn) group them by who asks: everyone, the
 * single-degree school, the program. Pick-one questions are asked in Placement.
 */
function supplementGroups(college: CollegeConfig, form: Form): { title: string; prompts: SupplementPrompt[] }[] {
  if (!college.undergradSchools) return [{ title: "", prompts: college.supplements }];
  // major-specific prompts (Cornell AAP) follow the first-choice major, and prompts the program replaces (Boston
  // College's HCE) are left out, like activeSupplements
  const school = singleDegreeSchool(college, form);
  const program = chosenProgram(college, form);
  const text = (xs: SupplementPrompt[]) =>
    xs.filter((s) => !s.options && (!s.forMajors || s.forMajors.includes(form.majors[0] ?? "")) && !program?.replacesSupplements?.includes(s.id));
  return [
    { title: `All ${college.name} applicants`, prompts: text(college.supplements) },
    ...(school ? [{ title: program ? `${cap(school.name)} (your alternate)` : cap(school.name), prompts: text(school.supplements) }] : []),
    ...(program ? [{ title: program.name, prompts: text(program.supplements) }] : []),
  ].filter((g) => g.prompts.length > 0);
}

function Count({ n, max }: { n: number; max: number }) {
  return <div className={`wc ${n >= max ? "over" : ""}`}>{n} / {max}</div>;
}
