"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going, wind } from "./film";
import { ART } from "./palette";
import { whileSeen } from "./quiet";
import { Snow } from "./Snow";
import { arm } from "./trip";

/** doe.webp: nine frames across, five down, fifteen a second; she stands from the 28th on. */
const ACROSS = 9, DOWN = 5, USED = 40, RATE = 1000 / 15;
/** Where she is at each frame, in widths of her own picture before the place she stops: measured on the film so that her hooves keep still on the snow. */
const WAY = [-0.499, -0.476, -0.457, -0.439, -0.421, -0.407, -0.393, -0.377, -0.36, -0.334, -0.323, -0.299, -0.282, -0.272, -0.262, -0.249, -0.231, -0.215, -0.197, -0.181, -0.182, -0.166, -0.16, -0.149, -0.127, -0.123, -0.106, -0.094, -0.082, -0.067, -0.057, -0.043, -0.043, -0.043, -0.04, -0.035, -0.028, -0.021, -0.011, -0.01];
const cell = (i: number) => `${((i % ACROSS) / (ACROSS - 1)) * 100}% ${(Math.floor(i / ACROSS) / (DOWN - 1)) * 100}%`;

/**
 * "The Last Warm Window": the camera draws back from the lit window until the cabin is small among the
 * trees at blue hour, and comes nearer again on the way up. When it is almost still a doe steps out
 * from behind a snowy branch, stops, turns her ears to the cabin and breathes once. She walks forward
 * once for each visit; going back up only finds her standing. Arriving also arms the bead at the top.
 */
export function Closing({ initials, children }: { initials: string; children: ReactNode }) {
  const box = useRef<HTMLElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const find = (name: string) => el.querySelector(name);
    const scene = wind(find(".fs-land-move"), Array.from({ length: 41 }, (_, i) => ({ transform: `scale(${Math.exp(Math.log(2.9) * (1 - ease(0, 1, i / 40)))})` })));
    const near = wind(find(".fs-near"), [{ transform: "translate(-34%, 26%) scale(1.5)" }, { transform: "none" }]);
    const sky = wind(find(".fs-aurora"), [{ opacity: 0, transform: "translateX(-5%)" }, { opacity: 0, offset: 0.45 }, { opacity: 1, transform: "translateX(3%)" }]);
    const flake = wind(find(".fs-last-flake"), [{ transform: "translate(90px, -260px)", opacity: 0 }, { transform: "translate(58px, -180px)", opacity: 1, offset: 0.25 }, { transform: "translate(66px, -90px)", offset: 0.6 }, { transform: "none", opacity: 1 }]);
    const mark = wind(find(".fs-initials"), [{ opacity: 0 }, { opacity: 0, offset: 0.7 }, { opacity: 1 }]);
    const doe = find(".fs-doe"), body = find(".fs-doe > span"), puff = find(".fs-breath");
    let acts: Animation[] = [], met = false, seen = false;
    const walk = () => {
      if (met || !doe || !body || !puff) return;
      met = true;
      const ms = USED * RATE;
      acts = [
        body.animate(Array.from({ length: USED }, (_, i) => ({ backgroundPosition: cell(i), offset: i / USED, easing: "steps(1, end)" })).concat([{ backgroundPosition: cell(USED - 1), offset: 1, easing: "linear" }]), { duration: ms, fill: "both" }),
        doe.animate(WAY.map((x, i) => ({ transform: `translateX(${x * 100}%)`, offset: i / (USED - 1) })), { duration: ms, fill: "both" }),
        doe.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, fill: "both" }),
        puff.animate([{ opacity: 0, transform: "translate(0, 0) scale(0.25)" }, { opacity: 0.55, transform: "translate(16%, -6%) scale(0.7)", offset: 0.3 }, { opacity: 0, transform: "translate(60%, -40%) scale(1.5)" }], { duration: 1900, delay: ms + 260, fill: "both", easing: "ease-out" }),
      ];
      if (!seen) acts.forEach((a) => a.pause());
    };
    const stop = going(el, { from: 1, to: 1 }, {
      lag: 90,
      draw: (at) => {
        const q = ease(0.12, 0.92, at);
        scene.to(q); near.to(q); sky.to(at); flake.to(ease(0.55, 0.985, at)); mark.to(at);
        if (at > 0.8) walk();
        if (at > 0.95) arm(el);
      },
      // Out of reach she is behind the branch again, for the next visit.
      leave: () => { acts.forEach((a) => a.cancel()); acts = []; met = false; },
    });
    const calm = whileSeen(el, (s) => { seen = s; for (const a of acts) { if (s && a.playState === "paused") a.play(); else if (!s && a.playState === "running") a.pause(); } });
    return () => { stop(); calm(); scene.end(); near.end(); sky.end(); flake.end(); mark.end(); acts.forEach((a) => a.cancel()); };
  }, [reduced]);
  return (
    <section ref={box} aria-labelledby="fs-closing" className="fs-closing" data-film={reduced ? undefined : ""}>
      <div className="fs-closing-stage">
        <div aria-hidden className="fs-closing-scene">
          <div className="fs-land-move">
            <picture className="fs-land"><source media="(min-width: 760px)" srcSet={ART.dusk.wide} /><img src={ART.dusk.tall} alt="" loading="lazy" /></picture>
            <span className="fs-initials font-serif">{initials}</span>
            <span className="fs-doe"><span /><i className="fs-breath" /></span>
          </div>
          <span className="fs-aurora" />
          <Snow count={46} />
          <span className="fs-near"><img src={ART.bough} width={760} height={570} alt="" loading="lazy" /><i className="fs-last-flake" /></span>
        </div>
        <div className="fs-closing-words">{children}</div>
      </div>
    </section>
  );
}
