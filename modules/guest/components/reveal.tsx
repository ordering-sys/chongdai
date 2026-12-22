"use client";

import { createContext, useContext, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Motion";
import { cn } from "@/lib/cn";

/**
 * True once the guest taps the doors. Sections sit behind the doors until then,
 * so their entrance animations wait for it. Defaults to true outside GuestShell.
 */
export const DoorsOpenContext = createContext(true);

type Props = React.ComponentProps<typeof Reveal>;

/**
 * Fades a section in when it scrolls into view, but only after the doors open.
 * Defaults to the long, soft "rise" so it pairs with the Lenis smooth scroll.
 */
export function GuestReveal({ variant = "rise", ...props }: Props) {
  const opened = useContext(DoorsOpenContext);
  return <Reveal when={opened} variant={variant} {...props} />;
}

export function GuestStagger(props: React.ComponentProps<typeof Stagger>) {
  const opened = useContext(DoorsOpenContext);
  return <Stagger when={opened} {...props} />;
}

export function GuestStaggerItem({ variant = "rise", ...props }: React.ComponentProps<typeof StaggerItem>) {
  return <StaggerItem variant={variant} {...props} />;
}

type ParallaxProps = {
  children: React.ReactNode;
  className?: string;
  /**
   * How far the content drifts while it crosses the screen, in % of its own
   * height: positive moves slower than the page (sinks), negative faster.
   */
  speed?: number;
  /** Also settle from this scale (above 1.1) as it scrolls in, clipped to the box: photos inside frames. */
  zoom?: number;
  /** Fade out while scrolling away (only for the cover at the top). */
  fadeOut?: boolean;
  /** "cross": while it crosses the screen; "leave": from page top as it scrolls away (the cover). */
  range?: "cross" | "leave";
};

/** Moves its content with the scroll position, like the parallax on lenis.dev. Still for "reduce motion". */
export function GuestParallax({ children, className, speed = 10, zoom, fadeOut, range = "cross" }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: range === "leave" ? ["start start", "end start"] : ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], range === "leave" ? ["0%", `${speed}%`] : [`${-speed / 2}%`, `${speed / 2}%`]);
  // Settles to 1.1, not 1, so the drift never uncovers the frame's edges (keep speed at 10 or less with zoom).
  const scale = useTransform(scrollYProgress, [0, 0.6], [zoom ?? 1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, fadeOut ? 0.35 : 1]);
  if (reduced) return <div ref={ref} className={className}>{children}</div>;
  return (
    <div ref={ref} className={cn(zoom !== undefined && "overflow-hidden", className)}>
      <motion.div style={{ y, scale: zoom ? scale : undefined, opacity: fadeOut ? opacity : undefined }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * What a design needs to put the RSVP form in its own page: set by GuestShell on a
 * real invitation. Previews (picker, editor, landing) have no shell, so the default
 * is demo: the form works but saves nothing.
 */
export const GuestPageContext = createContext<{ demo: boolean; rsvpsOpen: boolean }>({ demo: true, rsvpsOpen: true });
