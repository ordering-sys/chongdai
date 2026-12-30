"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { clamp, drawn, drawnScale, ease, going, scroller, wind } from "./film";
import { OvChevronIcon, OvCloseIcon, OvExpandIcon, OvPauseIcon, OvPlayIcon } from "./icons";
import { ART, TIDE } from "./palette";
import { playReel, photoAt } from "./reel";

type Shot = { src: string; alt: string };
type Open = (index: number) => void;
const OpenContext = createContext<Open>(() => {});
const SLIDE_MS = 4800;

/** A photo that opens the viewer at `index`. `inset` keeps the focus ring inside a clipped frame. */
export function OvPhotoButton({ index, children, className, inset = false }: { index: number; children: ReactNode; className?: string; inset?: boolean }) {
  const open = useContext(OpenContext);
  const km = useLanguage().lang === "km";
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={km ? "មើលរូបភាពពេញអេក្រង់" : "View photo full screen"}
      onClick={() => open(index)}
      className={cn(
        "group/photo block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#247C80]",
        inset ? "focus-visible:-outline-offset-4" : "focus-visible:outline-offset-4",
        className,
      )}
    >
      {children}
      <span aria-hidden className="absolute right-2 bottom-2 flex size-8 items-center justify-center rounded-full bg-[#FCFBF7]/85 text-[#123F4B] opacity-0 shadow-sm transition-opacity duration-200 group-hover/photo:opacity-100 group-focus-visible/photo:opacity-100">
        <OvExpandIcon size={14} />
      </span>
    </button>
  );
}

/** A host photo that hides itself if its link is broken (an expired or deleted file), leaving the frame's sea-mist ground. */
function Photo({ src, alt, className, onSize }: { src: string; alt: string; className?: string; onSize?: (ratio: number) => void }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span role="img" aria-label={alt} className={cn("block bg-linear-to-br from-[#E5F2F0] to-[#C4E3DF]", className)} />;
  return <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} onLoad={onSize && ((e) => onSize(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight))} className={className} />;
}

/** One photograph, whole and in its own shape, in a frame of pearl paper. */
function Slide({ shot, index }: { shot: Shot; index: number }) {
  const [ratio, setRatio] = useState(0.8);
  return (
    <li className="ov-slide">
      <div className="ov-frame" style={{ "--ratio": ratio, "--across": ratio > 1.15 ? "89cqw" : "78cqw" } as CSSProperties}>
        <OvPhotoButton index={index} inset className="relative size-full">
          <span className="relative block size-full overflow-hidden bg-[#E5F2F0]">
            <Photo src={shot.src} alt={shot.alt} onSize={(r) => setRatio(Math.min(2.2, Math.max(0.5, r || 0.8)))} className="ov-shot size-full object-cover" />
            <span aria-hidden className="ov-sun" />
          </span>
        </OvPhotoButton>
      </div>
    </li>
  );
}

/** How far a photograph is followed on its way through, in photographs each side of the middle. */
const REACH = 2.2;

/**
 * Memories by the Sea ("The Tide Reel"): the page holds still and the photographs glide by over the shallows,
 * one large one at a time, each carried in and out by a wave. The scroll moves it, both ways, and
 * it also plays by itself (./reel). A guest can swipe, use the arrows, pause it, or open a photo.
 * With "reduce motion" the photographs simply stand under each other.
 */
