"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { createContext, useCallback, useContext, useEffect, useEffectEvent, useMemo, useRef, useState, type ReactNode, type RefObject, type TouchEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { serif } from "./fonts";
import { ChevronIcon, CloseIcon, MissingIcon, ZoomIcon } from "./icons";

export type Shot = { src: string; alt: string };
type ViewerLink = {
  open: (index: number) => void;
  /** The gallery leaves a function here: it is called with the last photo seen, when the guest leaves the viewer on another one than they opened. */
  landedRef: RefObject<((index: number) => void) | null>;
};
const ViewerContext = createContext<ViewerLink>({ open: () => {}, landedRef: { current: null } });
export const useViewer = () => useContext(ViewerContext);

/** While a dialog of this design is open, the page behind it can't be scrolled (and Lenis leaves it alone). */
export function useHeldPage(held: boolean) {
  useEffect(() => {
    if (!held) return;
    document.documentElement.classList.add("overflow-clip");
    return () => document.documentElement.classList.remove("overflow-clip");
  }, [held]);
}

/** A photo that opens the viewer at `index`. */
export function PhotoButton({ index, children, className }: { index: number; children: ReactNode; className?: string }) {
  const { open } = useViewer();
  const km = useLanguage().lang === "km";
  return (
    <button
      type="button"
      data-photo={index}
      aria-haspopup="dialog"
      aria-label={km ? `មើលរូបភាពទី${toKhmerNumerals(index + 1)} ពេញអេក្រង់` : `View photo ${index + 1} full screen`}
      onClick={() => open(index)}
      className={cn("cl-photo block cursor-zoom-in", className)}
    >
      {children}
    </button>
  );
}

