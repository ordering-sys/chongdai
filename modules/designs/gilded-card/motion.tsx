"use client";

import { useContext, useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { EASE } from "@/components/motion/Motion";
import { cn } from "@/lib/cn";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";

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

/** The page frame draws itself: each rule grows out from its centre, then the corner flourishes ink in. */
export function GildedFrameDraw({ color }: { color: string }) {
  const opened = useContext(DoorsOpenContext);
  const reduce = useReducedMotion();
  const state = opened ? "show" : "hidden";
  const rule = (delay: number): Variants => ({
    hidden: reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { duration: 1.1, ease: EASE, delay } },
  });
  const flourish = (delay: number): Variants => ({
    hidden: { pathLength: reduce ? 1 : 0, opacity: 0 },
    show: { pathLength: 1, opacity: 1, transition: { duration: 1.2, ease: EASE, delay } },
  });
  const corners = ["top-[7px] left-[7px]", "top-[7px] right-[7px] -scale-x-100", "bottom-[7px] left-[7px] -scale-y-100", "bottom-[7px] right-[7px] -scale-100"];
  return (
    <span aria-hidden className="pointer-events-none absolute inset-3">
      <motion.span className="absolute inset-0 border-[1.5px]" style={{ borderColor: color }} variants={rule(0.1)} initial="hidden" animate={state} />
      <motion.span className="absolute inset-[7px] border" style={{ borderColor: color }} variants={rule(0.3)} initial="hidden" animate={state} />
      {corners.map((pos, i) => (
        <svg key={pos} width="48" height="48" viewBox="0 0 56 56" fill="none" stroke={color} strokeWidth="1.2" className={cn("absolute", pos)}>
          {["M0 40C14 40 22 34 26 26S40 14 56 14", "M14 0c0 14 6 22 14 26"].map((d) => (
            <motion.path key={d} d={d} variants={flourish(0.7 + i * 0.12)} initial="hidden" animate={state} />
          ))}
          <motion.circle cx="27" cy="27" r="3" variants={flourish(1 + i * 0.12)} initial="hidden" animate={state} />
        </svg>
      ))}
    </span>
  );
}

