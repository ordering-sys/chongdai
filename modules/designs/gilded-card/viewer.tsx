"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
import { GILT } from "./carving";
import { RumdulCorner } from "./flora";
import { GcCloseIcon } from "./sheet";
import { BLUSH, NIGHT, NIGHT_DEEP } from "./night";

/**
 * Gilded Card's photo viewer, shot like a film: tapping a photo (the couple in
 * the opening arch, or any print in the gallery) zooms it up out of its place
 * onto the night, set like the invitation itself: a gilded card with an ivory
 * mat, the card's double gold rule, and rumdul blooming in two corners. The
 * guest swipes or steps from photo to photo (each pushes in from the side out
 * of a soft focus, catches a glint of light, then drifts in a slow zoom), and
 * closing shrinks it back into the photo it came from.
 */

const EASE = [0.16, 1, 0.3, 1] as const;
const GOLD = "#B08D3C";
const IVORY = "#FBF7EE";

type Photo = { src: string; alt: string };
type Open = (index: number, from: HTMLElement) => void;
const OpenPhoto = createContext<Open>(() => {});
/** The gallery's prints, by index, so closing can shrink back into the one now shown. */
const Prints = createContext<Map<number, HTMLElement> | null>(null);

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Wrap a photo: a button that opens the viewer at this photo. `inset` draws the
 * focus ring inside it, for a photo clipped to its frame (the opening arch).
 */
export function GcViewerButton({ index, children, className, tabIndex, inset = false }: { index: number; children: ReactNode; className?: string; tabIndex?: number; inset?: boolean }) {
  const open = useContext(OpenPhoto);
  const prints = useContext(Prints);
  const km = useLanguage().lang === "km";
  return (
    <button
      ref={(el) => {
        if (!prints || inset || !el) return;
        prints.set(index, el);
        return () => {
          if (prints.get(index) === el) prints.delete(index);
        };
      }}
      type="button"
      aria-haspopup="dialog"
      aria-label={km ? "មើលរូបភាពធំ" : "View full photo"}
      tabIndex={tabIndex}
      className={cn(
        "block w-full cursor-zoom-in text-left focus-visible:outline-2",
        inset ? "focus-visible:-outline-offset-4 focus-visible:outline-[#F3DFA8]" : "focus-visible:outline-offset-4 focus-visible:outline-[#B08D3C]",
        className,
      )}
      onClick={(e) => open(index, e.currentTarget)}
    >
      {children}
    </button>
  );
}