/** A host photo. If its link is broken (expired or deleted), its place keeps a quiet blue ground and a small mark. `onRatio` hears its width over height, or null for a broken one. */
export function Photo({ src, alt, className, onRatio, eager }: { src: string; alt: string; className?: string; onRatio?: (r: number | null) => void; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  const el = useRef<HTMLImageElement>(null);
  const fail = () => { setFailed(true); onRatio?.(null); };
  const settle = (img: HTMLImageElement | null) => {
    if (!img?.complete || !img.currentSrc) return;
    if (img.naturalWidth) onRatio?.(img.naturalWidth / img.naturalHeight);
    else fail();
  };
  // The browser may have the photo (or have failed to get it) before React takes over the page, and then never says so again. Asked once per photo: asking on every render would never end.
  const ask = useEffectEvent(() => settle(el.current));
  useEffect(() => ask(), [src]);
  if (failed) return <span role={alt ? "img" : undefined} aria-label={alt || undefined} className={cn("cl-missing", className)}><MissingIcon size={30} /></span>;
  return <img ref={el} src={src} alt={alt} draggable={false} loading={eager ? "eager" : "lazy"} decoding={eager ? "sync" : "async"} onError={fail} onLoad={onRatio && ((e) => settle(e.currentTarget))} className={className} />;
}

/**
 * Holds the photos and the full-screen viewer: each photo whole, on midnight, or
 * enlarged and moved about with a finger. Swipe, arrow keys or the buttons go to the
 * next one; Escape or the close button leaves, and focus returns to the photo that
 * opened it (a native modal dialog does both). The page underneath stays where it was,
 * and the star chart follows to the last photo seen.
 */
export function Viewer({ shots, children }: { shots: Shot[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const reduced = useReducedMotion();
  const km = useLanguage().lang === "km";
  const from = useRef<[number, number] | null>(null);
  const openedAt = useRef(0);
  const landedRef = useRef<((index: number) => void) | null>(null);
  const n = shots.length;

  const show = useCallback((i: number) => {
    if (!dialog.current || dialog.current.open || n === 0) return;
    openedAt.current = i;
    setIndex(i);
    setZoomed(false);
    setOpen(true);
    dialog.current.showModal();
  }, [n]);
  const go = (delta: number) => {
    if (n < 2) return;
    setZoomed(false);
    setDir(delta);
    setIndex((i) => (i + delta + n) % n);
  };
  useHeldPage(open);

  // Next or previous on a clear sideways swipe with one finger; an enlarged photo is moved about instead.
  const swipe = {
    onTouchStart: (e: TouchEvent) => { from.current = e.touches.length === 1 && !zoomed ? [e.touches[0].clientX, e.touches[0].clientY] : null; },
    onTouchEnd: (e: TouchEvent) => {
      if (!from.current) return;
      const dx = e.changedTouches[0].clientX - from.current[0], dy = e.changedTouches[0].clientY - from.current[1];
      from.current = null;
      // A pinch leaves the page enlarged: sideways then means looking around.
      if ((window.visualViewport?.scale ?? 1) > 1.05) return;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.6) go(dx < 0 ? 1 : -1);
    },
    onTouchCancel: () => { from.current = null; },
  };
  const centre = useCallback((box: HTMLDivElement | null) => { box?.scrollTo((box.scrollWidth - box.clientWidth) / 2, (box.scrollHeight - box.clientHeight) / 2); }, []);

  const link = useMemo(() => ({ open: show, landedRef }), [show]);
  const num = (v: number) => (km ? toKhmerNumerals(v) : String(v));
  const shot = shots[index];
  const ctrl = "cl-round size-12";

  return (
    <ViewerContext.Provider value={link}>
      {children}
      <dialog
        ref={dialog}
        aria-label={km ? "រូបភាព" : "Photographs"}
        onClose={() => {
          setOpen(false);
          if (index !== openedAt.current) landedRef.current?.(index);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          else if (e.key === "ArrowLeft") go(-1);
        }}
        {...swipe}
        className="m-0 h-dvh max-h-none w-screen max-w-none touch-pinch-zoom overflow-hidden bg-[#0B0F22] p-0 text-[#FAF6ED] backdrop:bg-[#0B0F22]/90"
      >
        {open && shot && (
          <div className="relative flex size-full flex-col">
            <div className="flex justify-end gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
              <button type="button" onClick={() => setZoomed((z) => !z)} aria-pressed={zoomed} aria-label={km ? "ពង្រីករូបភាព" : "Enlarge the photo"} className={ctrl}><ZoomIcon size={22} out={zoomed} /></button>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={km ? "បិទ" : "Close"} className={ctrl}><CloseIcon size={21} /></button>
            </div>
            <div className="relative min-h-0 flex-1">
              {zoomed ? (
                <div ref={centre} tabIndex={0} role="group" aria-label={km ? "រូបភាពពង្រីក" : "Enlarged photo"} className="absolute inset-0 flex touch-pan-x touch-pan-y overflow-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#D6B77C]">
                  <Photo src={shot.src} alt={shot.alt} eager className="m-auto h-auto w-[230vw] max-w-none shrink-0 sm:w-[150vw]" />
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  <motion.div
                    key={index}
                    className="absolute inset-0 flex items-center justify-center px-3 py-4"
                    initial={reduced ? { opacity: 0 } : { opacity: 0, x: dir * 44 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, x: dir * -28 }}
                    transition={{ duration: reduced ? 0.12 : 0.4, ease: [0.22, 0.7, 0.2, 1] }}
                  >
                    <Photo src={shot.src} alt={shot.alt} eager className="max-h-full min-h-24 max-w-full min-w-24 object-contain" />
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
            <div className="flex min-h-16 items-center justify-center gap-6 px-4 pt-1 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {n > 1 && <button type="button" onClick={() => go(-1)} aria-label={km ? "រូបមុន" : "Previous photo"} className={ctrl}><ChevronIcon dir="left" size={23} /></button>}
              <p aria-live="polite" className={cn("lang-both min-w-20 text-center text-[19px] lining-nums tabular-nums", !km && serif.className)}>{num(index + 1)} / {num(n)}</p>
              {n > 1 && <button type="button" onClick={() => go(1)} aria-label={km ? "រូបបន្ទាប់" : "Next photo"} className={ctrl}><ChevronIcon dir="right" size={23} /></button>}
            </div>
          </div>
        )}
      </dialog>
    </ViewerContext.Provider>
  );
}
