"use client";

import { useContext, useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { usePavilionReducedMotion as useReducedMotion } from "./usePavilionMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { cn } from "@/lib/cn";
import { BLOSSOM, Petal } from "./art";

/**
 * Slow motion for scroll effects: the effect follows the scroll through a soft
 * spring, so it keeps easing on for a moment after the page stops, like footage
 * slowed down. Also on phones, where the page itself scrolls natively.
 */
export function useSlowMotion(progress: MotionValue<number>) {
  return useSpring(progress, { stiffness: 55, damping: 20, mass: 0.7, restDelta: 0.0005 });
}

/**
 * Blush Pavilion's scroll motion. Everything here follows the scroll (which
 * Lenis smooths), so it moves with the guest's hand, and is still for "reduce motion".
 */

/**
 * A sprig that grows in from its pillar as it scrolls into view: it slides out
 * from the page edge and swings down into place. `from` is the pillar it starts at.
 */
export function PvSprigIn({ from, children, className }: { from: "left" | "right"; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useSlowMotion(useScroll({ target: ref, offset: ["start end", "center 55%"] }).scrollYProgress);
  const dir = from === "left" ? -1 : 1;
  const x = useTransform(scrollYProgress, [0, 1], [`${dir * 38}%`, "0%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [dir * -14, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.45], [0, 1]);
  if (reduce) return <div ref={ref} className={className}>{children}</div>;
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ x, rotate, opacity, transformOrigin: from === "left" ? "0% 20%" : "100% 20%" }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * The ending's pavilion: it rises a little and settles from a slight zoom as the
 * guest reaches the bottom of the page, like walking up to it.
 */
export function PvPavilionRise({ children, className, style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useSlowMotion(useScroll({ target: ref, offset: ["start end", "end end"] }).scrollYProgress);
  const y = useTransform(scrollYProgress, [0, 1], ["9%", "0%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);
  if (reduce) return <div ref={ref} className={className} style={style}>{children}</div>;
  return (
    <div ref={ref} className={cn("overflow-clip", className)} style={style}>
      <motion.div style={{ y, scale, transformOrigin: "50% 100%" }} className="absolute inset-0 will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/** Petals (and a few whole blooms) the gust carries out through the doorway when the doors open. Fixed values, so server and browser agree. */
const GUST = Array.from({ length: 16 }, (_, i) => ({
  bloom: i % 5 === 0 ? BLOSSOM.singles[(i / 5) % 2] : null,
  tone: (i % 3) as 0 | 1 | 2,
  flip: 360 + ((i * 97) % 540),
  y: ((i * 61) % 100) - 50, // start, % of the screen height around the centre
  x: (i % 2 ? -1 : 1) * (90 + ((i * 47) % 170)),
  lift: -35 - ((i * 37) % 95),
  size: i % 5 === 0 ? 24 + ((i * 7) % 3) * 6 : 10 + ((i * 7) % 4) * 3,
  spin: 160 + ((i * 53) % 300),
  delay: 0.72 + (i % 8) * 0.065,
}));

/** Petals rise on the opening draft, then settle on both sides of the seam. */
export function PvDoorGust() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 overflow-clip">
      {GUST.map((g, i) => {
        const style = { top: `${50 + g.y * 0.6}%`, width: g.size };
        const initial = { opacity: 0, x: 0, y: 0, rotate: 0, rotateX: 0, scale: 0.4 };
        const animate = {
          opacity: [0, 1, 1, 0], x: g.x, y: [0, g.lift, g.lift + 95],
          rotate: Math.sign(g.x) * g.spin, rotateX: g.bloom ? 0 : g.flip, scale: 1,
        };
        const flight = { duration: 1.75, delay: g.delay };
        const transition = {
          ...flight, ease: "easeOut" as const,
          y: { ...flight, times: [0, 0.4, 1], ease: ["easeOut", "easeIn"] as const },
          opacity: { ...flight, times: [0, 0.12, 0.65, 1] },
        };
        return g.bloom ? (
          <motion.img key={i} src={g.bloom} alt="" draggable={false} className="absolute left-1/2 max-w-none" style={style} initial={initial} animate={animate} transition={transition} />
        ) : (
          <motion.span key={i} className="absolute left-1/2 block" style={style} initial={initial} animate={animate} transition={transition}>
            <Petal tone={g.tone} className="w-full" />
          </motion.span>
        );
      })}
    </span>
  );
}

/**
 * The cover as an opening shot. When the doors open, out-of-focus cherry clusters
 * in the foreground pull into soft focus; as the guest scrolls, the camera moves
 * in towards the pavilion (the painting slowly grows from its pavilion), the
 * foreground branches sweep out of frame faster than the painting, which gives
 * the depth of a filmed shot, and the whole picture dims under the first page.
 */
export function PvCoverShot({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const opened = useContext(DoorsOpenContext);
  const scrollYProgress = useSlowMotion(useScroll({ target: ref, offset: ["start start", "end start"] }).scrollYProgress);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.22]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const dim = useTransform(scrollYProgress, [0.2, 1], [1, 0.35]);
  const fgY = useTransform(scrollYProgress, [0, 1], ["0%", "-55%"]);
  const fgLeftX = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const fgRightX = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const fgScale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
  if (reduce) return <div ref={ref} className="relative">{children}</div>;
  // Foreground clusters: blurred like a lens focused on the painting behind them.
  const fg = (side: "left" | "right") => (
    <motion.div
      aria-hidden
      className={cn("pointer-events-none absolute z-[2] w-[46%]", side === "left" ? "-top-[6%] -left-[14%]" : "-top-[9%] -right-[16%]")}
      style={{ x: side === "left" ? fgLeftX : fgRightX, y: fgY, scale: fgScale }}
    >
      <motion.img
        src={BLOSSOM.bough[side]}
        alt=""
        draggable={false}
        className="block w-full max-w-none"
        initial={false}
        animate={opened ? { filter: "blur(2.5px)", opacity: 0.92, scale: 1, rotate: 0 } : { filter: "blur(14px)", opacity: 0, scale: 1.25, rotate: side === "left" ? -8 : 8 }}
        transition={{ duration: 1.65, ease: [0.16, 1, 0.3, 1], delay: 1.3 }}
      />
    </motion.div>
  );
  return (
    <div ref={ref} className="relative overflow-clip">
      <motion.div style={{ scale, y, opacity: dim, transformOrigin: "50% 74%" }} className="will-change-transform">
        {children}
      </motion.div>
      {fg("left")}
      {fg("right")}
    </div>
  );
}

/**
 * Sunlight slanting through the colonnade: soft warm rays that drift sideways
 * as the guest scrolls down the page, as if the light moves between the pillars.
 * Stays on screen (sticky) inside its box; fill the colonnade with it.
 */
export function PvSunlight() {
  const reduce = useReducedMotion();
  const scrollYProgress = useSlowMotion(useScroll().scrollYProgress);
  const x = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.08, 0.9, 1], [0, 1, 1, 0.6]);
  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="sticky top-0 h-[100svh] overflow-clip">
        <motion.div
          className="absolute -inset-x-1/2 -top-1/4 h-[150%]"
          style={{
            x,
            opacity,
            background:
              "repeating-linear-gradient(112deg, rgba(255,250,238,0) 0 7%, rgba(255,250,238,0.38) 11%, rgba(255,250,238,0) 16%, rgba(255,250,238,0) 24%)",
            maskImage: "radial-gradient(ellipse 70% 60% at 30% 20%, black, transparent 75%)",
          }}
        />
      </div>
    </div>
  );
}

/**
 * A focus pull: its content starts soft and a little low, and comes sharp as it
 * scrolls up to the middle of the screen, the way a camera finds its subject.
 */
export function PvFocus({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useSlowMotion(useScroll({ target: ref, offset: ["start end", "center 62%"] }).scrollYProgress);
  // It starts unseen, so a heading low on the screen never shows as a smear; it fades in as it sharpens.
  const filter = useTransform(scrollYProgress, [0.35, 1], ["blur(4px)", "blur(0px)"]);
  const y = useTransform(scrollYProgress, [0, 1], [26, 0]);
  const opacity = useTransform(scrollYProgress, [0.35, 0.8], [0, 1]);
  if (reduce) return <div ref={ref} className={className}>{children}</div>;
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ filter, y, opacity }}>{children}</motion.div>
    </div>
  );
}

/**
 * A line wiped on from the left as it rises up the screen, like a title card
 * in a film, and wiped off again when the guest scrolls back.
 */
export function PvWipe({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const p = useSlowMotion(useScroll({ target: ref, offset: ["start 92%", "start 62%"] }).scrollYProgress);
  const clipPath = useTransform(p, (v) => `inset(-20% ${(1 - v) * 100}% -20% 0)`);
  const x = useTransform(p, [0, 1], [-10, 0]);
  if (reduce) return <div ref={ref} className={className}>{children}</div>;
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ clipPath, x }}>{children}</motion.div>
    </div>
  );
}