/** The lotus crest is drawn stroke by stroke, petals first, then its baseline. */
export function GildedCrestDraw({ color }: { color: string }) {
  const [ref, state] = useShow(true);
  const reduce = useReducedMotion();
  const paths = ["M32 2C26 10 26 22 32 32 38 22 38 10 32 2Z", "M32 32C24 28 16 20 14 10c8 2 15 10 18 22Z", "M32 32c8-4 16-12 18-22-8 2-15 10-18 22Z", "M4 32h56"];
  return (
    <motion.div ref={ref} initial="hidden" animate={state}>
      <svg width="72" height="38" viewBox="0 0 64 34" fill="none" stroke={color} strokeWidth="1.3" aria-hidden>
        {paths.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            variants={{
              hidden: { pathLength: reduce ? 1 : 0, opacity: 0 },
              show: { pathLength: 1, opacity: 1, transition: { duration: 0.9, ease: EASE, delay: 0.5 + i * 0.18 } },
            }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

/** Lines grow outwards from a diamond that turns into place. */
export function GildedDividerDraw({ color, className, delay = 0 }: { color: string; className?: string; delay?: number }) {
  const [ref, state] = useShow();
  const line: Variants = {
    hidden: { scaleX: 0, opacity: 0 },
    show: { scaleX: 1, opacity: 1, transition: { duration: 0.8, ease: EASE, delay: delay + 0.25 } },
  };
  return (
    <motion.span ref={ref} aria-hidden initial="hidden" animate={state} className={cn("flex items-center justify-center gap-2.5", className)}>
      <motion.span className="h-px w-14 origin-right" style={{ background: color }} variants={line} />
      <motion.span
        className="size-[7px] border"
        style={{ borderColor: color }}
        variants={{
          hidden: { rotate: -135, scale: 0, opacity: 0 },
          show: { rotate: 45, scale: 1, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 16, delay } },
        }}
      />
      <motion.span className="h-px w-14 origin-left" style={{ background: color }} variants={line} />
    </motion.span>
  );
}

/** Names come in from wide, soft letter spacing, then a gold sheen passes across them once. */
export function GildedNames({ children, accent, className, delay = 0 }: { children: React.ReactNode; accent: string; className?: string; delay?: number }) {
  const [ref, state] = useShow(true);
  return (
    <motion.h1
      ref={ref}
      lang="en"
      initial="hidden"
      animate={state}
      variants={{
        hidden: { opacity: 0, letterSpacing: "0.3em", filter: "blur(6px)" },
        show: { opacity: 1, letterSpacing: "0.01em", filter: "blur(0px)", transition: { duration: 1.3, ease: EASE, delay } },
      }}
      className={cn("relative overflow-hidden", className)}
    >
      {children}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}55, transparent)` }}
        variants={{ hidden: { x: "0%", opacity: 0 }, show: { x: "450%", opacity: [0, 1, 0], transition: { duration: 1.4, ease: "easeInOut", delay: delay + 1.2 } } }}
      />
    </motion.h1>
  );
}

/** A soft rise for a block of text. */
export function GildedRise({ children, className, delay = 0, lang, style }: { children: React.ReactNode; className?: string; delay?: number; lang?: string; style?: React.CSSProperties }) {
  const [ref, state] = useShow();
  return (
    <motion.div
      ref={ref}
      lang={lang}
      style={style}
      initial="hidden"
      animate={state}
      variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** The cover photo is unveiled from the top like paper sliding out of an envelope, with a slow parallax as the guest scrolls. */
export function GildedPhoto({ src, accent }: { src: string; accent: string }) {
  const [ref, state] = useShow();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className="border p-1.5" style={{ borderColor: accent }}
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4 } } }}
    >
      <motion.div
        className="h-[300px] w-[240px] overflow-hidden"
        variants={{
          hidden: { clipPath: "inset(0 0 100% 0)" },
          show: { clipPath: "inset(0 0 0% 0)", transition: { duration: 1.2, ease: EASE, delay: 0.15 } },
        }}
      >
        <motion.img src={src} alt="" className="h-[112%] w-full object-cover" style={{ y }} />
      </motion.div>
    </motion.div>
  );
}

/** The date / time / venue band: its rules draw across, then the three columns flip up one after another like cards. */
export function GildedBand({ accent, children }: { accent: string; children: React.ReactNode[] }) {
  const [ref, state] = useShow();
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className="relative mt-8 grid grid-cols-3 text-center [perspective:600px]">
      {(["top-0", "bottom-0"] as const).map((pos) => (
        <motion.span
          key={pos}
          aria-hidden
          className={cn("absolute inset-x-0 h-px", pos)}
          style={{ background: accent }}
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease: EASE } } }}
        />
      ))}
      {children.map((child, i) => (
        <motion.div
          key={i}
          className={cn("flex min-w-0 origin-bottom flex-col gap-1 px-1.5 py-3.5", i === 1 && "border-x")}
          style={{ borderColor: accent }}
          variants={{
            hidden: { opacity: 0, rotateX: -80 },
            show: { opacity: 1, rotateX: 0, transition: { duration: 0.7, ease: EASE, delay: 0.5 + i * 0.18 } },
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}

/** Slides in from the left, like a page turned into view (the schedule). */
export function GildedSlide({ children, className }: { children: React.ReactNode; className?: string }) {
  const [ref, state] = useShow();
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={state}
      variants={{ hidden: { opacity: 0, x: -36 }, show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE, delay: 0.15 } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** A whole section rises in with a slight tilt, like a card being laid on the table. */
export function GildedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const [ref, state] = useShow();
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={state}
      variants={{
        hidden: { opacity: 0, y: 40, rotate: -1.5 },
        show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.9, ease: EASE } },
      }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/** Photos settle in one by one, from slightly large, like prints dropped onto the card. */
export function GildedPrints({ children, className }: { children: React.ReactNode; className?: string }) {
  const [ref, state] = useShow();
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={state}
      variants={{
        hidden: { opacity: 0, scale: 1.08, filter: "blur(4px)" },
        show: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 1, ease: EASE } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** The closing seal at the foot of the card: a gold stamp pressed down with a little bounce. */
export function GildedSeal({ accent, ink, initials }: { accent: string; ink: string; initials: string }) {
  const [ref, state] = useShow();
  return (
    <motion.div ref={ref} initial="hidden" animate={state} className="mt-12 flex flex-col items-center gap-3">
      <motion.span
        aria-hidden
        className="flex size-20 items-center justify-center rounded-full border-[3px] font-serif text-2xl italic shadow-[0_6px_16px_rgba(31,42,68,0.25)]"
        style={{ background: ink, borderColor: accent, color: accent }}
        variants={{
          hidden: { opacity: 0, scale: 1.8, rotate: -20 },
          show: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 300, damping: 14, delay: 0.1 } },
        }}
      >
        {initials}
      </motion.span>
      <motion.p
        className="font-serif text-lg italic"
        style={{ color: accent }}
        variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.5 } } }}
      >
        <span lang="km" className="block font-moul text-sm leading-[1.9] not-italic" style={{ color: ink }}>សូមអរគុណ</span>
        <span lang="en">With love &amp; gratitude</span>
      </motion.p>
    </motion.div>
  );
}
