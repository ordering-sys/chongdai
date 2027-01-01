"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { ease, going, wind } from "./film";

/**
 * One fine copper line. It comes up the page as the arc of the fan and lies down into a straight rule
 * as it is reached; on the way back it bends again. The rule is its settled shape.
 */
export function Arc({ className }: { className?: string }) {
  const box = useRef<HTMLSpanElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const line = wind(el.querySelector("path"), [{ transform: "scaleY(1)" }, { transform: "scaleY(0.012)" }]);
    const stop = going(el, { from: 1.02, to: 0.5 }, { lag: 70, draw: (at) => line.to(ease(0.08, 0.96, at)) });
    return () => { stop(); line.end(); };
  }, [reduced]);
  return (
    <span ref={box} aria-hidden className={cn("pd-arc", className)}>
      <svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 40Q50-40 100 40" vectorEffect="non-scaling-stroke" /></svg>
    </span>
  );
}
