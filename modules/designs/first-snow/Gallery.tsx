"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { clamp, ease, going, mix, viewOf, wind } from "./film";
import { frost, type Frost } from "./frost";
import { ChevronIcon, PauseIcon, PlayIcon, ReplayIcon } from "./icons";
import { PANES, frostStill, type Specimen } from "./palette";
import { Photo, useNumerals, usePhotographs, type Shot } from "./Photographs";
import { covered, whileSeen } from "./quiet";
import { scroller } from "./watch";

/**
 * How much of a pane is clear as it goes by (0: its top comes in below, 1: its foot leaves above): a
 * glimpse, then the ice draws back to the frame, and from there on it is clear until it is gone.
 * Read backwards it is the same frost growing back.
 */
const thaw = (at: number) => (at < 0.15 ? mix(0.05, 0.2, at / 0.15) : mix(0.2, 1, ease(0.13, 0.38, at)));

/** The reel (ms): the ice thaws, the photograph stands clear, frost comes back at the rim with the next one. */
const THAW = 800, CLEAR = 4500, RIM = 700, SETTLE = 1200;
const ONE = THAW + CLEAR + RIM;
/** How much ice the rim keeps between two photographs. */
const RIMMED = 0.6;

type Pane = { shot: Shot; index: number; ice: Specimen; className?: string };

/** The parts every pane has: the timber round it, the ice over it and the drop at its foot. */
function useThaw(own: (at: number) => number | null) {
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), ice = useRef<Frost | null>(null), at = useRef(0);
  const [iced, setIced] = useState(false);
  const reduced = useReducedMotion();
  const paint = useCallback(() => ice.current?.draw(own(at.current) ?? thaw(at.current)), [own]);
  useEffect(() => {
    const el = box.current, paper = canvas.current;
    if (!el || !paper || reduced) return;
    let gone = false;
    const photo = wind(el.querySelector(".fs-pane-photo"), [{ transform: "scale(1.09) translateY(1.2%)" }, { transform: "scale(1.02) translateY(-1%)" }]);
    const gleam = wind(el.querySelector(".fs-gleam"), [{ transform: "translateX(-70%)" }, { transform: "translateX(70%)" }]);
    const drop = wind(el.querySelector(".fs-bead"), [{ transform: "translateY(0) scale(0.2)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 0.95, offset: 0.55 }, { transform: "translateY(0) scale(1)", opacity: 0.95, offset: 0.75 }, { transform: "translateY(26px) scale(0.8)", opacity: 0 }]);
    // The ice is fetched when its pane is two screens away, not with the page.
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      void frost(paper, el.dataset.ice as Specimen).then((f) => { if (gone || !f) return; ice.current = f; paint(); setIced(true); });
    }, { root: scroller(el), rootMargin: "200% 0px" });
    near.observe(el);
    const stop = going(el, { from: 1, to: 0 }, { lag: 55, draw: (q) => { at.current = q; paint(); photo.to(q); gleam.to(q); drop.to(ease(0.2, 0.75, q)); } });
    return () => { gone = true; near.disconnect(); stop(); photo.end(); gleam.end(); drop.end(); ice.current = null; };
  }, [paint, reduced]);
  return { box, canvas, iced: iced && !reduced, reduced, paint, at };
}

function Timber({ children, canvas, iced, still, ice }: { children: React.ReactNode; canvas: React.RefObject<HTMLCanvasElement | null>; iced: boolean; still: boolean; ice: Specimen }) {
  return (
    <div className="fs-timber">
      <div className="fs-pane-glass">
        {children}
        <span aria-hidden className="fs-gleam" />
        {!still && <span aria-hidden className="fs-ice" data-iced={iced || undefined} style={{ backgroundImage: `url(${frostStill(ice)})` }}><canvas ref={canvas} /></span>}
        <span aria-hidden className="fs-bead" />
      </div>
    </div>
  );
}

/** The shape a photograph is shown in: its own, within reason, so a face is never cut away. */
const shape = (img: HTMLImageElement) => clamp(img.naturalWidth / (img.naturalHeight || 1), 0.72, 1.6);

const none = () => null;

function PaneOf({ shot, index, ice, className }: Pane) {
  const { enlarge } = usePhotographs();
  const { num } = useNumerals();
  const { box, canvas, iced, reduced } = useThaw(none);
  const [r, setR] = useState(0.8);
  return (
    <li className={cn("fs-berth", className)} data-flat={r > 1.15 || undefined} style={{ "--r": r } as CSSProperties}>
      <div ref={box} data-ice={ice}>
        <Timber canvas={canvas} iced={iced} still={reduced} ice={ice}>
          <button type="button" onClick={() => enlarge(index)} className="fs-fill"><Photo src={shot.src} alt={shot.alt} className="fs-pane-photo" onReady={(img) => img && setR(shape(img))} /></button>
        </Timber>
      </div>
      <p aria-hidden className="fs-number lang-both">{num(index + 1)}</p>
    </li>
  );
}

