"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { PlChevronIcon, PlCloseIcon, PlExpandIcon } from "./icons";
import { GLIDE } from "./palette";

export type Shot = { src: string; alt: string };
const OpenContext = createContext<(index: number) => void>(() => {});

/** A photo that opens the viewer at `index`. `inset` keeps the focus ring inside a clipped frame. */
export function PlPhotoButton({ index, children, className, inset = false }: { index: number; children: ReactNode; className?: string; inset?: boolean }) {
  const open = useContext(OpenContext);
  const km = useLanguage().lang === "km";
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={km ? `មើលរូបភាពទី${toKhmerNumerals(index + 1)} ពេញអេក្រង់` : `View photo ${index + 1} full screen`}
      onClick={() => open(index)}
      className={cn("group/photo block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#294B6B]", inset ? "focus-visible:-outline-offset-4" : "focus-visible:outline-offset-4", className)}
    >
      {children}
      <span aria-hidden className="absolute right-2 bottom-2 flex size-8 items-center justify-center rounded-full bg-[#FBF8F1]/92 text-[#294B6B] opacity-0 transition-opacity duration-200 group-hover/photo:opacity-100 group-focus-visible/photo:opacity-100">
        <PlExpandIcon size={15} />
      </span>
    </button>
  );
}

/** A host photo; if its link is broken (expired or deleted) the frame keeps a quiet powder-blue ground. */
export function Photo({ src, alt, className, onRatio, eager }: { src: string; alt: string; className?: string; onRatio?: (r: number) => void; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  // The browser may have the photo (or have failed to get it) before React takes over the page, and then never says so again.
  const settle = (img: HTMLImageElement | null) => {
    if (!img?.complete || !img.currentSrc) return;
    if (img.naturalWidth) onRatio?.(img.naturalWidth / img.naturalHeight);
    else setFailed(true);
  };
  if (failed) return <span role="img" aria-label={alt} className={cn("block bg-linear-to-br from-[#E9EEF1] to-[#C6D7E6]", className)} />;
  return (
    <img
      ref={settle}
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      onLoad={onRatio && ((e) => settle(e.currentTarget))}
      className={className}
    />
  );
}

/**
 * Holds the photos and the full-screen viewer: each photo whole, as a print with
 * a white border on ink blue. Swipe, arrow keys or the buttons move between them;
 * Escape or the close button leaves, and focus returns to the photo that opened it
 * (a native modal dialog does both).
 */
export function PlViewer({ shots, children }: { shots: Shot[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [open, setOpen] = useState(false);
  const touch = useRef<[number, number] | null>(null);
  const reduced = useReducedMotion();
  const km = useLanguage().lang === "km";
  const n = shots.length;

  const show = useCallback((i: number) => {
    if (!dialog.current || dialog.current.open || n === 0) return;
    setIndex(i);
    setOpen(true);
    dialog.current.showModal();
  }, [n]);
  const go = (delta: number) => {
    if (n < 2) return;
    setDir(delta);
    setIndex((i) => (i + delta + n) % n);
  };

  const num = (v: number) => (km ? toKhmerNumerals(v) : String(v));
  const shot = shots[index];
  const ctrl = "flex size-12 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-[#D6C09A]";

  return (
    <OpenContext.Provider value={show}>
      {children}
      <dialog
        ref={dialog}
        aria-label={km ? "រូបភាព" : "Photos"}
        onClose={() => setOpen(false)}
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
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-[#1A2C40] p-0 text-[#FBF8F1] backdrop:bg-[#1A2C40]/85"
      >
        {open && shot && (
          <div className="relative flex size-full flex-col">
            <div className="flex items-center justify-between px-3 pt-[max(0.6rem,env(safe-area-inset-top))]">
              <p aria-live="polite" className="lang-both px-2 font-serif text-[17px] lining-nums">{num(index + 1)} <span className="opacity-70">/ {num(n)}</span></p>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={km ? "បិទ" : "Close"} className={ctrl}><PlCloseIcon size={21} /></button>
            </div>
            <div className="relative min-h-0 flex-1">
              <AnimatePresence initial={false}>
                <motion.div
                  key={index}
                  className="absolute inset-0 flex items-center justify-center p-4"
                  initial={reduced ? { opacity: 0 } : { opacity: 0, x: dir * 60, rotate: dir * 2.5 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, x: dir * -40 }}
                  transition={{ duration: reduced ? 0.12 : 0.5, ease: GLIDE }}
                >
                  <Photo src={shot.src} alt={shot.alt} eager className="max-h-full min-h-24 max-w-full min-w-24 border-[7px] border-[#FBF8F1] object-contain shadow-[0_18px_40px_rgba(0,0,0,0.35)]" />
                </motion.div>
              </AnimatePresence>
            </div>
            {n > 1 && (
              <div className="flex items-center justify-between px-3 pt-1 pb-[max(0.8rem,env(safe-area-inset-bottom))]">
                <button type="button" onClick={() => go(-1)} aria-label={km ? "រូបមុន" : "Previous photo"} className={ctrl}><PlChevronIcon dir="left" /></button>
                <button type="button" onClick={() => go(1)} aria-label={km ? "រូបបន្ទាប់" : "Next photo"} className={ctrl}><PlChevronIcon dir="right" /></button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </OpenContext.Provider>
  );
}
