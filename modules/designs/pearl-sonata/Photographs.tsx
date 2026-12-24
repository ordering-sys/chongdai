"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import { createContext, useCallback, useContext, useEffect, useEffectEvent, useMemo, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { serif } from "./fonts";
import { ChevronIcon, CloseIcon, LocketIcon, MissingIcon, ZoomIcon } from "./icons";
import { pairIn, turnPair, type Pair, type Side } from "./pair";

export type Shot = { id: string; src: string; alt: string };

type Collection = {
  shots: Shot[];
  /** The photographs in the locket, by their place in the list; null is an engraved plate. */
  pair: Pair;
  /** Puts a photograph on one side. The one already on the other side changes places. */
  choose: (side: Side, index: number) => void;
  swap: () => void;
  /** The next (1) or the previous (-1) two in the host's own order. */
  turn: (step: 1 | -1) => void;
  /** What just changed, in words, for screen readers. */
  said: { km: string; en: string };
  /** Shows one whole, on the full screen. It never changes the pair. */
  enlarge: (index: number) => void;
};
const Photographs = createContext<Collection>({ shots: [], pair: [null, null], choose: () => {}, swap: () => {}, turn: () => {}, said: { km: "", en: "" }, enlarge: () => {} });
export const usePhotographs = () => useContext(Photographs);

/** Both halves in words, for screen readers. */
function inWords(p: Pair) {
  const km = (i: number | null) => (i === null ? "ក្បាច់ផ្កា" : `រូបទី${toKhmerNumerals(i + 1)}`), en = (i: number | null) => (i === null ? "the engraved flower" : `photo ${i + 1}`);
  return [`ខាងឆ្វេង៖ ${km(p[0])}។ ខាងស្ដាំ៖ ${km(p[1])}។`, `Left: ${en(p[0])}. Right: ${en(p[1])}.`] as const;
}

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
export function PhotoButton({ index, children, className }: { index: number; children: ReactNode; className?: string }) {
  const { enlarge } = usePhotographs();
  const { km, num } = useNumerals();
  return (
    <button type="button" aria-haspopup="dialog" aria-label={km ? `មើលរូបភាពទី${num(index + 1)} ពេញអេក្រង់` : `View photo ${index + 1} full screen`} onClick={() => enlarge(index)} className={cn("ps-open-photo block cursor-zoom-in", className)}>
      {children}
    </button>
  );
}

/** A host photo. If its link is broken (expired or deleted), its place keeps a pale ground and a small mark. */
export function Photo({ src, alt, className, eager }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState<string | null>(null);
  const el = useRef<HTMLImageElement>(null);
  // The browser may have failed to get the photo before React takes over the page, and then never says so again. Asked once per photo.
  const ask = useEffectEvent(() => { if (el.current?.complete && el.current.currentSrc && !el.current.naturalWidth) setFailed(src); });
  useEffect(() => ask(), [src]);
  if (failed === src) return <span role={alt ? "img" : undefined} aria-label={alt || undefined} className={cn("ps-missing", className)}><MissingIcon size={30} /></span>;
  return <img ref={el} src={src} alt={alt} draggable={false} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(src)} className={className} />;
}

/**
 * Holds the photographs, the two the guest has put in the locket, and the full-screen viewer.
 *
 * The pair is this visit's own: it lives here, above every section, so it is the same in the
 * gallery and in the closing whatever the guest does in between, and it is never saved, sent
 * or allowed to touch the host's order. It is kept by the photos' ids, because the host can
 * add and take away photos in the editor while its preview is open.
 *
 * In the viewer each photo is whole, or enlarged and moved about with a finger. Swipe, arrow
 * keys or the buttons go to the next one; Escape or the close button leaves, and focus
 * returns to what opened it (a native modal dialog does both).
 */
