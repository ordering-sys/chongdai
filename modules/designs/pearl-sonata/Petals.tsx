"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { going } from "./film";
import { ART } from "./palette";

/** Where each petal of a fall starts across the page (%), its size (px), how far it falls and drifts (px), and how it turns. */
const FALL = [
  { x: 92, size: 30, down: 330, drift: 6, turn: 210, tilt: 1.3, b: false },
  { x: 2, size: 25, down: 270, drift: 5, turn: -170, tilt: 0.8, b: true },
  { x: 93, size: 21, down: 430, drift: -6, turn: 260, tilt: 1.7, b: false },
] as const;

/**
 * A few blush petals coming down past the seam between two sections. They fall with the
 * guest's own scroll, slower than the page, and rise again with it on the way back: nothing
 * here moves by itself. They keep to the margins, behind the words, and stay away without motion.
 */
export function Petals({ count = 2, from = 0 }: { count?: number; from?: number }) {
  const box = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const petals = Array.from({ length: count }, (_, i) => FALL[(from + i) % FALL.length]);
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const parts = [...el.children] as HTMLElement[];
    return going(el, { from: 1.1, to: -0.25 }, {
      lag: 220,
      draw: (at) => parts.forEach((part, i) => {
        const p = FALL[(from + i) % FALL.length], sway = Math.sin(at * 7 + i * 2);
        part.style.opacity = `${Math.min(1, at * 8, (1 - at) * 8)}`;
        part.style.transform = `translate3d(${p.drift * at * 2 + sway * 9}px, ${p.down * at}px, 0) rotate(${p.turn * at + sway * 12}deg) rotateX(${Math.sin(at * 9 * p.tilt) * 58}deg)`;
      }),
    });
  }, [reduced, from]);
  if (reduced) return null;
  return (
    <span ref={box} aria-hidden className="ps-petals">
      {petals.map((p, i) => <img key={i} src={p.b ? ART.petalB : ART.petalA} width={300} height={290} alt="" loading="lazy" decoding="async" style={{ left: `${p.x}%`, width: p.size }} />)}
    </span>
  );
}
