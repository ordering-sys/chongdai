"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going, wind } from "./film";
import { ART } from "./palette";
import { arm } from "./trip";

/**
 * "The Last Strip of Sunlight": as the guest reaches the couple's thanks, the light along the foot
 * of the paper narrows towards one flower beside the roller, and opens again on the way up.
 * Arriving also arms the light on the woven head (./trip.ts).
 */
export function Closing({ children }: { children: ReactNode }) {
  const box = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const light = wind(el.querySelector(".rd-last-light"), [{ transform: "scaleX(3.4)", opacity: 0.55 }, { transform: "none", opacity: 1 }]);
    const flower = wind(el.querySelector(".rd-last-bloom"), [{ transform: "translate3d(26px, -14px, 0) rotate(13deg)" }, { transform: "none" }]);
    // It ends with the page, whatever stands below the letter.
    const stop = going(el, { from: 0.8, to: 0.92 }, { lag: 90, draw: (q) => { light.to(ease(0.05, 0.94, q)); flower.to(ease(0, 0.9, q)); if (q > 0.94) arm(el); } });
    return () => { stop(); light.end(); flower.end(); };
  }, [reduced]);
  return (
    <section ref={box} aria-labelledby="rd-closing" className="rd-closing">
      <span aria-hidden className="rd-last-light" />
      <div className="rd-closing-words">{children}</div>
      <img src={ART.bloom} width={560} height={534} alt="" loading="lazy" className="rd-last-bloom" />
    </section>
  );
}
