"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { OmChevronIcon, OmCloseIcon, OmExpandIcon, OmPauseIcon, OmPlayIcon } from "./icons";
import { DRIFT, OM } from "./palette";

export type Shot = { src: string; alt: string };
const OpenContext = createContext<(index: number) => void>(() => {});
const SLIDE_MS = 5000;

/** A photo that opens the viewer at `index`. `inset` keeps the focus ring inside a clipped frame. */
export function OmPhotoButton({ index, children, className, inset = false }: { index: number; children: ReactNode; className?: string; inset?: boolean }) {
  const open = useContext(OpenContext);
  const km = useLanguage().lang === "km";
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={km ? "មើលរូបភាពពេញអេក្រង់" : "View photo full screen"}
      onClick={() => open(index)}
      className={cn("group/photo block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#365B46]", inset ? "focus-visible:-outline-offset-4" : "focus-visible:outline-offset-4", className)}
    >
      {children}
      <span aria-hidden className="absolute right-2 bottom-2 flex size-8 items-center justify-center rounded-full bg-[#FCFCF8]/90 text-[#365B46] opacity-0 transition-opacity duration-200 group-hover/photo:opacity-100 group-focus-visible/photo:opacity-100">
        <OmExpandIcon size={15} />
      </span>
    </button>
  );
}

/** A host photo; if its link is broken (expired or deleted) the frame keeps a quiet sage ground. */
export function Photo({ src, alt, className, onRatio, eager }: { src: string; alt: string; className?: string; onRatio?: (r: number) => void; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span role="img" aria-label={alt} className={cn("block bg-linear-to-br from-[#F8F7F2] to-[#D7E3D9]", className)} />;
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

/**
 * Holds the photos and the full-screen viewer. Every `OmPhotoButton` inside opens
 * it: the photo whole on evergreen, a slow crossfade between photos, swipe or
 * arrow keys, Escape or the close button, a counter in the guest's numerals and a
 * slideshow that can be paused. Focus goes back to the photo that opened it.
 */
export function OmViewer({ shots, children }: { shots: Shot[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const touch = useRef<[number, number] | null>(null);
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
    if (n < 2) return;
    setDir(delta);
    setIndex((i) => (i + delta + n) % n);
  }, [n]);

  // `index` is a dependency so a photo chosen by hand gets its full time before the slideshow moves on.
  useEffect(() => {
    if (!open || !playing || n < 2) return;
    const t = window.setTimeout(() => go(1), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [open, playing, go, n, index]);

  const num = (v: number) => (km ? toKhmerNumerals(v) : String(v));
  const shot = shots[index];
  const ctrl = "flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-[#E2D1AD]";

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
        onTouchStart={(e) => { touch.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current[0], dy = e.changedTouches[0].clientY - touch.current[1];
          touch.current = null;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-[#1C352B] p-0 text-[#F8F7F2] backdrop:bg-[#1C352B]/85"
      >
        {open && shot && (
          <div className="relative flex size-full flex-col">
            <div className="flex items-center justify-between gap-2 px-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
              <p aria-live={playing ? "off" : "polite"} className="lang-both px-2 font-serif text-[17px]">
                {num(index + 1)} <span className="opacity-60">/ {num(n)}</span>
              </p>
              <div className="flex items-center gap-1">
                {n > 1 && (
                  <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? (km ? "ផ្អាកការបង្ហាញ" : "Pause slideshow") : (km ? "ចាក់ការបង្ហាញ" : "Play slideshow")} className={ctrl}>
                    {playing ? <OmPauseIcon /> : <OmPlayIcon />}
                  </button>
                )}
                <button type="button" onClick={() => dialog.current?.close()} aria-label={km ? "បិទ" : "Close"} className={ctrl}>
                  <OmCloseIcon size={22} />
                </button>
              </div>
            </div>
            <div className="relative min-h-0 flex-1">
              <AnimatePresence initial={false}>
                <motion.div
                  key={index}
                  className="absolute inset-0 flex items-center justify-center px-3 py-4"
                  initial={reduced ? { opacity: 0 } : { opacity: 0, x: dir * 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0.12 : 0.7, ease: DRIFT }}
                >
                  <Photo src={shot.src} alt={shot.alt} eager className="max-h-full max-w-full object-contain" />
                </motion.div>
              </AnimatePresence>
            </div>
            {n > 1 && (
              <div className="flex items-center justify-between gap-3 px-3 pt-1 pb-[max(0.9rem,env(safe-area-inset-bottom))]">
                <button type="button" onClick={() => go(-1)} aria-label={km ? "រូបមុន" : "Previous photo"} className={ctrl}><OmChevronIcon dir="left" /></button>
                {/* Where you are along the stem: a thin line with the walked part in champagne. */}
                <span aria-hidden className="relative h-px flex-1 bg-white/25">
                  <span className="absolute inset-y-0 left-0 -my-px block h-[3px] rounded-full transition-[width] duration-500" style={{ width: `${((index + 1) / n) * 100}%`, background: OM.pearl }} />
                </span>
                <button type="button" onClick={() => go(1)} aria-label={km ? "រូបបន្ទាប់" : "Next photo"} className={ctrl}><OmChevronIcon dir="right" /></button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </OpenContext.Provider>
  );
}
