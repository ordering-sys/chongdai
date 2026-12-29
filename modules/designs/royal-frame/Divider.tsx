"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { RoyalRule } from "./art";
import { ease, going } from "./film";

/** The diamond rule between two parts of the letter. Its lines draw out and a light crosses it as the page brings it up, and the same way back. */
export function Divider({ className }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const rule = el.firstElementChild as HTMLElement, light = el.lastElementChild as HTMLElement;
    const stop = going(el, { from: 0.97, to: 0.5 }, {
      draw: (at) => {
        rule.style.transform = `scaleX(${(0.3 + 0.7 * ease(0, 0.45, at)).toFixed(4)})`;
        light.style.transform = `translate3d(${((at - 0.5) * 100).toFixed(2)}%, 0, 0)`;
        light.style.opacity = `${ease(0.12, 0.35, at) * (1 - ease(0.72, 0.95, at))}`;
      },
    });
    return () => { stop(); rule.style.transform = ""; light.removeAttribute("style"); };
  }, [reduced]);
  return <div ref={box} aria-hidden className={cn("rf-divider", className)}><RoyalRule color="var(--rf-accent)" wide /><i /></div>;
}
