/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { sampleInvitation as inv, samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { serif } from "./fonts";
import { ART, PS, coupleNames } from "./palette";

/**
 * Pearl Sonata's card in the picker and on the landing page: the open case with the couple in
 * the strand, the pendant under them and the camellia beside it. The case is one picture of 3
 * by 4 with a clear window, laid over the photo; small cards show it closer, and larger ones
 * have the names on an ivory card below. Quite still.
 */
function PearlSonataThumb({ size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const names = coupleNames(inv);
  const small = size === "sm";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg text-center [container-type:size]", className)} style={{ background: "#efe6da", color: PS.ink, ...style }}>
      {/* Always as wide as the card, or wider; a card less tall than the scene loses table, never the case. */}
      <span className={cn("absolute left-1/2 block aspect-[3/4] -translate-x-1/2", small ? "top-1/2 w-[max(118cqw,88cqh)] -translate-y-1/2" : "top-0 w-[max(100cqw,75cqh)]")}>
        <img src={samplePhotos[0].url} alt="" loading="lazy" className="absolute top-[13.2%] left-[25.8%] h-[48.2%] w-[48.4%] max-w-none object-cover object-[50%_22%]" />
        <img src={ART.thumb.src} srcSet={ART.thumb.srcSet} sizes={small ? "100px" : size === "md" ? "200px" : "360px"} alt="" loading="lazy" className="absolute inset-0 size-full max-w-none" />
      </span>
      {!small && (
        <span className="absolute inset-x-0 bottom-0 flex h-[22cqh] flex-col items-center justify-center bg-[#FCFAF6] px-[5cqw] shadow-[inset_0_3px_0_#FCFAF6,inset_0_4px_0_rgba(143,87,102,0.4),0_-6px_10px_-4px_rgba(92,58,64,0.35)]">
          <span lang="km" className="font-moul text-[clamp(8.5px,min(6.2cqw,4.5cqh),17px)] leading-[1.8] whitespace-nowrap">{names.groomKm} &amp; {names.brideKm}</span>
          <span lang="en" className={cn(serif.className, "text-[clamp(14px,min(9.8cqw,7cqh),28px)] leading-[1.1] whitespace-nowrap")}>{names.groomEn} &amp; {names.brideEn}</span>
          <span lang="km" className="text-[clamp(8px,min(4.2cqw,3.2cqh),12.5px)] leading-[1.8] text-[#79505f] [@container(max-height:270px)]:hidden">{toKhmerNumerals(inv.eventDate.split("-").reverse().join(" · "))}</span>
        </span>
      )}
    </div>
  );
}

export const pearlSonataThumb: ThumbSpec = { Custom: PearlSonataThumb };
