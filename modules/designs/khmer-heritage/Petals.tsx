"use client";
/* eslint-disable @next/next/no-img-element -- tiny static petal cut-outs */

import { useEffect, useRef, type RefObject } from "react";
import { cn } from "@/lib/cn";
import { ART } from "./palette";
import "./theme.css";

/**
 * Marks `ref`'s element with data-kh-paused while it is off screen or the tab is
 * hidden, so its CSS motion (petals, sway, sunbeams, dust) stops costing anything.
 */
export function useScenePause(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visible = true;
    const sync = () => el.toggleAttribute("data-kh-paused", !visible || document.hidden);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, [ref]);
}

/** Hand-placed petals (the same on server and client): left %, size px, fall s, delay s, drift px, spin s, opacity. */
const PETALS = [
  [10, 22, 18, 0, 46, 6, 0.9],
  [29, 16, 22, -8, -34, 7.5, 0.75],
  [48, 26, 20, -13, 52, 6.5, 0.95],
  [66, 18, 24, -4, -40, 8.5, 0.7],
  [83, 21, 19, -10, 30, 6, 0.85],
  [93, 14, 26, -17, -22, 9, 0.6],
] as const;

/**
 * Golden shower petals and small blossoms (cut from the design's own flower
 * photograph) drifting down over a scene, as the tree lets them fall in the hot
 * season: six at most, at different sizes for depth, turning as they fall.
 * Never take taps; gone for "reduce motion".
 */
export function KhPetals({ className, count = PETALS.length }: { className?: string; count?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useScenePause(ref);
  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {PETALS.slice(0, count).map(([left, size, dur, delay, drift, spin, alpha], i) => (
        <span
          key={i}
          className="kh-petal block"
          style={{ left: `${left}%`, width: size, "--dur": `${dur}s`, "--delay": `${delay}s`, "--drift": `${drift}px`, "--spin": `${spin}s`, "--alpha": alpha } as React.CSSProperties}
        >
          <img src={ART.petals[i % 3]} alt="" className="block w-full drop-shadow-[0_3px_3px_rgba(48,37,28,0.22)]" />
        </span>
      ))}
    </div>
  );
}
