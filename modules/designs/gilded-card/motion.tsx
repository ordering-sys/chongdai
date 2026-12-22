"use client";

import { useContext, useRef } from "react";
import { motion, useInView, useScroll, useTransform, type Variants } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
/** A long, soft film ease: quick to leave, very slow to settle, like a camera easing into place. */
const EASE = [0.16, 1, 0.3, 1] as const;
import { cn } from "@/lib/cn";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { KbachRosette } from "./kbach";
import { RumdulCorner, RumdulSprig } from "./flora";
import { GildedWipe } from "./film";
import { BLUSH } from "./night";
import "./night.css";

/**
 * Gilded Card's own motion, so it doesn't feel like the other templates: a
 * gold leaf theme where things are drawn, unfolded and pressed rather than
 * just faded in. Every part waits for the doors to open, plays once, and
 * keeps to opacity only when the guest asks for reduced motion.
 */

/** "show" once the doors are open and the element has scrolled into view. */
function useShow(onMount = false) {
  const ref = useRef<HTMLDivElement>(null);
  const opened = useContext(DoorsOpenContext);
  const inView = useInView(ref, { once: true, margin: "0px 0px -70px 0px" });
  return [ref, opened && (onMount || inView) ? "show" : "hidden"] as const;
}

/**
 * "show" once the doors are open and the element is well on screen (its top past
 * `depth` of the way up from the foot of the screen). The card now starts under
 * the opening shot, so its own opening waits until the guest scrolls to it.
 */
function useSeen<T extends Element>(depth = "30%") {
  const ref = useRef<T>(null);
  const opened = useContext(DoorsOpenContext);
  const inView = useInView(ref, { once: true, margin: `0px 0px -${depth} 0px` as `${number}px ${number}px ${number}px ${number}px` });
  return [ref, opened && inView ? "show" : "hidden"] as const;
}

/**
 * The card's frame, in the opening's hand: as the card comes on screen a fine
 * gold double rule grows out from its centre and a rumdul spray grows out of the
 * top-left corner, like the wreath round the opening photo; the bottom-right
 * spray grows when the guest reaches the foot of the card. Then they breathe
 * gently. Two, not four, so the ivory stays calm.
 */
export function GildedFrameDraw({ color }: { color: string }) {
  const reduce = useReducedMotion();
  const [ref, state] = useSeen<HTMLSpanElement>("25%");
  const [footRef, foot] = useSeen<HTMLSpanElement>("10%");
  const rule = (delay: number): Variants => ({
    hidden: reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 },
    show: { opacity: 1, scale: 1, transition: { duration: 1.8, ease: EASE, delay } },
  });
  // Each spray grows out of its own corner (the art is drawn for the top-left; the bottom-right one is turned, so its 0 0 is the corner too).
  const spray = (delay: number): Variants => ({
    hidden: reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(0% at 0% 0%)", filter: "blur(4px)" },
    show: { opacity: 1, clipPath: "circle(145% at 0% 0%)", filter: "blur(0px)", transition: { duration: 2.6, ease: EASE, delay } },
  });
  const box = "absolute h-[135px] w-[128px]";
  return (
    <span ref={ref} aria-hidden className="pointer-events-none absolute inset-3">
      <motion.span className="absolute inset-0 border" style={{ borderColor: `${color}b3` }} variants={rule(0.1)} initial="hidden" animate={state} />
      <motion.span className="absolute inset-1.5 border" style={{ borderColor: `${color}66` }} variants={rule(0.3)} initial="hidden" animate={state} />
      <motion.span className={cn(box, "-top-2.5 -left-2.5")} variants={spray(0.6)} initial="hidden" animate={state}>
        <span className="gc-breathe absolute inset-0" style={{ transformOrigin: "0 0" }}><RumdulCorner size={128} className="top-0 left-0" /></span>
      </motion.span>
      <motion.span ref={footRef} className={cn(box, "-right-2.5 -bottom-2.5 rotate-180")} variants={spray(0.2)} initial="hidden" animate={foot}>
        <span className="gc-breathe absolute inset-0" style={{ transformOrigin: "0 0", animationDelay: "-3s" }}><RumdulCorner size={128} className="top-0 left-0" /></span>
      </motion.span>
    </span>
  );
}

/**
 * As the card comes on screen: warm candlelight blooms over its top and slowly
 * fades, like a scene opening from a bright exposure. A soft vignette stays
 * at the edges so the card reads as one lit frame.
 */
