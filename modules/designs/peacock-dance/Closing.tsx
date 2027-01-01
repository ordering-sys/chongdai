"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Breeze } from "./Breeze";
import { ease, going, wind } from "./film";
import { ART } from "./palette";
import { whileSeen } from "./quiet";
import { arm } from "./trip";

/** The two birds' frame sheets: how many frames, across and down, and the time of one (ms). The hen's frames all show the same ground, so her steps carry her over it by themselves. */
const HEN = { frames: 19, across: 5, down: 4, ms: 84 }, COCK = { frames: 15, across: 5, down: 3, ms: 84 };
const cell = ({ across, down }: typeof HEN, i: number) => `${((i % across) / (across - 1)) * 100}% ${(Math.floor(i / across) / (down - 1)) * 100}%`;
const film = (el: Element, bird: typeof HEN, delay: number) => el.animate(
  [...Array.from({ length: bird.frames }, (_, i) => ({ backgroundPosition: cell(bird, i), offset: i / bird.frames, easing: "steps(1, end)" })), { backgroundPosition: cell(bird, bird.frames - 1), offset: 1, easing: "linear" }],
  { duration: bird.frames * bird.ms, delay, fill: "both" },
);

/**
 * "Across the Clearing": the garden of the opening in warmer light. The camera draws back until the
 * clearing is wide; a peahen steps out from behind the plants and the peacock turns his head to her.
 * They move once for each visit and always forwards: going back up only finds them standing.
 * Arriving also arms the ripple at the top.
 */
export function Closing({ children }: { children: ReactNode }) {
  const box = useRef<HTMLElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const find = (name: string) => el.querySelector(name);
    const scene = wind(find(".pd-land-move"), [{ transform: "scale(1.42)" }, { transform: "none" }]);
    const near = wind(find(".pd-closing-flower"), [{ transform: "translate(-30%, 34%) scale(1.5) rotate(-8deg)" }, { transform: "none" }]);
    const veil = wind(find(".pd-closing-veil"), [{ opacity: 1 }, { opacity: 0 }]);
    const hen = find(".pd-hen > span"), cock = find(".pd-cock > span");
    // Their pictures come when the closing is two screens away.
    const fetch = new IntersectionObserver(([e]) => { if (e.isIntersecting) { fetch.disconnect(); el.dataset.birds = ""; } }, { rootMargin: "200% 0px" });
    fetch.observe(el);
    let acts: Animation[] = [], met = false, seen = false;
    const meet = () => {
      if (met || !hen || !cock) return;
      met = true;
      acts = [film(hen, HEN, 0), film(cock, COCK, HEN.frames * HEN.ms - 520)];
      if (!seen) acts.forEach((a) => a.pause());
    };
    const stop = going(el, { from: 1, to: 1 }, {
      lag: 90,
      draw: (at) => {
        const q = ease(0.1, 0.9, at);
        scene.to(q); near.to(q); veil.to(ease(0.1, 0.45, at));
        if (at > 0.74) meet();
        if (at > 0.95) arm(el);
      },
      // Out of reach they are as they were, for the next visit.
      leave: () => { acts.forEach((a) => a.cancel()); acts = []; met = false; },
    });
    const calm = whileSeen(el, (s) => { seen = s; for (const a of acts) { if (s && a.playState === "paused") a.play(); else if (!s && a.playState === "running") a.pause(); } });
    return () => { fetch.disconnect(); stop(); calm(); scene.end(); near.end(); veil.end(); acts.forEach((a) => a.cancel()); };
  }, [reduced]);
  return (
    <section ref={box} aria-labelledby="pd-closing" className="pd-closing" data-film={reduced ? undefined : ""} data-birds={reduced ? "" : undefined}>
      <div className="pd-closing-stage">
        <div aria-hidden className="pd-closing-scene">
          <div className="pd-land-move">
            <picture className="pd-clearing"><source media="(min-width: 760px)" srcSet={ART.clearing.wide} /><img src={ART.clearing.tall} alt="" loading="lazy" /></picture>
            <span className="pd-cock"><span /></span>
            <span className="pd-hen"><span /></span>
            <img src={ART.bush} width={600} height={262} alt="" loading="lazy" className="pd-bush" />
          </div>
          <span className="pd-closing-light" />
          <Breeze few />
          <span className="pd-closing-veil" />
          <span className="pd-front"><img src={ART.near} width={960} height={2078} alt="" loading="lazy" /></span>
          <img src={ART.head} width={520} height={470} alt="" loading="lazy" className="pd-closing-flower" />
        </div>
        <div className="pd-closing-words">{children}</div>
      </div>
    </section>
  );
}
