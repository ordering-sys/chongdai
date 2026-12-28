"use client";

import { motion, type Variants } from "motion/react";
import { EASE_EXPO } from "@/components/motion/Motion";
import { cn } from "@/lib/cn";

const JADE = "stroke-jade/45 night:stroke-jade-light/40";
const GOLD = "stroke-gold/60 night:stroke-gold/55";

/** Each ring starts apart (`from`, in viewBox units) and slides in to link with the other. */
const slide: Variants = {
  apart: (from: number) => ({ opacity: 0, x: from }),
  linked: { opacity: 1, x: 0, transition: { duration: 1.2, delay: 0.15, ease: EASE_EXPO } },
};

/** The logo's two linked rings, drawn large behind glass so there is something to see through it. They come together once, when first seen. `withHero`: as part of the hero's entrance instead (`.hero-ring`). */
export function LinkedRings({ className, withHero = false }: { className: string; withHero?: boolean }) {
  const svg = cn("absolute left-1/2 -z-10 max-w-none -translate-x-1/2 -rotate-12 overflow-visible", className);
  if (withHero) {
    return (
      <svg viewBox="0 0 76 48" fill="none" strokeWidth="1.8" aria-hidden className={svg}>
        <circle cx="24" cy="24" r="22" className={cn("hero-ring [--in-from:-12px]", JADE)} />
        <circle cx="52" cy="24" r="22" className={cn("hero-ring [--in-from:12px]", GOLD)} />
      </svg>
    );
  }
  return (
    <motion.svg
      viewBox="0 0 76 48"
      fill="none"
      strokeWidth="1.8"
      aria-hidden
      initial="apart"
      whileInView="linked"
      viewport={{ once: true, amount: 0.35 }}
      className={svg}
    >
      <motion.circle custom={-20} variants={slide} cx="24" cy="24" r="22" className={JADE} />
      <motion.circle custom={20} variants={slide} cx="52" cy="24" r="22" className={GOLD} />
    </motion.svg>
  );
}
