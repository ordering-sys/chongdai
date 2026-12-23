/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { toKhmerNumerals } from "@/lib/khmer";
import { sampleInvitation as inv, samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { WeddingStamp } from "./art";
import { script } from "./fonts";
import { ART, PL, coupleNames } from "./palette";

/**
 * Parisian Letters' card in the picker and on the landing page: the moment the
 * letter opens. The couple's postcard stands in the lined envelope, a hydrangea
 * beside it. On a small card, only the sealed envelope and its flower.
 */
function ParisianLettersThumb({ template, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const names = coupleNames(inv);
  const base = cn("relative overflow-hidden rounded-lg [container-type:size]", className);
  const desk = <img src={ART.desk[720]} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />;
  if (size === "sm") {
    return (
      <div aria-hidden className={base} style={{ background: PL.linen, ...style }}>
        {desk}
        <span className="pl-still absolute! top-1/2 left-1/2 w-[min(84cqw,72cqh)] -translate-1/2 -rotate-4 drop-shadow-[0_2px_3px_rgba(32,54,76,0.4)]">
          {[ART.envelope.pocket, ART.envelope.shade, ART.envelope.flap].map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
          <span className="absolute top-[51.5%] left-1/2 w-[27%] -translate-1/2"><img src={ART.seal} alt="" loading="lazy" className="w-full" /></span>
          <span className="absolute -right-[16%] -bottom-[14%] w-[56%]"><img src={ART.hydrangea} alt="" loading="lazy" className="w-full" /></span>
        </span>
      </div>
    );
  }
  return (
    <div aria-hidden className={base} style={{ background: PL.linen, color: PL.ink, ...style }}>
      {desk}
      {/* Sized by whichever is short, width or height, so it fits every card it is shown on. */}
      <div className="absolute top-[6cqh] left-1/2 w-[min(74cqw,50cqh)] -translate-x-1/2">
        <span className="block" style={{ aspectRatio: "1000 / 588" }} />
        <span className="pl-still drop-shadow-[0_6px_8px_rgba(32,54,76,0.34)]">
          <img src={ART.envelope.back} alt="" loading="lazy" />
          <img src={ART.envelope.flapIn} alt="" loading="lazy" className="-translate-y-full" />
          <span className="absolute top-[-46%] left-[16%] block h-[92%] w-[68%] rotate-[1.5deg] bg-[#FBF8F1] p-[3.4%] shadow-[0_1px_3px_rgba(32,54,76,0.4)]">
            <img src={samplePhotos[0].url} alt="" loading="lazy" className="size-full object-cover object-[50%_25%] outline-1 outline-offset-1 outline-[#426587]/60" />
          </span>
          <img src={ART.envelope.pocket} alt="" loading="lazy" />
          <span className="absolute inset-x-[16%] top-[47%] bottom-[5%] flex flex-col items-center justify-center text-center">
            <span lang="km" className="font-moul text-[clamp(6px,2.7cqh,12px)] leading-[1.8] whitespace-nowrap [@container(max-height:180px)]:hidden" style={{ color: PL.french }}>{eventType(template.eventType).headingKm}</span>
            <span lang="en" className={cn(script.className, "text-[clamp(12px,min(7.6cqw,5.8cqh),25px)] leading-[1.15] whitespace-nowrap")}>{names.groomEn} &amp; {names.brideEn}</span>
            <span lang="km" className="text-[clamp(6.5px,2.6cqh,11px)] leading-[1.7] [@container(max-height:180px)]:hidden" style={{ color: PL.french }}>{toKhmerNumerals(inv.eventDate.split("-").reverse().join(" · "))}</span>
          </span>
        </span>
        <span className="absolute -right-[25%] -bottom-[14%] w-[50%]"><img src={ART.hydrangea} alt="" loading="lazy" className="w-full rotate-12 drop-shadow-[0_4px_5px_rgba(32,54,76,0.34)]" /></span>
      </div>
      {size === "lg" && <WeddingStamp names={names} date={inv.eventDate} className="absolute! top-[5cqh] right-[5cqw] w-[15cqw] rotate-6" />}
    </div>
  );
}

export const parisianLettersThumb: ThumbSpec = { Custom: ParisianLettersThumb };
