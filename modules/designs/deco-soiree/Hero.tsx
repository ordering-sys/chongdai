"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { SKIP_OPENING_EVENT } from "@/modules/guest/lib/skip-opening";
import { going, wind } from "./film";
import { ART } from "./palette";
import { Photo, usePhotographs } from "./Photographs";
import { whileSeen } from "./quiet";
import { spend } from "./trip";

/**
 * The first view as the lift opens: the couple's portrait inside a stepped arch of lacquer and brass, its lamps
 * lit at both sides, and their names under the sill. For an engagement two different calla stems stand in the side
 * recesses. Without a photograph the open ballroom shows through the arch. Back at the top after the whole
 * evening (./trip.ts) the small needle over the arch dips by one division, once.
 */
export function Hero({ photo, alt, long, stems, heading, children }: { photo?: string; alt: string; long?: boolean; /** Flowers in the recesses. */ stems?: boolean; heading: ReactNode; children: ReactNode }) {
  const box = useRef<HTMLElement>(null);
  const { enlarge } = usePhotographs();
  const reduced = useReducedMotion(), opened = useContext(DoorsOpenContext);
  /** `wait`: behind closed doors. `arrive`: they are opening. `rest`: in its place. */
  const [phase, setPhase] = useState<"wait" | "arrive" | "rest">(opened ? "rest" : "wait");
  if (opened && phase === "wait") setPhase("arrive");

  useEffect(() => {
    if (phase !== "arrive") return;
    const settle = () => setPhase("rest");
    // Only behind this design's own doors: the plain cover is gone at once. A skipped opening shows the finished scene.
    if (reduced || !document.querySelector(".ds-gate")) { const id = requestAnimationFrame(settle); return () => cancelAnimationFrame(id); }
    const id = window.setTimeout(settle, 3400);
    window.addEventListener(SKIP_OPENING_EVENT, settle);
    return () => { window.clearTimeout(id); window.removeEventListener(SKIP_OPENING_EVENT, settle); };
  }, [phase, reduced]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    return whileSeen(el, (seen) => el.toggleAttribute("data-live", seen));
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    // The arch stands nearer than the wall: it goes up a little faster.
    const arch = wind(el.querySelector(".ds-arch-in"), [{ transform: "none" }, { transform: "translate3d(0, -7%, 0) scale(1.05)" }]);
    const shine = wind(el.querySelector(".ds-shine"), [{ transform: "translate3d(-60%, 0, 0)" }, { transform: "translate3d(60%, 0, 0)" }]);
    let height = 1, greet: Animation | undefined;
    const stop = going(el, { from: 0, to: 0.1 }, {
      lag: 90,
      measure: () => { height = el.offsetHeight; },
      draw: (at, goal) => {
        arch.to(at); shine.to(at);
        if (goal * height <= 24 && spend(el)) greet = el.querySelector(".ds-tell > img")?.animate([{ transform: "none" }, { transform: "rotate(-26deg)", offset: 0.45 }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(0.4, 0, 0.3, 1)" });
      },
    });
    return () => { stop(); greet?.cancel(); arch.end(); shine.end(); };
  }, [reduced]);

  return (
    <header ref={box} className="ds-hero" data-long={long || undefined} data-phase={phase}>
      {heading}
      <div className="ds-arch">
        <div className="ds-arch-in">
          <div className="ds-print">
            {photo
              ? <button type="button" onClick={() => enlarge(0)} className="ds-fill"><Photo src={photo} alt={alt} eager className="ds-cover-photo" /></button>
              : <img src={ART.card} alt="" className="ds-cover-photo" />}
          </div>
          <img src={ART.arch} width={960} height={1008} alt="" className="ds-arch-frame" />
          <span aria-hidden className="ds-shine-box"><span className="ds-shine" /></span>
          <span aria-hidden className="ds-tell"><img src={ART.needle} alt="" /></span>
          {stems && <><img src={ART.calla} alt="" className="ds-stem" data-side="left" /><img src={ART.callaBack} alt="" className="ds-stem" data-side="right" /></>}
        </div>
      </div>
      <div className="ds-couple">{children}</div>
      <span aria-hidden className="ds-descend" />
    </header>
  );
}
