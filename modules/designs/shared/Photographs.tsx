"use client";
/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useEffectEvent,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
  type TouchEvent,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";

export type Shot = { id: string; src: string; alt: string };

/** What a design gives the viewer: its own colours and icons. The classes live in the design, so that it stays recognisable. */
export type ViewerLook = {
  /** On the dialog: its ground, text and backdrop colours. */
  dialog: string;
  /** On its round or square buttons. */
  knob: string;
  /** The focus ring round an enlarged photograph. */
  ring: string;
  /** In the place of a photograph that can't be opened. */
  missing: string;
  Chevron: ComponentType<{ dir: "left" | "right"; size?: number }>;
  Close: ComponentType<{ size?: number }>;
  Zoom: ComponentType<{ size?: number; out?: boolean }>;
  Missing: ComponentType<{ size?: number }>;
};

type Album = {
  look?: ViewerLook;
  shots: Shot[];
  /** Shows one whole, on the full screen. `left`: told which one was on it when the viewer closes. */
  enlarge: (index: number, left?: (index: number) => void) => void;
};
const Photographs = createContext<Album>({ shots: [], enlarge: () => {} });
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

/** A host photo. If its link is broken (expired or deleted), its place keeps a pale ground and a small mark. */
export function Photo({
  src,
  alt,
  className,
  eager,
  sync,
  onReady,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  /** Never painted before it is decoded, so that a moving print is not empty for a moment. */ sync?: boolean;
  onReady?: (img: HTMLImageElement | null) => void;
}) {
  const [failed, setFailed] = useState<string | null>(null);
  const el = useRef<HTMLImageElement>(null),
    { look } = usePhotographs();
  const fail = () => {
    setFailed(src);
    onReady?.(null);
  };
  // The browser may have got the photo, or failed to, before React takes over the page, and then never says so again.
  const ask = useEffectEvent(() => {
    const img = el.current;
    if (!img?.complete || !img.currentSrc) return;
    if (img.naturalWidth) onReady?.(img);
    else fail();
  });
  useEffect(() => ask(), [src]);
  if (failed === src)
    return (
      <span role={alt ? "img" : undefined} aria-label={alt || undefined} className={cn(look?.missing, className)}>
        {look && <look.Missing size={30} />}
      </span>
    );
  return (
    <img
      ref={el}
      src={src}
      alt={alt}
      draggable={false}
      loading={eager ? "eager" : "lazy"}
      decoding={sync ? "sync" : "async"}
      onLoad={(e) => onReady?.(e.currentTarget)}
      onError={fail}
      className={className}
    />
  );
}

/**
 * Holds the photographs and the full-screen viewer. Each photo is whole there, or enlarged and
 * moved about with a finger. Swipe, arrow keys or the buttons go to the next one; Escape or the
 * close button leaves. The page behind is held just where it was, and focus goes back to the
 * print that opened the viewer (a native modal dialog does both).
 */
export function PhotographsProvider({
  shots,
  look,
  children,
}: {
  shots: Shot[];
  look: ViewerLook;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [seen, setSeen] = useState(0);
  const [from, setFrom] = useState(1);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const reduced = useReducedMotion();
  const { km, num } = useNumerals();
  const touch = useRef<[number, number] | null>(null),
    leaving = useRef<((index: number) => void) | undefined>(undefined);
  const n = shots.length;

  const enlarge = useCallback(
    (i: number, left?: (index: number) => void) => {
      if (!dialog.current || dialog.current.open || !shots[i]) return;
      leaving.current = left;
      setSeen(i);
      setZoomed(false);
      setOpen(true);
      dialog.current.showModal();
    },
    [shots],
  );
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
    onTouchStart: (e: TouchEvent) => {
      touch.current = e.touches.length === 1 && !zoomed ? [e.touches[0].clientX, e.touches[0].clientY] : null;
    },
    onTouchEnd: (e: TouchEvent) => {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX - touch.current[0],
        dy = e.changedTouches[0].clientY - touch.current[1];
      touch.current = null;
      // A pinch leaves the page enlarged: sideways then means looking around.
      if ((window.visualViewport?.scale ?? 1) > 1.05) return;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.6) go(dx < 0 ? 1 : -1);
    },
    onTouchCancel: () => {
      touch.current = null;
    },
  };
  const centre = useCallback((box: HTMLDivElement | null) => {
    box?.scrollTo((box.scrollWidth - box.clientWidth) / 2, (box.scrollHeight - box.clientHeight) / 2);
  }, []);

  const value = useMemo(() => ({ shots, enlarge, look }), [shots, enlarge, look]);
  const shot = shots[seen];

  return (
    <Photographs.Provider value={value}>
      {children}
      <dialog
        ref={dialog}
        aria-label={km ? "រូបភាព" : "Photographs"}
        onClose={() => {
          setOpen(false);
          leaving.current?.(seen);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          else if (e.key === "ArrowLeft") go(-1);
        }}
        {...swipe}
        className={cn("m-0 h-dvh max-h-none w-full max-w-none touch-pinch-zoom overflow-hidden p-0", look.dialog)}
      >
        {open && shot && (
          <div className="relative flex size-full flex-col">
            <div className="flex justify-end gap-2.5 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2.5">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-pressed={zoomed}
                aria-label={km ? "ពង្រីករូបភាព" : "Enlarge the photo"}
                className={look.knob}
              >
                <look.Zoom size={22} out={zoomed} />
              </button>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                aria-label={km ? "បិទ" : "Close"}
                className={look.knob}
              >
                <look.Close size={22} />
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              {zoomed ? (
                <div
                  ref={centre}
                  tabIndex={0}
                  role="group"
                  aria-label={km ? "រូបភាពពង្រីក" : "Enlarged photo"}
                  className={cn(
                    "absolute inset-0 flex touch-pan-x touch-pan-y overflow-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2",
                    look.ring,
                  )}
                >
                  <Photo
                    src={shot.src}
                    alt={shot.alt}
                    eager
                    className="m-auto h-auto w-[230vw] max-w-none shrink-0 sm:w-[150vw]"
                  />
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
                    <Photo
                      src={shot.src}
                      alt={shot.alt}
                      eager
                      className="max-h-full min-h-24 max-w-full min-w-24 object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
            <div className="flex min-h-16 items-center justify-center gap-5 px-4 pt-1 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {n > 1 && (
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-disabled={seen === 0}
                  aria-label={km ? "រូបមុន" : "Previous photo"}
                  className={look.knob}
                >
                  <look.Chevron dir="left" size={22} />
                </button>
              )}
              <p
                aria-live="polite"
                className={cn(
                  "lang-both min-w-20 text-center text-[20px] leading-[1.6] tabular-nums",
                  !km && "font-serif lining-nums",
                )}
              >
                {num(seen + 1)} / {num(n)}
              </p>
              {n > 1 && (
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-disabled={seen === n - 1}
                  aria-label={km ? "រូបបន្ទាប់" : "Next photo"}
                  className={look.knob}
                >
                  <look.Chevron dir="right" size={22} />
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </Photographs.Provider>
  );
}
