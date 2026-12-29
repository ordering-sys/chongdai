"use client";
/* eslint-disable @next/next/no-img-element -- static design art and host photos (signed URLs of unknown size) */

import { useContext, useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { going } from "./film";
import { ART } from "./palette";
import { usePhotographs } from "./Photographs";
import { Print } from "./Print";
import { Scene } from "./Scene";
import { spend } from "./trip";

/**
 * The first view: the wedding day, the names and the portrait set off-centre with a white margin
 * beside it. A window throws its sunlight over the paper and a real jasmine leans in from the right,
 * clear of the words. The portrait itself never moves or changes once it is there. Back at the top
 * after a whole trip (./trip.ts), one leaf's shadow passes beside the numeral.
 */
export function Hero({ photo, alt, children }: { photo?: string; alt: string; children: ReactNode }) {
  const top = useRef<HTMLDivElement>(null);
  const leaf = useRef<HTMLImageElement>(null);
  const { enlarge } = usePhotographs();
  const reduced = useReducedMotion();
  // Once, as the cover goes: the day, the names and the portrait come to rest within a second. In previews there is no cover and nothing plays.
  const opened = useContext(DoorsOpenContext), wasShut = useRef(!opened);
  useEffect(() => {
    const el = top.current?.parentElement;
    if (!opened || !wasShut.current || !el) return;
    wasShut.current = false;
    if (reduced) return;
    const play = (of: string, delay: number, frames: Keyframe[], duration = 700) => {
      for (const e of el.querySelectorAll(of)) e.animate(frames, { duration, delay, easing: "cubic-bezier(0.2, 0.75, 0.25, 1)", fill: "backwards" });
    };
    play(".jm-numeral", 0, [{ transform: "translate3d(0, 46px, 0)", opacity: 0 }, { transform: "none", opacity: 1 }]);
    play(".jm-day-words", 90, [{ transform: "translate3d(-26px, 0, 0)", opacity: 0 }, { transform: "none", opacity: 1 }]);
    play(".jm-names > * > *", 150, [{ transform: "translate3d(-34px, 0, 0)", opacity: 0 }, { transform: "none", opacity: 1 }]);
    play(".jm-hero-bloom", 60, [{ transform: "translate3d(60px, -30px, 0) rotate(18deg)", opacity: 0 }, { transform: "none", opacity: 1 }], 850);
    play(".jm-portrait > .jm-print", 180, [{ clipPath: "inset(0 0 0 70%)" }, { clipPath: "inset(-40px)" }], 800);
    play(".jm-portrait img", 180, [{ transform: "scale(1.14)" }, { transform: "none" }], 900);
  }, [opened, reduced]);
  useEffect(() => {
    const el = top.current;
    if (!el || reduced) return;
    let pass: Animation | undefined;
    const stop = going(el, { from: 0, to: 0, edge: "bottom" }, {
      draw: (_, goal) => {
        if (goal * el.offsetHeight > 24 || !spend(el)) return;
        pass = leaf.current?.animate([
          { opacity: 0, transform: "translate3d(-40%, -34%, 0) rotate(-14deg)" },
          { opacity: 1, transform: "translate3d(0, 0, 0) rotate(0deg)", offset: 0.45 },
          { opacity: 0, transform: "translate3d(46%, 30%, 0) rotate(12deg)" },
        ], { duration: 550, easing: "ease-in-out" });
      },
    });
    return () => { stop(); pass?.cancel(); };
  }, [reduced]);
  return (
    <Scene as="div" className="jm-hero">
      <div ref={top} aria-hidden className="jm-hero-light">
        <img src={ART.sunlight} width={700} height={900} alt="" data-move="-60,150" className="jm-window-light" />
        <img ref={leaf} src={ART.shadeLeaf} width={420} height={560} alt="" className="jm-hero-leaf" />
      </div>
      <img src={ART.bloomRight} width={460} height={572} alt="" data-move="0,-36" className="jm-hero-bloom" />
      <header className="jm-hero-words">
        {children}
      </header>
      {photo && <button type="button" onClick={() => enlarge(0)} className="jm-open jm-portrait"><Print src={photo} alt={alt} eager /></button>}
    </Scene>
  );
}
