"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going, wind } from "./film";
import { ART } from "./palette";

/** The ring of pearls round the date. The light that turns with the scroll is cut to the ring's own shape, so it never crosses the numerals. */
export function DateRing({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const light = wind(el.querySelector(".ov-ring-light > span"), [{ transform: "rotate(-100deg)" }, { transform: "rotate(150deg)" }]);
    // It rolls in like something the sea brought, and lies still from the middle of the screen on.
    const roll = wind(el.querySelector(".ov-ring"), [{ transform: "translate3d(0, 40px, 0) rotate(-120deg) scale(0.72)" }, { transform: "none" }]);
    const day = wind(el.lastElementChild, [{ transform: "scale(0.78)" }, { transform: "none" }]);
    const stops = [
      going(el, { from: 1, to: 0 }, { lag: 110, draw: light.to }),
      going(el, { from: 1, to: 0.5, edge: "top" }, { lag: 140, draw: (q) => { roll.to(ease(-0.15, 1, q)); day.to(ease(0.1, 1, q)); } }),
    ];
    return () => { for (const stop of stops) stop(); light.end(); roll.end(); day.end(); };
  }, [reduced]);
  return (
    <div ref={box} className="relative aspect-square w-[min(80vw,316px)]">
      <div aria-hidden className="ov-ring absolute inset-0">
      <img src={ART.ring} width={700} height={700} alt="" loading="lazy" className="absolute inset-0 size-full drop-shadow-[0_12px_14px_rgba(18,63,75,0.22)]" />
      <span className="ov-ring-light"><span /></span>
      </div>
      <div className="absolute inset-[13%] flex flex-col items-center justify-center rounded-full">{children}</div>
    </div>
  );
}
