"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { MadeWith } from "@/modules/guest/components/islands";
import { duskFilm } from "./duskFilm";
import { serif } from "./fonts";
import { Garden, Wall } from "./Gate";
import { ART, type Names } from "./palette";
import { BackToPhotos } from "./Photographs";
import { Both, Couple } from "./text";

/** The cord from the page's middle, where the reply let it go, over to the lantern it carries. */
function hang(stage: HTMLElement) {
  const svg = stage.querySelector<SVGSVGElement>(".sp-hanging")!, lantern = stage.querySelector<HTMLElement>(".sp-lantern")!;
  const draw = () => {
    const c = stage.offsetWidth / 2, x = lantern.offsetLeft + lantern.offsetWidth / 2, y = lantern.offsetTop + 4;
    for (const p of svg.querySelectorAll("path")) p.setAttribute("d", `M${c} -4 C${c} ${y * 0.62} ${x} ${y * 0.12} ${x} ${y}`);
  };
  const sizes = new ResizeObserver(draw);
  for (const el of [stage, lantern]) sizes.observe(el);
  return () => sizes.disconnect();
}

/**
 * "The Last Lantern": the first screen's gate once more, held still while evening comes
 * (./duskFilm.ts). The cord that tied the scroll now carries one lantern and ends in a knot
 * beneath it; the names and the thanks stand in the quiet of the gate. The scroll is never
 * rolled up again. Without the film it is
 * evening from the start.
 */
export function Closing({ names }: { names: Names }) {
  const reel = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => (stage.current ? hang(stage.current) : undefined), []);
  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    whole.dataset.film = "";
    const stop = duskFilm(whole, scene);
    return () => { stop(); delete whole.dataset.film; };
  }, [reduced]);

  return (
    <section ref={reel} id="sp-closing" aria-labelledby="sp-closing-title" className="sp-geo sp-reel sp-closing">
      <div ref={stage} className="sp-stage">
        <Garden time="day" />
        <Garden time="dusk" />
        <span aria-hidden className="sp-paving" />
        <span aria-hidden data-time="dusk" className="sp-paving" />
        <Wall time="day" far />
        <Wall time="dusk" far />
        <span aria-hidden className="sp-lamplight" />
        <svg aria-hidden className="sp-hanging"><path data-draw="" pathLength={1} className="sp-thread-shade" /><path data-draw="" pathLength={1} className="sp-thread-cord" /></svg>
        <div aria-hidden className="sp-lantern">
          <span className="sp-lantern-glow" />
          <span className="sp-lantern-tail"><img src={ART.knot} width={220} height={220} alt="" loading="lazy" decoding="async" /><img src={ART.tassel} width={110} height={342} alt="" loading="lazy" decoding="async" /></span>
          <img src={ART.lanternOff} width={520} height={541} alt="" loading="lazy" decoding="async" />
          <img src={ART.lanternOn} width={520} height={541} alt="" loading="lazy" decoding="async" className="sp-lantern-on" />
        </div>
        <div className="sp-thanks">
          <p><Couple names={names} size="calc(var(--gate) * 0.082)" sizeEn="calc(var(--gate) * 0.135)" room="var(--gate) * 0.74" floor={16} /></p>
          <h2 id="sp-closing-title" className="mt-[2.4%]">
            <span lang="km" className="block text-[19px] leading-[1.9] font-semibold text-[#f2c479]">សូមអរគុណ</span>
            <span lang="en" className={cn(serif.className, "block text-[27px] leading-[1.3] text-[#f2c479]")}>Thank you</span>
          </h2>
          <p className="mx-auto max-w-[82%] text-[15.5px] text-balance"><Both km="សម្រាប់វត្តមាន និងពរជ័យរបស់លោកអ្នក។" en="For your company, and for every kind wish." /></p>
        </div>
        <img src={ART.petal} width={120} height={86} alt="" aria-hidden loading="lazy" decoding="async" className="sp-last-petal" />
        <div className="sp-ends">
          <BackToPhotos className="sp-btn sp-btn-line mx-auto w-fit" />
          <div className="mt-1.5"><MadeWith tone="dark" /></div>
        </div>
      </div>
      <div aria-hidden className="sp-run" />
    </section>
  );
}