const WORDS = {
  km: { play: "លេងរូបភាព", pause: "ផ្អាក", prev: "រូបមុន", next: "រូបបន្ទាប់", replay: "លេងម្តងទៀត", group: "ការលេងរូបភាព" },
  en: { play: "Play photos", pause: "Pause", prev: "Previous photo", next: "Next photo", replay: "Play again", group: "Photo playback" },
};

/**
 * "The Fireside Reel" in the first window. With two photographs or more it plays them once by itself,
 * after the guest has rested in front of it. Any touch, wheel, hover, focus, sheet or viewer stops
 * it, and from then on it only plays when asked. It never moves the page. The ice has one owner at a
 * time: the scroll, or the reel's own clock; when the guest scrolls away from a photograph half
 * thawed, the ice goes over from one to the other within a thumb's width.
 */
function Lead({ shots, ice }: { shots: Shot[]; ice: Specimen }) {
  const { enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  const w = km ? WORDS.km : WORDS.en;
  const n = shots.length;
  const [seen, setSeen] = useState(0), [under, setUnder] = useState<number | null>(null);
  const [state, setState] = useState<"idle" | "playing" | "paused" | "done">("idle");
  const [r, setR] = useState(0.8);
  /** The reel's own ice (null: the scroll's), and how it is handed back. */
  const mine = useRef<number | null>(null), left = useRef<{ ice: number; at: number } | null>(null);
  const own = useCallback((at: number) => {
    if (mine.current !== null) return mine.current;
    const l = left.current;
    if (!l) return null;
    const t = clamp(Math.abs(at - l.at) / 0.09);
    if (t >= 1) left.current = null;
    return mix(l.ice, thaw(at), t);
  }, []);
  const { box, canvas, iced, reduced, paint, at } = useThaw(own);
  const clock = useRef({ id: 0, index: 0, t: 0, last: 0, wait: 0, tried: false, asked: false });

  /** Stops where it is; the ice goes back to the scroll from there. */
  const halt = useCallback((to: "paused" | "done" | "idle" = "paused") => {
    const c = clock.current;
    cancelAnimationFrame(c.id);
    window.clearTimeout(c.wait);
    c.id = 0;
    if (mine.current !== null) { left.current = { ice: mine.current, at: at.current }; mine.current = null; }
    setUnder(null);
    setState(to);
  }, [at]);

  const run = useCallback((from: number, asked: boolean) => {
    const c = clock.current;
    cancelAnimationFrame(c.id);
    window.clearTimeout(c.wait);
    Object.assign(c, { index: from, t: 0, last: 0, tried: true, asked });
    let begin = mine.current ?? thaw(at.current), ready = false;
    mine.current = begin;
    setSeen(from);
    setUnder(null);
    setState("playing");
    const fetchNext = () => {
      ready = false;
      const next = shots[c.index + 1];
      if (!next) return;
      const img = new Image();
      img.src = next.src;
      // A photograph that fails has its own mark on the pane; the reel goes on.
      img.decode().catch(() => {}).finally(() => { ready = true; });
    };
    fetchNext();
    const step = (now: number) => {
      const ms = c.last ? Math.min(now - c.last, 64) : 0;
      c.last = now;
      const lastOne = c.index === n - 1;
      // It waits at the clear photograph until the next one can be shown.
      c.t = !lastOne && !ready ? Math.min(c.t + ms, THAW + CLEAR) : c.t + ms;
      if (c.t < THAW) mine.current = mix(begin, 1, ease(0, 1, c.t / THAW));
      else if (c.t < THAW + CLEAR) { mine.current = 1; if (lastOne) { left.current = { ice: 1, at: at.current }; mine.current = null; paint(); return halt("done"); } }
      else {
        mine.current = mix(1, RIMMED, ease(0, 1, (c.t - THAW - CLEAR) / RIM));
        if (c.t > ONE - 420) setUnder(c.index + 1);
        if (c.t >= ONE) { c.index++; c.t = 0; begin = RIMMED; setSeen(c.index); setUnder(null); fetchNext(); }
      }
      paint();
      c.id = requestAnimationFrame(step);
    };
    c.id = requestAnimationFrame(step);
  }, [at, halt, n, paint, shots]);

  useEffect(() => {
    const el = box.current;
    if (!el || n < 2) return;
    const c = clock.current, root = scroller(el), over = new AbortController(), listen = { passive: true, capture: true, signal: over.signal };
    // Previews (a box of their own, or our device frame) never play by themselves.
    const auto = !reduced && !root && window.parent === window && !el.closest("[inert] [inert]");
    const shown = () => { const b = el.getBoundingClientRect(), view = viewOf(el); return clamp((Math.min(b.bottom, view) - Math.max(b.top, 0)) / Math.min(b.height, view)); };
    const ask = () => {
      window.clearTimeout(c.wait);
      if (!auto || c.tried || c.id) return;
      c.wait = window.setTimeout(() => { if (!c.tried && !c.id && shown() >= 0.75 && !covered() && !el.closest("[inert]")) run(clock.current.index, false); }, SETTLE);
    };
    // Any hand on the page is the guest's turn. The controls look after themselves.
    const guest = (e: Event) => { if (c.id && !(e.target instanceof Element && e.target.closest(".fs-reel-controls"))) halt(); };
    for (const name of ["wheel", "touchstart"] as const) window.addEventListener(name, guest, listen);
    window.addEventListener("keydown", guest, listen);
    el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !c.asked) { c.tried ||= !!c.id; guest(e); } }, { signal: over.signal });
    el.addEventListener("focusin", guest, { signal: over.signal });
    (root ?? window).addEventListener("scroll", () => { if (c.id && shown() < 0.5) halt(); ask(); }, listen);
    const unseen = whileSeen(el, (seen) => { if (seen) ask(); else if (c.id) halt(); });
    // Out of sight the window goes back to its first photograph.
    const far = new IntersectionObserver(([e]) => { if (e.isIntersecting || c.id) return; c.index = 0; left.current = null; setSeen(0); setState((s) => (s === "playing" ? s : "idle")); }, { root });
    far.observe(el);
    ask();
    return () => { over.abort(); unseen(); far.disconnect(); cancelAnimationFrame(c.id); window.clearTimeout(c.wait); c.id = 0; mine.current = null; };
  }, [box, halt, n, reduced, run]);

  const go = (step: number) => {
    const to = clamp(seen + step, 0, n - 1);
    clock.current.tried = true;
    halt();
    clock.current.index = to;
    setSeen(to);
  };
  const playing = state === "playing";

  return (
    <li className="fs-berth fs-lead" style={{ "--r": r } as CSSProperties}>
      <div ref={box} data-ice={ice}>
        <Timber canvas={canvas} iced={iced} still={reduced} ice={ice}>
          <button type="button" onClick={() => { clock.current.tried = true; if (clock.current.id) halt(); enlarge(seen); }} className="fs-fill" data-many={n > 1 || undefined}>
            {/* The window keeps its size; the photographs change inside it. */}
            {shots.map((s, i) => (i === seen || i === under || i === 0) && (
              <span key={s.id} className="fs-slide" data-on={(under === null ? i === seen : i === under) || undefined} aria-hidden={i !== seen || undefined}>
                <Photo src={s.src} alt={i === seen ? s.alt : ""} className="fs-pane-photo" onReady={(img) => { if (i === 0 && img) setR(shape(img)); }} />
              </span>
            ))}
          </button>
        </Timber>
      </div>
      {n > 1 ? (
        <div role="group" aria-label={w.group} className="fs-reel-controls">
          <button type="button" onClick={() => go(-1)} aria-disabled={seen === 0} aria-label={w.prev}><ChevronIcon dir="left" size={20} /></button>
          <button type="button" onClick={() => { if (playing) { clock.current.tried = true; halt(); } else run(state === "done" || seen === n - 1 ? 0 : seen, true); }} aria-label={playing ? w.pause : state === "done" ? w.replay : w.play} className="fs-reel-play">
            {playing ? <PauseIcon size={20} /> : state === "done" ? <ReplayIcon size={20} /> : <PlayIcon size={20} />}
          </button>
          <p className="lang-both">{num(seen + 1)} / {num(n)}</p>
          <button type="button" onClick={() => go(1)} aria-disabled={seen === n - 1} aria-label={w.next}><ChevronIcon dir="right" size={20} /></button>
          <span aria-hidden className="fs-ticks">{shots.map((s, i) => <i key={s.id} data-on={i <= seen || undefined} />)}</span>
        </div>
      ) : null}
    </li>
  );
}

/** "The Thawing Panes": one frosted window of the cabin wall for each photograph, in the host's order. */
export function Gallery() {
  const { shots } = usePhotographs();
  return (
    <ol className="fs-panes" data-count={Math.min(shots.length, 7)}>
      {shots.map((s, i) => i === 0
        ? <Lead key={s.id} shots={shots} ice={PANES[0]} />
        : <PaneOf key={s.id} shot={s} index={i} ice={PANES[i % PANES.length]} className={i === shots.length - 1 && i % 2 === 1 ? "fs-last" : undefined} />)}
    </ol>
  );
}
