"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { MadeWith } from "@/modules/guest/components/islands";
import { closeFilm } from "./closeFilm";
import { serif } from "./fonts";
import { RisingIcon } from "./icons";
import { ART, type Names } from "./palette";
import { BackToPhotos } from "./Photographs";
import { Kite, Picture } from "./Pictures";
import { Both, Couple } from "./text";

const plant = { loading: "lazy", decoding: "async" } as const;

/**
 * "One Reel": a quiet meadow in clear afternoon light. Both lines come down out of the sky and
 * meet on one bamboo reel, and a morning glory climbs its post as the guest scrolls
 * (./closeFilm.ts). Far up both kites are still flying. It stays day. Without the film the vine
 * is grown and everything is there.
 */
export function Closing({ names }: { names: Names }) {
  const reel = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene) return;
    if (!reduced) whole.dataset.film = "";
    const stop = closeFilm(whole, scene, !!reduced);
    return () => { stop(); delete whole.dataset.film; };
  }, [reduced]);

  return (
    <section ref={reel} id="kk-closing" aria-labelledby="kk-closing-title" className="kk-geo kk-reel kk-closing">
      <div ref={stage} className="kk-stage">
        <div aria-hidden className="kk-land"><Picture art="meadow" /></div>
        <canvas aria-hidden className="kk-lines" />
        <Kite name="red" /><Kite name="white" />
        <div aria-hidden className="kk-reel-post">
          <img src={ART.reel} width={480} height={839} {...plant} alt="" className="kk-reel-art" />
          <svg viewBox="0 0 480 839" className="kk-vine">
            {/* The vine goes round the post: what lies behind it is left out. */}
            <path pathLength="1" d="M150 830C180 770 300 770 306 706" /><path pathLength="1" d="M206 700C178 640 214 610 262 596S318 560 298 520" /><path pathLength="1" d="M212 500C176 452 196 412 246 396S330 352 304 300M210 352C198 326 186 316 168 308M206 350C176 338 158 322 134 310" /><path pathLength="1" className="kk-tendril" d="M304 300C330 262 380 262 392 292S372 330 358 312 372 284 388 296" />
          </svg>
          {[1, 2, 3, 4, 5].map((i) => <img key={i} src={ART.leaf} width={260} height={264} {...plant} alt="" data-leaf={i} className="kk-vine-leaf" />)}
          <img src={ART.buds} width={170} height={202} {...plant} alt="" className="kk-vine-buds" />
          <img src={ART.bloomSide} width={340} height={245} {...plant} alt="" data-bloom="1" className="kk-vine-bloom" />
          <img src={ART.bloom} width={320} height={305} {...plant} alt="" data-bloom="2" className="kk-vine-bloom" />
          {/* The post stands in the grass, not on it. */}
          <img src={ART.grass} width={1500} height={750} {...plant} alt="" className="kk-tuft" />
        </div>
        <span aria-hidden className="kk-grass" data-row="back"><img src={ART.grass} width={1500} height={750} {...plant} alt="" /></span>
        <span aria-hidden className="kk-grass" data-row="front"><img src={ART.grass} width={1500} height={750} {...plant} alt="" /></span>
        <div className="kk-thanks">
          <div className="kk-thanks-words">
            <p className="mx-auto max-[759px]:max-w-[62cqw]"><Couple names={names} size="clamp(20px, 7cqw, 33px)" sizeEn="clamp(29px, 9.6cqw, 48px)" room="var(--pw) * 0.56" /></p>
            <h2 id="kk-closing-title" className="mt-[2%]">
              <span lang="km" className="block text-[20px] leading-[1.9] font-semibold">សូមអរគុណ</span>
              <span lang="en" className={cn(serif.className, "block text-[26px] leading-[1.4]")}>Thank you</span>
            </h2>
            <p className="mx-auto mt-1 max-w-[min(290px,58cqw)] text-[16px] text-balance"><Both km="សម្រាប់វត្តមាន និងពរជ័យរបស់លោកអ្នក។" en="For being with us, and for every kind wish." /></p>
          </div>
          <div className="kk-thanks-end">
            <div className="kk-last-ways">
              <a href="#invitation" className="kk-btn kk-btn-paper"><RisingIcon size={22} /><span lang="km" className="leading-[1.75]">ទៅខាងលើ</span><span lang="en">To the top</span></a>
              <BackToPhotos className="kk-btn kk-btn-paper" />
            </div>
            <div className="kk-made"><MadeWith /></div>
          </div>
        </div>
      </div>
      <div aria-hidden className="kk-run" />
    </section>
  );
}
