/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { sampleInvitation as inv, samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { serif } from "./fonts";
import { ART, LC, coupleNames } from "./palette";

/**
 * Lavender Château's card in the picker and on the landing page: one window of the house
 * between its open shutters, the couple in it, and a sprig on the sill. The house is one
 * picture of 3 by 4 with a clear window, laid over the photo; small cards show it closer,
 * and larger ones have the names on linen paper below. Quite still.
 */
function LavenderChateauThumb({ size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const names = coupleNames(inv);
  const small = size === "sm";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg text-center [container-type:size]", className)} style={{ background: LC.limestone, color: LC.plum, ...style }}>
      {/* Always as wide as the card, or wider; a card less tall than the scene loses wall, never the window. */}
      <span className={cn("absolute left-1/2 block aspect-[3/4] -translate-x-1/2", small ? "top-[-3cqh] w-[max(134cqw,100cqh)]" : "top-0 w-[max(100cqw,75cqh)]")}>
        <img src={samplePhotos[0].url} alt="" loading="lazy" className="absolute top-[8%] left-[23%] h-[57%] w-[54%] max-w-none object-cover object-[50%_22%]" />
        <img src={ART.thumb.src} srcSet={ART.thumb.srcSet} sizes={small ? "100px" : size === "md" ? "200px" : "360px"} alt="" loading="lazy" className="absolute inset-0 size-full max-w-none" />
      </span>
      {!small && (
        <span className="absolute inset-x-0 bottom-0 flex h-[25cqh] flex-col items-center justify-center bg-[#FCF9F2] px-[5cqw] shadow-[0_-1px_0_rgba(96,74,50,0.25),0_-6px_10px_-4px_rgba(62,44,30,0.35)]">
          <span lang="km" className="font-moul text-[clamp(8.5px,min(6.2cqw,4.7cqh),17px)] leading-[1.8] whitespace-nowrap">{names.groomKm} &amp; {names.brideKm}</span>
          <span lang="en" className={cn(serif.className, "text-[clamp(13px,min(9cqw,6.6cqh),25px)] leading-[1.2] whitespace-nowrap")}>{names.groomEn} &amp; {names.brideEn}</span>
          <span lang="km" className="text-[clamp(8px,min(4.2cqw,3.4cqh),12.5px)] leading-[1.8] text-[#6A5580] [@container(max-height:190px)]:hidden">{toKhmerNumerals(inv.eventDate.split("-").reverse().join(" · "))}</span>
        </span>
      )}
    </div>
  );
}

export const lavenderChateauThumb: ThumbSpec = { Custom: LavenderChateauThumb };
