"use client";

import { useContext, useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { EASE } from "@/components/motion/Motion";
import { cn } from "@/lib/cn";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { SAPPHIRE, crestStyle } from "./art";

/**
 * Sapphire Night's own motion: gold lighting up in the night. Ornaments are
 * uncovered from their centre, gold catches a passing shine, crests close onto
 * the cards, a gold line runs down the schedule and fireflies drift at the end.
 * Every part waits for the doors, plays once, and only fades when the guest
 * asks for reduced motion. Only transform, opacity and clip-path animate.
 */

/** "show" once the doors are open and the element has scrolled into view. */
function useShow<T extends Element = HTMLDivElement>(onMount = false) {
  const ref = useRef<T>(null);
  const opened = useContext(DoorsOpenContext);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  return [ref, opened && (onMount || inView) ? "show" : "hidden"] as const;
}

const SLOW = { duration: 1.1, ease: EASE } as const;

/** An ornament uncovered from its centre outwards, as if the gold were being laid down. */
export function SnWipe({ children, className, delay = 0, onMount }: { children: React.ReactNode; className?: string; delay?: number; onMount?: boolean }) {
  const [ref, state] = useShow(onMount);
  const reduce = useReducedMotion();
  const v: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0% 50% 0% 50%)" },
    show: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.3, ease: EASE, delay } },
  };
  return (
    <motion.div ref={ref} className={className} variants={v} initial="hidden" animate={state}>
      {children}
    </motion.div>
  );
}

/** Gold text that catches one soft shine as it appears. */
export function SnShine({ children, className, delay = 0, onMount }: { children: React.ReactNode; className?: string; delay?: number; onMount?: boolean }) {
  const [ref, state] = useShow<HTMLSpanElement>(onMount);
  const reduce = useReducedMotion();
  return (
    <motion.span
      ref={ref}
      className={cn("inline-block bg-clip-text text-transparent", className)}
      style={{
        backgroundImage: `linear-gradient(105deg, ${SAPPHIRE.goldLight} 0%, ${SAPPHIRE.goldLight} 40%, #FFF6DA 50%, ${SAPPHIRE.goldLight} 60%, ${SAPPHIRE.goldLight} 100%)`,
        backgroundSize: "250% 100%",
      }}
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : 14, backgroundPosition: "100% 0%" },
        show: {
          opacity: 1, y: 0, backgroundPosition: reduce ? "100% 0%" : "0% 0%",
          transition: { opacity: { duration: 0.8, delay }, y: { ...SLOW, delay }, backgroundPosition: { duration: 1.6, ease: "easeInOut", delay: delay + 0.5 } },
        },
      }}
      initial="hidden"
      animate={state}
    >
      {children}
    </motion.span>
  );
}

/**
 * The couple's photo in the Angkor frame's window: it settles from a slow zoom,
 * and drifts a little slower than the page as it scrolls, for depth.
 */
export function SnCoverPhoto({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const opened = useContext(DoorsOpenContext);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-5%", "5%"]);
  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.img
        src={src}
        alt=""
        className="h-[112%] w-full -translate-y-[6%] object-cover"
        style={{ y }}
        initial={false}
        animate={opened && !reduce ? { scale: 1 } : { scale: reduce ? 1 : 1.12 }}
        transition={{ duration: 6, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

/** A section head: the flourish is uncovered, the gold rules grow out from the centre, the title rises. */
export function SnBand({ km, en, accent }: { km: string; en: string; accent: string }) {
  const [ref, state] = useShow();
  const reduce = useReducedMotion();
  const rule: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, scaleX: 0 },
    show: { opacity: 1, scaleX: 1, transition: { duration: 1.2, ease: EASE } },
  };
  const rise = (delay: number): Variants => ({
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { ...SLOW, delay } },
  });
  const line = `linear-gradient(90deg, transparent, ${accent}, transparent)`;
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={state}
      className="relative mt-14 flex flex-col items-center py-6"
      style={{ background: `radial-gradient(ellipse 70% 60% at 50% 50%, ${SAPPHIRE.band} 0%, ${SAPPHIRE.band}cc 45%, transparent 100%)` }}
    >
      <motion.span aria-hidden className="absolute inset-x-6 top-0 h-px" style={{ background: line }} variants={rule} />
      <motion.span aria-hidden className="absolute inset-x-6 bottom-0 h-px" style={{ background: line }} variants={rule} />
      <motion.img
        src={SAPPHIRE.art("flourish")} alt="" aria-hidden draggable={false}
        className="pointer-events-none w-[150px] select-none"
        variants={{
          hidden: reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0% 50% 0% 50%)" },
          show: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.2, ease: EASE, delay: 0.15 } },
        }}
      />
      <h2 className="flex flex-col items-center">
        <motion.span lang="km" className="font-moul text-[22px] leading-[1.9]" style={{ color: SAPPHIRE.goldLight }} variants={rise(0.35)}>{km}</motion.span>
        <motion.span lang="en" className="font-serif text-[15px] italic" style={{ color: accent }} variants={rise(0.5)}>{en}</motion.span>
      </h2>
    </motion.div>
  );
}

