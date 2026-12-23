"use client";
/* eslint-disable @next/next/no-img-element -- tiny static petal cut-outs */

import { useEffect, useRef, type RefObject } from "react";
import { cn } from "@/lib/cn";
import { ART } from "./palette";
import "./theme.css";

/**
 * Marks `ref`'s element with data-om-paused while it is off screen or the tab is
 * hidden, so its CSS motion (mist, stems, petals) stops costing anything.
 */
export function useScenePause(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visible = true;
    const sync = () => el.toggleAttribute("data-om-paused", !visible || document.hidden);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, [ref]);
}

/** Hand-placed petals, kept to the sides so none falls over a face: left %, size px, fall s, delay s, drift px, spin s, opacity. */
const PETALS = [
  [5, 20, 21, -2, 16, 7, 0.9],
  [90, 26, 25, -11, -20, 8.5, 0.85],
  [13, 14, 28, -17, -24, 9, 0.7],
  [82, 15, 23, -6, 28, 7.5, 0.75],
] as const;

/** A few white orchid petals drifting down the edges of a scene. Never take taps; gone for "reduce motion". */
export function OmPetals({ className, count = PETALS.length }: { className?: string; count?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useScenePause(ref);
  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {PETALS.slice(0, count).map(([left, size, dur, delay, drift, spin, alpha], i) => (
        <span
          key={i}
          className="om-petal block"
          style={{ left: `${left}%`, width: size, "--dur": `${dur}s`, "--delay": `${delay}s`, "--drift": `${drift}px`, "--spin": `${spin}s`, "--alpha": alpha } as React.CSSProperties}
        >
          <img src={ART.petals[i % 3]} alt="" className="block w-full drop-shadow-[0_3px_4px_rgba(28,53,43,0.22)]" />
        </span>
      ))}
    </div>
  );
}
