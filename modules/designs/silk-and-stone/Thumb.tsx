/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { sampleInvitation as inv, samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { serif } from "./fonts";
import { ART, SS, coupleNames } from "./palette";

/**
 * Silk & Stone's card in the picker and on the landing page: the marble walls part of the
 * way open, one fold of silk, the portrait in its arch, one white anthurium. The scene is
 * one picture of 3 by 4 with the photo laid in its arch; small cards show it closer, and
 * larger ones have the names on the floor. Quite still.
 */
function SilkAndStoneThumb({ size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const names = coupleNames(inv);
  const small = size === "sm";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg text-center [container-type:size]", className)} style={{ background: SS.marble, color: SS.ink, ...style }}>
      {/* Always as wide as the card, or wider; a card less tall than the scene loses floor, never the arch. */}
      <span className={cn("absolute left-1/2 block aspect-[3/4]", small ? "top-[-9cqh] w-[max(132cqw,99cqh)] -translate-x-[48.3%]" : "top-0 w-[max(100cqw,75cqh)] -translate-x-1/2")}>
        <img src={ART.thumb.src} srcSet={ART.thumb.srcSet} sizes={small ? "100px" : size === "md" ? "200px" : "360px"} alt="" loading="lazy" className="absolute inset-0 size-full max-w-none" />
        <span className="absolute top-[10.89%] left-[25.32%] block h-[53.36%] w-[45.97%] overflow-hidden rounded-[50%_50%_0_0/32.3%_32.3%_0_0] bg-[#d8cdbd]">
          <img src={samplePhotos[0].url} alt="" loading="lazy" className="size-full object-cover object-[50%_22%]" />
          <span className="absolute inset-0 rounded-[inherit] shadow-[inset_1px_2px_5px_rgba(56,44,34,0.42)]" />
        </span>
      </span>
      {!small && (
        <>
          {/* The floor is lighter under the words. */}
          <span className="absolute inset-x-0 bottom-0 h-[32cqh] bg-linear-to-t from-[#EFE8DC] from-55% to-transparent" />
          <span className="absolute inset-x-[5cqw] bottom-0 flex h-[26cqh] flex-col items-center justify-center">
            <span lang="km" className="font-moul text-[clamp(8.5px,min(6.4cqw,4.8cqh),17px)] leading-[1.8] whitespace-nowrap">{names.groomKm} &amp; {names.brideKm}</span>
            <span lang="en" className={cn(serif.className, "text-[clamp(14px,min(9.6cqw,7cqh),27px)] leading-[1.15] whitespace-nowrap")}>{names.groomEn} &amp; {names.brideEn}</span>
            <span lang="km" className="text-[clamp(8px,min(4.2cqw,3.4cqh),12.5px)] leading-[1.8] text-[#5F4C39] [@container(max-height:190px)]:hidden">{toKhmerNumerals(inv.eventDate.split("-").reverse().join(" · "))}</span>
          </span>
        </>
      )}
    </div>
  );
}

export const silkAndStoneThumb: ThumbSpec = { Custom: SilkAndStoneThumb };
