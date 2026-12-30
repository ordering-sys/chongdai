"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { starPath } from "./art";
import { CHART, countOf, FAR_STARS, mapOf, PER_MAP, starsOf, type Point } from "./constellation";
import { serif } from "./fonts";
import "./Gallery.css";
import { ChevronIcon, CloseIcon, IndexIcon, PauseIcon, PlayIcon, ReplayIcon } from "./icons";
import { clamp, ease, playReel, wind } from "./reel";
import { StarReveal } from "./Reveal";
import { drawnScale, scrollRoot } from "./scroll-root";
import { Heading } from "./sections";
import { Photo, PhotoButton, useHeldPage, useViewer, type Shot } from "./Viewer";

/** The photo window's width over its height (Gallery.css has the same number). It stays the same for every photo, so nothing round it moves. */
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
/** How much of the constellation's line lies before each of its stars, 0 to 1. */
function shares(points: readonly Point[]) {
  let sum = 0;
  const far = points.map(([x, y], i) => (sum += i ? Math.hypot(x - points[i - 1][0], y - points[i - 1][1]) : 0));
  // Rounded: Node and a browser may disagree on the last digit, and React compares them.
  return far.map((d) => Math.round((d / (sum || 1)) * 1e4) / 1e4);
}

/** A print on its way through: `d` photos from its own place, -1 to 1. It comes in from one side, stands still, and leaves by the other. */
const passing = Array.from({ length: 41 }, (_, i): { print: Keyframe; drift: Keyframe } => {
  const d = i / 20 - 1, there = d < 0 ? ease(0.34, 0.72, 1 + d) : 1 - ease(0.3, 0.64, d);
  return {
    print: { opacity: there, transform: `translate3d(${(-Math.sign(d) * (1 - there) * 13).toFixed(2)}%, 0, 0) rotate(${(-Math.sign(d) * (1 - there) * 2.2).toFixed(2)}deg)` },
    drift: { transform: `scale(${(1 + d * d * 0.13).toFixed(4)})` },
  };
});

/**
 * The photographs, as a chart of stars. The page holds still while a bright star travels
 * the constellation; each star it reaches lights, and its photo comes into the window.
 * The scroll moves it, both ways, and it also plays by itself (./reel). A guest can tap a
 * star, swipe, use the buttons, pause it, or open a photo; their hand always comes first.
 *
 * Six stars to a map; longer albums have more maps. With "reduce motion" nothing is
 * pinned and nothing plays: the stars and buttons change the photo at once. One photo is
 * a single print in an orbit. No photo: the page leaves this part out.
 */
