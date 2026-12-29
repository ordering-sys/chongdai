"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { MadeWith } from "@/modules/guest/components/islands";
import { PearlStrand } from "./art";
import { arm, ease, going, wind } from "./film";
import { OceanScene } from "./Ocean";
import { ART, OV, fitWords } from "./palette";
import { Rise } from "./Rise";

const last = (s: string) => s.split(" ").at(-1) || s;

/**
 * Chapter 12, Forever Begins ("The Last Wave"): the thanks and the couple's names stand in the clear
 * evening sky, the sun sits on the horizon below them, and as the page ends one last narrow wave
 * comes up the sand with the sunset on its edge. Scrolling up draws it back. The scene hangs from
 * the page's foot and the words keep above its horizon (ocean.css), so the sun is never behind them.
 * Arriving here arms the light on the hero's pearl arch.
 */
export function OvClosing({ groomEn, brideEn, groomKm, brideKm }: { groomEn: string; brideEn: string; groomKm: string; brideKm: string }) {
  const box = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const wave = wind(el.querySelector(".ov-last-wave"), [{ transform: "translate3d(7%, -46%, 0)", opacity: 0 }, { transform: "translate3d(4%, -28%, 0)", opacity: 0.85, offset: 0.35 }, { transform: "none", opacity: 1 }]);
    const wet = wind(el.querySelector(".ov-last-wet"), [{ opacity: 0 }, { opacity: 0.75 }]);
    const sky = wind(el.querySelector(".ov-evening"), [{ transform: "scale(1.14)" }, { transform: "none" }]);
    const bloom = wind(el.querySelector(".ov-last-bloom"), [{ transform: "translate3d(60%, 24%, 0) rotate(38deg)" }, { transform: "rotate(-16deg)" }]);
    const dusk = going(el, { from: 1, to: 1 }, { lag: 130, draw: (q) => { sky.to(ease(0, 1, q)); bloom.to(ease(0.45, 1, q)); } });
    // It ends with the page.
    const shore = el.querySelector<HTMLElement>(".ov-last-shore");
    const stop = shore ? going(shore, { from: 1, to: 1.02 }, { lag: 110, draw: (q) => { wave.to(ease(0, 0.97, q)); wet.to(ease(0.4, 1, q)); if (q > 0.93) arm(el); } }) : undefined;
    return () => { stop?.(); dusk(); sky.end(); bloom.end(); wave.end(); wet.end(); };
  }, [reduced]);
  return (
    <section ref={box} aria-labelledby="ov-closing" className="ov-closing" style={{ color: OV.deep }}>
      <div aria-hidden className="ov-evening"><OceanScene scene="sunset" /></div>
      <span aria-hidden className="ov-last-shore">
        <img src={ART.wetSand} alt="" loading="lazy" className="ov-last-wet" />
        <img src={ART.foam} alt="" loading="lazy" className="ov-last-wave" />
      </span>
      <img src={ART.hibiscusSide} alt="" aria-hidden loading="lazy" className="ov-last-bloom" />
      <div className="relative flex flex-col items-center px-8 text-center">
        <Rise from="swing" hold="flex w-full justify-center" className="flex w-[66%] justify-center"><PearlStrand className="w-full" /></Rise>
        <Rise hold="mt-6"><h2 id="ov-closing" className="flex flex-col items-center">
          <span lang="km" className="font-moul text-[22px] leading-[1.9]">សូមអរគុណ</span>
          <span lang="en" className="font-serif text-[36px] leading-tight italic">Thank you</span>
        </h2></Rise>
        <Rise late={1} hold="mt-3">
        <p lang="km" className="max-w-[310px] text-[15px] leading-[1.9]">ការចូលរួម និងពរជ័យរបស់លោកអ្នក គឺជាកិត្តិយសដ៏ធំធេងសម្រាប់ពួកយើង។</p>
        <p lang="en" className="max-w-[310px] font-serif text-[18px] leading-relaxed">Your presence and your blessings mean the world to us.</p>
        </Rise>
        <Rise late={2} hold="mt-6 w-full"><p>
          <span lang="km" className="block font-moul text-[clamp(18px,5.6vw,23px)] leading-[1.9] wrap-anywhere">{last(groomKm)} &amp; {last(brideKm)}</span>
          <span lang="en" className="block font-serif leading-tight wrap-anywhere" style={{ fontSize: fitWords("32px", `${last(groomEn)} ${last(brideEn)}`, "min(100vw, 480px) - 64px") }}>{last(groomEn)} &amp; {last(brideEn)}</span>
        </p></Rise>
      </div>
      <div className="ov-made"><MadeWith tone="dark" /></div>
    </section>
  );
}
