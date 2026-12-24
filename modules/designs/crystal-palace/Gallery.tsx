"use client";

import { Fragment, useContext, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { useInView } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { rowsOf, THUMBS_PER_ROW, type Row } from "./gallery-rows";
import { ExpandIcon, WallIcon } from "./icons";
import { REST } from "./palette";
import { Photo, useSwipe, useViewer, type Shot } from "./Viewer";
import "./Gallery.css";

const cssVars = (v: Record<`--${string}`, number>) => v as CSSProperties;
/** Width over height until the photo (or its failure) says otherwise. */
const GUESS = 0.76;

/** Whatever scrolls the wall: a preview's own box, or null for the page. */
function scrollerOf(el: HTMLElement) {
  for (let box = el.parentElement; box && box !== document.body; box = box.parentElement) {
    if (box.scrollHeight > box.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(box).overflowY)) return box;
  }
  return null;
}
const scrollTop = (box: HTMLElement | null) => (box ? box.scrollTop : window.scrollY);
const scrollTo = (box: HTMLElement | null, top: number) => (box ?? window).scrollTo({ top, behavior: "instant" });

/** Scrolls as little as possible so that `top` to `bottom` (screen positions) can be seen, below the page's buttons and above its tab bar. */
function bringIntoView(box: HTMLElement | null, top: number, bottom: number) {
  const frame = box?.getBoundingClientRect();
  const from = frame ? frame.top + 8 : 60;
  const to = frame ? frame.bottom - 8 : (document.querySelector(".cp-bar")?.getBoundingClientRect().top ?? window.innerHeight) - 8;
  const by = top < from ? top - from : bottom > to ? Math.min(bottom - to, top - from) : 0;
  if (Math.abs(by) > 1) scrollTo(box, scrollTop(box) + by);
}

/** The eight corners of a pane's clear glass, for a pane at `r` with a bevel of size `m`, measured from `origin`. */
function glass(r: DOMRect, m: number, origin: DOMRect) {
  const e = m * 0.22, c = m * 0.42;
  const l = r.left - origin.left + e, t = r.top - origin.top + e, right = r.right - origin.left - e, b = r.bottom - origin.top - e;
  return `polygon(${[[l + c, t], [right - c, t], [right, t + c], [right, b - c], [right - c, b], [l + c, b], [l, b - c], [l, t + c]].map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(", ")})`;
}
const bevel = (el: Element) => parseFloat(getComputedStyle(el, "::after").borderTopWidth) || 38;

/** The hall itself, in the wall's leftover panes. Never the guests' photos. */
const Mirror = ({ side }: { side: "left" | "right" }) => <span aria-hidden className="cp-pane cp-pane-mirror" data-side={side}><span className="cp-pane-glass" /></span>;

/**
 * The Mirror Hall: a wall of bevelled glass panes, one photograph in each, held by
 * cut stones. Every pane has its photo's own shape, so nobody is cropped out.
 *
 * Choosing one opens it across the wall, whole, and the panes draw together into a
 * narrow index above it (rows of six; the open photo sits under its own row). The
 * panes stay the same buttons in the same order, so focus is never lost. Only the
 * glass edges travel; the photograph stays still under them. The same pane, "All
 * photographs" or Escape puts the wall back, at the place the guest left.
 */
