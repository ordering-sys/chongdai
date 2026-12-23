"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useRef } from "react";
import { useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { MadeWith } from "@/modules/guest/components/islands";
import { Firefly, KmName, Petal } from "./art";
import { serif } from "./fonts";
import { GalleryIcon } from "./icons";
import { ART, fitWords, type Names } from "./palette";
import { Sprays } from "./Scene";
import { usePausedOffscreen } from "./usePausedOffscreen";

/**
 * The same view of the pond, later in the night. The light that opened the page goes
 * back to its branch once, its reflection first to dim; the thanks are there all along.
 */
export function Closing({ names, hasGallery }: { names: Names; hasGallery: boolean }) {
  const opened = useContext(DoorsOpenContext);
  const section = usePausedOffscreen<HTMLElement>();
  const water = useRef<HTMLSpanElement>(null);
  const home = useInView(water, { once: true, amount: 1 }) && opened;

  return (
    <section ref={section} aria-label="សូមអរគុណ · Thank you" data-home={home || undefined} className="mg-geo mg-closing relative isolate min-h-[max(100cqh,640px)] overflow-hidden bg-[#121628] text-center text-[#F8F6FA]">
      <img src={ART.lastLight.src} srcSet={ART.lastLight.srcSet} sizes="(min-width: 480px) 560px, 130vw" alt="" aria-hidden loading="lazy" decoding="async" className="mg-scene" />
      <span aria-hidden className="mg-closing-shade" />
      <Sprays lazy />
      <span ref={water} aria-hidden className="absolute inset-x-0 top-[var(--water)] h-px" />
      <span aria-hidden className="mg-pond"><span className="mg-glow" /></span>
      <Petal className="top-[calc(var(--water)+var(--ph)*0.012)] left-[9%] w-7 -rotate-12 opacity-85" />
      <Petal kind={1} className="top-[calc(var(--water)+var(--ph)*0.03)] right-[11%] w-5 rotate-[28deg] opacity-70" />
      <span aria-hidden className="mg-home"><span><Firefly /></span></span>

      <div className="relative z-5 flex min-h-[inherit] flex-col px-6 pt-[calc(var(--ph)*0.265)]">
        <h2>
          <span lang="km" className="block font-moul text-[25px] leading-[1.9]">សូមអរគុណ</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(44px,13cqw,56px)] leading-[1.1] font-light")}>Thank you</span>
        </h2>
        <p lang="km" className="mx-auto mt-2 max-w-[310px] text-[16px] leading-[1.95] text-balance">សូមអរគុណចំពោះវត្តមាន និងពរជ័យរបស់លោកអ្នក។</p>
        <p lang="en" className="mx-auto mt-2 max-w-[300px] text-[16.5px] leading-[1.6] text-balance">For your presence and your blessings.</p>
        <p className="mt-6">
          <span lang="km" className="block font-moul text-[clamp(20px,6.4cqw,26px)] leading-[1.9] text-balance wrap-anywhere"><KmName className="font-moul">{names.groomKm}</KmName> <span className="inline-block font-moul"><span className={cn(serif.className, "text-[#D6C9EC] italic")}>&amp;</span> {names.brideKm}</span></span>
          <span lang="en" className={cn(serif.className, "block leading-[1.2] font-light text-balance wrap-anywhere")} style={{ fontSize: fitWords("clamp(32px, 9.6cqw, 42px)", `${names.groomEn} ${names.brideEn}`, "100cqw - 60px", 24) }}>{names.groomEn} <span className="inline-block"><span className="text-[#D6C9EC] italic">&amp;</span> {names.brideEn}</span></span>
        </p>
        <div className="mt-auto pt-[calc(var(--ph)*0.14)] pb-[calc(84px+env(safe-area-inset-bottom))]">
          {hasGallery && (
            <a href="#mg-gallery" className="mx-auto flex min-h-12 w-fit items-center gap-2.5 rounded-full border border-[#DDE5EE]/60 bg-[#181629]/45 px-6 text-[15.5px] font-semibold text-[#F8F6FA] no-underline transition-colors hover:bg-[#181629]/70 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#DDE5EE]">
              <GalleryIcon size={21} />
              <span lang="km" className="leading-[1.7]">មើលរូបភាពម្ដងទៀត</span>
              <span lang="en">See the photos again</span>
            </a>
          )}
          <MadeWith tone="dark" />
        </div>
      </div>
    </section>
  );
}
