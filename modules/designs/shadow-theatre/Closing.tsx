"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Pair } from "./Bird";
import { ease, going, wind } from "./film";
import { ART, CLOTH } from "./palette";
import { Petals } from "./Petals";
import { whileSeen } from "./quiet";
import { arm } from "./trip";

/**
 * "One Branch, Two Birds": the screen once more. As the guest scrolls the camera draws back until the whole
 * stage stands inside its timber, the two birds come to rest on one flowering branch with a little light
 * between their beaks, and the lamp goes down at the edges. Scrolling back spreads the light again.
 * Arriving also arms the line of light at the top.
 */
export function Closing({ children }: { children: ReactNode }) {
  const box = useRef<HTMLElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const all = (name: string) => [...el.querySelectorAll(name)], find = (name: string) => el.querySelector(name);
    const set = wind(find(".st-closing-set"), [{ transform: "scale(1.5)" }, { transform: "none" }]);
    const veil = wind(find(".st-closing-veil"), [{ opacity: 1 }, { opacity: 0 }]);
    const dusk = wind(find(".st-closing-dusk"), [{ opacity: 0 }, { opacity: 1 }]);
    // They come in from both sides, fold their wings and lean to each other.
    const birds = all(".st-bird-move").map((b) => wind(b, [{ transform: "translate3d(calc(var(--b) * -1.5), calc(var(--b) * -0.5), 0)" }, { transform: "none" }]));
    const wings = all(".st-wing").map((w) => wind(w, [{ transform: "rotate(64deg)" }, { transform: "rotate(30deg)", offset: 0.6 }, { transform: "rotate(-16deg)" }]));
    const necks = all(".st-neck").map((n) => wind(n, [{ transform: "rotate(-20deg)" }, { transform: "rotate(-14deg)", offset: 0.6 }, { transform: "rotate(6deg)" }]));
    const stop = going(el, { from: 1, to: 1 }, {
      lag: 90,
      draw: (at) => {
        set.to(ease(0.05, 0.95, at)); veil.to(ease(0.08, 0.4, at)); dusk.to(ease(0.55, 1, at));
        const q = ease(0.2, 0.78, at), fold = ease(0.35, 0.97, at);
        for (const b of birds) b.to(q);
        for (const w of [...wings, ...necks]) w.to(fold);
        if (at > 0.95) arm(el);
      },
    });
    return () => { stop(); for (const w of [set, veil, dusk, ...birds, ...wings, ...necks]) w.end(); };
  }, [reduced]);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    return whileSeen(el, (seen) => el.toggleAttribute("data-live", seen));
  }, []);
  return (
    <section ref={box} aria-labelledby="st-closing" className="st-closing" data-film={reduced ? undefined : ""}>
      <div className="st-closing-stage">
        <div aria-hidden className="st-closing-set">
          <picture className="st-cloth"><source media="(min-width: 760px) and (max-height: 480px)" srcSet={CLOTH.wide} /><img src={CLOTH.tall} alt="" loading="lazy" /></picture>
          <span className="st-closing-dusk" />
          <span className="st-wick" />
          <span className="st-closing-branch">
            <img src={ART.branchShade} width={732} height={334} alt="" loading="lazy" className="st-closing-shade" />
            <img src={ART.branch} width={1200} height={519} alt="" loading="lazy" />
            <span className="st-meet"><Pair /></span>
          </span>
          <i className="st-frame" />
        </div>
        <Petals few />
        <img src={ART.spray} width={620} height={562} alt="" loading="lazy" className="st-closing-spray" />
        <span aria-hidden className="st-closing-veil" />
        <div className="st-closing-words">{children}</div>
      </div>
    </section>
  );
}
