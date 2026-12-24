/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { sampleInvitation as inv, samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { Chandelier, Gardenia, PortraitFrame } from "./art";
import { serif } from "./fonts";
import { ART, CP, coupleNames } from "./palette";
import "./opening.css";
import "./theme.css";

/** The three drops over the portrait: where each hangs (cqw) and how far down it reaches (cqh). */
const DROPS = [{ x: 24, end: 17, s: 0.8 }, { x: 50, end: 21, s: 1 }, { x: 76, end: 17, s: 0.8 }];

/**
 * Crystal Palace's card in the picker and on the landing page: the couple in the
 * eight-sided frame under three crystal drops, a gardenia at its corner. Larger cards
 * add the lit chandelier, the names and the date. Sized by whichever is short, width
 * or height, so it fits every card. Quite still.
 */
function CrystalPalaceThumb({ size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const names = coupleNames(inv);
  const small = size === "sm";
  const w = small ? "min(74cqw, 58cqh)" : "min(60cqw, 40cqh)";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg [container-type:size]", className)} style={{ background: CP.slate, color: CP.porcelain, ...style }}>
      <img src={small ? ART.dusk.srcSet.split(" ")[0] : ART.lit.srcSet.split(" ")[0]} alt="" loading="lazy" className="absolute inset-x-0 top-0 h-[112cqh] w-full max-w-none object-cover object-[50%_40%]" />
      <span className="absolute inset-0 bg-linear-to-t from-[#1B293B] from-8% via-[#1B293B]/20 via-48% to-[#1B293B]/25" />
      {!small && <Chandelier lazy small still className="top-0 left-1/2 -translate-x-[50.3%] -translate-y-[25%] [--cw:min(92cqw,60cqh)]" />}
      {small && DROPS.map((d) => (
        <span key={d.x} className="absolute top-0 flex -translate-x-1/2 flex-col items-center" style={{ left: `${d.x}cqw`, height: `${d.end}cqh` }}>
          <span className="w-px flex-1 bg-[#DCE8F2]" />
          <img src={ART.pendantLit} alt="" loading="lazy" className="max-w-none" style={{ width: `calc(min(15cqw, 9cqh) * ${d.s})` }} />
        </span>
      ))}
      <span className="absolute left-1/2 block -translate-x-1/2" style={{ top: small ? "25cqh" : "17.5cqh", width: w, aspectRatio: "1040 / 1290" }}>
        <span className="cp-aperture"><img src={samplePhotos[0].url} alt="" loading="lazy" className="size-full object-cover object-[50%_28%]" /></span>
        <PortraitFrame lazy sizes="200px" />
        <Gardenia className="absolute right-[-19%] bottom-[-3%] z-3 w-[54%]" sizes="110px" />
      </span>
      {!small && (
        <span className="absolute inset-x-[4cqw] bottom-[5cqh] flex flex-col items-center text-center">
          <span lang="km" className="font-moul text-[clamp(9px,min(6.40cqw,5cqh),17px)] leading-[1.8] whitespace-nowrap">{names.groomKm} &amp; {names.brideKm}</span>
          <span lang="en" className={cn(serif.className, "text-[clamp(14px,min(10.50cqw,7.40cqh),29px)] leading-[1.15] whitespace-nowrap")}>{names.groomEn} <span className="italic opacity-80">&amp;</span> {names.brideEn}</span>
          <span lang="km" className="text-[clamp(8px,min(4.20cqw,3.40cqh),12.5px)] leading-[1.8] text-[#DCE8F2] [@container(max-height:190px)]:hidden">{toKhmerNumerals(inv.eventDate.split("-").reverse().join(" · "))}</span>
        </span>
      )}
    </div>
  );
}

export const crystalPalaceThumb: ThumbSpec = { Custom: CrystalPalaceThumb };