export function OvGallery({ shots, heading }: { shots: Shot[]; heading: ReactNode }) {
  const n = shots.length, box = useRef<HTMLElement>(null), reel = useRef<ReturnType<typeof playReel>>(null), touch = useRef<[number, number] | null>(null);
  const paused = useRef(false);
  const [playing, setPlaying] = useState(true);
  const [here, setHere] = useState(0);
  const reduced = useReducedMotion();
  const km = useLanguage().lang === "km", num = (v: number) => (km ? toKhmerNumerals(v) : String(v));

  useEffect(() => {
    const el = box.current;
    if (!el || reduced || n < 2) return;
    const root = scroller(el), stage = el.querySelector<HTMLElement>(".ov-stage")!;
    // Where each one is at `d` photographs from the middle: a shallow curve, like something afloat.
    const path = [...el.querySelectorAll(".ov-slide")].map((slide) => wind(slide, drawn((at) => { const d = (at * 2 - 1) * REACH, far = Math.abs(d); return { transform: `translate3d(${(-d * 78).toFixed(2)}%, ${(26 * Math.min(1, far) + Math.sin(d * Math.PI) * 9).toFixed(2)}px, 0) rotate(${(-d * 4).toFixed(2)}deg) scale(${(1 - 0.14 * Math.min(1.5, far)).toFixed(4)})` }; }, 88)));
    // The picture leans against its frame's movement, and lies exactly in it at rest.
    const lean = [...el.querySelectorAll(".ov-shot")].map((img) => wind(img, drawn((at) => { const d = (at * 2 - 1) * REACH, far = Math.min(1, Math.abs(d)); return { transform: `translate3d(${(clamp(d, -1, 1) * 7).toFixed(2)}%, 0, 0) scale(${(1 + far * 0.16).toFixed(4)})` }; }, 88)));
    const suns = [...el.querySelectorAll(".ov-sun")].map((sun) => wind(sun, [{ transform: "translate3d(-130%, 0, 0)" }, { transform: "translate3d(130%, 0, 0)" }]));
    const sea = wind(el.querySelector(".ov-stage-sea"), [{ transform: "translate3d(0, 0, 0)" }, { transform: "translate3d(-16.6%, 0, 0)" }]);
    const dusk = wind(el.querySelector(".ov-stage-warm"), [{ opacity: 0 }, { opacity: 1 }]);
    // One wave to each change: up the sand between two photographs, back again as the next one rests.
    const wave = wind(el.querySelector(".ov-stage-wave"), drawn((at) => { const p = at * (n - 1), up = Math.sin(Math.PI * (p % 1)); return { transform: `translate3d(${(Math.sin(p * 1.7) * 5).toFixed(2)}%, ${(-34 + 40 * up).toFixed(2)}%, 0)`, opacity: 0.25 + 0.75 * up }; }, (n - 1) * 16));
    let shown = 0;
    const stop = going(el, { from: 0, to: 1 }, {
      lag: 80,
      measure: () => {
        // In a preview the reel is as tall as the preview's own box, which may be zoomed inside, or drawn smaller as a whole.
        if (root) el.style.setProperty("--view", `${(root.clientHeight * drawnScale(root)) / (stage.getBoundingClientRect().width / stage.offsetWidth || 1)}px`);
      },
      draw: (q) => {
        const p = photoAt(q, n);
        path.forEach((f, i) => { const at = (p - i) / REACH / 2 + 0.5; f.to(at); lean[i].to(at); suns[i].to(ease(-0.62, -0.08, p - i)); });
        sea.to(q);
        dusk.to(q);
        wave.to(p / (n - 1));
        const now = Math.round(p);
        if (now !== shown) setHere((shown = now));
      },
    });
    const player = (reel.current = playReel(el, n, () => paused.current));
    return () => { stop(); player.end(); reel.current = null; for (const f of [...path, ...lean, ...suns, sea, dusk, wave]) f.end(); };
  }, [reduced, n]);

  if (n === 0) return null;
  return (
    <section ref={box} id="ov-gallery" className="ov-reel" data-one={n < 2 || undefined} style={{ "--steps": (n - 1) * (n > 8 ? 0.55 : 0.75) } as CSSProperties}>
      <div
        className="ov-stage"
        onTouchStart={(e) => { touch.current = [e.touches[0].clientX, e.touches[0].clientY]; }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current[0], dy = e.changedTouches[0].clientY - touch.current[1];
          touch.current = null;
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.4) reel.current?.go(here + (dx < 0 ? 1 : -1));
        }}
      >
        <span aria-hidden className="ov-stage-back">
          <img src={ART.ocean[1080]} alt="" loading="lazy" className="ov-stage-sea" />
          <span className="ov-stage-veil" />
          <span className="ov-stage-warm" />
          <img src={ART.foam} alt="" loading="lazy" className="ov-stage-wave" />
        </span>
        {heading}
        <ol className="ov-slides" onFocus={(e) => {
          // Keyboard: the photograph in focus comes to the middle.
          const i = [...e.currentTarget.children].findIndex((li) => li.contains(e.target));
          if (e.target.matches(":focus-visible") && i !== here) reel.current?.go(i);
        }}>
          {shots.map((shot, i) => <Slide key={i} shot={shot} index={i} />)}
        </ol>
        {n > 1 && (
          <div className="ov-reel-bar">
            <button type="button" disabled={here === 0} onClick={() => reel.current?.go(here - 1)} aria-label={km ? "រូបមុន" : "Previous photo"}><OvChevronIcon dir="left" /></button>
            <button type="button" onClick={() => { paused.current = playing; setPlaying(!playing); }} aria-label={playing ? (km ? "ផ្អាកការបង្ហាញ" : "Pause slideshow") : (km ? "ចាក់ការបង្ហាញ" : "Play slideshow")}>{playing ? <OvPauseIcon /> : <OvPlayIcon />}</button>
            <span className="lang-both ov-reel-count">{num(here + 1)} / {num(n)}</span>
            <button type="button" disabled={here === n - 1} onClick={() => reel.current?.go(here + 1)} aria-label={km ? "រូបបន្ទាប់" : "Next photo"}><OvChevronIcon dir="right" /></button>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Holds the photos and the full-screen viewer. Every `OvPhotoButton` inside it
 * opens the viewer: the photo whole on deep marine, a soft crossfade and drift
 * between photos, swipe or arrow keys to move, Escape or the close button to
 * leave, a counter, and a slideshow that can be paused.
 */
export function OvViewer({ shots, children }: { shots: Shot[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const touch = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const km = useLanguage().lang === "km";
  const n = shots.length;

  const show = useCallback((i: number) => {
    if (!dialog.current || n === 0) return;
    setIndex(i);
    setDir(1);
    setOpen(true);
    dialog.current.showModal();
  }, [n]);
  const go = useCallback((delta: number) => {
    setDir(delta);
    setIndex((i) => (i + delta + n) % n);
  }, [n]);
  const close = () => dialog.current?.close();

  // The slideshow steps on while playing and the viewer is open.
  useEffect(() => {
    if (!open || !playing || n < 2) return;
    const t = window.setInterval(() => go(1), SLIDE_MS);
    return () => window.clearInterval(t);
  }, [open, playing, go, n]);

  const num = (v: number) => (km ? toKhmerNumerals(v) : String(v));
  const shot = shots[index];

  return (
    <OpenContext.Provider value={show}>
      {children}
      <dialog
        ref={dialog}
        aria-label={km ? "រូបភាព" : "Photos"}
        onClose={() => { setOpen(false); setPlaying(false); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          else if (e.key === "ArrowLeft") go(-1);
        }}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touch.current === null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          touch.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-[#102F3C] p-0 text-[#FCFBF7] backdrop:bg-[#102F3C]/80"
      >
        {open && shot && (
          <div className="relative flex size-full flex-col">
            <div className="flex items-center justify-between gap-2 px-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
              <p aria-live="polite" className="px-2 text-[13px] tracking-[0.2em]">
                <span className="lang-both">{num(index + 1)}</span>
                <span aria-hidden className="mx-2 inline-block h-px w-6 bg-[#B8A078] align-middle" />
                <span className="lang-both opacity-70">{num(n)}</span>
              </p>
              <div className="flex items-center gap-1">
                {n > 1 && (
                  <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? (km ? "ផ្អាកការបង្ហាញ" : "Pause slideshow") : (km ? "ចាក់ការបង្ហាញ" : "Play slideshow")} className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#C4E3DF]">
                    {playing ? <OvPauseIcon /> : <OvPlayIcon />}
                  </button>
                )}
                <button type="button" onClick={close} aria-label={km ? "បិទ" : "Close"} className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-[#B8A078]/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#C4E3DF]">
                  <OvCloseIcon />
                </button>
              </div>
            </div>
            <div className="relative min-h-0 flex-1">
              <AnimatePresence initial={false} custom={dir}>
                <motion.div
                  key={index}
                  className="absolute inset-0 flex items-center justify-center p-4"
                  custom={dir}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, x: dir * 40, scale: 1.03 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, x: dir * -40, scale: 0.98 }}
                  transition={{ duration: reduced ? 0.15 : 0.9, ease: TIDE }}
                >
                  <Photo src={shot.src} alt={shot.alt} className="max-h-full max-w-full object-contain shadow-[0_24px_60px_rgba(0,0,0,0.45)]" />
                </motion.div>
              </AnimatePresence>
              {n > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} aria-label={km ? "រូបមុន" : "Previous photo"} className="absolute top-1/2 left-2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#102F3C]/55 backdrop-blur-sm hover:bg-[#102F3C]/80 focus-visible:outline-2 focus-visible:outline-[#C4E3DF]">
                    <OvChevronIcon dir="left" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label={km ? "រូបបន្ទាប់" : "Next photo"} className="absolute top-1/2 right-2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#102F3C]/55 backdrop-blur-sm hover:bg-[#102F3C]/80 focus-visible:outline-2 focus-visible:outline-[#C4E3DF]">
                    <OvChevronIcon dir="right" />
                  </button>
                </>
              )}
            </div>
            {/* Where you are in the film: a pearl per photo, the current one full. */}
            {n > 1 && (
              <div aria-hidden className="flex justify-center gap-2 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                {shots.map((_, i) => (
                  <span key={i} className={cn("size-2 rounded-full transition-[background,transform] duration-300", i === index ? "scale-125 bg-[#FCFBF7]" : "bg-[#FCFBF7]/30")} />
                ))}
              </div>
            )}
          </div>
        )}
      </dialog>
    </OpenContext.Provider>
  );
}

