"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { Butterfly } from "./Butterfly";
import { drawn, ease, going, wind } from "./film";
import { along, facing, turns } from "./flight";
import { ART } from "./palette";
import { whileSeen } from "./quiet";

/**
 * The family's letter, folded and sealed: as it comes up the screen the butterfly leaves the seal and the fold turns
 * back over the letter's upper edge, and it all closes again the same way. Unfolded is its settled state: with
 * less motion, or without scripts, nothing ever covers a word.
 */
export function Letter({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const flap = wind(el.querySelector(".bw-flap"), [{ transform: "rotateX(0deg)" }, { transform: "rotateX(178deg)" }]);
    const shade = wind(el.querySelector(".bw-flap-shade"), [{ opacity: 0.5 }, { opacity: 0.16, offset: 0.5 }, { opacity: 0 }]);
    const flyer = el.querySelector(".bw-seal-fly"), way = [[0, 0, 1], [5, -70, 1.12], [26, -160, 1.3], [84, -300, 1.55]], path = (t: number) => along(way, t), heads = turns(path, 40, 100 / (el.offsetWidth + 32));
    const fly = wind(flyer, drawn((t) => { const [x, y, s] = path(t); return { transform: `translate3d(${x.toFixed(2)}cqw, ${y.toFixed(1)}px, 0) rotate(${(heads[Math.round(t * 40)] * Math.min(1, t * 8)).toFixed(1)}deg) scale(${s.toFixed(3)})`, opacity: 1 }; }, 40)), face = facing(flyer ? [flyer] : []);
    el.setAttribute("data-film", "");
    const stop = going(el, { from: 0.96, to: 0.34, edge: "top" }, { lag: 80, draw: (at) => { face.look(at, at > 0.14); fly.to(ease(0.1, 1, at)); const q = ease(0.3, 0.94, at); flap.to(q); shade.to(q); } });
    const live = whileSeen(el, (seen) => el.toggleAttribute("data-live", seen));
    return () => { stop(); live(); el.removeAttribute("data-film"); for (const w of [flap, shade, fly]) w.end(); };
  }, [reduced]);
  return (
    <div ref={box} className="bw-folded-letter">
      <div className="bw-sheet bw-paper">{children}</div>
      <span aria-hidden className="bw-flap-shade" />
      <span aria-hidden className="bw-flap">
        <i className="bw-flap-front" /><i className="bw-flap-back" />
        <img src={ART.seal} width={280} height={280} alt="" loading="lazy" className="bw-seal" />
      </span>
      {!reduced && <span aria-hidden className="bw-seal-fly"><Butterfly kind="a" mood="fly" /></span>}
    </div>
  );
}
