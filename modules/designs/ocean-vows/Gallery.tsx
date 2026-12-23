"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { ARCH_CLIP, ARCH_OPENING, PearlArch, PearlStrand } from "./art";
import { OvChevronIcon, OvCloseIcon, OvExpandIcon, OvPauseIcon, OvPlayIcon } from "./icons";
import { ART, TIDE } from "./palette";

/**
 * Memories by the Sea: Ocean Vows' gallery and its full-screen viewer. The
 * photos are laid out like an edited wedding film, each shot framed its own way
 * in a repeating sequence: a full-bleed portrait that slowly pushes in, an
 * editorial pair on paper, a floating print under a strand of pearls, a
 * panorama across the page, and the pearl arch. Every photo opens the viewer.
 */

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

/** Fades and lifts a frame in as it scrolls into view (instant for "reduce motion"). */
function Enter({ children, className, delay = 0, x = 0 }: { children: ReactNode; className?: string; delay?: number; x?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={reduced ? { duration: 0 } : { delay, duration: 1.1, ease: TIDE }}
    >
      {children}
    </motion.div>
  );
}

/** A full-bleed photo that pushes in slowly as it crosses the screen, like a camera move. */
function PushIn({ shot, index, aspect, fit = false }: { shot: Shot; index: number; aspect: string; fit?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  return (
    <div ref={ref} className="relative overflow-hidden" style={{ aspectRatio: fit && ratio ? String(Math.min(2.4, Math.max(1.2, ratio))) : aspect }}>
      <OvPhotoButton index={index} inset className="absolute inset-0">
        <motion.span className="absolute inset-0 block" style={reduced ? undefined : { scale }}>
          <Photo src={shot.src} alt={shot.alt} onSize={fit ? setRatio : undefined} className="size-full object-cover object-[50%_30%]" />
        </motion.span>
      </OvPhotoButton>
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-[#102F3C]/25 to-transparent" />
    </div>
  );
}

/** One photo printed on pearl paper with a deckled white border and a soft shadow. */
function Print({ shot, index, className, rotate = 0, aspect = "4 / 5" }: { shot: Shot; index: number; className?: string; rotate?: number; aspect?: string }) {
  return (
    <div className={cn("bg-[#FCFBF7] p-[3.5%] pb-[9%] shadow-[0_18px_40px_-12px_rgba(18,63,75,0.35),0_0_0_1px_rgba(184,160,120,0.25)]", className)} style={{ rotate: `${rotate}deg` }}>
      <OvPhotoButton index={index} className="relative w-full">
        <span className="block overflow-hidden" style={{ aspectRatio: aspect }}>
          <Photo src={shot.src} alt={shot.alt} className="size-full object-cover object-[50%_30%]" />
        </span>
      </OvPhotoButton>
    </div>
  );
}

/** The gallery as a film sequence. Renders nothing without photos. */
export function OvGallery({ shots }: { shots: Shot[] }) {
  if (shots.length === 0) return null;
  // One photo: a single portrait in the pearl arch.
  if (shots.length === 1) {
    return (
      <Enter className="mx-auto w-[min(70%,280px)]">
        <ArchShot shot={shots[0]} index={0} />
      </Enter>
    );
  }
  const blocks: ReactNode[] = [];
  let i = 0;
  let step = 0;
  while (i < shots.length) {
    const kind = step % 5;
    if (kind === 0) {
      blocks.push(<Enter key={i} className="-mx-6"><PushIn shot={shots[i]} index={i} aspect="4 / 5" /></Enter>);
      i += 1;
    } else if (kind === 1 && i + 1 < shots.length) {
      blocks.push(
        <div key={i} className="grid grid-cols-2 items-start gap-4">
          <Enter x={-14}><Print shot={shots[i]} index={i} rotate={-1.5} /></Enter>
          <Enter x={14} delay={0.15} className="mt-14"><Print shot={shots[i + 1]} index={i + 1} rotate={1.2} /></Enter>
        </div>,
      );
      i += 2;
    } else if (kind === 2) {
      blocks.push(
        <Enter key={i} className="relative mx-auto w-[78%]">
          <PearlStrand id={`ov-print-${i}`} sag={14} className="absolute -top-3 left-1/2 z-10 w-[86%] -translate-x-1/2" />
          <Print shot={shots[i]} index={i} rotate={-2} aspect="5 / 4" />
          <img src={ART.hibiscusSmall} alt="" aria-hidden className="pointer-events-none absolute -right-[12%] -bottom-[10%] w-[34%] rotate-[18deg] drop-shadow-[0_8px_12px_rgba(18,63,75,0.22)]" />
        </Enter>,
      );
      i += 1;
    } else if (kind === 3) {
      blocks.push(<Enter key={i} className="-mx-6"><PushIn shot={shots[i]} index={i} aspect="16 / 10" fit /></Enter>);
      i += 1;
    } else {
      blocks.push(<Enter key={i} className="mx-auto w-[min(66%,260px)]"><ArchShot shot={shots[i]} index={i} /></Enter>);
      i += 1;
    }
    step += 1;
  }
  return <div className="flex flex-col gap-14">{blocks}</div>;
}

function ArchShot({ shot, index }: { shot: Shot; index: number }) {
  return (
    <div className="relative aspect-[5/7]">
      <div className="absolute overflow-hidden bg-[#E5F2F0]" style={{ ...ARCH_OPENING, clipPath: ARCH_CLIP }}>
        <OvPhotoButton index={index} inset className="relative size-full">
          <Photo src={shot.src} alt={shot.alt} className="size-full object-cover object-[50%_30%]" />
        </OvPhotoButton>
      </div>
      <PearlArch id={`ov-arch-${index}`} className="absolute inset-0 size-full" />
    </div>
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

