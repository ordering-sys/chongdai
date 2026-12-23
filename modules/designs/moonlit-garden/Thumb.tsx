/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { sampleInvitation as inv, samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { Crescent } from "./art";
import { serif } from "./fonts";
import { ART, MG, coupleNames } from "./palette";

/**
 * Moonlit Garden's card in the picker and on the landing page: the couple in the
 * crescent, wisteria from the upper left, and one light above its thin reflection.
 * Sized by whichever is short, width or height, so it fits every card. Quite still.
 */
function MoonlitGardenThumb({ size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const names = coupleNames(inv);
  const small = size === "sm";
  const d = small ? "min(56cqw, 44cqh)" : "min(58cqw, 38cqh)";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg [container-type:size]", className)} style={{ background: MG.midnight, color: MG.pearl, ...style }}>
      <img src={ART.pondSmall} alt="" loading="lazy" className="absolute inset-x-0 top-0 h-[116cqh] w-full object-cover object-[53%_56%]" />
      <span className="absolute inset-0 bg-linear-to-t from-[#181629]/80 via-transparent via-45% to-transparent" />
      <span className="absolute left-1/2 block" style={{ top: small ? "18cqh" : "14cqh", width: d, height: d, marginLeft: `calc(${d} / -2)` }}>
        <img src={samplePhotos[0].url} alt="" loading="lazy" className="size-full rounded-full object-cover object-[50%_28%]" />
        <Crescent className="absolute top-[-7%] left-[-16.25%] w-[125%]" sizes="180px" />
      </span>
      <img src={ART.sprayLeft.src} alt="" loading="lazy" className="absolute top-0 left-[-24cqw] w-[min(70cqw,44cqh)] max-w-none" />
      {/* The light and its thin reflection, at the pond's edge. */}
      <span className="absolute" style={small ? { left: "50%", top: "76cqh" } : { right: "17cqw", top: "60cqh" }}>
        <span className="mg-fly" style={{ scale: small ? 0.42 : 0.6 }} />
        <span className="absolute top-[2.6cqh] -left-px block h-[7cqh] w-0.5 bg-linear-to-b from-[#F4CA76]/75 to-transparent" />
      </span>
      {!small && (
        <span className="absolute inset-x-[4cqw] bottom-[6cqh] flex flex-col items-center text-center">
          <span lang="km" className="font-moul text-[clamp(9px,min(6.40cqw,5cqh),17px)] leading-[1.8] whitespace-nowrap">{names.groomKm} &amp; {names.brideKm}</span>
          <span lang="en" className={cn(serif.className, "text-[clamp(14px,min(10.50cqw,7.60cqh),30px)] leading-[1.15] font-light whitespace-nowrap")}>{names.groomEn} <span className="text-[#D6C9EC] italic">&amp;</span> {names.brideEn}</span>
          <span lang="km" className="text-[clamp(8px,min(4.20cqw,3.40cqh),12.5px)] leading-[1.8] text-[#D6C9EC] [@container(max-height:190px)]:hidden">{toKhmerNumerals(inv.eventDate.split("-").reverse().join(" · "))}</span>
        </span>
      )}
    </div>
  );
}

export const moonlitGardenThumb: ThumbSpec = { Custom: MoonlitGardenThumb };
