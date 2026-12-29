"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going, wind } from "./film";
import { ART } from "./palette";

/**
 * From sea to stationery: the wave at the foot of the shore runs down over the sand as the guest
 * leaves the portrait, up to the torn edge of the pearl paper, and draws back on the way up.
 */
export function SeaToPaper() {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const wave = wind(el.querySelector(".ov-join-wave"), [{ transform: "translate3d(-5%, -58%, 0)", opacity: 0 }, { transform: "translate3d(-3%, -34%, 0)", opacity: 1, offset: 0.4 }, { transform: "none", opacity: 1 }]);
    const wet = wind(el.querySelector(".ov-join-wet"), [{ opacity: 0 }, { opacity: 1 }]);
    const stop = going(el, { from: 1, to: 0.62 }, { lag: 80, draw: (q) => { wave.to(ease(0, 1, q)); wet.to(ease(0.5, 1, q)); } });
    return () => { stop(); wave.end(); wet.end(); };
  }, [reduced]);
  return (
    <div ref={box} aria-hidden className="ov-join">
      <span className="ov-sand" />
      <span className="ov-join-sea">
      <img src={ART.wetSand} alt="" loading="lazy" className="ov-join-wet" />
      <img src={ART.foam} alt="" loading="lazy" className="ov-join-wave" />
      </span>
      <svg viewBox="0 0 480 26" preserveAspectRatio="none" className="ov-join-paper">
        <path d="M0 26V11l14-2 17 3 21-4 19 1 24 4 18-3 27-2 16 3 23 1 20-4 25-1 19 4 22 1 24-4 17 2 26 3 21-2 18-3 27 1 19 3 24-1 20-3 23 2 16 2 20-1V26z" />
      </svg>
    </div>
  );
}
