import "server-only";
import { getDocumentProxy } from "unpdf";
import { ACTIVITY_TYPES, type Activity, type Application, type Honor } from "@/lib/types";
import { cleanActivities, cleanHonors } from "@/lib/autofill";

/**
 * Reads the Common App's PDF preview by its layout, with no model: every field is the student's text exactly as printed.
 * The layout (2026–27): section titles 24pt bold, subsections 17pt bold, labels 12pt bold at the left margin with the
 * value at x≈179; essays are a bold prompt then regular paragraphs; an activity is a type heading, then grades, timing
 * and hours on the left and a bold "Organization, Position" line plus the description on the right; honors are a
 * three-column table (name, level, grades). Null when the file isn't laid out that way.
 */

interface Cell {
  page: number;
  x: number;
  y: number;
  h: number;
  bold: boolean;
  text: string;
  /** right edge, so a short last line (the end of a paragraph) can be told from a full one */
  end: number;
}

/** a printed question from the college's own section, with the student's answer */
export interface PdfQuestion {
  question: string;
  answer: string;
}

export interface CommonAppPdf {
  /** the college the PDF's own questions are for ("Stanford University"), if it has them */
  college: string;
  gpa?: { value: number; scale?: number; weighted: boolean };
  classRankPercent?: number;
  satTotal?: number;
  satMath?: number;
  actComposite?: number;
  actMath?: number;
  country: string;
  state: string;
  schoolChange: string;
  parents: Application["parents"];
  activities: Activity[];
  honors: Honor[];
  personalStatement: string;
  additionalInfo: string;
  questions: PdfQuestion[];
}

const LEFT = 150; // the label / left column ends before this x; values and the right column start after it
const GRADES_X = 250; // the honors table's grades column

/** Every piece of text, joined into cells: a run on one line with no wide gap. Page footers and the watermark are dropped. */
async function readCells(bytes: ArrayBuffer): Promise<Cell[]> {
  const pdf = await getDocumentProxy(new Uint8Array(bytes.slice(0)));
  const cells: Cell[] = [];
  for (let p = 1; p <= Math.min(pdf.numPages, 60); p++) {
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    await page.getOperatorList(); // loads the fonts, so their real names (…-Bold) can be read
    const boldFont = new Map<string, boolean>();
    const isBold = (f: string) => {
      if (!boldFont.has(f)) {
        let name = "";
        try {
          name = (page.commonObjs.get(f) as { name?: string })?.name ?? "";
        } catch {}
        boldFont.set(f, /bold|black|heavy|semibold/i.test(name));
      }
      return boldFont.get(f)!;
    };
    const items = (tc.items as any[])
      .filter((i) => typeof i.str === "string" && i.str.trim() && i.height < 40 && !(i.transform[5] < 40 && i.height < 10))
      .map((i) => ({ x: i.transform[4] as number, y: i.transform[5] as number, w: i.width as number, h: i.height as number, bold: isBold(i.fontName), str: i.str as string }))
      .sort((a, b) => b.y - a.y || a.x - b.x);
    let cur: Cell | null = null;
    const push = (c: Cell) => cells.push(c);
    for (const it of items) {
      if (cur && Math.abs(cur.y - it.y) < 2 && it.x - cur.end < 8) {
        // a word set in another style (italic) inside a sentence: a space unless it starts with punctuation
        const gap = it.x - cur.end > 0.5 && !/^[.,;:!?)\]’”]/.test(it.str.trimStart());
        cur.text = (cur.text.trimEnd() + (gap ? " " : "") + it.str.trimStart()).replace(/\s+$/, "");
        cur.end = it.x + it.w;
        cur.bold &&= it.bold;
        continue;
      }
      if (cur) push(cur);
      cur = { page: p, x: it.x, y: it.y, h: it.h, bold: it.bold, text: it.str.trim(), end: it.x + it.w };
    }
    if (cur) push(cur);
  }
  return cells;
}

const isTitle = (c: Cell) => c.bold && c.h >= 22;
const isSub = (c: Cell) => c.bold && c.h >= 15 && c.h < 22;
const sameRow = (a: Cell, b: Cell) => a.page === b.page && Math.abs(a.y - b.y) < 2;

/** Lines of one text joined as printed: a line that wraps after a hyphen or dash continues the word ("string-crossings"). */
function joinLines(lines: string[]): string {
  return lines.reduce((out, l) => (!out ? l : /\S[-—]$/.test(out) ? out + l : `${out} ${l}`), "");
}

