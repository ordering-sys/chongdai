"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { GABLE_OPENING, GableFrame, Rosette, SILK } from "./art";
import { KhChevronIcon, KhCloseIcon, KhExpandIcon, KhPauseIcon, KhPlayIcon } from "./icons";
import { ART, GRACE, KH } from "./palette";

/**
 * Memories of the Kingdom: Khmer Heritage's gallery and its full-screen viewer.
 * Laid out like an edited wedding film, each photo framed in turn: a full-bleed
 * portrait that slowly pushes in, an editorial pair of ivory prints, the Khmer
 * gable, a print mounted on emerald silk, and a print in a carved teak frame.
 * Photos keep their own shape where a frame allows (no forced crop of family
 * groups), and ornaments stay outside the picture. Every photo opens the viewer.
 */

export type Shot = { src: string; alt: string };
const OpenContext = createContext<(index: number) => void>(() => {});
const SLIDE_MS = 5200;

/** A photo that opens the viewer at `index`. `inset` keeps the focus ring inside a clipped frame. */
export function KhPhotoButton({ index, children, className, inset = false }: { index: number; children: ReactNode; className?: string; inset?: boolean }) {
  const open = useContext(OpenContext);
  const km = useLanguage().lang === "km";
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={km ? "មើលរូបភាពពេញអេក្រង់" : "View photo full screen"}
      onClick={() => open(index)}
      className={cn("group/photo block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#B49351]", inset ? "focus-visible:-outline-offset-4" : "focus-visible:outline-offset-4", className)}
    >
      {children}
      <span aria-hidden className="absolute right-2 bottom-2 flex size-8 items-center justify-center rounded-full bg-[#FBF6E9]/90 text-[#174E40] opacity-0 shadow-sm transition-opacity duration-200 group-hover/photo:opacity-100 group-focus-visible/photo:opacity-100">
        <KhExpandIcon size={14} />
      </span>
    </button>
  );
}

/** A host photo; if its link is broken (expired or deleted) the frame keeps a quiet parchment ground. */
export function Photo({ src, alt, className, onRatio, eager }: { src: string; alt: string; className?: string; onRatio?: (r: number) => void; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span role="img" aria-label={alt} className={cn("block bg-linear-to-br from-[#F7EEDB] to-[#E3D3B0]", className)} />;
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      onLoad={onRatio && ((e) => onRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight))}
      className={className}
    />
  );
}

/** Rises into view once (instant for "reduce motion"). */
function Enter({ children, className, delay = 0, x = 0 }: { children: ReactNode; className?: string; delay?: number; x?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={reduced ? { duration: 0 } : { delay, duration: 1.1, ease: GRACE }}
    >
      {children}
    </motion.div>
  );
}

/** Full-bleed: the photo across the page, pushing in slowly as it crosses the screen like a camera move. */
function Cinema({ shot, index }: { shot: Shot; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);
  return (
    <div ref={ref} className="relative aspect-[4/5] overflow-hidden">
      <KhPhotoButton index={index} inset className="absolute inset-0">
        <motion.span className="absolute inset-0 block" style={reduced ? undefined : { scale }}>
          <Photo src={shot.src} alt={shot.alt} className="size-full object-cover object-[50%_30%]" />
        </motion.span>
      </KhPhotoButton>
      {/* Warm afternoon light at the top, a little depth at the foot. */}
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#F3D79A]/15 via-transparent to-[#30251C]/25 mix-blend-multiply" />
    </div>
  );
}

/** An ivory print with a wide paper border and a soft shadow. */
function Print({ shot, index, rotate = 0, aspect = "4 / 5" }: { shot: Shot; index: number; rotate?: number; aspect?: string }) {
  return (
    <div className="bg-[#FFFCF3] p-[4%] pb-[10%] shadow-[0_18px_36px_-14px_rgba(48,37,28,0.45),0_0_0_1px_rgba(180,147,81,0.3)]" style={{ rotate: `${rotate}deg` }}>
      <KhPhotoButton index={index} className="relative w-full">
        <span className="block overflow-hidden" style={{ aspectRatio: aspect }}>
          <Photo src={shot.src} alt={shot.alt} className="size-full object-cover object-[50%_30%]" />
        </span>
      </KhPhotoButton>
    </div>
  );
}

