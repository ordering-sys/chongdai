"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { MadeWith } from "@/modules/guest/components/islands";
import { closeFilm } from "./closeFilm";
import { LotusIcon } from "./icons";
import { ART, type Names } from "./palette";
import { Couple } from "./text";

/** A bead of dew: the leaf under it seen upside down and larger, its own shadow, and the sun in it. `flower`: a small reflection of the bloom. */
export function Dew({ className, flower = false }: { className?: string; flower?: boolean }) {
  return <span aria-hidden className={className}><i className="gl-dew-body">{flower && <img src={ART.fullSmall} width={300} height={225} alt="" loading="lazy" />}</i></span>;
}

/** The opening's leaf again. Its bead of dew runs down a vein to the tip as the names and the thanks come into view (./closeFilm.ts). Without the film it is there already. */
export function Closing({ names }: { names: Names }) {
  const reel = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    whole.dataset.film = "";
    const stop = closeFilm(whole, scene);
    return () => { stop(); delete whole.dataset.film; };
  }, [reduced]);
  return (
    <section ref={reel} aria-labelledby="gl-closing-title" className="gl-geo gl-closing">
      <div ref={stage} className="gl-closing-stage">
        <span aria-hidden className="gl-last-light" />
        <div aria-hidden className="gl-broad"><img src={ART.leaf} width={1000} height={1013} alt="" loading="lazy" decoding="async" /><Dew flower className="gl-dew" /></div>
        <div className="gl-thanks">
          <h2 id="gl-closing-title" className="text-[#6F5418]">
            <span lang="km" className="block font-moul text-[clamp(20px,calc(var(--ph)*0.028),30px)] leading-[1.95]">សូមអរគុណ</span>
            <span lang="en" className="block font-serif text-[clamp(20px,calc(var(--ph)*0.03),32px)] leading-[1.4] text-balance italic">Thank you for celebrating with us</span>
          </h2>
          <p className="mt-1"><Couple names={names} size="clamp(20px, var(--ph) * 0.032, 36px)" sizeEn="clamp(28px, var(--ph) * 0.048, 54px)" room="var(--pw) - 48px" /></p>
        </div>
        <div className="gl-last-ways">
          <a href="#invitation" className="gl-btn gl-btn-line"><LotusIcon size={22} /><span lang="km">ទៅខាងលើ</span><span lang="en">To the top</span></a>
          <MadeWith />
        </div>
      </div>
      <div aria-hidden className="gl-run" />
    </section>
  );
}