/** Regular lines into paragraphs: a gap well over one line's height on the same page starts a new one. */
function paragraphs(cells: Cell[]): string {
  const paras: string[][] = [];
  let prev: Cell | null = null;
  const full = Math.max(...cells.map((c) => c.end));
  for (const c of cells) {
    // a new paragraph: a wide gap on the same page, or, across a page break, a short last line before it
    if (!prev || (c.page === prev.page ? prev.y - c.y > c.h * 1.7 : prev.end < full - 40)) paras.push([]);
    paras[paras.length - 1].push(c.text);
    prev = c;
  }
  return paras.map(joinLines).join("\n\n");
}

/** The cells of each section (24pt title) and subsection (17pt) */
function sections(cells: Cell[]) {
  const out: { title: string; sub: string; cells: Cell[] }[] = [];
  let title = "", sub = "";
  for (const c of cells) {
    if (isTitle(c)) {
      title = c.text;
      sub = "";
      out.push({ title, sub, cells: [] });
    } else if (isSub(c)) {
      sub = c.text;
      out.push({ title, sub, cells: [] });
    } else if (out.length) out[out.length - 1].cells.push(c);
  }
  return out;
}

/** label → value lines, for blocks set as bold labels on the left and values on the right (wrapped labels and values joined) */
function labelled(cells: Cell[]): { label: string; value: string[] }[] {
  const out: { label: string; value: string[] }[] = [];
  for (const c of cells) {
    if (c.x < LEFT && c.bold) {
      const hasValue = cells.some((v) => v !== c && v.x >= LEFT && sameRow(v, c));
      if (hasValue || !out.length) out.push({ label: c.text, value: [] });
      else out[out.length - 1].label += ` ${c.text}`;
    } else if (c.x >= LEFT && out.length) {
      // a second value on the same row (a test date after the score) stays apart
      out[out.length - 1].value.push(c.text);
    }
  }
  return out;
}
const valueOf = (rows: { label: string; value: string[] }[], label: RegExp) => rows.find((r) => label.test(r.label))?.value ?? [];

/** Bold prompts followed by regular answers set full width (the essays and the college's own questions). */
function questions(cells: Cell[]): PdfQuestion[] {
  const out: { q: string[]; a: Cell[] }[] = [];
  for (const c of cells) {
    if (c.x >= LEFT) return []; // a labelled block, not questions
    if (c.bold) {
      if (!out.length || out[out.length - 1].a.length) out.push({ q: [], a: [] });
      out[out.length - 1].q.push(c.text);
    } else if (out.length) out[out.length - 1].a.push(c);
  }
  return out.filter((x) => x.a.length).map((x) => ({ question: joinLines(x.q), answer: paragraphs(x.a) }));
}

/** Common App activity categories → the form's types */
function activityType(heading: string): string {
  const h = heading.trim().toLowerCase();
  const exact = ACTIVITY_TYPES.find((t) => t.toLowerCase() === h) ?? ACTIVITY_TYPES.find((t) => t.toLowerCase().startsWith(h));
  if (exact) return exact;
  const KEYS: [RegExp, string][] = [
    [/vocal|choir|singing/, "Music: Vocal"],
    [/music|orchestra|band/, "Music: Instrumental"],
    [/community service|volunteer/, "Community Service (Volunteer)"],
    [/athlet|sport/, "Athletics: JV/Varsity"],
    [/work|job|employ/, "Work (Paid)"],
    [/family|household|caregiv/, "Family Responsibilities"],
    [/research/, "Research"],
    [/intern/, "Internship"],
    [/debate|speech/, "Debate/Speech"],
    [/robot/, "Robotics"],
    [/theat|drama/, "Theater/Drama"],
    [/art|design/, "Art"],
    [/comput|tech|coding/, "Computer/Technology"],
    [/government|politic/, "Student Govt./Politics"],
    [/journal|publication|writing/, "Journalism/Publication"],
    [/science|math/, "Science/Math"],
    [/religio|faith/, "Religious"],
    [/cultur/, "Cultural"],
    [/environment/, "Environmental"],
    [/language/, "Foreign Language"],
    [/career/, "Career Oriented"],
    [/social justice|advoca/, "Social Justice"],
  ];
  return KEYS.find(([re]) => re.test(h))?.[1] ?? "Other Club/Activity";
}

/**
 * The bold line is "Organization, Position" (organization up to 100 characters, position up to 50). It is cut at the
 * comma that leaves both within their limits, preferring a position that starts like a title (a capital or a digit);
 * of several such commas the last one, since an organization holds commas more often than a position.
 */