/** Holds the photos and the viewer; every `GcViewerButton` inside it opens the viewer. */
export function GcViewer({ photos, children }: { photos: Photo[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [prints] = useState(() => new Map<number, HTMLElement>());
  // The photo the guest tapped, so closing on it goes back into it (the opening arch or a print).
  const opener = useRef<{ index: number; el: HTMLElement } | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const closing = useRef(false);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(1);
  // A new count each time the viewer opens, so it opens straight on the photo tapped (no slide from the last one seen).
  const [session, setSession] = useState(0);
  const reduce = useReducedMotion();
  const km = useLanguage().lang === "km";
  const count = photos.length;
  const photo = photos[index];

  // The point the zoom grows from (or shrinks back into): the middle of that photo where it sits on the page, in
  // the stage's own coordinates (the stage is centred, 480 px at most); the middle of the screen if it is off screen.
  const originOf = (i: number, el: HTMLElement) => {
    const from = opener.current?.index === i ? opener.current.el : prints.get(i);
    const rect = from?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.bottom < 0 || rect.top > innerHeight) return "50% 50%";
    return `${rect.left + rect.width / 2 - el.offsetLeft}px ${rect.top + rect.height / 2 - el.offsetTop}px`;
  };

  const open: Open = (i, from) => {
    opener.current = { index: i, el: from };
    setIndex(i);
    setStep(1);
    setSession((s) => s + 1);
    closing.current = false;
    dialog.current?.showModal();
    // showModal() would focus the first button, "Previous photo". Start on "Next" (or "Close" with one photo), so
    // Enter or Space at once steps on rather than jumping round to the last photo.
    (count > 1 ? nextButton : closeButton).current?.focus({ preventScroll: true });
    const el = stage.current;
    if (!el) return;
    el.style.transformOrigin = originOf(i, el);
    if (reduce) animate(el, { opacity: [0, 1] }, { duration: 0.3 });
    else animate(el, { opacity: [0, 1], scale: [0.25, 1], filter: ["blur(8px)", "blur(0px)"] }, { duration: 1.1, ease: EASE });
  };

  const close = () => {
    const el = stage.current;
    if (!el || closing.current) return;
    closing.current = true;
    el.style.transformOrigin = originOf(index, el);
    const out = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.25, filter: "blur(6px)" };
    animate(el, out, { duration: reduce ? 0.2 : 0.7, ease: [0.4, 0, 0.2, 1] }).then(() => dialog.current?.close());
  };

  const move = (by: number) => {
    setStep(by);
    setIndex((i) => (i + by + count) % count);
  };

  return (
    <OpenPhoto.Provider value={open}>
      <Prints.Provider value={prints}>{children}</Prints.Provider>
      {photo && (
        <dialog
          ref={dialog}
          aria-label={km ? "រូបភាព" : "Photo"}
          data-lenis-prevent
          className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-[#121A2E]/90 backdrop:animate-fade-in"
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget || e.target === stage.current) close();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" && count > 1) move(1);
            if (e.key === "ArrowLeft" && count > 1) move(-1);
          }}
          onTouchStart={({ touches }) => {
            touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
          }}
          onTouchEnd={({ changedTouches }) => {
            const start = touch.current;
            touch.current = null;
            if (!start || count < 2) return;
            const dx = changedTouches[0].clientX - start.x;
            if (Math.abs(dx) > Math.max(44, Math.abs(changedTouches[0].clientY - start.y))) move(dx < 0 ? 1 : -1);
          }}
        >
          {/* On a short screen (a phone turned sideways, or the page zoomed in) the arrows move beside the photo and
              the counter under it, so the photo can take the screen's height (night.css, `.gc-view-*`). */}
          <div
            ref={stage}
            className="gc-view-stage relative mx-auto flex h-full max-w-[480px] flex-col items-center overflow-hidden px-5 pt-[76px] pb-[max(1.75rem,env(safe-area-inset-bottom))]"
            style={{ background: `radial-gradient(ellipse 80% 40% at 50% 0%, rgba(246,223,164,0.16), transparent 70%), radial-gradient(ellipse 90% 30% at 50% 100%, ${BLUSH}30, transparent 70%), linear-gradient(180deg, ${NIGHT_DEEP}, ${NIGHT})` }}
          >
            <span aria-hidden className="gc-stars pointer-events-none absolute inset-0" />
            {/* A pool of warm light behind the photo, with slow rays turning in it, as behind the couple in the opening. */}
            <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[6%] h-[72%]">
              <span className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 48%, rgba(246,223,164,0.2), transparent 70%)" }} />
              <span
                className="gc-rays absolute top-[48%] left-1/2 size-[150%] -translate-x-1/2 -translate-y-1/2 opacity-30 [mask-image:radial-gradient(circle,black_10%,transparent_55%)]"
                style={{ background: "repeating-conic-gradient(from 0deg, rgba(246,223,164,0.35) 0deg 4deg, transparent 4deg 18deg)" }}
              />
            </span>

            {/* The photo, set like the invitation: a gilded edge round an ivory mat, the card's double gold rule, and
                rumdul in the top-left and bottom-right corners. Each new photo pushes in from the side it comes from. */}
            <div className="relative grid min-h-0 w-full flex-1 place-items-center">
              <AnimatePresence key={session} initial={false} mode="popLayout" custom={step}>
                <motion.figure
                  key={photo.src}
                  custom={step}
                  className="relative p-[3px] [grid-area:1/1]"
                  style={{ background: GILT, boxShadow: `0 0 0 1px rgba(0,0,0,0.35), 0 24px 60px rgba(5,10,25,0.6), 0 0 60px ${BLUSH}30` }}
                  variants={{
                    enter: (s: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: s * 60, filter: "blur(6px)" }),
                    center: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: EASE } },
                    exit: (s: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: s * -60, filter: "blur(6px)", transition: { duration: 0.6, ease: EASE } }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <div className="relative p-3" style={{ background: `radial-gradient(120% 70% at 50% 0%, #FFFDF7, ${IVORY} 55%, #F2E6CC)` }}>
                    <span aria-hidden className="pointer-events-none absolute inset-[5px] border" style={{ borderColor: `${GOLD}b3` }} />
                    <span aria-hidden className="pointer-events-none absolute inset-[8px] border" style={{ borderColor: `${GOLD}66` }} />
                    <div className="relative overflow-hidden" style={{ boxShadow: `0 0 0 1px ${GOLD}80` }}>
                      <motion.img
                        src={photo.src}
                        alt={photo.alt}
                        draggable={false}
                        className="gc-view-photo block max-h-[calc(100dvh-260px)] w-auto max-w-[calc(100vw-5.5rem)] object-contain sm:max-w-[392px]"
                        initial={false}
                        animate={reduce ? undefined : { scale: [1, 1.06] }}
                        transition={{ duration: 14, ease: "linear" }}
                      />
                      {/* A glint of light crossing the photo as it lands. */}
                      <span aria-hidden className="gc-view-glint pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12" />
                    </div>
                    <RumdulCorner size={80} className="gc-view-corner -top-3 -left-3" />
                    <RumdulCorner size={80} className="gc-view-corner -right-3 -bottom-3 rotate-180" />
                  </div>
                </motion.figure>
              </AnimatePresence>
            </div>

            {count > 1 && (
              <div className="gc-view-nav relative mt-6 flex shrink-0 items-center gap-5 text-[#E9CF8E]">
                <button type="button" aria-label={km ? "រូបមុន" : "Previous photo"} onClick={() => move(-1)} className={`${NAV} gc-view-prev`}>
                  <Chevron flip />
                </button>
                <output className="gc-view-count flex min-w-24 items-center justify-center gap-2.5">
                  <Diamond />
                  <span lang="km" className="text-[15px] leading-[1.8] tabular-nums">{toKhmerNumerals(pad(index + 1))} / {toKhmerNumerals(pad(count))}</span>
                  <span lang="en" className="font-serif text-[17px] tabular-nums italic">{pad(index + 1)} / {pad(count)}</span>
                  <Diamond />
                </output>
                <button ref={nextButton} type="button" aria-label={km ? "រូបបន្ទាប់" : "Next photo"} onClick={() => move(1)} className={`${NAV} gc-view-next`}>
                  <Chevron />
                </button>
              </div>
            )}

            <button ref={closeButton} type="button" aria-label={km ? "បិទ" : "Close"} onClick={close} className={`${NAV} gc-view-close absolute top-4 right-4 text-[#E9CF8E]`}>
              <GcCloseIcon />
            </button>
          </div>
        </dialog>
      )}
    </OpenPhoto.Provider>
  );
}

const NAV =
  "flex size-11 cursor-pointer items-center justify-center bg-[#1F2A44]/70 shadow-[inset_0_0_0_1px_#B08D3C,inset_0_0_0_3px_#1F2A44,inset_0_0_0_4px_#B08D3C80] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D3C]";

/** The card's small blush diamond, edged in gold. */
function Diamond() {
  return <span aria-hidden className="size-[5px] shrink-0 rotate-45" style={{ background: BLUSH, boxShadow: `0 0 0 1px ${GOLD}` }} />;
}

/** A fine gold chevron with a small diamond at its point, in the card's line weight. */
function Chevron({ flip = false }: { flip?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={flip ? "-scale-x-100" : undefined}>
      <path d="M9 5.5l6.5 6.5L9 18.5" />
      <path d="M17.6 12l-1.1 1.1-1.1-1.1 1.1-1.1Z" fill="currentColor" stroke="none" />
    </svg>
  );
}
