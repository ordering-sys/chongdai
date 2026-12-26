"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { going, mix } from "./film";
import { ART } from "./palette";

/**
 * The clock of this design: the shadow of a sugar palm's leaf on the paper, on a layer of its own
 * where no word stands. In the morning it lies long from the right and grows shorter as the
 * page goes by; late in the day it lies from the left, and grows long again.
 */
export function PalmShadow({ hour, className }: { hour: "morning" | "evening"; className?: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current, leaf = el?.firstElementChild as HTMLElement | null;
    if (!el || !leaf || reduced) return;
    const stop = going(el, { from: 1, to: 0 }, {
      draw: (at) => {
        const long = hour === "morning" ? mix(1.3, 0.72, at) : mix(0.72, 1.3, at), turned = hour === "morning" ? mix(-9, 8, at) : mix(8, -9, at);
        leaf.style.transform = `rotate(${turned.toFixed(2)}deg) scaleX(${long.toFixed(4)})`;
      },
    });
    return () => { stop(); leaf.removeAttribute("style"); };
  }, [reduced, hour]);
  return <span ref={box} aria-hidden data-hour={hour} className={cn("gh-shadow", className)}><img src={ART.frond} width={480} height={540} alt="" loading="lazy" decoding="async" /></span>;
}
