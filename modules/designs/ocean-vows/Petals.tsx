/* eslint-disable @next/next/no-img-element -- tiny static petal cut-outs */

import { cn } from "@/lib/cn";
import { ART } from "./palette";
import { PauseOffscreen } from "./PauseOffscreen";
import "./ocean.css";

/** Fixed, hand-placed petals (the same on server and client): left %, size px, fall s, delay s, drift px, spin s, opacity. */
const PETALS = [
  [8, 26, 17, 0, 50, 6, 0.85],
  [27, 18, 21, -7, -30, 8, 0.7],
  [46, 30, 19, -12, 60, 7, 0.9],
  [63, 20, 23, -3, -45, 9, 0.65],
  [81, 24, 18, -10, 35, 6.5, 0.8],
  [92, 16, 25, -16, -25, 10, 0.6],
] as const;

/**
 * White hibiscus petals (cut from the design's own flower photograph) drifting
 * down over a scene: six at most, each turning slowly as it falls, at different
 * sizes for depth. They pause while their scene is off screen or the tab is
 * hidden, never take taps, and are gone for "reduce motion" (ocean.css).
 */
export function OvPetals({ className, count = PETALS.length }: { className?: string; count?: number }) {
  return (
    <PauseOffscreen className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {PETALS.slice(0, count).map(([left, size, dur, delay, drift, spin, alpha], i) => (
        <span
          key={i}
          className="ov-petal absolute block"
          style={{ left: `${left}%`, width: size, "--dur": `${dur}s`, "--delay": `${delay}s`, "--drift": `${drift}px`, "--spin": `${spin}s`, "--alpha": alpha } as React.CSSProperties}
        >
          <img src={ART.petals[i % 3]} alt="" className="block w-full drop-shadow-[0_4px_4px_rgba(18,63,75,0.18)]" />
        </span>
      ))}
    </PauseOffscreen>
  );
}
