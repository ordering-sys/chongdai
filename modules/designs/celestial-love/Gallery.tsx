"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { starPath } from "./art";
import { CHART, countOf, FAR_STARS, mapOf, PER_MAP, starsOf, type Point } from "./constellation";
import { serif } from "./fonts";
import "./Gallery.css";
import { ChevronIcon, CloseIcon, IndexIcon } from "./icons";
import { StarReveal } from "./Reveal";
import { scrollRoot } from "./scroll-root";
import { Heading } from "./sections";
import { Photo, PhotoButton, useHeldPage, useViewer, type Shot } from "./Viewer";

/** The photo window's width over its height (Gallery.css has the same number). It stays the same for every photo, so the chart under it never moves. */
const WINDOW = 0.8;
/** A photo fills the window if that hides no more than this share of it. A wider or taller one is shown whole. */
const MAY_CROP = 0.2;
type Ratios = Record<number, number | null>;
/** The print's own box inside the window. Not loaded yet, or broken: the whole window. */
function shape(r: number | null | undefined): CSSProperties | undefined {
  if (!r || 1 - Math.min(r / WINDOW, WINDOW / r) <= MAY_CROP) return undefined;
  return r > WINDOW ? { width: "100%", height: "auto", aspectRatio: r } : { width: "auto", height: "100%", aspectRatio: r };
}

const route = (points: readonly Point[]) => points.map(([x, y]) => `${x} ${y}`).join("L");

/**
 * The photographs, as a chart of stars. Each star is a button for one photo: choosing it
 * traces the line to it and the photo changes in place. Nothing is chosen by scrolling
 * or by itself, and the chart takes no drag, so every swipe over it scrolls the page.
 *
 * Six stars to a map; longer albums have more maps and an index of every photo. The
 * chosen photo lives here, so a scroll, another language or a sheet never changes it.
 * One photo is a single print in an orbit. No photo: the page leaves this part out.
 */
