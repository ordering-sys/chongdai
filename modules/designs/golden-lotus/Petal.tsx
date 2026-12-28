"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going } from "./film";
import { ART } from "./palette";

/** Where each flies beside the first: a share of the width, and px down. */
const APART = [[0, 0], [-0.22, -64], [0.24, 52]] as const;

/** Loose petals that cross the page between two sections as it goes by, turning as they fall, and fly back up on the way back. None without motion. */
export function Petals({ from = "left" }: { from?: "left" | "right" }) {
  const box = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const way = from === "left" ? 1 : -1, petals = [...el.querySelectorAll<HTMLElement>("img")];
    let wide = 390;
    const stop = going(el, { from: 1.05, to: 0 }, {
      lag: 160,
      measure: () => { wide = Math.min(el.offsetWidth, 1100); },
      draw: (at) => petals.forEach((p, i) => {
        const t = at * (1 + i * 0.16) - i * 0.12, x = (t - 0.5) * wide * (1.05 - i * 0.2) * way + APART[i][0] * wide, y = APART[i][1] + (t - 0.5) * (230 - i * 60) + Math.sin(t * 7 + i) * 16;
        p.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(way * (t * 260 - 60) + i * 70).toFixed(1)}deg) scaleY(${(0.72 + 0.28 * Math.cos(t * 8 + i)).toFixed(3)})`;
        p.style.opacity = `${ease(0, 0.16, t) * (1 - ease(0.8, 1, t))}`;
      }),
    });
    return () => { stop(); for (const p of petals) p.removeAttribute("style"); };
  }, [reduced, from]);
  return <span ref={box} aria-hidden className="gl-petals">{[0, 1, 2].map((i) => <img key={i} src={ART.petal} width={620} height={198} alt="" loading="lazy" decoding="async" />)}</span>;
}