/** An ivory card between the gold crests: the crests close onto it from above and below as it opens. */
export function SnCrestCard({ children, className, cardClassName }: { children: React.ReactNode; className?: string; cardClassName?: string }) {
  const [ref, state] = useShow();
  const reduce = useReducedMotion();
  const crest = (from: number): Variants => ({
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: from },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE, delay: 0.25 } },
  });
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className={cn("relative", className)}>
      <motion.span aria-hidden className="pointer-events-none absolute left-1/2 z-10 aspect-[640/200] w-[112%] -translate-x-1/2 -top-16" style={crestStyle("top")} variants={crest(-28)} />
      <motion.div
        className={cn("relative rounded-[12px] bg-ivory shadow-[0_0_0_2px_rgba(201,162,75,0.9)]", cardClassName)}
        variants={{
          hidden: reduce ? { opacity: 0 } : { opacity: 0, scaleY: 0.94 },
          show: { opacity: 1, scaleY: 1, transition: { duration: 0.9, ease: EASE } },
        }}
      >
        {children}
      </motion.div>
      <motion.span aria-hidden className="pointer-events-none absolute left-1/2 z-10 aspect-[640/200] w-[112%] -translate-x-1/2 -bottom-16" style={crestStyle("bottom")} variants={crest(28)} />
    </motion.div>
  );
}

/**
 * One time in the schedule on a gold line: as it scrolls into view the line
 * grows down to its dot, the dot fills with gold, and the text comes in.
 */
export function SnScheduleItem({ first, last, accent, children }: { first: boolean; last: boolean; accent: string; children: React.ReactNode }) {
  const [ref, state] = useShow<HTMLLIElement>();
  const reduce = useReducedMotion();
  return (
    <motion.li ref={ref} initial="hidden" animate={state} className="relative flex gap-4 pb-7 pl-8 last:pb-0">
      {/* The line from the dot above down to this one, then on to the next. */}
      {!first && (
        <motion.span
          aria-hidden
          className="absolute top-0 left-[7px] h-[14px] w-px origin-top"
          style={{ background: accent }}
          variants={{ hidden: { scaleY: reduce ? 1 : 0 }, show: { scaleY: 1, transition: { duration: 0.35, ease: "easeIn" } } }}
        />
      )}
      {!last && (
        <motion.span
          aria-hidden
          className="absolute top-[26px] bottom-0 left-[7px] w-px origin-top"
          style={{ background: `linear-gradient(${accent}, ${accent}99)` }}
          variants={{ hidden: { scaleY: reduce ? 1 : 0 }, show: { scaleY: 1, transition: { duration: 0.9, ease: EASE, delay: 0.45 } } }}
        />
      )}
      <motion.span
        aria-hidden
        className="absolute top-[12px] left-0 size-[15px] rounded-full border-2"
        style={{ borderColor: accent }}
        variants={{
          hidden: { scale: reduce ? 1 : 0.4, backgroundColor: `${SAPPHIRE.navy}00`, boxShadow: "0 0 0 0 rgba(232,200,114,0)" },
          show: {
            scale: 1, backgroundColor: SAPPHIRE.goldLight, boxShadow: "0 0 14px 2px rgba(232,200,114,0.45)",
            transition: { duration: 0.6, ease: EASE, delay: 0.3 },
          },
        }}
      />
      <motion.div
        className="flex min-w-0 grow gap-3"
        variants={{ hidden: { opacity: 0, x: reduce ? 0 : 18 }, show: { opacity: 1, x: 0, transition: { ...SLOW, delay: 0.35 } } }}
      >
        {children}
      </motion.div>
    </motion.li>
  );
}

/** The first gallery photo in the round gold frame: the frame turns into place, the photo settles inside it. */
export function SnRoundFrame({ src, className }: { src: string; className?: string }) {
  const [ref, state] = useShow();
  const reduce = useReducedMotion();
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className={cn("relative aspect-square", className)}>
      <div className="absolute top-[14%] left-[14%] size-[72%] overflow-hidden rounded-full">
        <motion.img
          src={src} alt="" className="size-full object-cover"
          variants={{ hidden: { opacity: 0, scale: reduce ? 1 : 1.18 }, show: { opacity: 1, scale: 1, transition: { duration: 1.6, ease: EASE, delay: 0.2 } } }}
        />
      </div>
      <motion.img
        src={SAPPHIRE.art("round-frame")} alt="" aria-hidden draggable={false}
        className="pointer-events-none absolute inset-0 size-full select-none"
        variants={{
          hidden: reduce ? { opacity: 0 } : { opacity: 0, rotate: -10, scale: 0.9 },
          show: { opacity: 1, rotate: 0, scale: 1, transition: { type: "spring", stiffness: 70, damping: 16 } },
        }}
      />
    </motion.div>
  );
}

/** Fixed positions so the server and the browser draw the same fireflies. */
const FIREFLIES = Array.from({ length: 12 }, (_, i) => ({
  left: `${8 + ((i * 37) % 84)}%`,
  top: `${10 + ((i * 53) % 75)}%`,
  size: 3 + (i % 3),
  drift: 14 + (i % 4) * 6,
  duration: 4 + (i % 5) * 0.9,
  delay: (i % 6) * 0.7,
}));

/** A few gold fireflies drifting and glowing over a `relative` box; only while it is on screen. */
export function SnFireflies() {
  const ref = useRef<HTMLSpanElement>(null);
  const opened = useContext(DoorsOpenContext);
  const inView = useInView(ref, { margin: "100px 0px" });
  const reduce = useReducedMotion();
  if (reduce) return null;
  const on = opened && inView;
  return (
    <span ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {FIREFLIES.map((f, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{ left: f.left, top: f.top, width: f.size, height: f.size, background: "#FFE6A3", boxShadow: "0 0 8px 2px rgba(232,200,114,0.6)" }}
          initial={{ opacity: 0 }}
          animate={on ? { opacity: [0, 0.9, 0.2, 0.8, 0], y: [0, -f.drift, -f.drift * 1.6], x: [0, f.drift / 3, -f.drift / 4] } : { opacity: 0 }}
          transition={on ? { duration: f.duration, delay: f.delay, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
        />
      ))}
    </span>
  );
}