export function Gallery({ shots }: { shots: Shot[] }) {
  const n = shots.length;
  const km = useLanguage().lang === "km";
  const section = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const { landedRef } = useViewer();
  const [index, setIndex] = useState(0);
  /** The photo in the window, and the one it is taking over from. It follows `index` as soon as that photo has loaded, or failed. */
  const [seen, setSeen] = useState({ front: 0, back: -1 });
  const [trace, setTrace] = useState<{ from: number; to: number } | null>(null);
  const [said, setSaid] = useState<number | null>(null);
  const [ratios, setRatios] = useState<Ratios>({});
  const [wide, setWide] = useState(false);
  const [choosing, setChoosing] = useState(false);
  useHeldPage(choosing);

  const map = mapOf(index), maps = Math.ceil(n / PER_MAP);
  const stars = starsOf(map, countOf(map, n));

  const select = useCallback((to: number) => {
    setIndex(to);
    setSaid(to);
    // Along the constellation's own line. Another map has no line to this one.
    setTrace(to !== index && mapOf(to) === mapOf(index) ? { from: index % PER_MAP, to: to % PER_MAP } : null);
    // Already loaded: no need to wait for its `load`, which won't come again.
    if (to in ratios) setSeen((s) => (s.front === to ? s : { front: to, back: s.front }));
  }, [index, ratios]);

  // The host may take photos out in the editor while this is on screen.
  if (index >= n && n > 0) {
    setIndex(n - 1);
    setSeen({ front: n - 1, back: -1 });
    setTrace(null);
  }

  const onRatio = useCallback((i: number, r: number | null) => {
    setRatios((all) => (all[i] === r ? all : { ...all, [i]: r }));
    if (i === index) setSeen((s) => (s.front === i ? s : { front: i, back: s.front }));
  }, [index]);

  // The full-screen viewer was left at another photo: the chart goes there too.
  useEffect(() => {
    landedRef.current = select;
    return () => { landedRef.current = null; };
  }, [landedRef, select]);

  // Chart beside the photo: only on the page itself (not in a preview's box), where there is room.
  useEffect(() => {
    if (!section.current || scrollRoot(section.current)) return;
    const q = window.matchMedia("(min-width: 960px)");
    const sync = () => setWide(q.matches);
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);

  // The photos on either side of the chosen one are fetched once the chart is near.
  useEffect(() => {
    const el = section.current;
    if (!el || n < 2) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      for (const i of [index + 1, index - 1]) if (shots[i]) new Image().src = shots[i].src;
    }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, [index, n, shots]);

  if (n === 0) return null;

  const num = (v: number) => (km ? toKhmerNumerals(v) : String(v));

  if (n === 1) {
    return (
      <section ref={section} id="cl-gallery" aria-labelledby="cl-gallery-title" className="cl-chartroom">
        <Heading id="cl-gallery-title" km="រូបភាពរបស់យើង" en="Our photograph" className="text-center" />
        <StarReveal className="mt-10">
          <div className="cl-single cl-lift" style={{ "--r": ratios[0] || WINDOW } as CSSProperties}>
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="cl-single-orbit"><ellipse cx="50" cy="50" rx="49" ry="49" stroke="#D6B77C" strokeWidth="1.2" vectorEffect="non-scaling-stroke" /></svg>
            <PhotoButton index={0} className="size-full"><Photo src={shots[0].src} alt={shots[0].alt} onRatio={(r) => onRatio(0, r)} className="size-full object-cover" /></PhotoButton>
          </div>
        </StarReveal>
      </section>
    );
  }

  const layers = [...new Set([seen.back, seen.front, index])].filter((i) => i >= 0 && i < n);
  const path = trace && (trace.from < trace.to ? stars.slice(trace.from, trace.to + 1) : stars.slice(trace.to, trace.from + 1).reverse());
  const openIndex = () => { dialog.current?.showModal(); setChoosing(true); };

  return (
    <section ref={section} id="cl-gallery" aria-labelledby="cl-gallery-title" data-side={wide || undefined} className="cl-chartroom">
      <div className="cl-chart-words">
        <Heading id="cl-gallery-title" km="រូបភាពរបស់យើង" en="Our photographs" />
        <p className="mt-2 text-[16px] text-[#D9DCEC]">
          <span lang="km" className="block leading-[1.85]">ចុចលើផ្កាយ ដើម្បីមើលរូបភាព</span>
          <span lang="en" className="block leading-[1.6]">Choose a star to see its photograph</span>
        </p>
      </div>

      <StarReveal className="cl-window-place">
        <div className="cl-window cl-lift">
          <PhotoButton index={index} className="size-full">
            {layers.map((i) => (
              <span key={i} aria-hidden={i !== seen.front} data-on={i === seen.front || undefined} className="cl-shot">
                <span className="cl-print-flat" style={shape(ratios[i])}><Photo src={shots[i].src} alt={i === seen.front ? shots[i].alt : ""} eager={i > 0} onRatio={(r) => onRatio(i, r)} className="size-full object-cover object-[50%_35%]" /></span>
              </span>
            ))}
          </PhotoButton>
        </div>
      </StarReveal>

      <StarReveal className="cl-chart-place">
        <div key={map} role="group" aria-label={km ? "ផែនទីផ្កាយនៃរូបភាព" : "Star map of the photographs"} className="cl-chart">
          <svg aria-hidden viewBox={`0 0 ${CHART.w} ${CHART.h}`} fill="none" className="absolute inset-0 size-full overflow-visible">
            <g fill="#C9D0EA" opacity="0.42">{FAR_STARS.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}</g>
            <g className="cl-draw-x"><path d={`M${route(stars)}`} stroke="#D6B77C" strokeOpacity="0.55" strokeWidth="1.1" /></g>
            {path && <path key={`${trace.from}-${trace.to}`} d={`M${route(path)}`} pathLength="1" stroke="#F6E3B8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="cl-trace" />}
          </svg>
          {stars.map(([x, y], s) => {
            const i = map * PER_MAP + s, on = i === index, blush = n === 2 && s === 1;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                aria-label={km ? `រូបភាពទី${num(i + 1)}` : `Photo ${num(i + 1)}`}
                onClick={() => select(i)}
                data-blush={blush || undefined}
                className="cl-point"
                style={{ left: `${(x / CHART.w) * 100}%`, top: `${(y / CHART.h) * 100}%` }}
              >
                <svg aria-hidden viewBox="-30 -30 60 60" className="cl-kindle absolute inset-0 size-full overflow-visible" style={{ "--i": s } as CSSProperties}>
                  <g className="cl-point-rings" fill="none"><circle r="21" strokeWidth="1.4" /><circle r="25.5" strokeWidth="1" /></g>
                  <path d={starPath(24)} className="cl-point-star" />
                  <circle r="14.5" className="cl-point-disc" strokeWidth="1.3" />
                </svg>
                <span aria-hidden className={cn("lang-both relative text-[16px] leading-none font-semibold lining-nums", !km && "translate-y-[-0.5px]")}>{num(i + 1)}</span>
              </button>
            );
          })}
        </div>
      </StarReveal>

      <div className="cl-chart-controls">
        <div className="flex items-center justify-center gap-5">
          <p aria-hidden className={cn("lang-both min-w-16 text-[21px] leading-[1.5] lining-nums tabular-nums", !km && serif.className)}>{num(index + 1)} / {num(n)}</p>
          <button type="button" aria-haspopup="dialog" onClick={openIndex} className="cl-btn cl-btn-quiet"><IndexIcon size={21} /><span lang="km">រូបភាពទាំងអស់</span><span lang="en">All photos</span></button>
        </div>
        {maps > 1 && (
          <div className="mt-2 grid grid-cols-[48px_1fr_48px] items-center gap-2">
            <button type="button" disabled={map === 0} onClick={() => select((map - 1) * PER_MAP)} aria-label={km ? "ផែនទីផ្កាយមុន" : "Previous star map"} className="cl-round size-12"><ChevronIcon dir="left" size={22} /></button>
            <p className="text-center text-[16px]">
              <span lang="km" className="block leading-[1.8]">ផែនទីផ្កាយទី{toKhmerNumerals(map + 1)} ក្នុងចំណោម {toKhmerNumerals(maps)}</span>
              <span lang="en" className="block leading-[1.6]">Star map {map + 1} of {maps}</span>
            </p>
            <button type="button" disabled={map === maps - 1} onClick={() => select((map + 1) * PER_MAP)} aria-label={km ? "ផែនទីផ្កាយបន្ទាប់" : "Next star map"} className="cl-round size-12"><ChevronIcon dir="right" size={22} /></button>
          </div>
        )}
        <p className="lang-both sr-only" aria-live="polite">{said === null ? "" : km ? `រូបភាពទី${num(said + 1)} ក្នុងចំណោម ${num(n)}` : `Photo ${num(said + 1)} of ${num(n)}`}</p>
      </div>

      <PhotoIndex dialog={dialog} shots={shots} index={index} km={km} open={choosing} onClose={() => setChoosing(false)} onPick={(i) => { dialog.current?.close(); select(i); }} />
    </section>
  );
}

/** Every photo, small, in the couple's own order. Choosing one goes straight to it and its map; focus returns to the button that opened this. */
function PhotoIndex({ dialog, shots, index, km, open, onClose, onPick }: { dialog: RefObject<HTMLDialogElement | null>; shots: Shot[]; index: number; km: boolean; open: boolean; onClose: () => void; onPick: (i: number) => void }) {
  return (
    <dialog ref={dialog} aria-labelledby="cl-index-title" onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }} className="cl-index">
      {open && (
        <div className="p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 id="cl-index-title">
              <span lang="km" className="block font-moul text-[17px] leading-[1.9]">រូបភាពទាំងអស់</span>
              <span lang="en" className={cn(serif.className, "block text-[27px] leading-[1.2]")}>All photographs</span>
            </h3>
            <button type="button" onClick={() => dialog.current?.close()} aria-label={km ? "បិទ" : "Close"} className="cl-round size-11"><CloseIcon size={20} /></button>
          </div>
          <ol className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {shots.map((s, i) => (
              <li key={i}>
                <button type="button" onClick={() => onPick(i)} aria-current={i === index ? "true" : undefined} aria-label={km ? `រូបភាពទី${toKhmerNumerals(i + 1)}` : `Photo ${i + 1}`} className="cl-index-item">
                  <Photo src={s.src} alt="" className="aspect-4/5 w-full object-cover" />
                  <span aria-hidden className="block py-1 text-center text-[15.5px]"><span lang="km" className="leading-[1.7]">{toKhmerNumerals(i + 1)}</span><span lang="en" className="leading-[1.5] lining-nums">{i + 1}</span></span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </dialog>
  );
}
