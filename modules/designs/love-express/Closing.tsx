"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going, wind } from "./film";
import { ART } from "./palette";
import { arm } from "./trip";

/**
 * The farewell, at night: behind the ticket, which lies on its back with a pressed lily, the train draws
 * away at the foot of the mountains and in among the trees, and the lights of the wedding stay
 * (Journey.tsx winds it). Their light comes to rest in the ticket's own punched hole. Scrolling up
 * brings the train back. Arriving also arms the small greeting at the top (./trip.ts).
 */
export function Closing({ long, end, children }: { long?: boolean; end: ReactNode; children: ReactNode }) {
  const box = useRef<HTMLElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const pass = wind(el.querySelector(".lx-back"), [{ transform: "translate3d(0, 60px, 0) rotate(-2.6deg)" }, { transform: "none" }]);
    const light = wind(el.querySelector(".lx-hole-light"), [{ opacity: 0, transform: "translate3d(46px, -30px, 0) scale(0.5)" }, { opacity: 1, transform: "none" }]);
    const last = wind(el.querySelector(".lx-end"), [{ opacity: 0, visibility: "hidden" }, { opacity: 1, visibility: "visible" }]);
    const stop = going(el, { from: 0.55, to: 1 }, {
      lag: 110,
      draw: (at) => {
        pass.to(ease(0, 0.42, at));
        last.to(ease(0.66, 0.9, at));
        light.to(ease(0.3, 0.62, at));
        if (at > 0.95) arm(el);
      },
    });
    return () => { stop(); pass.end(); light.end(); last.end(); };
  }, [reduced]);
  return (
    <section ref={box} data-ride="night" aria-labelledby="lx-closing" className="lx-closing" data-long={long || undefined} data-film={reduced ? undefined : ""}>
      <div className="lx-closing-stage">
        <div className="lx-back">
          <span aria-hidden className="lx-hole-light" />
          <div className="lx-back-stock">
            <img src={ART.pressed} width={300} height={420} alt="" loading="lazy" className="lx-pressed" />
            <div className="lx-closing-words">{children}</div>
          </div>
        </div>
        <div className="lx-end">{end}</div>
      </div>
    </section>
  );
}
