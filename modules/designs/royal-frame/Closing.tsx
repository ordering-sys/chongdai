"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, going } from "./film";
import { ART, type Names } from "./palette";
import { Couple, Gem } from "./text";
import { arm } from "./trip";

/**
 * "The Joined Corners". The letter's two gold margin lines turn the corner at the foot of the
 * page and run towards each other until they meet at a diamond under the couple's names, with
 * one orchid bud beside it. Upwards they draw back the same way. Once met, they arm the light
 * at the top (./trip.ts). Without the film they have met already.
 */
export function Closing({ names }: { names: Names }) {
  const box = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const one = (name: string) => el.querySelector<HTMLElement>(name)!;
    const lines = [...el.querySelectorAll<HTMLElement>(".rf-joint > i")], gem = one(".rf-gem"), lit = one(".rf-lit"), bud = one(".rf-last-bud"), words = one(".rf-thanks");
    const stop = going(el, { from: 0.92, to: 0.86 }, {
      draw: (at) => {
        const meet = ease(0.2, 0.86, at), close = ease(0.78, 0.94, at), read = ease(0, 0.42, at);
        for (const l of lines) l.style.scale = `${meet} 1`;
        gem.style.scale = `${close}`;
        gem.style.rotate = `${((1 - close) * -90).toFixed(1)}deg`;
        lit.style.opacity = `${ease(0.88, 1, at)}`;
        bud.style.opacity = `${ease(0.55, 0.8, at)}`;
        bud.style.transform = `translate3d(${((1 - ease(0.55, 0.96, at)) * 26).toFixed(1)}px, ${((1 - ease(0.55, 0.96, at)) * 16).toFixed(1)}px, 0) rotate(${((1 - ease(0.55, 0.96, at)) * 16).toFixed(1)}deg)`;
        words.style.opacity = `${0.15 + 0.85 * read}`;
        words.style.transform = `translate3d(0, ${((1 - read) * 28).toFixed(1)}px, 0)`;
        if (at > 0.97) arm(el);
      },
    });
    return () => { stop(); for (const e of [...lines, gem, lit, bud, words]) e.removeAttribute("style"); };
  }, [reduced]);
  return (
    <section ref={box} aria-labelledby="rf-closing-title" className="rf-closing">
      <div className="rf-thanks">
        <h2 id="rf-closing-title" className="text-[var(--rf-bg)]">
          <span lang="km" className="block font-moul text-[23px] leading-[1.95]">សូមអរគុណ</span>
          <span lang="en" className="block font-serif text-[27px] leading-[1.4] text-balance italic">Thank you for celebrating with us</span>
        </h2>
        <p className="mt-2"><Couple names={names} size="clamp(22px, 7cqw, 38px)" sizeEn="clamp(32px, 10cqw, 58px)" room="min(100cqw, 720px) - 96px" /></p>
      </div>
      <div aria-hidden className="rf-joint">
        <i data-side="left" /><i data-side="right" />
        <Gem />
        <img src={ART.half} width={300} height={358} alt="" loading="lazy" className="rf-last-bud" />
      </div>
    </section>
  );
}
