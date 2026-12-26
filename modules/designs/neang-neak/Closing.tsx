"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { MadeWith } from "@/modules/guest/components/islands";
import { closeFilm } from "./closeFilm";
import { serif } from "./fonts";
import { RisingPearlIcon } from "./icons";
import { ART, initial, type Names } from "./palette";
import { BackToPhotos } from "./Photographs";
import { Picture } from "./Pictures";
import { Both, Couple } from "./text";

/**
 * "The Eternal Pearl": low over the evening pool, the couple's names and thanks, and under them
 * two wakes that come from both sides, meet, and close into one gold ring round a pearl with
 * their mark on it (./closeFilm.ts). Without the film the ring is closed and the pearl is there.
 */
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
    <section ref={reel} id="nn-closing" aria-labelledby="nn-closing-title" className="nn-geo nn-reel nn-closing">
      <div ref={stage} className="nn-stage">
        <div aria-hidden className="nn-far"><Picture art="pool" className="nn-pool" /></div>
        <span aria-hidden className="nn-dawn" />
        <div aria-hidden className="nn-ring">
          <span className="nn-ring-glow" />
          <svg viewBox="-100 -100 200 200">
            <path pathLength="1" className="nn-wake" d="M-1100-130C-600-110-300 36-172 36C-124 36-100 19-100 0" />
            <path pathLength="1" className="nn-wake" d="M1100-150C600-140 300-36 172-36C124-36 100-19 100 0" />
            <path pathLength="1" className="nn-round" d="M-100 0A100 33 0 0 1 100 0" />
            <path pathLength="1" className="nn-round" d="M100 0A100 33 0 0 1-100 0" />
            <path pathLength="1" className="nn-round-low" d="M-122 4A122 42 0 0 0 122 4" />
          </svg>
          <span className="nn-last-pearl">
            <img src={ART.pearl} width={360} height={369} alt="" loading="lazy" decoding="async" className="nn-last-mirror" />
            <img src={ART.pearl} width={360} height={369} alt="" loading="lazy" decoding="async" />
            <span className="nn-mark">
              <span lang="km" className="font-moul">{initial(names.groomKm)}<i>&amp;</i>{initial(names.brideKm)}</span>
              <span lang="en" className={serif.className}>{initial(names.groomEn)}<i>&amp;</i>{initial(names.brideEn)}</span>
            </span>
          </span>
        </div>
        <span aria-hidden className="nn-last-lily">
          <img src={ART.lily} width={1150} height={808} alt="" loading="lazy" decoding="async" className="nn-lily-mirror" />
          <img src={ART.lily} width={1150} height={808} alt="" loading="lazy" decoding="async" />
        </span>
        <div className="nn-thanks">
          <div className="nn-thanks-words">
            <p><Couple names={names} size="clamp(20px, 7.4cqw, 33px)" sizeEn="clamp(30px, 10.5cqw, 50px)" room="var(--pw) - 56px" /></p>
            <h2 id="nn-closing-title" className="mt-[1.6%] text-[#FFE8B9]">
              <span lang="km" className="block text-[20px] leading-[1.9] font-semibold">សូមអរគុណ</span>
              <span lang="en" className={cn(serif.className, "block text-[26px] leading-[1.4]")}>Thank you</span>
            </h2>
            <p className="mx-auto mt-1 max-w-[320px] text-[16px] text-balance"><Both km="សម្រាប់វត្តមាន និងពរជ័យរបស់លោកអ្នក។" en="For being with us, and for every kind wish." /></p>
          </div>
          <div className="nn-thanks-end">
            <div className="nn-last-ways">
              <a href="#invitation" className="nn-btn nn-btn-line"><RisingPearlIcon size={22} /><span lang="km" className="leading-[1.75]">ទៅខាងលើ</span><span lang="en">To the top</span></a>
              <BackToPhotos className="nn-btn nn-btn-line" />
            </div>
            <MadeWith tone="dark" />
          </div>
        </div>
      </div>
      <div aria-hidden className="nn-run" />
    </section>
  );
}