export function Gallery({ shots, labelledBy }: { shots: Shot[]; labelledBy: string }) {
  const [chosen, setChosen] = useState<number | null>(null);
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const wall = useRef<HTMLDivElement>(null), stage = useRef<HTMLDivElement>(null), frame = useRef<HTMLDivElement>(null), edges = useRef<HTMLSpanElement>(null);
  const panes = useRef<(HTMLButtonElement | null)[]>([]);
  /** Measured just before the wall changes, used just after. */
  const before = useRef<{ from: DOMRect; m: number; pane: number; paneTop: number; refocus: boolean } | null>(null);
  /** Where the page stood before the first photo was opened, and after. */
  const place = useRef<{ was: number; now: number } | null>(null);
  const running = useRef<Animation[]>([]);
  const doorsOpen = useContext(DoorsOpenContext);
  const seen = useInView(wall, { once: true, amount: 0.25 }) && doorsOpen;
  const reduced = useReducedMotion();
  const km = useLanguage().lang === "km";
  const view = useViewer();
  const stageId = useId();

  const n = shots.length;
  const open = chosen !== null && chosen < n ? chosen : null;
  const ratio = (i: number) => ratios[shots[i].src] ?? GUESS;
  const learn = (src: string, r: number | null) => setRatios((all) => (all[src] === (r ?? GUESS) ? all : { ...all, [src]: r ?? GUESS }));
  const num = (v: number) => (km ? toKhmerNumerals(v) : String(v));

  const choose = (next: number | null, refocus = false) => {
    const box = wall.current && scrollerOf(wall.current);
    const pane = panes.current[next ?? open ?? 0];
    // Caught half-way, the edges go on from where they are.
    const moving = running.current.some((a) => a.playState === "running");
    const source = moving ? edges.current : open === null ? pane : frame.current;
    if (!source || !pane) return;
    before.current = { from: source.getBoundingClientRect(), m: moving ? parseFloat(getComputedStyle(source).borderTopWidth) : bevel(source), pane: next ?? open ?? 0, paneTop: pane.getBoundingClientRect().top, refocus };
    if (open === null) place.current = { was: scrollTop(box), now: 0 };
    else if (place.current && Math.abs(scrollTop(box) - place.current.now) > 4) place.current = null; // The guest has scrolled since.
    setChosen(next);
  };

  // After every change, before the browser paints it: hold the page in place, then let the edges travel.
  useLayoutEffect(() => {
    const was = before.current, hall = wall.current, pane = was && panes.current[was.pane];
    if (!was || !hall || !pane) return;
    before.current = null;
    const box = scrollerOf(hall);
    if (chosen === null) {
      if (place.current) scrollTo(box, place.current.was);
      place.current = null;
      const r = pane.getBoundingClientRect();
      bringIntoView(box, r.top, r.bottom);
    } else {
      // From one photo to another, the pane under the finger stays there (its row may have moved).
      const now = pane.getBoundingClientRect().top;
      if (was.paneTop !== now && hall.dataset.was === "open") scrollTo(box, scrollTop(box) + now - was.paneTop);
      const last = stage.current?.getBoundingClientRect();
      if (last) bringIntoView(box, pane.getBoundingClientRect().top, last.bottom);
      if (place.current) place.current.now = scrollTop(box);
    }
    hall.dataset.was = chosen === null ? "wall" : "open";
    if (was.refocus) pane.focus({ preventScroll: true });

    for (const a of running.current) a.cancel();
    running.current = [];
    const target = chosen === null ? pane : frame.current;
    if (reduced || !target || !edges.current) return;
    const origin = hall.getBoundingClientRect(), to = target.getBoundingClientRect(), m = bevel(target);
    const at = (r: DOMRect, size: number) => ({ visibility: "visible", left: `${r.left - origin.left}px`, top: `${r.top - origin.top}px`, width: `${r.width}px`, height: `${r.height}px`, borderWidth: `${size}px` });
    const move = { duration: 620, easing: `cubic-bezier(${REST.join()})` };
    running.current = [edges.current.animate([at(was.from, was.m), at(to, m)], move)];
    const photo = chosen !== null && target.querySelector(".cp-pane-glass");
    if (photo) {
      const inside = photo.getBoundingClientRect();
      running.current.push(photo.animate([{ clipPath: glass(was.from, was.m, inside) }, { clipPath: glass(to, m, inside) }], move));
      running.current.push(target.animate([{ opacity: 0 }, { opacity: 0 }], { duration: move.duration, pseudoElement: "::after" }));
    }
  }, [chosen, reduced]);

  const step = (by: number) => { if (open !== null) choose((open + by + n) % n); };
  const swipe = useSwipe(step);
  const onKeyDown = (e: KeyboardEvent) => {
    if (open === null) return;
    if (e.key === "Escape") { e.preventDefault(); choose(null, true); } // Prevented, so a preview dialog round the page stays open.
    else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      choose((open + (e.key === "ArrowRight" ? 1 : -1) + n) % n, true);
    }
  };

  // Tapping the photo is only a shortcut: "Full screen" below it does the same, for the keyboard and screen readers too.
  const big = (i: number) => (
    <div ref={frame} className="cp-pane cp-pane-big" onClick={() => view(i)}>
      <span className="cp-pane-glass"><Photo key={shots[i].src} src={shots[i].src} alt={shots[i].alt} eager onRatio={(r) => learn(shots[i].src, r)} className="size-full object-contain" /></span>
      <span key={i} aria-hidden className="cp-glint" />
    </div>
  );
  const full = (i: number) => (
    <button type="button" aria-haspopup="dialog" onClick={() => view(i)} aria-label={km ? `ពេញអេក្រង់ រូបភាពទី${num(i + 1)}` : `Full screen, photo ${i + 1}`} className="cp-btn cp-btn-night cp-wall-btn">
      <span lang="km">ពេញអេក្រង់</span><span lang="en">Full screen</span><ExpandIcon size={18} />
    </button>
  );

  // One photograph is a portrait, not a wall.
  if (n === 1) {
    return (
      <div ref={wall} data-seen={seen || undefined} className="cp-wall">
        <div className="cp-stage" style={cssVars({ "--r": ratio(0) })}>
          <Mirror side="left" />{big(0)}<Mirror side="right" />
          <div className="cp-stage-tools justify-center">{full(0)}</div>
        </div>
      </div>
    );
  }

  const rows = rowsOf(shots.map((s) => ratios[s.src]), GUESS);
  /** Where the two panes of a row meet, as a share of the wall; undefined for a row of one. */
  const joint = (row?: Row) => (row?.kind === "pair" ? row.ratios[0] / row.sum : undefined);
  const meets = (a?: Row, b?: Row) => Math.abs((joint(a) ?? NaN) - (joint(b) ?? NaN)) < 0.03;
  const lastOfRow = open === null ? -1 : Math.min(n, (Math.floor(open / THUMBS_PER_ROW) + 1) * THUMBS_PER_ROW) - 1;

  return (
    <div ref={wall} role="group" aria-labelledby={labelledBy} data-seen={seen || undefined} data-open={open !== null || undefined} onKeyDown={onKeyDown} className="cp-wall">
      {shots.map((shot, i) => {
        const r = rows.findIndex((row) => i < row.at + row.size), row = rows[r];
        const alone = open === null && row.kind === "mirrors", joins = open === null && row.kind === "pair" && i === row.at;
        return (
          <Fragment key={`${i} ${shot.src}`}>
            {alone && <Mirror side="left" />}
            <button
              ref={(el) => { panes.current[i] = el; }}
              type="button"
              aria-expanded={open === i}
              aria-controls={open === i ? stageId : undefined}
              aria-label={km ? `ពង្រីករូបភាពទី${num(i + 1)}` : `Enlarge photo ${i + 1}`}
              onClick={() => choose(open === i ? null : i)}
              className="cp-pane"
              data-row={row.kind}
              style={cssVars({ "--r": row.ratios[i - row.at], "--sum": row.sum, "--i": i % 6 })}
            >
              <span className="cp-pane-glass"><Photo src={shot.src} alt="" onRatio={(r) => learn(shot.src, r)} className="size-full object-cover object-[50%_32%]" /></span>
              <span aria-hidden className="cp-glint" />
              {joins && !meets(rows[r - 1], row) && <span aria-hidden className="cp-stone -top-0.5" />}
              {joins && <span aria-hidden className={cn("cp-stone", meets(row, rows[r + 1]) ? "cp-stone-four" : "-bottom-0.5")} />}
              {open === i && <span aria-hidden className="cp-stone cp-stone-mark" />}
            </button>
            {alone && <Mirror side="right" />}
            {open !== null && i === lastOfRow && (
              <div ref={stage} id={stageId} role="group" aria-label={km ? `រូបភាពទី${num(open + 1)}` : `Photo ${open + 1}`} className="cp-stage" style={cssVars({ "--r": ratio(open) })} {...swipe}>
                <Mirror side="left" />{big(open)}<Mirror side="right" />
                <div className="cp-stage-tools justify-between">
                  <button type="button" onClick={() => choose(null, true)} className="cp-btn cp-btn-night cp-wall-btn"><WallIcon size={18} /><span lang="km">រូបទាំងអស់</span><span lang="en">All photographs</span></button>
                  {full(open)}
                </div>
              </div>
            )}
          </Fragment>
        );
      })}
      <span ref={edges} aria-hidden className="cp-edges" />
      <p aria-live="polite" className="sr-only">{open !== null && (km ? `រូបភាពទី${num(open + 1)} ក្នុងចំណោម ${num(n)}` : `Photo ${open + 1} of ${n}`)}</p>
    </div>
  );
}
