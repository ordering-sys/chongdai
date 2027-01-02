"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { going, wind } from "./film";
import { ART } from "./palette";

/** The same ballroom with its lamps low, standing still behind a stretch of reading while the view goes slowly along it. `side`: which wall. */
export function Evening({ side, children }: { side: "near" | "far"; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const view = wind(el.querySelector(".ds-room-view > img"), side === "near" ? [{ transform: "translate3d(-3%, -6%, 0) scale(1.24)" }, { transform: "translate3d(3%, 5%, 0) scale(1.1)" }] : [{ transform: "translate3d(4%, 5%, 0) scale(1.1)" }, { transform: "translate3d(-4%, -5%, 0) scale(1.26)" }]);
    const stop = going(el, { from: 1, to: 0 }, { lag: 110, draw: (at) => view.to(at) });
    return () => { stop(); view.end(); };
  }, [reduced, side]);
  return (
    <div ref={box} className="ds-evening" data-side={side}>
      <div aria-hidden className="ds-room-back"><div className="ds-room-view"><img src={ART.hall} alt="" loading="lazy" /></div></div>
      {children}
    </div>
  );
}
