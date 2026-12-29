"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

export interface ComboOption {
  value: string;
  label: string;
  /** small mono text on the right (a location, "≈5.4% admit"…) */
  hint?: string;
  /** extra words that should find this option (a college's majors…); a keyword hit is shown as the hint */
  keywords?: string[];
}

/**
 * The one dropdown used across the site: a text field you can type a few letters
 * into (best match first, ↑↓ + Enter to pick) or click open. The list renders in
 * a portal with fixed positioning, so cards (which animate with transforms) can't
 * clip it or paint over it; it flips above the field when there's no room below
 * and shows ~4.5 rows, so a half-visible row says "scroll for more".
 */
export default function Combo({
  value,
  options,
  onChange,
  placeholder = "Select…",
  disabled,
  autoFocus,
  emptyText = "No matches",
  className,
  "aria-label": ariaLabel,
}: {
  value: string;
  options: ComboOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  emptyText?: string;
  className?: string;
  "aria-label"?: string;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [hl, setHl] = useState(0);
  const [pos, setPos] = useState<{ left: number; width: number; top?: number; bottom?: number; maxHeight: number } | null>(null);
  const [rowsHeight, setRowsHeight] = useState<number | null>(null);

  const selected = options.find((o) => o.value === value);
  const hits = useMemo(() => rank(options, query), [options, query]);

  const show = () => {
    if (disabled) return;
    setQuery("");
    setOpen(true);
    const i = options.findIndex((o) => o.value === value);
    byKeys.current = true; // bring the current choice into view on open
    setHl(i < 0 ? 0 : i);
  };
  const close = () => {
    setOpen(false);
    setQuery("");
  };
  const choose = (o: { value: string }) => {
    onChange(o.value);
    close();
    input.current?.blur();
  };

  // place the list under the field (or above it when there's more room there), inside the viewport
  const place = useCallback(() => {
    const el = input.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const gap = 6;
    const margin = 8;
    const below = window.innerHeight - r.bottom - gap - margin;
    const above = r.top - gap - margin;
    const want = Math.min(rowsHeight ?? 216, 216);
    const up = below < want && above > below;
    const width = Math.min(Math.max(r.width, 220), window.innerWidth - 2 * margin);
    const left = Math.min(Math.max(r.left, margin), window.innerWidth - width - margin);
    setPos({
      left,
      width,
      maxHeight: Math.max(Math.min(want, up ? above : below), 96),
      ...(up ? { bottom: window.innerHeight - r.top + gap } : { top: r.bottom + gap }),
    });
  }, [rowsHeight]);

  useLayoutEffect(() => {
    if (open) place();
  }, [open, place, hits.length]);

  useEffect(() => {
    if (!open) return;
    // the page (or a scrolling parent) moved; scrolling the list itself doesn't move the field
    const onScroll = (e: Event) => e.target !== list.current && place();
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", place);
    };
  }, [open, place]);

  // ~4.5 rows from the rows actually rendered (labels can wrap, so don't assume a row height)
  useLayoutEffect(() => {
    if (!open || !list.current) return;
    const rows = Array.from(list.current.children) as HTMLElement[];
    const h = rows.slice(0, 4).reduce((s, el) => s + el.offsetHeight, 0) + (rows[4] ? rows[4].offsetHeight / 2 : 0);
    setRowsHeight(rows.length > 4 ? h + 6 : null); // + the list's own borders
  }, [open, hits, pos != null]);

  // keep the highlighted row visible while arrowing (and on open). Hover must never scroll: hovering the
  // half-visible last row would yank the list under the pointer.
  const byKeys = useRef(true);
  useEffect(() => {
    if (open && byKeys.current) (list.current?.children[hl] as HTMLElement | undefined)?.scrollIntoView({ block: "nearest" });
  }, [hl, open, pos != null]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      byKeys.current = true;
      if (!open) return show();
      const d = e.key === "ArrowDown" ? 1 : -1;
      setHl((h) => (hits.length ? (h + d + hits.length) % hits.length : 0));
    } else if (e.key === "Enter") {
      if (open && hits[hl]) {
        e.preventDefault();
        choose(hits[hl]);
      }
    } else if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        close();
      }
    } else if (e.key === "Tab") close();
  };

  return (
    <>
      <input
        ref={input}
        className={`combo${className ? ` ${className}` : ""}`}
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        aria-label={ariaLabel}
        autoComplete="off"
        spellCheck={false}
        disabled={disabled}
        autoFocus={autoFocus}
        value={open ? query : selected?.label ?? ""}
        placeholder={open ? selected?.label || "Type to search…" : placeholder}
        onFocus={show}
        onMouseDown={() => {
          if (document.activeElement === input.current && !open) show();
        }}
        onBlur={close}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          byKeys.current = true;
          setHl(0);
        }}
        onKeyDown={onKey}
      />
      {open &&
        pos &&
        createPortal(
          <div
            id={`${id}-list`}
            role="listbox"
            ref={list}
            className="cm-combo-pop"
            style={{ left: pos.left, width: pos.width, top: pos.top, bottom: pos.bottom, maxHeight: pos.maxHeight }}
            // keep focus in the field so a click picks instead of blurring first
            onMouseDown={(e) => e.preventDefault()}
          >
            {hits.length ? (
              hits.map((o, i) => (
                <div
                  key={o.value}
                  role="option"
                  aria-selected={o.value === value}
                  className={`cm-combo-opt${i === hl ? " hl" : ""}${o.value === value ? " sel" : ""}`}
                  onMouseMove={() => {
                    byKeys.current = false;
                    if (i !== hl) setHl(i);
                  }}
                  onClick={() => choose(o)}
                >
                  <span>{o.label}</span>
                  {(o.matched || o.hint) && <small>{o.matched ? `offers ${o.matched}` : o.hint}</small>}
                </div>
              ))
            ) : (
              <div className="cm-combo-empty">{emptyText}</div>
            )}
          </div>,
          document.body
        )}
    </>
  );
}

/** Best match first: label starts with the query, then a word in it does, then it contains it, then hint/keyword hits. */
export function rank(options: ComboOption[], query: string): (ComboOption & { matched?: string })[] {
  const q = query.trim().toLowerCase();
  if (!q) return options;
  const scored = options
    .map((o, i) => {
      const l = o.label.toLowerCase();
      const kw = o.keywords?.find((k) => k.toLowerCase().includes(q));
      const score = l.startsWith(q) ? 0 : l.split(/[\s(/,&-]+/).some((w) => w.startsWith(q)) ? 1 : l.includes(q) ? 2 : o.hint?.toLowerCase().includes(q) ? 3 : kw ? 4 : -1;
      return { o: { ...o, matched: score === 4 ? kw : undefined }, score, i };
    })
    .filter((x) => x.score >= 0);
  return scored.sort((a, b) => a.score - b.score || a.i - b.i).map((x) => x.o);
}
