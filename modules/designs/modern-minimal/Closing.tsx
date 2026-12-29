"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going, wind } from "./film";
import { ART } from "./palette";
import { arm } from "./trip";

/**
 * "One Last Blossom": the whole cluster of three jasmines across the page, then a thank-you and the
 * couple's names. The cluster rises into its place as the guest arrives and sinks back on the way
 * up. A few loose petals fall from it once each time the guest arrives, behind the words. Arriving
 * also arms the leaf at the top (./trip.ts).
 */
/** Each petal: where it starts across the page (%), how far it drifts (px), its size, turn, delay and time (ms). */
const PETALS = [[12, 46, 30, 200, 0, 4200], [78, -58, 34, -260, 260, 4600], [44, 34, 24, 320, 620, 3900], [90, -40, 26, 180, 1000, 4300], [26, 62, 36, -220, 1250, 4800], [62, -36, 28, 280, 1600, 4100], [6, 70, 25, -300, 1900, 4500], [52, -64, 32, 240, 2200, 4400]];

export function Closing({ km, en }: { km: string; en: string }) {
  const box = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const cluster = wind(el.querySelector(".jm-last-bouquet"), [{ transform: "translate3d(0, 90px, 0) scale(1.12)" }, { transform: "none" }]);
    const air = el.querySelector<HTMLElement>(".jm-petals");
    let falling: Animation[] = [], fallen = false;
    const fall = () => {
      const deep = air?.offsetHeight ?? 0;
      falling = [...(air?.children ?? [])].map((e, i) => {
        const [, x, , turn, delay, duration] = PETALS[i], at = (q: number, side: number, opacity: number) => ({ offset: q, opacity, transform: `translate3d(${x * side}px, ${deep * q}px, 0) rotate(${turn * q}deg)` });
        return e.animate([at(0, 0, 0), at(0.12, 0.5, 1), at(0.35, -0.3, 1), at(0.62, 0.9, 1), at(0.86, 0.35, 1), at(1, 0.8, 0)], { duration, delay, easing: "linear" });
      });
    };
    const stop = going(el, { from: 1, to: 0.94 }, {
      lag: 110,
      draw: (at) => {
        cluster.to(ease(0, 0.7, at));
        if (at > 0.97) arm(el);
        if (at > 0.7 && !fallen) { fallen = true; fall(); }
        if (at < 0.15) fallen = false;
      },
    });
    return () => { stop(); cluster.end(); for (const f of falling) f.cancel(); };
  }, [reduced]);
  return (
    <section ref={box} aria-labelledby="jm-closing-title" className="jm-closing">
      <div aria-hidden className="jm-petals">
        {PETALS.map(([left, , width], i) => <img key={left} src={ART.petals[i % 2]} alt="" loading="lazy" style={{ left: `${left}%`, width }} />)}
      </div>
      <div aria-hidden className="jm-last"><img src={ART.bouquet} width={960} height={1005} alt="" loading="lazy" className="jm-last-bouquet" /></div>
      <h2 id="jm-closing-title" className="text-[var(--jm-accent)]">
        <span lang="km" className="block font-moul text-[25px] leading-[1.9]">សូមអរគុណ</span>
        <span lang="en" className="block font-serif text-[40px] leading-[1.25] italic">Thank you</span>
      </h2>
      <p className="mt-1 wrap-anywhere">
        <span lang="km" className="block font-moul text-[18px] leading-[1.9]">{km}</span>
        <span lang="en" className="block font-serif text-[24px] leading-[1.4]">{en}</span>
      </p>
    </section>
  );
}
