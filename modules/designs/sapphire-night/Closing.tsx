"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { MadeWith } from "@/modules/guest/components/islands";
import { closeFilm } from "./closeFilm";
import { CrownIcon } from "./icons";
import { ART, type Names } from "./palette";
import { Couple } from "./text";

/** The thanks, and under them the two stones that become one (./closeFilm.ts). Without the film the heart is whole. */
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
  const art = { width: 640, height: 610, loading: "lazy", decoding: "async" } as const;
  return (
    <section ref={reel} aria-labelledby="sn-closing-title" className="sn-geo sn-closing">
      <div ref={stage} className="sn-closing-stage">
        <span aria-hidden className="sn-last-sky" />
        <span aria-hidden className="sn-last-dusk" />
        <div className="sn-thanks">
          <h2 id="sn-closing-title" className="text-[#F3D795]">
            <span lang="km" className="block font-moul text-[clamp(20px,calc(var(--ph)*0.028),30px)] leading-[1.95]">សូមអរគុណ</span>
            <span lang="en" className="block font-serif text-[clamp(20px,calc(var(--ph)*0.03),32px)] leading-[1.4] text-balance italic">Thank you for celebrating with us</span>
          </h2>
          <p className="mt-1"><Couple names={names} size="clamp(20px, var(--ph) * 0.032, 36px)" sizeEn="clamp(28px, var(--ph) * 0.048, 54px)" room="var(--pw) - 48px" /></p>
        </div>
        <div aria-hidden className="sn-heart">
          <span className="sn-heart-shine" />
          <img src={ART.heart.set} {...art} alt="" className="sn-heart-set" />
          <img src={ART.heart.left} {...art} alt="" className="sn-half" data-side="left" />
          <img src={ART.heart.right} {...art} alt="" className="sn-half" data-side="right" />
        </div>
        <span aria-hidden className="sn-last-lily" data-side="left"><img src={ART.lily.pad} width={520} height={393} alt="" loading="lazy" decoding="async" /><img src={ART.lily.wide} width={680} height={450} alt="" loading="lazy" decoding="async" /></span>
        <span aria-hidden className="sn-last-lily" data-side="right"><img src={ART.lily.pad} width={520} height={393} alt="" loading="lazy" decoding="async" /><img src={ART.lily.open} width={440} height={448} alt="" loading="lazy" decoding="async" /></span>
        <div className="sn-last-ways">
          <a href="#invitation" className="sn-btn sn-btn-line"><CrownIcon size={22} /><span lang="km">ទៅខាងលើ</span><span lang="en">To the top</span></a>
          <MadeWith tone="dark" />
        </div>
      </div>
      <div aria-hidden className="sn-run" />
    </section>
  );
}