export function splitHeadline(line: string): { organization: string; role: string } {
  const cuts: { organization: string; role: string; capital: boolean }[] = [];
  for (let i = line.indexOf(", "); i >= 0; i = line.indexOf(", ", i + 1)) {
    const organization = line.slice(0, i).trim(), role = line.slice(i + 2).trim();
    if (organization && role && organization.length <= 100 && role.length <= 50) cuts.push({ organization, role, capital: /^[\p{Lu}\d]/u.test(role) });
  }
  const pick = cuts.filter((c) => c.capital).pop() ?? cuts.pop();
  return pick ? { organization: pick.organization, role: pick.role } : { organization: line, role: "" };
}

function activities(blocks: ReturnType<typeof sections>): Activity[] {
  const rows: unknown[] = [];
  for (const b of blocks.filter((b) => /^activities/i.test(b.title) && b.sub)) {
    const left = b.cells.filter((c) => c.x < LEFT && !c.bold).map((c) => c.text);
    const head = b.cells.filter((c) => c.x >= LEFT && c.bold).map((c) => c.text);
    const desc = b.cells.filter((c) => c.x >= LEFT && !c.bold).map((c) => c.text);
    if (!head.length) continue; // "Responsibilities and circumstances" and other blocks with no activity line
    const meta = left.join(" ");
    const timing = /\(year\)/i.test(meta) ? "all_year" : /\(break\)/i.test(meta) ? "school_break" : /\(school\)/i.test(meta) ? "school_year" : "";
    const gradeText = left.find((l) => /\(\w+\)\s*$/.test(l) || /^(\d{1,2}|pg)\b/i.test(l)) ?? "";
    const grades = [...new Set([...gradeText.matchAll(/\b(9|10|11|12)\b/g)].map((m) => Number(m[1])))];
    if (/\bpg\b|post[\s-]?grad/i.test(gradeText)) grades.push(13);
    rows.push({
      type: activityType(b.sub),
      ...splitHeadline(joinLines(head)),
      description: joinLines(desc),
      grades: grades.sort((x, y) => x - y),
      timing,
      hoursPerWeek: Number(meta.match(/([\d.]+)\s*hr/i)?.[1]) || null,
      weeksPerYear: Number(meta.match(/([\d.]+)\s*wk\s*\/\s*yr/i)?.[1]) || null,
    });
  }
  return cleanActivities(rows);
}

function honors(blocks: ReturnType<typeof sections>): Honor[] {
  const rows: { name: string[]; level: string[]; grades: string[] }[] = [];
  for (const b of blocks.filter((b) => /^education/i.test(b.title) && /^honors/i.test(b.sub))) {
    for (const c of b.cells) {
      if (c.x < LEFT && c.bold) {
        // a name line with grades beside it starts the next honor; one without continues the name (a level can wrap onto
        // a second line, "National, / International", so only the grades column marks a new row)
        if (!rows.length || b.cells.some((v) => v.x >= GRADES_X && sameRow(v, c))) rows.push({ name: [], level: [], grades: [] });
        rows[rows.length - 1].name.push(c.text);
      } else if (rows.length && c.x >= LEFT) (c.x < GRADES_X ? rows[rows.length - 1].level : rows[rows.length - 1].grades).push(c.text);
    }
  }
  const LEVEL: [RegExp, Honor["level"]][] = [[/international/i, "international"], [/national/i, "national"], [/state|regional/i, "state"], [/school/i, "school"]];
  return cleanHonors(
    rows.map((r) => {
      const level = r.level.join(" ");
      const g = r.grades.join(" ");
      const grades = [...new Set([...g.matchAll(/\b(9|10|11|12)\b/g)].map((m) => Number(m[1])))];
      if (/\bpg\b|post[\s-]?grad/i.test(g)) grades.push(13);
      return { name: joinLines(r.name), level: LEVEL.find(([re]) => re.test(level))?.[1] ?? "school", grades: grades.sort((x, y) => x - y) };
    })
  );
}

const PARENT_LEVEL: [RegExp, Application["parents"][number]["education"]][] = [
  [/doctor|ph\.?\s?d/i, "Doctorate"],
  [/\b(md|jd|professional)\b/i, "Professional (MD/JD/etc.)"],
  [/master/i, "Master's"],
  [/bachelor/i, "Bachelor's"],
  [/associate|graduated from (trade|community)/i, "Associate"],
  [/graduate school/i, "Master's"],
  [/some (college|trade|community)/i, "Some college"],
  [/graduated from college/i, "Bachelor's"],
  [/graduated from high|high school/i, "High school"],
  [/some high/i, "Some high school"],
  [/none|grade school|primary/i, "None"],
];
/** "Scientific researcher, Employed, University of Pittsburgh, 4200 5th Ave," → "Scientific researcher, University of Pittsburgh" (no address) */
function occupation(value: string[]): string {
  const parts = joinLines(value).split(/,\s*/).filter(Boolean);
  if (parts.length < 2) return parts[0] ?? "";
  const status = /^(employed|self-employed|unemployed|retired|part-time|full-time|homemaker|not employed)/i.test(parts[1]);
  return status ? [parts[0], parts[2]].filter(Boolean).join(", ") : parts[0];
}

