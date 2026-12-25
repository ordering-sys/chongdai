"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { MadeWith } from "@/modules/guest/components/islands";
import { Courtyard, Drift, Ledge } from "./Courtyard";
import { duskFilm } from "./duskFilm";
import { serif } from "./fonts";
import { ART, type Names } from "./palette";
import { Seal } from "./Panels";
import { BackToPhotos } from "./Photographs";
import { Both, Couple } from "./text";

/**
 * "The Magnolia at Dusk": the first scene's courtyard once more, held still while evening
 * comes (./duskFilm.ts). The seal rests on the ledge beside one petal, with the names and the
 * thanks in the quiet sky above them. Without the film it is evening from the start.
 */
export function Closing({ names }: { names: Names }) {
  const reel = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    whole.dataset.film = "";
    const stop = duskFilm(whole, scene);
    return () => { stop(); delete whole.dataset.film; };
  }, [reduced]);

  return (
    <section ref={reel} id="ed-closing" aria-labelledby="ed-closing-title" className="ed-geo ed-reel ed-closing">
      <div ref={stage} className="ed-stage">
        <Courtyard time="day" />
        <Courtyard time="dusk" />
        <span aria-hidden className="ed-amber" />
        <div className="ed-near">
          <Ledge />
        </div>
        <span aria-hidden className="ed-dim" />
        <div className="ed-near">
          <Seal className="ed-resting" eager={false} />
          <img src={ART.petalRest} width={420} height={247} alt="" aria-hidden loading="lazy" decoding="async" className="ed-last-petal" />
          <img src={ART.petal} width={200} height={134} alt="" aria-hidden loading="lazy" decoding="async" className="ed-last-fall" />
        </div>
        <Drift count={3} />
        <div className="ed-thanks">
          <div className="ed-thanks-words">
            <p><Couple names={names} size="clamp(20px, 7cqw, 31px)" sizeEn="clamp(31px, 10.6cqw, 48px)" room="var(--pw) - 56px" /></p>
            <h2 id="ed-closing-title" className="mt-[1.6%]">
              <span lang="km" className="block text-[20px] leading-[1.9] font-semibold">សូមអរគុណ</span>
              <span lang="en" className={cn(serif.className, "block text-[27px] leading-[1.3]")}>Thank you</span>
            </h2>
            <p className="mx-auto mt-1 max-w-[320px] text-[16px] text-balance"><Both km="សម្រាប់វត្តមាន និងពរជ័យរបស់លោកអ្នក។" en="For your company, and for every kind wish." /></p>
          </div>
          <div className="ed-thanks-end">
            <BackToPhotos className="ed-btn ed-btn-line mx-auto w-fit" />
            <div className="mt-1.5"><MadeWith tone="dark" /></div>
          </div>
        </div>
      </div>
      <div aria-hidden className="ed-run" />
    </section>
  );
}
