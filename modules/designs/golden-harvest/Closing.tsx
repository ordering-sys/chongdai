"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { MadeWith } from "@/modules/guest/components/islands";
import { duskFilm } from "./duskFilm";
import { Drift } from "./Field";
import { serif } from "./fonts";
import { ART, type Names } from "./palette";
import { BackToPhotos } from "./Photographs";
import { Both, Couple } from "./text";

/**
 * The guest has crossed the field and looks back: the shelter, small on its posts, against
 * the setting sun, and the couple's names and thanks in the quiet sky (./duskFilm.ts). In
 * front lies the last sheaf. Without the film the sun is down and the sheaf is tied.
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
    <section ref={reel} id="gh-closing" aria-labelledby="gh-closing-title" className="gh-geo gh-reel gh-closing">
      <div ref={stage} className="gh-stage">
        <div aria-hidden className="gh-low-sky">
          <span className="gh-sky-late" />
          <span className="gh-sky-dusk" />
          <span className="gh-cloud"><i /><i /></span>
          <span className="gh-low"><span className="gh-low-glow" /><span className="gh-low-sun" /><span className="gh-line" /></span>
        </div>
        <div aria-hidden className="gh-back">
          <picture>
            <source media="(min-width: 481px)" srcSet={ART.back.wide} width={2200} height={486} />
            <img src={ART.back.tall} width={1080} height={972} alt="" loading="lazy" decoding="async" />
          </picture>
          <span className="gh-low-glint" />
        </div>
        <span aria-hidden className="gh-dim" />
        <div aria-hidden className="gh-sheaf">
          <img src={ART.stalkA} width={340} height={642} alt="" loading="lazy" decoding="async" className="gh-tie-a" />
          <span className="gh-tie-c"><img src={ART.stalkC} width={280} height={486} alt="" loading="lazy" decoding="async" /></span>
          <span className="gh-bind"><img src={ART.bind} width={200} height={218} alt="" loading="lazy" decoding="async" /></span>
          <img src={ART.sunpair} width={520} height={604} alt="" loading="lazy" decoding="async" className="gh-tie-flower" />
        </div>
        <Drift count={2} />
        <div className="gh-thanks">
          <div className="gh-thanks-words">
            <p><Couple names={names} size="clamp(20px, 7cqw, 31px)" sizeEn="clamp(27px, 9cqw, 42px)" room="var(--pw) - 56px" /></p>
            <h2 id="gh-closing-title" className="mt-[1.6%]">
              <span lang="km" className="block text-[20px] leading-[1.9] font-semibold">សូមអរគុណ</span>
              <span lang="en" className={cn(serif.className, "block text-[24px] leading-[1.4]")}>Thank you</span>
            </h2>
            <p className="mx-auto mt-1 max-w-[320px] text-[16px] text-balance"><Both km="សម្រាប់វត្តមាន និងពរជ័យរបស់លោកអ្នក។" en="For being with us, and for every kind wish." /></p>
            <BackToPhotos className="gh-btn gh-btn-line mx-auto mt-4 w-fit" />
          </div>
          <div className="gh-thanks-end"><MadeWith tone="dark" /></div>
        </div>
      </div>
      <div aria-hidden className="gh-run" />
    </section>
  );
}
