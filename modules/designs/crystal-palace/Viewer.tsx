"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { serif } from "./fonts";
import { ChevronIcon, CloseIcon } from "./icons";
import { REST } from "./palette";

export type Shot = { src: string; alt: string };
const OpenContext = createContext<(index: number) => void>(() => {});
/** Opens the full-screen viewer at a photo. */
export const useViewer = () => useContext(OpenContext);

/** Next or previous on a clear sideways swipe. It only watches: an up or down swipe always scrolls the page. */
export function useSwipe(go: (by: 1 | -1) => void) {
  const from = useRef<[number, number] | null>(null);
  return {
    onTouchStart: (e: TouchEvent) => { from.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; },
    onTouchEnd: (e: TouchEvent) => {
      if (!from.current) return;
      const dx = e.changedTouches[0].clientX - from.current[0], dy = e.changedTouches[0].clientY - from.current[1];
      from.current = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
    },
  };
}

/** A photo that opens the viewer at `index`. Its focus ring is drawn inside, where a cut corner can't clip it. */
export function PhotoButton({ index, children, className }: { index: number; children: ReactNode; className?: string }) {
  const open = useViewer();
  const km = useLanguage().lang === "km";
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={km ? `មើលរូបភាពទី${toKhmerNumerals(index + 1)} ពេញអេក្រង់` : `View photo ${index + 1} full screen`}
      onClick={() => open(index)}
      className={cn("cp-photo block cursor-zoom-in", className)}
    >
      {children}
    </button>
  );
}

/** A host photo. If its link is broken (expired or deleted), its place keeps a quiet frosted ground. `onRatio` hears its width over height, or null for a broken one. */
export function Photo({ src, alt, className, onRatio, eager }: { src: string; alt: string; className?: string; onRatio?: (r: number | null) => void; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  // The browser may have the photo (or have failed to get it) before React takes over the page, and then never says so again.
  const fail = () => { setFailed(true); onRatio?.(null); };
  const settle = (img: HTMLImageElement | null) => {
    if (!img?.complete || !img.currentSrc) return;
    if (img.naturalWidth) onRatio?.(img.naturalWidth / img.naturalHeight);
    else fail();
  };
  if (failed) return <span role={alt ? "img" : undefined} aria-label={alt || undefined} className={cn("block bg-linear-to-br from-[#D0DBE5] to-[#AAB7C4]", className)} />;
  return <img ref={settle} src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding={eager ? "sync" : "async"} onError={fail} onLoad={onRatio && ((e) => settle(e.currentTarget))} className={className} />;
}

/**
 * Holds the photos and the full-screen viewer: each photo whole, on deep slate.
 * Swipe, arrow keys or the buttons move between them; Escape or the close button
 * leaves, and focus returns to the photo that opened it (a native modal dialog does
 * both). The page underneath never moves.
 */
export function Viewer({ shots, children }: { shots: Shot[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [open, setOpen] = useState(false);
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
  const swipe = useSwipe(go);

  // The wheel and a finger on the photo would otherwise scroll the page behind it.
  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("overflow-clip");
    return () => document.documentElement.classList.remove("overflow-clip");
  }, [open]);

  const num = (v: number) => (km ? toKhmerNumerals(v) : String(v));
  const shot = shots[index];
  const ctrl = "cp-btn cp-btn-night size-12 min-h-0 p-0";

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
        {...swipe}
        className="m-0 h-dvh touch-pinch-zoom max-h-none w-screen max-w-none overflow-hidden bg-[#111C2B] p-0 text-[#FCFAF5] backdrop:bg-[#111C2B]/90"
      >
        {open && shot && (
          <div className="relative flex size-full flex-col">
            <div className="flex justify-end px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
              <button type="button" onClick={() => dialog.current?.close()} aria-label={km ? "បិទ" : "Close"} className={ctrl}><CloseIcon size={20} /></button>
            </div>
            <div className="relative min-h-0 flex-1">
              <AnimatePresence initial={false}>
                <motion.div
                  key={index}
                  className="absolute inset-0 flex items-center justify-center px-3 py-4"
                  initial={reduced ? { opacity: 0 } : { opacity: 0, x: dir * 46 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, x: dir * -30 }}
                  transition={{ duration: reduced ? 0.12 : 0.45, ease: REST }}
                >
                  <Photo src={shot.src} alt={shot.alt} eager className="max-h-full min-h-24 max-w-full min-w-24 object-contain" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex min-h-16 items-center justify-center gap-6 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {n > 1 && <button type="button" onClick={() => go(-1)} aria-label={km ? "រូបមុន" : "Previous photo"} className={ctrl}><ChevronIcon dir="left" size={22} /></button>}
              <p aria-live="polite" className={cn("lang-both min-w-16 text-center text-[18px] lining-nums", !km && serif.className)}>{num(index + 1)} / {num(n)}</p>
              {n > 1 && <button type="button" onClick={() => go(1)} aria-label={km ? "រូបបន្ទាប់" : "Next photo"} className={ctrl}><ChevronIcon dir="right" size={22} /></button>}
            </div>
          </div>
        )}
      </dialog>
    </OpenContext.Provider>
  );
}
