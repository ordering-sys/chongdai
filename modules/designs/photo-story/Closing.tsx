"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going, wind } from "./film";
import { Flight } from "./Flier";
import { ART } from "./palette";
import { arm } from "./trip";

const HOME: [number, number][] = [[112, 26], [84, 40], [40, 52], [14, 78], [34, 104], [62, 92], [75, 79]];
const PASSING: [number, number][] = [[-14, 108], [10, 88], [22, 62], [8, 44], [-14, 30]];

/**
 * "The Garden Bench": the end of the path, one hellebore on the seat, and the couple's thanks in
 * the pale morning above it. The guest comes the last steps nearer as they arrive, and goes back
 * the same way. Arriving also arms the light at the top (./trip.ts).
 */
export function Closing({ children }: { children: ReactNode }) {
  const box = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const scene = wind(el.querySelector(".jg-bench > img"), [{ transform: "scale(1)" }, { transform: "scale(1.12)" }]);
    const stop = going(el, { from: 1, to: 0.96 }, { lag: 90, draw: (q) => { scene.to(ease(0, 1, q)); if (q > 0.93) arm(el); } });
    return () => { stop(); scene.end(); };
  }, [reduced]);
  return (
    <section ref={box} aria-labelledby="jg-closing" className="jg-closing">
      <div className="jg-closing-words">{children}</div>
      <div aria-hidden className="jg-closing-scene" data-air>
        <div className="jg-bench"><img src={ART.bench} width={1100} height={1500} alt="" loading="lazy" /></div>
        <Flight kind="lime" path={HOME} rest="end" size={46} />
        <Flight kind="emerald" path={PASSING} size={60} />
      </div>
    </section>
  );
}
