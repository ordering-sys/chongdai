"use client";
/* eslint-disable @next/next/no-img-element -- static art; hidden on phones, so the lazy images are never fetched there */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ease, journey, wind } from "./film";
import { ART } from "./palette";

/**
 * Wide screens (tablets and computers): the shore fills the window behind the invitation's column and
 * turns from morning to sunset as the page is read, and back again. Phones never see it.
 */
export function OceanBackdrop() {
  const box = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const evening = wind(el.querySelector(".ov-dusk"), [{ opacity: 0 }, { opacity: 1 }]);
    const stop = journey(el, { lag: 160, draw: (q) => evening.to(ease(0.45, 1, q)) });
    return () => { stop(); evening.end(); };
  }, [reduced]);
  return (
    <span ref={box} className="absolute inset-0 hidden overflow-hidden min-[481px]:block">
      <img src={ART.oceanWide} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <img src={ART.sunsetWide} alt="" loading="lazy" className="ov-dusk absolute inset-0 size-full object-cover opacity-0" />
      <span className="absolute inset-0 bg-[#FCFBF7]/15" />
    </span>
  );
}