export function Gallery({ shots }: { shots: Shot[] }) {
  const n = shots.length;
  const km = useLanguage().lang === "km";
  const reduced = useReducedMotion();
  const film = n > 1 && !reduced;
  const section = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const reel = useRef<ReturnType<typeof playReel>>(null);
  const touch = useRef<[number, number] | null>(null);
  const paused = useRef(false);
  const loaded = useRef<Ratios>({});
  const { landedRef } = useViewer();
  const [index, setIndex] = useState(0);
  /** Said aloud only for a photo the guest chose, never for one that came by itself. */
  const [said, setSaid] = useState<number | null>(null);
  const [ratios, setRatios] = useState<Ratios>({});
  const [playing, setPlaying] = useState(true);
  const [wide, setWide] = useState(false);
  const [choosing, setChoosing] = useState(false);
  useHeldPage(choosing);

  const map = mapOf(index), maps = Math.ceil(n / PER_MAP);

  const select = useCallback((to: number, at?: "once") => {
    if (to < 0 || to >= n) return;
    setSaid(to);
    if (shots[to]) new Image().src = shots[to].src;
    if (!reel.current) setIndex(to);
    else if (at) reel.current.jump(to);
    else reel.current.go(to);
  }, [n, shots]);

  // The host may take photos out in the editor while this is on screen.
  if (index >= n && n > 0) setIndex(n - 1);

  const onRatio = useCallback((i: number, r: number | null) => {
    loaded.current[i] = r;
    setRatios((all) => (all[i] === r ? all : { ...all, [i]: r }));
  }, []);

  // The full-screen viewer was left at another photo: the chart goes there too.
  useEffect(() => {
    landedRef.current = (i) => select(i, "once");
    return () => { landedRef.current = null; };
  }, [landedRef, select]);

  // Chart beside the photo: only on a phone held sideways, and not in a preview's box. Every other screen, computers too, has the phone's layout.
  useEffect(() => {
    if (!section.current || scrollRoot(section.current)) return;
    const q = window.matchMedia("(min-width: 560px) and (max-height: 520px)");
    const sync = () => setWide(q.matches);
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = section.current;
    if (!el || !film) return;
    const root = scrollRoot(el), stage = el.querySelector<HTMLElement>(".cl-hold")!;
    // In a preview the stage is as tall as the preview's own box, which may be zoomed inside, or drawn smaller as a whole.
    const fit = () => { if (root) el.style.setProperty("--view", `${(root.clientHeight * drawnScale(root)) / (stage.getBoundingClientRect().width / stage.offsetWidth || 1)}px`); };
    el.toggleAttribute("data-boxed", !!root);
    fit();
    const sizes = new ResizeObserver(fit);
    if (root) sizes.observe(root);

    const prints = [...el.querySelectorAll(".cl-shot")].map((shot) => [wind(shot, passing.map((p) => p.print)), wind(shot.querySelector(".cl-drift"), passing.map((p) => p.drift))]);
    const lines = [...el.querySelectorAll(".cl-map-sky")].map((sky, m) => {
      const stars = starsOf(m, countOf(m, n)), far = shares(stars), at = (s: number) => (stars.length > 1 ? s / (stars.length - 1) : 0);
      const last = stars.length - 1;
      const spot = ([x, y]: Point) => `translate3d(${((x / CHART.w) * 100).toFixed(2)}%, ${((y / CHART.h) * 100).toFixed(2)}%, 0)`;
      return {
        last,
        path: wind(sky.querySelector(".cl-lit"), last ? stars.map((_, s) => ({ offset: at(s), strokeDashoffset: 1 - far[s] })) : [{ strokeDashoffset: 1 }, { strokeDashoffset: 1 }]),
        star: wind(sky.querySelector(".cl-traveller"), last ? stars.map((p, s) => ({ offset: at(s), transform: spot(p) })) : [{ transform: spot(stars[0]) }, { transform: spot(stars[0]) }]),
      };
    });
    const sky = wind(el.querySelector(".cl-hold-sky"), [{ transform: "translate3d(0, 0, 0)" }, { transform: "translate3d(-14%, -5%, 0)" }]);
    const player = (reel.current = playReel(el, n, {
      paused: () => paused.current,
      ready: (i) => i in loaded.current,
      draw: (at) => {
        prints.forEach((p, i) => p.forEach((f) => f.to((clamp(at - i, -1, 1) + 1) / 2)));
        // The star waits at each photo, then sets off for the next.
        const from = Math.min(n - 2, Math.floor(at)), star = from + ease(0.16, 0.66, at - from);
        lines.forEach(({ last, path, star: s }, m) => { const here = last ? (star - m * PER_MAP) / last : 0; path.to(here); s.to(here); });
        sky.to(at / (n - 1));
        setIndex(Math.round(at));
      },
    }));
    return () => {
      player.end();
      reel.current = null;
      sizes.disconnect();
      sky.end();
      prints.flat().forEach((f) => f.end());
      lines.forEach(({ path, star }) => { path.end(); star.end(); });
    };
  }, [film, n]);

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

  const ended = index === n - 1;
  const openIndex = () => { dialog.current?.showModal(); setChoosing(true); };
  const playOrPause = () => {
    const go = ended || !playing;
    paused.current = !go;
    setPlaying(go);
    if (ended) reel.current?.go(0);
    else if (go) reel.current?.now();
  };

  return (
    <section ref={section} id="cl-gallery" aria-labelledby="cl-gallery-title" data-film={film || undefined} data-side={wide || undefined} className="cl-chartroom" style={{ "--steps": (n - 1) * (n > 8 ? 0.55 : 0.75) } as CSSProperties}>
      <div
        className="cl-hold"
        onTouchStart={(e) => { touch.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current[0], dy = e.changedTouches[0].clientY - touch.current[1];
          touch.current = null;
          // A pinch leaves the page enlarged: sideways then means looking around.
          if ((window.visualViewport?.scale ?? 1) > 1.05) return;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.6) select(index + (dx < 0 ? 1 : -1));
        }}
      >
        <span aria-hidden className="cl-hold-sky" />
        <div className="cl-chart-words"><Heading id="cl-gallery-title" km="រូបភាពរបស់យើង" en="Our photographs" /></div>

        <StarReveal className="cl-window-place">
          <div className="cl-window cl-lift">
            <PhotoButton index={index} className="size-full">
              {shots.map((shot, i) => (
                <span key={i} aria-hidden={i !== index} data-on={i === index || undefined} className="cl-shot">
                  <span className="cl-print-flat" style={shape(ratios[i])}>
                    <span className="cl-drift">{(i in ratios || Math.abs(i - index) < 3) && <Photo src={shot.src} alt={i === index ? shot.alt : ""} onRatio={(r) => onRatio(i, r)} className="size-full object-cover object-[50%_35%]" />}</span>
                  </span>
                </span>
              ))}
            </PhotoButton>
          </div>
        </StarReveal>

        <StarReveal className="cl-chart-place">
          <div role="group" aria-label={km ? "ផែនទីផ្កាយនៃរូបភាព" : "Star map of the photographs"} className="cl-chart">
            {Array.from({ length: maps }, (_, m) => {
              const stars = starsOf(m, countOf(m, n));
              return (
                <div key={m} inert={m !== map} data-on={m === map || undefined} className="cl-map-sky">
                  <svg aria-hidden viewBox={`0 0 ${CHART.w} ${CHART.h}`} fill="none" className="absolute inset-0 size-full overflow-visible">
                    <g fill="#C9D0EA" opacity="0.42">{FAR_STARS.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}</g>
                    <g className="cl-draw-x"><path d={`M${route(stars)}`} stroke="#D6B77C" strokeOpacity="0.45" strokeWidth="1.1" /></g>
                    {stars.length > 1 && <path d={`M${route(stars)}`} pathLength="1" stroke="#F6E3B8" strokeWidth="2.2" strokeLinejoin="round" strokeDasharray="1 2" strokeDashoffset={1 - shares(stars)[clamp(index - m * PER_MAP, 0, stars.length - 1)]} className="cl-lit" />}
                  </svg>
                  {film && <span aria-hidden className="cl-traveller"><svg viewBox="-12 -12 24 24"><circle r="9" fill="#F6E3B8" opacity="0.28" /><path d={starPath(10)} fill="#FFF8E6" /></svg></span>}
                  {stars.map(([x, y], s) => {
                    const i = m * PER_MAP + s, blush = n === 2 && s === 1;
                    return (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={i === index}
                        aria-label={km ? `រូបភាពទី${num(i + 1)}` : `Photo ${num(i + 1)}`}
                        onClick={() => select(i)}
                        data-blush={blush || undefined}
                        data-past={i < index || undefined}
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
              );
            })}
          </div>
        </StarReveal>

        <div className="cl-chart-controls">
          <button type="button" aria-haspopup="dialog" onClick={openIndex} aria-label={km ? "រូបភាពទាំងអស់" : "All photos"} className="cl-round size-12"><IndexIcon size={21} /></button>
          <button type="button" disabled={index === 0} onClick={() => select(index - 1)} aria-label={km ? "រូបមុន" : "Previous photo"} className="cl-round size-12"><ChevronIcon dir="left" size={22} /></button>
          {film && (
            <button type="button" onClick={playOrPause} aria-label={ended ? (km ? "ចាក់ឡើងវិញពីដើម" : "Play again from the start") : playing ? (km ? "ផ្អាកការបង្ហាញ" : "Pause slideshow") : (km ? "ចាក់ការបង្ហាញ" : "Play slideshow")} className="cl-round cl-round-brass size-12">
              {ended ? <ReplayIcon size={22} /> : playing ? <PauseIcon size={22} /> : <PlayIcon size={22} />}
            </button>
          )}
          <button type="button" disabled={ended} onClick={() => select(index + 1)} aria-label={km ? "រូបបន្ទាប់" : "Next photo"} className="cl-round size-12"><ChevronIcon dir="right" size={22} /></button>
          <p aria-hidden className={cn("lang-both min-w-12 text-center text-[18px] leading-[1.6] whitespace-nowrap lining-nums tabular-nums", !km && serif.className)}>{num(index + 1)} / {num(n)}</p>
          <p className="lang-both sr-only" aria-live="polite">{said === null ? "" : km ? `រូបភាពទី${num(said + 1)} ក្នុងចំណោម ${num(n)}` : `Photo ${num(said + 1)} of ${num(n)}`}</p>
        </div>
      </div>

      <PhotoIndex dialog={dialog} shots={shots} index={index} km={km} open={choosing} onClose={() => setChoosing(false)} onPick={(i) => { dialog.current?.close(); select(i, "once"); }} />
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
