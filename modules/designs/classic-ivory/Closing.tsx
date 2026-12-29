"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useId, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going, wind } from "./film";
import { ART, LOOP } from "./palette";
import { arm } from "./trip";

/**
 * "The Last Stitch": the thread comes up through one last hole, makes a loop beside an open freesia
 * and goes down through another, under the couple's thanks. It is drawn as the guest arrives and
 * drawn back as they leave. Arriving also arms the glint on the first binding (./trip.ts).
 */
export function Closing({ children }: { children: ReactNode }) {
  const box = useRef<HTMLElement>(null), mask = useId();
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const path = wind(el.querySelector(".ci-loop path"), [{ strokeDashoffset: "1" }, { strokeDashoffset: "0" }]);
    // The mask follows the thread but trims its softest shadow, so the whole picture takes over at the end.
    const whole = wind(el.querySelector(".ci-loop-whole"), [{ opacity: 0 }, { opacity: 0, offset: 0.94 }, { opacity: 1 }]);
    const flower = wind(el.querySelector(".ci-last-bloom"), [{ transform: "translate3d(14px, -20px, 0) rotate(16deg)" }, { transform: "none" }]);
    // It ends with the page, whatever stands below the letter.
    const stop = going(el, { from: 0.78, to: 0.9 }, { lag: 90, draw: (q) => { path.to(ease(0.1, 0.92, q)); whole.to(q); flower.to(ease(0, 0.9, q)); if (q > 0.94) arm(el); } });
    return () => { stop(); path.end(); whole.end(); flower.end(); };
  }, [reduced]);
  return (
    <section ref={box} aria-labelledby="ci-closing" className="ci-closing">
      <div className="ci-closing-words">{children}</div>
      <div aria-hidden className="ci-last">
        <i className="ci-hole" /><i className="ci-hole" />
        <svg viewBox="0 0 900 621" className="ci-loop">
          <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="621"><path d={LOOP} pathLength={1} fill="none" stroke="#fff" strokeWidth={74} strokeDasharray="1 1" /></mask>
          <image href={ART.loop} width="900" height="621" mask={`url(#${mask})`} />
        </svg>
        <img src={ART.loop} width={900} height={621} alt="" loading="lazy" className="ci-loop-whole" />
        <img src={ART.bloom} width={520} height={492} alt="" loading="lazy" className="ci-last-bloom" />
      </div>
    </section>
  );
}
