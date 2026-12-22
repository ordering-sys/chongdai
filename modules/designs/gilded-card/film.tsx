"use client";

import { useContext, useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { BLUSH, NIGHT } from "./night";

/**
 * Gilded Card's film grammar for the card inside: an opening shot with
 * letterbox bars, a slow camera pull-back, titles revealed by a wipe of light,
 * and headings that come forward out of depth as the guest scrolls. All of it
 * waits for the doors, and none of it moves with reduced motion.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

/** Letterbox bars over the opening shot: navy bands at the top and foot of the screen that slide away as the scene opens. */
export function GildedLetterbox() {
  const opened = useContext(DoorsOpenContext);
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <>
      {(["top-0 origin-top", "bottom-0 origin-bottom"] as const).map((pos) => (
        <motion.span
          key={pos}
          aria-hidden
          className={`pointer-events-none fixed left-1/2 z-[6] h-[11vh] w-full max-w-[480px] -translate-x-1/2 ${pos}`}
          style={{ background: NIGHT, boxShadow: "0 0 30px rgba(5,10,25,0.6)" }}
          initial={{ scaleY: 1 }}
          animate={opened ? { scaleY: 0 } : { scaleY: 1 }}
          // Held until the doors have cleared (about 3.6 s after the tap), then drawn back slowly.
          transition={{ duration: 2.6, ease: EASE, delay: 3.4 }}
        />
      ))}
    </>
  );
}

/**
 * The closing scene: as the guest reaches the end of the card, the letterbox
 * bars come back in, a little, like the last shot of a film. Tied to the scroll,
 * so scrolling back up opens the frame again.
 */
export function GildedFinale() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const close = useTransform(scrollYProgress, [0.9, 1], [0, 1]);
  if (reduce) return null;
  return (
    <>
      {/* The foot bar is taller: the floating tab bar sits over most of it. */}
      {(["top-0 origin-top h-[7vh]", "bottom-0 origin-bottom h-[calc(7vh+84px)]"] as const).map((pos) => (
        <motion.span
          key={pos}
          aria-hidden
          className={`pointer-events-none fixed left-1/2 z-[6] w-full max-w-[480px] -translate-x-1/2 ${pos}`}
          style={{ background: NIGHT, boxShadow: "0 0 30px rgba(5,10,25,0.6)", scaleY: close }}
        />
      ))}
    </>
  );
}

/**
 * The card comes into the film as its own scene: as the guest scrolls down from
 * the opening shot, it rises from below lying back like a card on a table, in
 * the shade, and stands up into the light, square to the camera, by the time
 * its top is a quarter of the way down the screen. Tied to the scroll (through a
 * spring, so it glides with the smooth scroll), so scrolling back lays it down
 * again. Still with reduced motion. The photo viewer is a modal <dialog>, in the
 * top layer, so this transform never moves it.
 */
export function GildedCamera({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.6 });
  const rotateX = useTransform(p, [0, 1], [18, 0]);
  const scale = useTransform(p, [0, 1], [0.9, 1]);
  const y = useTransform(p, [0, 1], [80, 0]);
  const shade = useTransform(p, [0, 0.85], [0.4, 0]);
  return (
    <div ref={ref}>
      <motion.div className="relative origin-[50%_0%]" style={reduce ? undefined : { rotateX, scale, y, transformPerspective: 1400 }}>
        {children}
        {/* Lying back, the card is turned away from the light above it, so it is in the shade until it stands up. */}
        {!reduce && (
          <motion.span aria-hidden className="pointer-events-none absolute inset-0 z-20" style={{ opacity: shade, background: "linear-gradient(180deg, rgba(5,8,18,0.85), rgba(5,8,18,0.35) 60%)" }} />
        )}
      </motion.div>
    </div>
  );
}

/**
 * A title revealed like a film title: a band of warm light wipes across it
 * from left to right and the words appear behind the light, out of a soft focus.
 */
export function GildedWipe({ children, className, delay = 0, lang }: { children: React.ReactNode; className?: string; delay?: number; lang?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const opened = useContext(DoorsOpenContext);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const show = opened && inView;
  return (
    <div ref={ref} lang={lang} className={`relative ${className ?? ""}`}>
      <motion.div
        initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 100% 0 0)", filter: "blur(6px)", opacity: 0.4 }}
        animate={show ? { clipPath: "inset(0 0% 0 0)", filter: "blur(0px)", opacity: 1 } : undefined}
        transition={{ duration: 2.4, ease: [0.45, 0, 0.2, 1], delay }}
      >
        {children}
      </motion.div>
      {!reduce && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-y-[-10%] w-16 -translate-x-1/2 blur-md"
          style={{ background: "linear-gradient(90deg, transparent, rgba(255,236,190,0.9), transparent)" }}
          initial={{ left: "0%", opacity: 0 }}
          animate={show ? { left: "100%", opacity: [0, 1, 1, 0] } : undefined}
          transition={{ duration: 2.4, ease: [0.45, 0, 0.2, 1], delay }}
        />
      )}
    </div>
  );
}

/**
 * Words lit line by line, like subtitles: a soft edge of light moves down the
 * text and each line comes out of the dark behind it.
 */
export function GildedReveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const opened = useContext(DoorsOpenContext);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const reduce = useReducedMotion();
  const edge = useMotionValue(reduce ? 140 : -30);
  const mask = useMotionTemplate`linear-gradient(to bottom, #000 ${edge}%, transparent calc(${edge}% + 30%))`;
  const show = opened && inView;
  useEffect(() => {
    if (!show || reduce) return;
    const run = animate(edge, 140, { duration: 3.2, ease: [0.45, 0, 0.25, 1], delay });
    return () => run.stop();
  }, [show, reduce, edge, delay]);
  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce ? undefined : { maskImage: mask, WebkitMaskImage: mask }}
      initial={{ opacity: 0 }}
      animate={show ? { opacity: 1 } : undefined}
      transition={{ duration: reduce ? 1 : 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * A film light leak: now and then a warm wash of amber and blush drifts slowly
 * across the frame and fades, as on film that has caught the light.
 */
export function GildedLightLeak() {
  const opened = useContext(DoorsOpenContext);
  const reduce = useReducedMotion();
  if (reduce || !opened) return null;
  return (
    <span aria-hidden className="pointer-events-none fixed inset-y-0 left-1/2 z-[5] w-full max-w-[480px] -translate-x-1/2 overflow-hidden mix-blend-screen">
      <motion.span
        className="absolute top-[-20%] h-[70%] w-[90%] rounded-full blur-3xl"
        style={{ background: `radial-gradient(closest-side, rgba(255,190,110,0.55), ${BLUSH}55 55%, transparent)` }}
        initial={{ x: "-90%", y: "0%", opacity: 0 }}
        animate={{ x: ["-90%", "130%"], y: ["0%", "40%"], opacity: [0, 0.4, 0.3, 0] }}
        transition={{ duration: 12, ease: "easeInOut", repeat: Infinity, repeatDelay: 16, delay: 9 }}
      />
    </span>
  );
}

/** As the guest scrolls, its contents come forward out of depth into the frame, and settle back a little as they leave. */
export function GildedDepth({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [0.9, 1, 1, 0.96]);
  const y = useTransform(scrollYProgress, [0, 0.35, 1], [40, 0, -20]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0.3, 1, 1, 0.5]);
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { scale, y, opacity }}>
      {children}
    </motion.div>
  );
}
