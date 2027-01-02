"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Butterfly } from "./Butterfly";
import { drawn, ease, going, viewOf, wind } from "./film";
import { along, facing, turns } from "./flight";
import { ART } from "./palette";
import { Petals } from "./Petals";
import { whileSeen } from "./quiet";
import { arm } from "./trip";

/** The pair's way from the sweet peas close by to the low sun, by the scroll: places in the column's width and the screen's height, and how near they still are. */
const WAY = [
  [[24, 79, 1], [32, 66, 1.12], [66, 56, 0.8], [62, 66, 0.52], [46, 64, 0.34], [47, 60, 0.2]],
  [[78, 80, 1], [74, 68, 1.04], [36, 62, 0.72], [42, 69, 0.47], [56, 62, 0.31], [53.5, 61.5, 0.18]],
];

/**
 * The farewell, in the golden afternoon: the two butterflies leave the last sweet peas, cross once and fly off side by
 * side into the light, smaller and smaller; the stems spring back. Scrolling up brings them back to the flowers. At
 * the end the picture is still. Arriving also arms the greeting at the top (./trip.ts).
 */
export function Closing({ children }: { children: ReactNode }) {
  const box = useRef<HTMLElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const tall = viewOf(el) / (el.offsetWidth || 1);
    const pair = [...el.querySelectorAll<HTMLElement>(".bw-away")].map((a, i) => {
      const path = (t: number) => along(WAY[i], t), heads = turns(path, 120, tall);
      return { a, move: wind(a, drawn((t) => { const [x, y, s] = path(t); return { transform: `translate3d(${x.toFixed(2)}cqw, calc(var(--ph) * ${(y / 100).toFixed(4)}), 0) scale(${s.toFixed(3)})` }; }, 120)), turn: wind(a.firstElementChild, drawn((t) => ({ transform: `rotate(${heads[Math.round(t * 120)].toFixed(1)}deg)` }), 120)) };
    });
    const face = facing(pair.map((p) => p.a));
    const stems = wind(el.querySelector(".bw-bank"), [{ transform: "skewX(3.5deg)" }, { transform: "skewX(-2deg)", offset: 0.24 }, { transform: "skewX(0.8deg)", offset: 0.34 }, { transform: "none", offset: 0.44 }, { transform: "none" }]);
    const sun = wind(el.querySelector(".bw-sun"), [{ opacity: 0, transform: "scale(0.7)" }, { opacity: 1, transform: "none" }]);
    const stop = going(el, { from: 0.55, to: 1 }, {
      lag: 110,
      draw: (at) => {
        face.look(at);
        const q = ease(0.12, 1, at) * 0.4 + 0.6 * Math.max(0, (at - 0.12) / 0.88);
        for (const p of pair) { p.move.to(q); p.turn.to(q); }
        stems.to(q);
        sun.to(ease(0.1, 0.9, at));
        if (at > 0.95) arm(el);
      },
    });
    return () => { stop(); for (const p of pair) { p.move.end(); p.turn.end(); } for (const w of [stems, sun]) w.end(); };
  }, [reduced]);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    return whileSeen(el, (seen) => el.toggleAttribute("data-live", seen));
  }, []);
  return (
    <section ref={box} aria-labelledby="bw-closing" className="bw-closing" data-film={reduced ? undefined : ""}>
      <div className="bw-closing-stage">
        <span aria-hidden className="bw-sun" />
        <Petals />
        <img src={ART.bank} width={1040} height={559} alt="" loading="lazy" className="bw-bank" />
        {(["a", "b"] as const).map((kind) => <span key={kind} aria-hidden className="bw-away" data-kind={kind}><span><Butterfly kind={kind} mood="fly" /></span></span>)}
        <div className="bw-closing-words">{children}</div>
      </div>
    </section>
  );
}