export async function parseCommonAppPdf(bytes: ArrayBuffer): Promise<CommonAppPdf | null> {
  let cells: Cell[];
  try {
    cells = await readCells(bytes);
  } catch {
    return null;
  }
  const blocks = sections(cells);
  const titles = new Set(blocks.map((b) => b.title.toLowerCase()));
  // the Common App preview has these sections; anything else is read by the model instead
  if (!titles.has("profile") || !titles.has("education") || ![...titles].some((t) => t.startsWith("activities"))) return null;
  const block = (title: RegExp, sub?: RegExp) => blocks.filter((b) => title.test(b.title) && (!sub || sub.test(b.sub))).flatMap((b) => b.cells);

  const grades = labelled(block(/^education$/i, /^grades$/i));
  const gpaText = valueOf(grades, /^gpa$/i).join(" ");
  const gpaMatch = gpaText.match(/([\d.]+)\s*\/\s*([\d.]+)/);
  const rank = valueOf(grades, /^rank$/i).join(" ").match(/^(\d+)\s*\/\s*(\d+)/);
  const sat = labelled(block(/^testing$/i, /^sat/i));
  const satRW = Number(valueOf(sat, /reading|writing/i)[0]) || 0;
  const satMath = Number(valueOf(sat, /^math$/i)[0]) || 0;
  const act = labelled(block(/^testing$/i, /^act/i));
  const address = joinLines(valueOf(labelled(block(/^profile$/i)), /permanent address/i));
  const addr = address.match(/,\s*([A-Z]{2}),\s*[\d-]+,\s*([^,]+)$/) ?? address.match(/,\s*([^,]+)$/);
  const country = addr?.[2] ?? addr?.[1] ?? "";
  const progression = valueOf(labelled(block(/^education$/i, /current or most recent/i)), /^progression$/i).join(" ");

  const parents: Application["parents"] = blocks
    .filter((b) => /^family$/i.test(b.title) && /^parent \d/i.test(b.sub))
    .map((b) => {
      const rows = labelled(b.cells);
      const edu = joinLines(valueOf(rows, /^education$/i));
      return { occupation: occupation(valueOf(rows, /^occupation$/i)).slice(0, 100), education: PARENT_LEVEL.find(([re]) => re.test(edu))?.[1] ?? "" };
    })
    .filter((p) => p.occupation || p.education)
    .slice(0, 2);

  const essay = questions(block(/^writing$/i, /^personal essay$/i))[0];
  const collegeBlock = blocks.find((b) => / questions$/i.test(b.title));
  const collegeQuestions = blocks.filter((b) => b.title === collegeBlock?.title).flatMap((b) => questions(b.cells));

  return {
    college: collegeBlock?.title.replace(/ questions$/i, "") ?? "",
    gpa: gpaMatch ? { value: Number(gpaMatch[1]), scale: Number(gpaMatch[2]) || undefined, weighted: /\bweighted\b/i.test(gpaText) && !/unweighted/i.test(gpaText) } : undefined,
    classRankPercent: rank && Number(rank[2]) ? Math.max(1, Math.ceil((Number(rank[1]) / Number(rank[2])) * 100)) : undefined,
    satTotal: satRW && satMath ? satRW + satMath : undefined,
    satMath: satMath || undefined,
    actComposite: Number(valueOf(act, /composite/i)[0]) || undefined,
    actMath: Number(valueOf(act, /^math$/i)[0]) || undefined,
    country: /^(usa|united states( of america)?)$/i.test(country.trim()) ? "United States" : country.trim(),
    state: addr?.[2] ? addr[1] : "",
    schoolChange: /no change/i.test(progression) ? "" : progression.slice(0, 300),
    parents,
    activities: activities(blocks),
    honors: honors(blocks),
    personalStatement: (essay?.answer ?? "").slice(0, 8000),
    additionalInfo: paragraphs(block(/^writing$/i, /^additional information$/i).filter((c) => !c.bold)).slice(0, 3000),
    questions: collegeQuestions,
  };
}