/** The signature Khmer gable, the photo in its doorway. */
export function ArchShot({ shot, index, id, eager }: { shot: Shot; index: number; id: string; eager?: boolean }) {
  return (
    <div className="relative aspect-10/17">
      <div className="absolute overflow-hidden bg-[#E9DCC0]" style={GABLE_OPENING}>
        <KhPhotoButton index={index} inset className="relative size-full">
          <Photo src={shot.src} alt={shot.alt} eager={eager} className="size-full object-cover object-[50%_28%]" />
        </KhPhotoButton>
      </div>
      <GableFrame id={id} />
    </div>
  );
}

/** A print mounted on emerald silk with a gold fillet, keeping the photo's own shape (within reason). */
function SilkMount({ shot, index }: { shot: Shot; index: number }) {
  const [ratio, setRatio] = useState<number | null>(null);
  const aspect = ratio ? String(Math.min(1.8, Math.max(0.7, ratio))) : "4 / 3";
  return (
    <div className="relative p-[7%] shadow-[0_22px_40px_-18px_rgba(16,46,39,0.6)]" style={SILK}>
      <div className="relative p-[3px]" style={{ boxShadow: `0 0 0 1px ${KH.champagne}, 0 0 0 4px rgba(16,46,39,0.5), 0 0 0 5px rgba(210,180,119,0.5)` }}>
        <KhPhotoButton index={index} className="relative w-full">
          <span className="block overflow-hidden" style={{ aspectRatio: aspect }}>
            <Photo src={shot.src} alt={shot.alt} onRatio={setRatio} className="size-full object-cover" />
          </span>
        </KhPhotoButton>
      </div>
      <Rosette className="absolute top-[2.2%] left-1/2 w-6 -translate-x-1/2" />
    </div>
  );
}

/** A print in a carved teak frame with an inner gold fillet, its own shape kept. */
function TeakFrame({ shot, index }: { shot: Shot; index: number }) {
  const [ratio, setRatio] = useState<number | null>(null);
  const aspect = ratio ? String(Math.min(1.6, Math.max(0.68, ratio))) : "3 / 4";
  return (
    <div
      className="relative p-[5%]"
      style={{
        backgroundColor: KH.rosewood,
        backgroundImage: `linear-gradient(135deg, rgba(255,214,160,0.18), transparent 40%, rgba(10,4,2,0.4)), url(${ART.teak})`,
        backgroundSize: "auto, cover",
        boxShadow: "inset 0 0 0 1px rgba(255,214,160,0.18), inset 0 0 0 6px rgba(10,4,2,0.18), 0 22px 40px -18px rgba(30,14,4,0.7)",
      }}
    >
      <div className="relative bg-[#FFFCF3] p-[4%]" style={{ boxShadow: `inset 0 0 0 1px ${KH.gold}, 0 0 0 2px rgba(10,4,2,0.55)` }}>
        <KhPhotoButton index={index} className="relative w-full">
          <span className="block overflow-hidden" style={{ aspectRatio: aspect }}>
            <Photo src={shot.src} alt={shot.alt} onRatio={setRatio} className="size-full object-cover" />
          </span>
        </KhPhotoButton>
      </div>
    </div>
  );
}

/** The gallery as a film sequence. Renders nothing without photos. */
export function KhGallery({ shots }: { shots: Shot[] }) {
  if (shots.length === 0) return null;
  if (shots.length === 1) {
    return (
      <Enter className="mx-auto w-[min(68%,270px)] pt-6">
        <ArchShot shot={shots[0]} index={0} id="kh-gal-arch-0" />
      </Enter>
    );
  }
  const blocks: ReactNode[] = [];
  for (let i = 0, step = 0; i < shots.length; step++) {
    const kind = step % 5;
    if (kind === 0) {
      blocks.push(<Enter key={i} className="-mx-6"><Cinema shot={shots[i]} index={i} /></Enter>);
      i += 1;
    } else if (kind === 1 && i + 1 < shots.length) {
      blocks.push(
        <div key={i} className="grid grid-cols-2 items-start gap-4">
          <Enter x={-12}><Print shot={shots[i]} index={i} rotate={-1.4} /></Enter>
          <Enter x={12} delay={0.15} className="mt-12"><Print shot={shots[i + 1]} index={i + 1} rotate={1.1} /></Enter>
        </div>,
      );
      i += 2;
    } else if (kind === 2) {
      blocks.push(<Enter key={i} className="mx-auto w-[min(64%,260px)] pt-6"><ArchShot shot={shots[i]} index={i} id={`kh-gal-arch-${i}`} /></Enter>);
      i += 1;
    } else if (kind === 3) {
      blocks.push(<Enter key={i} className="mx-auto w-[92%]"><SilkMount shot={shots[i]} index={i} /></Enter>);
      i += 1;
    } else {
      blocks.push(<Enter key={i} className="mx-auto w-[82%]"><TeakFrame shot={shots[i]} index={i} /></Enter>);
      i += 1;
    }
  }
  return <div className="flex flex-col gap-14">{blocks}</div>;
}