export function GildedLight({ color }: { color: string }) {
  const reduce = useReducedMotion();
  const [ref, state] = useSeen<HTMLSpanElement>("35%");
  return (
    <>
      {!reduce && (
        <motion.span
          ref={ref}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-dvh"
          style={{ background: "radial-gradient(ellipse at 50% 30%, rgba(255,246,222,0.95), rgba(251,247,238,0.6) 45%, transparent 75%)" }}
          initial={{ opacity: 0 }}
          animate={state === "show" ? { opacity: [0, 0.85, 0] } : { opacity: 0 }}
          transition={{ duration: 3.2, ease: [0.4, 0, 0.2, 1], times: [0, 0.2, 1] }}
        />
      )}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(ellipse at 50% 20%, transparent 55%, ${color}1f 100%)` }}
      />
    </>
  );
}

/**
 * Header parallax as the guest scrolls away: the crest and names drift up
 * slower than the page and soften, like a camera pulling back from a title card.
 */
export function GildedParallax({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y, scale, opacity }}>
      {children}
    </motion.div>
  );
}

/**
 * Once the frame has drawn in, a gleam of light crosses the whole card every so
 * often, slow and faint, like light moving over gold leaf in a film. None with
 * reduced motion.
 */
export function GildedSheen() {
  const opened = useContext(DoorsOpenContext);
  const reduce = useReducedMotion();
  if (reduce || !opened) return null;
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 z-[1] overflow-hidden mix-blend-soft-light">
      <motion.span
        className="absolute -inset-y-1/4 -left-full w-full -skew-x-12"
        style={{ background: "linear-gradient(90deg, transparent, rgba(255,240,200,0.5) 50%, transparent)" }}
        initial={{ x: "0%" }}
        animate={{ x: ["0%", "320%"] }}
        transition={{ duration: 5.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 9, delay: 6 }}
      />
    </span>
  );
}

/** [left %, size px, seconds to fall, delay] — fixed so server and client agree. */
const MOTES = [
  [10, 5, 26, 0], [27, 3, 32, 7], [46, 4, 29, 3], [63, 3, 34, 11], [79, 5, 28, 5], [91, 3, 31, 14],
] as const;

/**
 * A few soft points of warm light sinking slowly through the night and over the
 * card, out of focus like lights at the edge of a film shot: gold with a faint
 * blush halo. Sparse and quiet on purpose. Only after the doors open; none with
 * reduced motion. Above the card, under the bar and controls.
 */
export function GildedPetals({ blush }: { blush: string }) {
  const opened = useContext(DoorsOpenContext);
  const reduce = useReducedMotion();
  if (reduce || !opened) return null;
  return (
    <span aria-hidden className="pointer-events-none fixed inset-y-0 left-1/2 z-[5] w-full max-w-[480px] -translate-x-1/2 overflow-hidden">
      {MOTES.map(([left, size, duration, delay]) => (
        <motion.span
          key={`${left}-${delay}`}
          className="absolute -top-4 rounded-full"
          style={{ left: `${left}%`, width: size, height: size, background: "#F6E3B0", boxShadow: `0 0 ${size * 3}px ${size}px ${blush}55`, filter: "blur(0.5px)" }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: "105dvh", x: [0, 12, -8, 6], opacity: [0, 0.7, 0.7, 0] }}
          transition={{ duration, delay: 2 + delay, ease: "linear", repeat: Infinity }}
        />
      ))}
    </span>
  );
}

/** Fixed positions, so server and client draw the same specks. [left %, top %, size px, seconds, delay] */
const DUST = [
  [8, 12, 3, 11, 0], [22, 64, 2, 14, 3], [35, 30, 4, 12, 6], [47, 82, 2, 16, 1], [58, 18, 3, 13, 8],
  [70, 50, 2, 15, 4], [83, 26, 4, 11, 2], [91, 72, 3, 14, 7], [15, 90, 2, 12, 5], [64, 94, 3, 13, 9],
  [40, 8, 2, 15, 10], [77, 6, 3, 12, 11],
] as const;

/**
 * Gold leaf dust drifting up through the card, slow and sparse, like light
 * caught in a film shot. Only after the doors open; none with reduced motion.
 */
export function GildedDust({ color }: { color: string }) {
  const opened = useContext(DoorsOpenContext);
  const reduce = useReducedMotion();
  if (reduce || !opened) return null;
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {DUST.map(([left, top, size, duration, delay]) => (
        <motion.span
          key={`${left}-${top}`}
          className="absolute rounded-full"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, background: color, boxShadow: `0 0 ${size * 3}px ${color}` }}
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: [0, 0.8, 0], y: -140, x: [0, 10, -6] }}
          transition={{ duration, delay, ease: "easeInOut", repeat: Infinity }}
        />
      ))}
    </span>
  );
}

/**
 * The rumdul sprig over the title, the opening's flower: it opens out from its
 * middle and comes into focus, then breathes gently.
 */
export function GildedCrestDraw() {
  const [ref, state] = useShow();
  const reduce = useReducedMotion();
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className="relative">
      <motion.div
        variants={{
          hidden: reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 50% 0 50%)", filter: "blur(6px)" },
          show: { opacity: 1, clipPath: "inset(0 0% 0 0%)", filter: "blur(0px)", transition: { duration: 2.2, ease: EASE, delay: 0.5 } },
        }}
      >
        <span className="gc-breathe block"><RumdulSprig width={150} /></span>
      </motion.div>
    </motion.div>
  );
}

/** Lines grow outwards from a diamond that turns into place. */
export function GildedDividerDraw({ color, className, delay = 0 }: { color: string; className?: string; delay?: number }) {
  const [ref, state] = useShow();
  const line: Variants = {
    hidden: { scaleX: 0, opacity: 0 },
    show: { scaleX: 1, opacity: 1, transition: { duration: 1.2, ease: EASE, delay: delay + 0.38 } },
  };
  return (
    <motion.span ref={ref} aria-hidden initial="hidden" animate={state} className={cn("flex items-center justify-center gap-2.5", className)}>
      <motion.span className="h-px w-14 origin-right" style={{ background: color }} variants={line} />
      <motion.span
        className="size-[7px] border"
        style={{ borderColor: color, background: BLUSH }}
        variants={{
          hidden: { rotate: -135, scale: 0, opacity: 0 },
          show: { rotate: 45, scale: 1, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 16, delay } },
        }}
      />
      <motion.span className="h-px w-14 origin-left" style={{ background: color }} variants={line} />
    </motion.span>
  );
}

/** A soft rise for a block of text. */
export function GildedRise({ children, className, delay = 0, lang, style }: { children: React.ReactNode; className?: string; delay?: number; lang?: string; style?: React.CSSProperties }) {
  const [ref, state] = useShow();
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      lang={lang}
      style={style}
      initial="hidden"
      animate={state}
      // A rack focus: the text rises out of a soft blur into sharp focus, as a lens finds it.
      variants={{
        hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 30, filter: "blur(8px)" },
        show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.6, ease: EASE, delay } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** A ruled band of three columns (the date: month, day, year): its rules draw across, then the columns flip up one after another like cards. */
export function GildedBand({ accent, children, className = "mt-8" }: { accent: string; children: React.ReactNode[]; className?: string }) {
  const [ref, state] = useShow();
  const reduce = useReducedMotion();
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className={cn("relative grid grid-cols-3 text-center [perspective:600px]", className)}>
      {(["top-0", "bottom-0"] as const).map((pos) => (
        <motion.span
          key={pos}
          aria-hidden
          className={cn("absolute inset-x-0 h-px", pos)}
          style={{ background: accent }}
          variants={{ hidden: reduce ? { opacity: 0 } : { scaleX: 0 }, show: { opacity: 1, scaleX: 1, transition: { duration: 1.35, ease: EASE } } }}
        />
      ))}
      {/* Once it has landed, a glint of light runs along each rule now and then, the two in opposite directions. */}
      {!reduce && state === "show" &&
        (["-top-px", "-bottom-px"] as const).map((pos, i) => (
          <motion.span
            key={pos}
            aria-hidden
            className={cn("pointer-events-none absolute h-[3px] w-14 -translate-x-1/2 rounded-full blur-[1.5px]", pos)}
            style={{ background: "radial-gradient(closest-side, #fff8e0, rgba(233,207,142,0.8) 45%, transparent)" }}
            initial={{ left: i ? "100%" : "0%", opacity: 0 }}
            animate={{ left: i ? ["100%", "0%"] : ["0%", "100%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 3.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 7, delay: 3 + i * 1.6 }}
          />
        ))}
      {children.map((child, i) => (
        <motion.div
          key={i}
          className={cn("flex min-w-0 origin-bottom flex-col items-center justify-center gap-1 px-1.5 py-3.5", i === 1 && "border-x")}
          style={{ borderColor: accent }}
          variants={{
            hidden: reduce ? { opacity: 0 } : { opacity: 0, rotateX: -80 },
            show: { opacity: 1, rotateX: 0, transition: { duration: 1.05, ease: EASE, delay: 1.13 + i * 0.27 } },
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}

/**
 * The last shot: a kbach rosette blooms open at the foot of the card, the seal is
 * pressed down onto it with a ring of light, a gleam crosses the initials, and
 * "thank you" is revealed by a wipe of light like a closing title. The rosette
 * then turns, very slowly.
 */
export function GildedSeal({ accent, ink, initials }: { accent: string; ink: string; initials: string }) {
  const [ref, state] = useShow();
  const reduce = useReducedMotion();
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className="mt-16 flex flex-col items-center gap-3">
      <span className="relative flex size-[150px] items-center justify-center">
        <motion.span
          aria-hidden
          className="absolute inset-0"
          variants={{
            hidden: reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: -60, filter: "blur(4px) brightness(1.4)" },
            show: { opacity: 0.9, scale: 1, rotate: 0, filter: "blur(0px) brightness(1)", transition: { duration: 2.4, ease: EASE } },
          }}
        >
          <span className="gc-turn block">
            <KbachRosette color={accent} size={150} />
          </span>
        </motion.span>
        {/* A soft ring of light spreads from the seal as it lands. */}
        {!reduce && (
          <motion.span
            aria-hidden
            className="absolute size-20 rounded-full border-2"
            style={{ borderColor: accent }}
            variants={{ hidden: { opacity: 0, scale: 1 }, show: { opacity: [0, 0.8, 0], scale: [1, 2.4], transition: { duration: 2, ease: EASE, delay: 1.5 } } }}
          />
        )}
        <motion.span
          aria-hidden
          className="relative flex size-20 items-center justify-center overflow-hidden rounded-full border-[3px] font-serif text-2xl italic shadow-[0_6px_16px_rgba(31,42,68,0.35)]"
          style={{ background: ink, borderColor: accent, color: accent }}
          variants={{
            hidden: reduce ? { opacity: 0 } : { opacity: 0, scale: 1.8, rotate: -20 },
            show: { opacity: 1, scale: 1, rotate: 0, transition: reduce ? { duration: 1 } : { type: "spring", stiffness: 260, damping: 16, delay: 1.2 } },
          }}
        >
          {initials}
          {!reduce && (
            <motion.span
              className="absolute inset-y-0 w-1/2 -skew-x-12"
              style={{ background: "linear-gradient(90deg, transparent, rgba(255,240,200,0.55), transparent)" }}
              variants={{ hidden: { left: "-60%" }, show: { left: ["-60%", "130%"], transition: { duration: 1.6, ease: "easeInOut", delay: 2.2 } } }}
            />
          )}
        </motion.span>
      </span>
      <GildedWipe delay={2.4} lang="km">
        <span className="font-moul text-[15px] leading-[1.9]" style={{ color: ink }}>សូមអរគុណ</span>
      </GildedWipe>
      <motion.p
        lang="en"
        className="font-serif text-lg italic"
        style={{ color: accent }}
        variants={{
          hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 10, filter: "blur(6px)" },
          show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.6, ease: EASE, delay: 3 } },
        }}
      >
        With love &amp; gratitude
      </motion.p>
    </motion.div>
  );
}

const KHMER_DIGITS = "០១២៣៤៥៦៧៨៩";
const LATIN_DIGITS = "0123456789";

/** One number as a film counter: each digit is a reel of 0–9 that spins round once and lands on it, out of a motion blur. */
function Reel({ value, digits, show, delay }: { value: string; digits: string; show: boolean; delay: number }) {
  return (
    <span className="inline-flex">
      {[...value].map((ch, i) => {
        const d = digits.indexOf(ch);
        if (d < 0) return <span key={i}>{ch}</span>;
        // Two turns of the reel (20 digits); it lands on the second turn, so every digit spins a full round first.
        return (
          <span key={i} className="relative inline-block overflow-y-clip">
            <span className="invisible">{ch}</span>
            <motion.span
              className="absolute inset-x-0 top-0 flex flex-col items-center"
              initial={{ y: "0%" }}
              animate={show ? { y: `${-((d + 10) * 100) / 20}%`, filter: ["blur(0px)", "blur(2.5px)", "blur(0px)"] } : undefined}
              transition={{ duration: 1.7 + i * 0.4, ease: [0.25, 0.6, 0.2, 1], delay, filter: { duration: 1.7 + i * 0.4, delay, times: [0, 0.4, 1] } }}
            >
              {Array.from({ length: 20 }, (_, k) => <span key={k} className="block">{digits[k % 10]}</span>)}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

/**
 * The day of the month in the date block, like a film counter: as the date
 * block flips up, each digit's reel spins round and lands on the day, the
 * last digit a beat after the first. Khmer numerals for Khmer. Screen readers
 * get the plain number. Plain text with reduced motion.
 */
export function GildedDayReel({ km, en, kmClassName, enClassName }: { km: string; en: string; kmClassName: string; enClassName: string }) {
  const [ref, state] = useSeen<HTMLSpanElement>("70px");
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <>
        <span lang="km" className={kmClassName}>{km}</span>
        <span lang="en" className={enClassName}>{en}</span>
      </>
    );
  }
  const show = state === "show";
  return (
    <span ref={ref} className="flex flex-col items-center">
      <span lang="km" className={kmClassName}>
        <span className="sr-only">{km}</span>
        <span aria-hidden><Reel value={km} digits={KHMER_DIGITS} show={show} delay={1.25} /></span>
      </span>
      <span lang="en" className={enClassName}>
        <span className="sr-only">{en}</span>
        <span aria-hidden><Reel value={en} digits={LATIN_DIGITS} show={show} delay={1.25} /></span>
      </span>
    </span>
  );
}
