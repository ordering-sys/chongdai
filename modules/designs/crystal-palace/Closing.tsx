"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useContext, useRef } from "react";
import { useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { MadeWith } from "@/modules/guest/components/islands";
import { KmName, Rule } from "./art";
import { serif } from "./fonts";
import { GalleryIcon } from "./icons";
import { ART, fitWords, type Names } from "./palette";

/**
 * The hall after the celebration. Its lights go softly out of focus once, behind the
 * pendant that opened the page, now resting on a marble ledge beside one gardenia.
 * The thanks are there all along.
 */
export function Closing({ names, hasGallery }: { names: Names; hasGallery: boolean }) {
  const opened = useContext(DoorsOpenContext);
  const ledge = useRef<HTMLDivElement>(null);
  const settled = useInView(ledge, { once: true, margin: "0px 0px -12% 0px" }) && opened;

  return (
    <section aria-label="សូមអរគុណ · Thank you" data-settled={settled || undefined} className="cp-geo cp-closing relative isolate flex min-h-[max(100cqh,700px)] flex-col overflow-hidden bg-[#172337] text-center text-[#FCFAF5]">
      <span aria-hidden className="absolute inset-x-0 top-0 -z-2 h-[calc(100%-120px)]">
        <img src={ART.lit.src} srcSet={ART.lit.srcSet} sizes="(min-width: 480px) 540px, 126vw" alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover object-bottom" />
        <img src={ART.soft} alt="" loading="lazy" decoding="async" className="cp-closing-soft absolute inset-0 size-full object-cover object-bottom" />
        <span className="absolute inset-0 bg-[linear-gradient(#172337,rgb(27_41_59/90%)_30%,rgb(27_41_59/62%)_52%,rgb(27_41_59/4%)_80%)]" />
      </span>

      <div className="px-6 pt-[calc(56px+var(--ph)*0.06)]">
        <h2>
          <span lang="km" className="block font-moul text-[26px] leading-[1.9]">សូមអរគុណ</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(46px,14cqw,60px)] leading-[1.08] [--opsz:26]")}>Thank you</span>
        </h2>
        <p lang="km" className="mx-auto mt-2 max-w-[310px] text-[16px] leading-[1.95] text-balance text-[#EDF2F5]">សូមអរគុណចំពោះវត្តមាន និងពរជ័យរបស់លោកអ្នក។</p>
        <p lang="en" className="mx-auto mt-3 max-w-[300px] text-[17px] leading-[1.6] text-balance text-[#EDF2F5]">For your presence and your blessings.</p>
        <Rule className="mx-auto mt-6 w-[62%]" />
        <p className="mt-5">
          <span lang="km" className="block font-moul text-[clamp(21px,6.8cqw,28px)] leading-[1.9] text-balance wrap-anywhere"><KmName className="font-moul">{names.groomKm}</KmName> <span className="inline-block font-moul"><span className={cn(serif.className, "italic opacity-75")}>&amp;</span> {names.brideKm}</span></span>
          <span lang="en" className={cn(serif.className, "block leading-[1.2] text-balance wrap-anywhere")} style={{ fontSize: fitWords("clamp(32px, 9.8cqw, 44px)", `${names.groomEn} ${names.brideEn}`, "100cqw - 60px", 24) }}>{names.groomEn} <span className="inline-block"><span className="italic opacity-75">&amp;</span> {names.brideEn}</span></span>
        </p>
      </div>

      {/* The ledge: its top is the first 36% of the picture, where the flower and the pendant lie. */}
      <div ref={ledge} className="relative mt-auto pt-[min(36cqw,170px)]">
        <img src={ART.stem} alt="" aria-hidden loading="lazy" decoding="async" className="absolute top-[min(7cqw,34px)] left-[2%] z-2 w-[min(56cqw,270px)] max-w-none" />
        <span aria-hidden className="cp-lying-pendant"><img src={ART.pendantLit} alt="" loading="lazy" decoding="async" /></span>
        <div className="relative bg-[#172337] px-6 pt-[calc(min(39cqw,187px)*0.36+20px)] pb-[calc(84px+env(safe-area-inset-bottom))]">
          <img src={ART.ledge} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-x-0 top-0 h-[min(39cqw,187px)] w-full max-w-none [mask-image:linear-gradient(#000_60%,transparent)]" />
          {hasGallery && (
            <a href="#cp-gallery" className="cp-btn cp-btn-night mx-auto w-fit">
              <GalleryIcon size={22} />
              <span lang="km" className="leading-[1.7]">មើលរូបភាពម្ដងទៀត</span>
              <span lang="en">See the photos again</span>
            </a>
          )}
          <div className="relative"><MadeWith tone="dark" /></div>
        </div>
      </div>
    </section>
  );
}