/**
 * Holds the photos and the full-screen viewer. Every `KhPhotoButton` inside opens
 * it: the photo whole on dark forest green, a soft crossfade between photos, swipe
 * or arrow keys, Escape or the close button, a counter in the guest's numerals,
 * and a slideshow that can be paused.
 */
export function KhViewer({ shots, children }: { shots: Shot[]; children: ReactNode }) {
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

  useEffect(() => {
    if (!open || !playing || n < 2) return;
    const t = window.setInterval(() => go(1), SLIDE_MS);
    return () => window.clearInterval(t);
  }, [open, playing, go, n]);

  const num = (v: number) => (km ? toKhmerNumerals(v) : String(v));
  const shot = shots[index];
  const ctrl = "flex size-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#D2B477]";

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
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-[#102E27] p-0 text-[#FBF6E9] backdrop:bg-[#102E27]/85"
      >
        {open && shot && (
          <div className="relative flex size-full flex-col">
            <div className="flex items-center justify-between gap-2 px-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
              <p aria-live="polite" className="px-2 text-[13px] tracking-[0.2em]">
                <span className="lang-both">{num(index + 1)}</span>
                <span aria-hidden className="mx-2 inline-block h-px w-6 bg-[#B49351] align-middle" />
                <span className="lang-both opacity-70">{num(n)}</span>
              </p>
              <div className="flex items-center gap-1">
                {n > 1 && (
                  <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? (km ? "ផ្អាកការបង្ហាញ" : "Pause slideshow") : (km ? "ចាក់ការបង្ហាញ" : "Play slideshow")} className={cn(ctrl, "hover:bg-white/10")}>
                    {playing ? <KhPauseIcon /> : <KhPlayIcon />}
                  </button>
                )}
                <button type="button" onClick={() => dialog.current?.close()} aria-label={km ? "បិទ" : "Close"} className={cn(ctrl, "border border-[#B49351]/70 hover:bg-white/10")}>
                  <KhCloseIcon />
                </button>
              </div>
            </div>
            <div className="relative min-h-0 flex-1">
              <AnimatePresence initial={false} custom={dir}>
                <motion.div
                  key={index}
                  className="absolute inset-0 flex items-center justify-center p-4"
                  initial={reduced ? { opacity: 0 } : { opacity: 0, x: dir * 36, scale: 1.02 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, x: dir * -36, scale: 0.985 }}
                  transition={{ duration: reduced ? 0.15 : 1, ease: GRACE }}
                >
                  <Photo src={shot.src} alt={shot.alt} eager className="max-h-full max-w-full object-contain shadow-[0_24px_60px_rgba(0,0,0,0.5)]" />
                </motion.div>
              </AnimatePresence>
              {n > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} aria-label={km ? "រូបមុន" : "Previous photo"} className={cn(ctrl, "absolute top-1/2 left-2 -translate-y-1/2 bg-[#102E27]/60 backdrop-blur-sm hover:bg-[#102E27]/85")}>
                    <KhChevronIcon dir="left" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label={km ? "រូបបន្ទាប់" : "Next photo"} className={cn(ctrl, "absolute top-1/2 right-2 -translate-y-1/2 bg-[#102E27]/60 backdrop-blur-sm hover:bg-[#102E27]/85")}>
                    <KhChevronIcon dir="right" />
                  </button>
                </>
              )}
            </div>
            {/* Where you are: a gold lozenge per photo, the current one filled. */}
            {n > 1 && (
              <div aria-hidden className="flex justify-center gap-2.5 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                {shots.map((_, i) => (
                  <span key={i} className={cn("size-2 rotate-45 transition-[background,transform] duration-300", i === index ? "scale-125 bg-[#D2B477]" : "border border-[#D2B477]/60")} />
                ))}
              </div>
            )}
          </div>
        )}
      </dialog>
    </OpenContext.Provider>
  );
}
