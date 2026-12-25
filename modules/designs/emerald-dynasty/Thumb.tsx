/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { sampleInvitation as inv, samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { serif } from "./fonts";
import { ART, coupleNames } from "./palette";

/**
 * Emerald Dynasty's card in the picker and on the landing page: the two jade panels partly
 * open round the couple's portrait, the magnolia at the edge and the one gold seal. The panels
 * are one picture of 3 by 4 with a clear middle, laid over the photo. Small cards have no
 * names; larger ones carry them on the ledge below. Quite still.
 */
function EmeraldDynastyThumb({ size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const names = coupleNames(inv);
  const small = size === "sm";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg text-center text-[#FBF6E9] [container-type:size]", className)} style={{ background: "#104237", ...style }}>
      {/* As wide as the card, or wider; a card less tall than the picture loses its foot. */}
      <span className="absolute top-0 left-1/2 block aspect-[3/4] w-[max(100cqw,75cqh)] -translate-x-1/2">
        <span className={cn("absolute left-[15%] block w-[70%] overflow-hidden", small ? "inset-y-0" : "top-0 h-[max(74cqh,74%)] max-h-full")}>
          <img src={samplePhotos[0].url} alt="" loading="lazy" className="size-full max-w-none object-cover object-[50%_18%]" />
        </span>
        <img src={ART.thumb.src} srcSet={ART.thumb.srcSet} sizes={small ? "100px" : size === "md" ? "200px" : "360px"} alt="" loading="lazy" className="absolute inset-0 size-full max-w-none" />
      </span>
      {!small && (
        <span className="absolute inset-x-0 bottom-0 flex h-[27cqh] flex-col items-center justify-end bg-[linear-gradient(#0c2824_0_1px,#f4dfae_1px_2px,#bb975d_2px_3px,#7fb79c_3px_4px,#17594a_4px,#0f3f34_60%,#0c2824)] px-[5cqw] pb-[2.6cqh] shadow-[0_-6px_12px_-5px_rgba(4,22,15,0.6)]">
          <span lang="km" className="font-moul text-[clamp(8px,min(6cqw,4.1cqh),17px)] leading-[1.8] whitespace-nowrap">{names.groomKm} &amp; {names.brideKm}</span>
          <span lang="en" className={cn(serif.className, "text-[clamp(13px,min(9.4cqw,6.4cqh),28px)] leading-[1.1] whitespace-nowrap")}>{names.groomEn} &amp; {names.brideEn}</span>
          <span lang="km" className="text-[clamp(8px,min(4.2cqw,3.1cqh),12.5px)] leading-[1.8] text-[#E8CF98] [@container(max-height:270px)]:hidden">{toKhmerNumerals(inv.eventDate.split("-").reverse().join(" · "))}</span>
        </span>
      )}
      <img src={ART.thumbSeal} alt="" loading="lazy" className={cn("absolute left-1/2 max-w-none -translate-x-1/2 drop-shadow-[2px_3px_4px_rgba(4,22,15,0.6)]", small ? "bottom-[5cqh] w-[max(34cqmin,22px)]" : "bottom-[23.4cqh] w-[min(21cqw,14cqh)]")} />
    </div>
  );
}

export const emeraldDynastyThumb: ThumbSpec = { Custom: EmeraldDynastyThumb };
