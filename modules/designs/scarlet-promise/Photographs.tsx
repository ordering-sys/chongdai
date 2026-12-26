"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { createContext, useCallback, useContext, useEffect, useEffectEvent, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { serif } from "./fonts";
import { ChevronIcon, CloseIcon, HandscrollIcon, MissingIcon, ZoomIcon } from "./icons";

export type Shot = { id: string; src: string; alt: string };

type Album = {
  shots: Shot[];
  /** The photograph in the middle of the handscroll. */
  index: number;
  /** Goes to a photograph. */
  choose: (index: number) => void;
  /** The page's own scroll has brought one to the middle. */
  arrive: (index: number) => void;
  /** The gallery's film, while it runs: choosing a photograph is then going to its moment. */
  follow: (go: ((index: number) => void) | null) => void;
  /** Shows one whole, on the full screen. */
  enlarge: (index: number) => void;
};
const Photographs = createContext<Album>({ shots: [], index: 0, choose: () => {}, arrive: () => {}, follow: () => {}, enlarge: () => {} });
export const usePhotographs = () => useContext(Photographs);

/** The language's own numerals, and whether it is Khmer. */
export function useNumerals() {
  const km = useLanguage().lang === "km";
  const num = (v: number) => (km ? toKhmerNumerals(v) : String(v));
  return { km, num };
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
export function PhotoButton({ index, children, className }: { index: number; children: ReactNode; className?: string }) {
  const { enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  return (
    <button type="button" aria-haspopup="dialog" aria-label={km ? `មើលរូបភាពទី${num(index + 1)} ពេញអេក្រង់` : `View photo ${index + 1} full screen`} onClick={() => enlarge(index)} className={cn("sp-open-photo block cursor-zoom-in", className)}>
      {children}
    </button>
  );
}

/** A host photo. If its link is broken (expired or deleted), its place keeps a pale ground and a small mark. */
export function Photo({ src, alt, className, eager, onReady }: { src: string; alt: string; className?: string; eager?: boolean; onReady?: (img: HTMLImageElement | null) => void }) {
  const [failed, setFailed] = useState<string | null>(null);
  const el = useRef<HTMLImageElement>(null);
  const fail = () => { setFailed(src); onReady?.(null); };
  // The browser may have got the photo, or failed to, before React takes over the page, and then never says so again.
  const ask = useEffectEvent(() => {
    const img = el.current;
    if (!img?.complete || !img.currentSrc) return;
    if (img.naturalWidth) onReady?.(img);
    else fail();
  });
  useEffect(() => ask(), [src]);
  if (failed === src) return <span role={alt ? "img" : undefined} aria-label={alt || undefined} className={cn("sp-missing", className)}><MissingIcon size={30} /></span>;
  return <img ref={el} src={src} alt={alt} draggable={false} loading={eager ? "eager" : "lazy"} decoding="async" onLoad={(e) => onReady?.(e.currentTarget)} onError={fail} className={className} />;
}

/**
 * Holds the photographs, the chosen one, and the full-screen viewer.
 *
 * The chosen one is the one the page's scroll has unrolled to (./galleryFilm.ts), or, for a
 * guest who asked for less motion, the one they went to. It lives here, above every section,
 * so turning the phone, changing the language and opening a sheet leave it alone. It is kept
 * by the photo's id, because the host can add and take away photos in the editor while its
 * preview is open. It is never saved.
 *
 * In the viewer each photo is whole, or enlarged and moved about with a finger. Swipe, arrow
 * keys or the buttons go to the next one; Escape or the close button leaves, and focus returns
 * to what opened it (a native modal dialog does both). The photo the guest moved on to is then
 * the one in the handscroll; just looking at one changes nothing.
 */
export function PhotographsProvider({ shots, children }: { shots: Shot[]; children: ReactNode }) {
  const [chosen, setChosen] = useState<string | null>(null);
  const index = Math.max(0, shots.findIndex((s) => s.id === chosen));
  const film = useRef<((index: number) => void) | null>(null);
  const follow = useCallback((go: ((index: number) => void) | null) => { film.current = go; }, []);
  // The editor makes a new list with every keystroke; the film must not start again for that.
  const list = useRef(shots);
  useLayoutEffect(() => { list.current = shots; }, [shots]);
  const arrive = useCallback((i: number) => { const shot = list.current[i]; if (shot) setChosen(shot.id); }, []);
  const choose = useCallback((i: number) => { if (!shots[i]) return; arrive(i); film.current?.(i); }, [shots, arrive]);

  const dialog = useRef<HTMLDialogElement>(null);
  const [seen, setSeen] = useState(0);
  const [from, setFrom] = useState(1);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const cameIn = useRef(0);
  const reduced = useReducedMotion();
  const { km, num } = useNumerals();
  const touch = useRef<[number, number] | null>(null);
  const n = shots.length;

  const enlarge = useCallback((i: number) => {
    if (!dialog.current || dialog.current.open || !shots[i]) return;
    cameIn.current = i;
    setSeen(i);
    setZoomed(false);
    setOpen(true);
    dialog.current.showModal();
  }, [shots]);
  /** It stops at both ends. */
  const go = (step: number) => {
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
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.6) go(dx < 0 ? 1 : -1);
    },
    onTouchCancel: () => { touch.current = null; },
  };
  const centre = useCallback((box: HTMLDivElement | null) => { box?.scrollTo((box.scrollWidth - box.clientWidth) / 2, (box.scrollHeight - box.clientHeight) / 2); }, []);

  const value = useMemo(() => ({ shots, index, choose, arrive, follow, enlarge }), [shots, index, choose, arrive, follow, enlarge]);
  const shot = shots[seen];

  return (
    <Photographs.Provider value={value}>
      {children}
      <dialog
        ref={dialog}
        aria-label={km ? "រូបភាព" : "Photographs"}
        onClose={() => { setOpen(false); if (seen !== cameIn.current) choose(seen); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          else if (e.key === "ArrowLeft") go(-1);
        }}
        {...swipe}
        className="sp-viewer m-0 h-dvh max-h-none w-full max-w-none touch-pinch-zoom overflow-hidden bg-[#1d0d10] p-0 text-[#fbf4e6] backdrop:bg-[#1d0d10]/90"
      >
        {open && shot && (
          <div className="relative flex size-full flex-col">
            <div className="flex justify-end gap-2.5 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2.5">
              <button type="button" onClick={() => setZoomed((z) => !z)} aria-pressed={zoomed} aria-label={km ? "ពង្រីករូបភាព" : "Enlarge the photo"} className="sp-key"><ZoomIcon size={22} out={zoomed} /></button>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={km ? "បិទ" : "Close"} className="sp-key"><CloseIcon size={22} /></button>
            </div>
            <div className="relative min-h-0 flex-1">
              {zoomed ? (
                <div ref={centre} tabIndex={0} role="group" aria-label={km ? "រូបភាពពង្រីក" : "Enlarged photo"} className="absolute inset-0 flex touch-pan-x touch-pan-y overflow-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#f2c479]">
                  <Photo src={shot.src} alt={shot.alt} eager className="m-auto h-auto w-[230vw] max-w-none shrink-0 sm:w-[150vw]" />
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  <motion.div
                    key={seen}
                    className="absolute inset-0 flex items-center justify-center px-3 py-4"
                    initial={reduced ? { opacity: 0 } : { opacity: 0, x: from * 44 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, x: from * -28 }}
                    transition={{ duration: reduced ? 0 : 0.38, ease: [0.25, 0.6, 0.2, 1] }}
                  >
                    <Photo src={shot.src} alt={shot.alt} eager className="max-h-full min-h-24 max-w-full min-w-24 object-contain" />
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
            <div className="flex min-h-16 items-center justify-center gap-5 px-4 pt-1 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {n > 1 && <button type="button" onClick={() => go(-1)} aria-disabled={seen === 0} aria-label={km ? "រូបមុន" : "Previous photo"} className="sp-key"><ChevronIcon dir="left" size={22} /></button>}
              <p aria-live="polite" className={cn("lang-both min-w-20 text-center text-[20px] leading-[1.6] lining-nums tabular-nums", !km && serif.className)}>{num(seen + 1)} / {num(n)}</p>
              {n > 1 && <button type="button" onClick={() => go(1)} aria-disabled={seen === n - 1} aria-label={km ? "រូបបន្ទាប់" : "Next photo"} className="sp-key"><ChevronIcon dir="right" size={22} /></button>}
            </div>
          </div>
        )}
      </dialog>
    </Photographs.Provider>
  );
}

/** From the closing back to the beginning of the handscroll. */
export function BackToPhotos({ className }: { className?: string }) {
  const { shots } = usePhotographs();
  if (shots.length === 0) return null;
  return (
    <a href="#sp-gallery" className={className}>
      <HandscrollIcon size={23} />
      <span lang="km" className="leading-[1.75]">ត្រឡប់ទៅរូបភាព</span>
      <span lang="en">Back to the photographs</span>
    </a>
  );
}
