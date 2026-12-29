import type { Report } from "@/lib/eval/report";
import { COLORS, stampColors } from "@/lib/share-view";

const { INK, BONE, ACID, GREY } = COLORS;

/**
 * The result card a student can send to friends: a 1080 × 1350 PNG drawn in the browser. Nothing is uploaded or
 * stored. The "AI estimate" line is on every card: a card that says ACCEPT beside a school's name must not pass as real.
 */
export interface ShareCard {
  report: Report;
  collegeName: string;
  round: string;
  /** the program line as the report page words it, if there is one */
  placement?: string;
  showHeadline: boolean;
}

const W = 1080;
const H = 1350;
const PAD = 72;

export const shareFileName = (collegeName: string) =>
  `chance-merchant-${collegeName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "read"}.png`;

type Ctx = CanvasRenderingContext2D;

const spacing = (ctx: Ctx, px: number) => {
  // not in every browser; the card is fine without it
  (ctx as Ctx & { letterSpacing?: string }).letterSpacing = `${px}px`;
};

function wrap(ctx: Ctx, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** Wrap at the largest size from `max` down to `min` whose lines fit in `room` pixels; past that, cut and end in "…". */
function fitLines(ctx: Ctx, text: string, font: (px: number) => string, max: number, min: number, maxWidth: number, room: number, leading: number) {
  const fits = (px: number) => Math.max(1, Math.floor(room / (px * leading)));
  for (let size = max; size >= min; size -= 2) {
    ctx.font = font(size);
    const lines = wrap(ctx, text, maxWidth);
    if (lines.length <= fits(size)) return { size, lines };
  }
  ctx.font = font(min);
  const lines = wrap(ctx, text, maxWidth).slice(0, fits(min));
  let last = lines[lines.length - 1];
  while (last && ctx.measureText(`${last}…`).width > maxWidth) last = last.slice(0, -1);
  lines[lines.length - 1] = `${last.replace(/[\s,;:.]+$/, "")}…`;
  return { size: min, lines };
}

const loadImage = (src: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

export async function drawShareCard({ report: r, collegeName, round, placement, showHeadline }: ShareCard): Promise<Blob> {
  // the families next/font registered (app/layout.tsx)
  const root = getComputedStyle(document.documentElement);
  const display = `${root.getPropertyValue("--font-display").trim() || "sans-serif"}, sans-serif`;
  const mono = `${root.getPropertyValue("--font-mono").trim() || "monospace"}, monospace`;
  const [logo] = await Promise.all([
    loadImage("/logo.png"),
    ...[`700 80px ${display}`, `600 80px ${display}`, `700 30px ${mono}`, `400 30px ${mono}`].map((f) => document.fonts.load(f).catch(() => [])),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  ctx.textBaseline = "middle";

  // the sheet: bone inside a thick ink border
  const B = 14;
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = BONE;
  ctx.fillRect(B, B, W - 2 * B, H - 2 * B);

  // brand
  if (logo) ctx.drawImage(logo, PAD, PAD, 68, 68);
  ctx.fillStyle = INK;
  ctx.font = `700 30px ${mono}`;
  spacing(ctx, 3);
  ctx.fillText("CHANCE MERCHANT", PAD + (logo ? 88 : 0), PAD + 36);

  // school chip and round
  let chip = 36;
  const school = collegeName.toUpperCase();
  for (; chip > 22; chip -= 2) {
    ctx.font = `700 ${chip}px ${mono}`;
    if (ctx.measureText(school).width <= W - 2 * PAD - 48) break;
  }
  const chipW = ctx.measureText(school).width + 48;
  ctx.fillRect(PAD, 196, chipW, 72);
  ctx.fillStyle = BONE;
  ctx.fillText(school, PAD + 24, 233);
  ctx.fillStyle = INK;
  ctx.font = `700 26px ${mono}`;
  spacing(ctx, 2);
  ctx.fillText(round.toUpperCase(), PAD, 306, W - 2 * PAD);
  spacing(ctx, 0);

  // what follows the stamp, measured first so the stamp can sit in the space left
  const headline = showHeadline ? r.headline.trim() : "";
  const textTop = headline || placement ? 780 : 0;

  // the stamp
  const rubric = r.mode === "rubric" && !!r.decision;
  const main = rubric ? r.decision!.toUpperCase() : (r.overall ?? 0).toFixed(2);
  const { bg, fg } = stampColors(rubric ? r.decision : undefined);
  const maxText = W - 2 * PAD - 150;
  let size = 200;
  let mainW = 0;
  let tailW = 0;
  for (; size > 60; size -= 4) {
    ctx.font = `700 ${size}px ${display}`;
    spacing(ctx, -size * 0.05);
    mainW = ctx.measureText(main).width;
    ctx.font = `600 ${size * 0.4}px ${display}`;
    spacing(ctx, 0);
    tailW = rubric ? 0 : ctx.measureText("/10").width + size * 0.06;
    if (mainW + tailW <= maxText) break;
  }
  const boxW = mainW + tailW + 110;
  const boxH = size * 0.9 + 84;
  ctx.save();
  ctx.translate(W / 2, textTop ? 540 : 660);
  ctx.rotate((-2 * Math.PI) / 180);
  ctx.fillStyle = INK;
  ctx.fillRect(-boxW / 2 + 16, -boxH / 2 + 16, boxW, boxH);
  ctx.fillStyle = bg;
  ctx.fillRect(-boxW / 2, -boxH / 2, boxW, boxH);
  ctx.lineWidth = 10;
  ctx.strokeStyle = INK;
  ctx.strokeRect(-boxW / 2, -boxH / 2, boxW, boxH);
  ctx.fillStyle = fg;
  ctx.font = `700 ${size}px ${display}`;
  spacing(ctx, -size * 0.05);
  const left = -(mainW + tailW) / 2;
  ctx.fillText(main, left, size * 0.04);
  spacing(ctx, 0);
  if (!rubric) {
    ctx.fillStyle = GREY;
    ctx.font = `600 ${size * 0.4}px ${display}`;
    ctx.fillText("/10", left + mainW + size * 0.06, size * 0.22);
  }
  ctx.restore();

  // program line, then the chair's headline
  let y = textTop;
  ctx.fillStyle = INK;
  if (placement) {
    ctx.font = `700 26px ${mono}`;
    for (const line of wrap(ctx, placement.toUpperCase(), W - 2 * PAD).slice(0, 2)) {
      ctx.fillText(line, PAD, y);
      y += 38;
    }
    y += 22;
  }
  if (headline) {
    const font = (px: number) => `600 ${px}px ${display}`;
    const fit = fitLines(ctx, headline, font, 54, 38, W - 2 * PAD, 1090 - y, 1.28);
    ctx.font = font(fit.size);
    y += fit.size * 0.5;
    for (const line of fit.lines) {
      ctx.fillText(line, PAD, y);
      y += fit.size * 1.28;
    }
  }

  // always: what this is
  ctx.fillStyle = GREY;
  ctx.font = `400 23px ${mono}`;
  const note = wrap(ctx, `An AI estimate from a mock committee. Not an admissions decision, and not from ${collegeName || "the school"}.`, W - 2 * PAD);
  note.slice(0, 3).forEach((line, i) => ctx.fillText(line, PAD, 1178 - (Math.min(note.length, 3) - 1 - i) * 32));

  // footer band
  const bandTop = 1218;
  ctx.fillStyle = ACID;
  ctx.fillRect(B, bandTop, W - 2 * B, H - B - bandTop);
  ctx.fillStyle = INK;
  ctx.fillRect(B, bandTop - 6, W - 2 * B, 6);
  const mid = bandTop + (H - B - bandTop) / 2;
  ctx.font = `700 46px ${display}`;
  spacing(ctx, -1.5);
  ctx.fillText("SIMULATED READ", PAD, mid + 2);
  spacing(ctx, 0);

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("no image"))), "image/png"));
}