export function PhotographsProvider({ shots, children }: { shots: Shot[]; children: ReactNode }) {
  const [picked, setPicked] = useState<[string | null, string | null] | null>(null);
  const [said, setSaid] = useState({ km: "", en: "" });
  const pair = useMemo(() => pairIn(shots.map((s) => s.id), picked), [shots, picked]);

  const keep = useCallback((next: Pair, km: string, en: string) => {
    setPicked([next[0] === null ? null : shots[next[0]].id, next[1] === null ? null : shots[next[1]].id]);
    setSaid({ km, en });
  }, [shots]);
  const choose = useCallback((side: Side, index: number) => {
    if (!shots[index] || pair[side] === index) return;
    const next: Pair = [...pair], other = side ? 0 : 1;
    // Never the same photograph twice: the two change places.
    if (pair[other] === index) next[other] = pair[side];
    next[side] = index;
    if (pair[other] === index) return keep(next, `បានប្ដូរកន្លែងគ្នា។ ${inWords(next)[0]}`, `They changed places. ${inWords(next)[1]}`);
    keep(next, `${side ? "ខាងស្ដាំ" : "ខាងឆ្វេង"} ឥឡូវជារូបទី${toKhmerNumerals(index + 1)}។`, `The ${side ? "right" : "left"} side is now photo ${index + 1}.`);
  }, [keep, pair, shots]);
  const swap = useCallback(() => { const next: Pair = [pair[1], pair[0]]; keep(next, ...inWords(next)); }, [keep, pair]);
  const turn = useCallback((step: 1 | -1) => { const next = turnPair(pair, step, shots.length); keep(next, ...inWords(next)); }, [keep, pair, shots.length]);

  const dialog = useRef<HTMLDialogElement>(null);
  const [seen, setSeen] = useState(0);
  const [from, setFrom] = useState(1);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const reduced = useReducedMotion();
  const { km, num } = useNumerals();
  const touch = useRef<[number, number] | null>(null);
  const n = shots.length;

  const enlarge = useCallback((i: number) => {
    if (!dialog.current || dialog.current.open || !shots[i]) return;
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

  const value = useMemo(() => ({ shots, pair, choose, swap, turn, said, enlarge }), [shots, pair, choose, swap, turn, said, enlarge]);
  const shot = shots[seen];

  return (
    <Photographs.Provider value={value}>
      {children}
      <dialog
        ref={dialog}
        aria-label={km ? "រូបភាព" : "Photographs"}
        onClose={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          else if (e.key === "ArrowLeft") go(-1);
        }}
        {...swipe}
        className="ps-viewer m-0 h-dvh max-h-none w-full max-w-none touch-pinch-zoom overflow-hidden bg-[#302432] p-0 text-[#FCFAF6] backdrop:bg-[#302432]/90"
      >
        {open && shot && (
          <div className="relative flex size-full flex-col">
            <div className="flex justify-end gap-2.5 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2.5">
              <button type="button" onClick={() => setZoomed((z) => !z)} aria-pressed={zoomed} aria-label={km ? "ពង្រីករូបភាព" : "Enlarge the photo"} className="ps-key ps-key-dark"><ZoomIcon size={22} out={zoomed} /></button>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={km ? "បិទ" : "Close"} className="ps-key ps-key-dark"><CloseIcon size={22} /></button>
            </div>
            <div className="relative min-h-0 flex-1">
              {zoomed ? (
                <div ref={centre} tabIndex={0} role="group" aria-label={km ? "រូបភាពពង្រីក" : "Enlarged photo"} className="absolute inset-0 flex touch-pan-x touch-pan-y overflow-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#EBD3D3]">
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
                    transition={{ duration: reduced ? 0.12 : 0.38, ease: [0.25, 0.6, 0.2, 1] }}
                  >
                    <Photo src={shot.src} alt={shot.alt} eager className="max-h-full min-h-24 max-w-full min-w-24 object-contain" />
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
            <div className="flex min-h-16 items-center justify-center gap-5 px-4 pt-1 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {n > 1 && <button type="button" onClick={() => go(-1)} aria-disabled={seen === 0} aria-label={km ? "រូបមុន" : "Previous photo"} className="ps-key ps-key-dark"><ChevronIcon dir="left" size={22} /></button>}
              <p aria-live="polite" className={cn("lang-both min-w-20 text-center text-[20px] tabular-nums", !km && serif.className)}>{num(seen + 1)} / {num(n)}</p>
              {n > 1 && <button type="button" onClick={() => go(1)} aria-disabled={seen === n - 1} aria-label={km ? "រូបបន្ទាប់" : "Next photo"} className="ps-key ps-key-dark"><ChevronIcon dir="right" size={22} /></button>}
            </div>
          </div>
        )}
      </dialog>
    </Photographs.Provider>
  );
}

/** From the closing back to the locket. */
export function BackToLocket({ className }: { className?: string }) {
  const { shots } = usePhotographs();
  if (shots.length === 0) return null;
  return (
    <a href="#ps-photos" className={className}>
      <LocketIcon size={23} />
      <span lang="km" className="leading-[1.75]">ត្រឡប់ទៅរូបភាព</span>
      <span lang="en">Back to the photographs</span>
    </a>
  );
}

