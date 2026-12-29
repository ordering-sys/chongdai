"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { drawn, going, wind } from "./film";
import { ART, OV } from "./palette";

/** How far the shoreline swings from the middle, in px, at `y` (0–1) of a programme with `n` entries: it crosses the middle at every entry. */
const swing = (n: number, y: number) => 13 * Math.sin(Math.PI * (n * y - 0.5));
const shoreline = (n: number, shift = 0) => Array.from({ length: n * 12 + 1 }, (_, i) => `${i ? "L" : "M"}${(20 + shift + swing(n, i / (n * 12))).toFixed(2)} ${((400 * i) / (n * 12)).toFixed(2)}`).join("");

/**
 * The shoreline down the programme, with one pearl that rolls along it as the guest reads, both ways,
 * and marks the entry nearest to it (`data-on`). One entry has no line and no rolling pearl.
 */
export function Programme({ count, children }: { count: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced || count < 2) return;
    // The runner is as tall as the list, so a share of its own height is a place on the line.
    const runner = wind(el.querySelector(".ov-runner"), drawn((y) => ({ transform: `translate3d(${swing(count, y).toFixed(2)}px, ${(y * 100).toFixed(3)}%, 0)` }), count * 12));
    // The line behind the pearl fills with lagoon as far as it has rolled.
    const lit = wind(el.querySelector(".ov-line-lit"), [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0)" }]);
    const items = [...el.querySelectorAll<HTMLElement>("li")];
    let middles: number[] = [], here = -1;
    const mark = (next: number) => {
      if (next === here) return;
      items[here]?.removeAttribute("data-on");
      items[next]?.setAttribute("data-on", "");
      here = next;
    };
    const stop = going(el, { from: 0.58, to: 0.58 }, {
      lag: 110,
      measure: () => { middles = items.map((li) => (li.offsetTop + li.offsetHeight / 2) / el.offsetHeight); },
      draw: (q) => {
        runner.to(q);
        lit.to(q);
        mark(middles.reduce((best, m, i) => (Math.abs(m - q) < Math.abs(middles[best] - q) ? i : best), 0));
      },
    });
    return () => { stop(); runner.end(); lit.end(); mark(-1); };
  }, [reduced, count]);
  return (
    <div ref={box} className="relative">
      {count > 1 && (
        <>
          <svg aria-hidden viewBox="0 0 40 400" preserveAspectRatio="none" className="absolute inset-y-0 left-1/2 h-full w-10 -translate-x-1/2" fill="none">
            <path d={shoreline(count)} stroke={OV.aqua} strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
            <path d={shoreline(count, 4)} stroke={OV.champagne} strokeOpacity="0.5" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
          </svg>
          <svg aria-hidden viewBox="0 0 40 400" preserveAspectRatio="none" className="ov-line-lit absolute inset-y-0 left-1/2 h-full w-10 -translate-x-1/2" fill="none">
            <path d={shoreline(count)} stroke={OV.lagoon} strokeWidth="2.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span aria-hidden className="ov-runner"><img src={ART.pearl} alt="" /></span>
        </>
      )}
      {children}
    </div>
  );
}
