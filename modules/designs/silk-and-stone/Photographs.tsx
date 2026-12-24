"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { createContext, useCallback, useContext, useEffect, useEffectEvent, useMemo, useRef, useState, type CSSProperties, type ReactNode, type TouchEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { serif } from "./fonts";
import { ChevronIcon, CloseIcon, MissingIcon, ScreenIcon, ZoomIcon } from "./icons";

export type Shot = { src: string; alt: string };

/** The couple's photographs and the one the guest last chose. The gallery, the viewer and the closing all read it, so nothing else on the page can change it. */
type Collection = { shots: Shot[]; index: number; choose: (index: number) => void; enlarge: (index: number) => void };
const Photographs = createContext<Collection>({ shots: [], index: 0, choose: () => {}, enlarge: () => {} });
export const usePhotographs = () => useContext(Photographs);

/** The language's own numerals, and whether it is Khmer. */
export function useNumerals() {
  const km = useLanguage().lang === "km";
  return { km, num: (v: number) => (km ? toKhmerNumerals(v) : String(v)) };
}

/** While a dialog of this design is open, the page behind it can't be scrolled (and Lenis leaves it alone). */
export function useHeldPage(held: boolean) {
  useEffect(() => {
    if (!held) return;
    document.documentElement.classList.add("overflow-clip");
    return () => document.documentElement.classList.remove("overflow-clip");
  }, [held]);
}

/** A photo that opens the full-screen viewer on itself. */
export function PhotoButton({ index, children, className, style, inert }: { index: number; children: ReactNode; className?: string; style?: CSSProperties; inert?: boolean }) {
  const { enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  return (
    <button
      type="button"
      data-photo={index}
      inert={inert}
      aria-haspopup="dialog"
      aria-label={km ? `មើលរូបភាពទី${num(index + 1)} ពេញអេក្រង់` : `View photo ${index + 1} full screen`}
      onClick={() => enlarge(index)}
      className={cn("ss-open-photo block cursor-zoom-in", className)}
      style={style}
    >
      {children}
    </button>
  );
}

/** A host photo. If its link is broken (expired or deleted), its place keeps the stone and a small mark. `onRatio` hears its width over height, or null for a broken one. */
export function Photo({ src, alt, className, onRatio, eager }: { src: string; alt: string; className?: string; onRatio?: (ratio: number | null) => void; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  const el = useRef<HTMLImageElement>(null);
  const fail = () => { setFailed(true); onRatio?.(null); };
  const settle = (img: HTMLImageElement | null) => {
    if (!img?.complete || !img.currentSrc) return;
    if (img.naturalWidth) onRatio?.(img.naturalWidth / img.naturalHeight);
    else fail();
  };
  // The browser may have the photo (or have failed to get it) before React takes over the page, and then never says so again. Asked once per photo.
  const ask = useEffectEvent(() => settle(el.current));
  useEffect(() => ask(), [src]);
  if (failed) return <span role={alt ? "img" : undefined} aria-label={alt || undefined} className={cn("ss-missing", className)}><MissingIcon size={30} /></span>;
  return <img ref={el} src={src} alt={alt} draggable={false} loading={eager ? "eager" : "lazy"} decoding="async" onError={fail} onLoad={onRatio && ((e) => settle(e.currentTarget))} className={className} />;
}

/**
 * Holds the photographs, the guest's choice and the full-screen viewer: each photo whole
 * on dark stone, or enlarged and moved about with a finger. Swipe, arrow keys or the
 * buttons go to the next one; Escape or the close button leaves, and focus returns to
 * what opened it (a native modal dialog does both). The page underneath stays where it
 * was, and the gallery's screen follows to the last photo seen.
 */
export function PhotographsProvider({ shots, children }: { shots: Shot[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [chosen, setChosen] = useState(0);
  const [seen, setSeen] = useState(0);
  const [from, setFrom] = useState(1);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const reduced = useReducedMotion();
  const { km, num } = useNumerals();
  const touch = useRef<[number, number] | null>(null);
  /** The photo the viewer was opened on, and the button that opened it. */
  const openedOn = useRef(0);
  const opener = useRef<Element | null>(null);
  const n = shots.length;
  // The host can take photos away in the editor while its preview is open.
  const index = Math.min(chosen, Math.max(0, n - 1));

  const enlarge = useCallback((i: number) => {
    if (!dialog.current || dialog.current.open || n === 0) return;
    openedOn.current = i;
    opener.current = document.activeElement;
    setSeen(i);
    setZoomed(false);
    setOpen(true);
    dialog.current.showModal();
  }, [n]);
  // It stops at both ends, like the gallery's screen.
  const turn = (step: number) => {
    if (!shots[seen + step]) return;
    setZoomed(false);
    setFrom(step);
    setSeen(seen + step);
  };
  useHeldPage(open);

  // Next or previous on a clear sideways swipe with one finger; an enlarged photo is moved about instead.
  const swipe = {
    onTouchStart: (e: TouchEvent) => { touch.current = e.touches.length === 1 && !zoomed ? [e.touches[0].clientX, e.touches[0].clientY] : null; },
    onTouchEnd: (e: TouchEvent) => {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX - touch.current[0], dy = e.changedTouches[0].clientY - touch.current[1];
      touch.current = null;
      // A pinch leaves the page enlarged: sideways then means looking around.
      if ((window.visualViewport?.scale ?? 1) > 1.05) return;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.6) turn(dx < 0 ? 1 : -1);
    },
    onTouchCancel: () => { touch.current = null; },
  };
  const centre = useCallback((box: HTMLDivElement | null) => { box?.scrollTo((box.scrollWidth - box.clientWidth) / 2, (box.scrollHeight - box.clientHeight) / 2); }, []);

  const value = useMemo(() => ({ shots, index, choose: setChosen, enlarge }), [shots, index, enlarge]);
  const shot = shots[seen];

  return (
    <Photographs.Provider value={value}>
      {children}
      <dialog
        ref={dialog}
        aria-label={km ? "រូបភាព" : "Photographs"}
        onClose={() => {
          setOpen(false);
          // Opened on one photo and left on another: the gallery goes there too, and focus with it, because the panel it came from has slid out of reach.
          if (seen === openedOn.current) return;
          setChosen(seen);
          const gallery = opener.current?.closest(".ss-gallery");
          if (gallery) requestAnimationFrame(() => gallery.querySelector<HTMLElement>(`[data-photo="${seen}"]`)?.focus({ preventScroll: true }));
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") turn(1);
          else if (e.key === "ArrowLeft") turn(-1);
        }}
        {...swipe}
        className="ss-viewer m-0 h-dvh max-h-none w-full max-w-none touch-pinch-zoom overflow-hidden bg-[#1D1C19] p-0 text-[#FAF8F3] backdrop:bg-[#1D1C19]/90"
      >
        {open && shot && (
          <div className="relative flex size-full flex-col">
            <div className="flex justify-end gap-2.5 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2.5">
              <button type="button" onClick={() => setZoomed((z) => !z)} aria-pressed={zoomed} aria-label={km ? "ពង្រីករូបភាព" : "Enlarge the photo"} className="ss-square"><ZoomIcon size={22} out={zoomed} /></button>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={km ? "បិទ" : "Close"} className="ss-square"><CloseIcon size={22} /></button>
            </div>
            <div className="relative min-h-0 flex-1">
              {zoomed ? (
                <div ref={centre} tabIndex={0} role="group" aria-label={km ? "រូបភាពពង្រីក" : "Enlarged photo"} className="absolute inset-0 flex touch-pan-x touch-pan-y overflow-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#D8B08A]">
                  <Photo src={shot.src} alt={shot.alt} eager className="m-auto h-auto w-[230vw] max-w-none shrink-0 sm:w-[150vw]" />
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  <motion.div
                    key={seen}
                    className="absolute inset-0 flex items-center justify-center px-3 py-4"
                    initial={reduced ? { opacity: 0 } : { opacity: 0, x: from * 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, x: from * -26 }}
                    transition={{ duration: reduced ? 0.12 : 0.4, ease: [0.25, 0.6, 0.2, 1] }}
                  >
                    <Photo src={shot.src} alt={shot.alt} eager className="max-h-full min-h-24 max-w-full min-w-24 object-contain" />
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
            <div className="flex min-h-16 items-center justify-center gap-5 px-4 pt-1 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {n > 1 && <button type="button" onClick={() => turn(-1)} aria-disabled={seen === 0} aria-label={km ? "រូបមុន" : "Previous photo"} className="ss-square"><ChevronIcon dir="left" size={22} /></button>}
              <p aria-live="polite" className={cn("lang-both min-w-20 text-center text-[19px] tabular-nums", !km && serif.className)}>{num(seen + 1)} / {num(n)}</p>
              {n > 1 && <button type="button" onClick={() => turn(1)} aria-disabled={seen === n - 1} aria-label={km ? "រូបបន្ទាប់" : "Next photo"} className="ss-square"><ChevronIcon dir="right" size={22} /></button>}
            </div>
          </div>
        )}
      </dialog>
    </Photographs.Provider>
  );
}

/** From the closing back to the photograph the guest last chose. */
export function BackToPhotograph({ className }: { className?: string }) {
  const { shots, index } = usePhotographs();
  if (shots.length === 0) return null;
  return (
    <a href="#ss-gallery" className={className}>
      <ScreenIcon size={22} />
      <span lang="km" className="leading-[1.75]">{shots.length > 1 ? `ត្រឡប់ទៅរូបភាពទី${toKhmerNumerals(index + 1)}` : "ត្រឡប់ទៅរូបភាព"}</span>
      <span lang="en">{shots.length > 1 ? `Back to photograph ${index + 1}` : "Back to the photograph"}</span>
    </a>
  );
}
