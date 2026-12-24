/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { sampleInvitation as inv, samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { Cosmos, PairGlows, PairStar } from "./art";
import { serif } from "./fonts";
import { STARS } from "./orbit";
import { ART, CL, coupleNames } from "./palette";
import "./opening.css";
import "./theme.css";

/**
 * Celestial Love's card in the picker and on the landing page: the couple inside two
 * crossed orbits, two bright stars and one blush cosmos. Larger cards add the names and
 * the date. `--u` follows whichever is short, width or height, so it fits every card.
 * Quite still.
 */
function CelestialLoveThumb({ size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const names = coupleNames(inv);
  const small = size === "sm";
  const [first, second] = STARS.open;
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg text-center [container-type:size]", className)} style={{ background: CL.ink, color: CL.ivory, ...style }}>
      <img src={ART.dome.small} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-top" />
      <span className="absolute inset-0 bg-[linear-gradient(rgb(16_21_45/10%)_50%,rgb(16_21_45/88%)_78%)]" />
      <span className="absolute left-1/2 block" style={{ top: small ? "50%" : "38%", "--u": small ? "min(0.245cqw, 0.235cqh)" : "min(0.24cqw, 0.17cqh)" } as CSSProperties}>
        <img src={ART.ringA.small} alt="" loading="lazy" className="cl-ring cl-ring-a" />
        <img src={ART.ringB.small} alt="" loading="lazy" className="cl-ring cl-ring-b" />
        <span className="cl-print"><img src={samplePhotos[0].url} alt="" loading="lazy" className="size-full object-cover object-[50%_24%]" /></span>
        <span className="cl-ring-front"><img src={ART.ringA.small} alt="" loading="lazy" className="cl-ring cl-ring-a" /></span>
        <svg viewBox="-200 -200 400 400" className="cl-sky">
          <PairGlows />
          <g transform={`translate(${first.x} ${first.y})`}><PairStar r={26} /></g>
          <g transform={`translate(${second.x} ${second.y})`}><PairStar second r={25} /></g>
        </svg>
        <Cosmos small className="absolute" style={{ width: "calc(var(--u) * 122)", left: "calc(var(--u) * 58)", top: "calc(var(--u) * 82)" }} />
      </span>
      {!small && (
        <span className="absolute inset-x-[5cqw] bottom-0 flex h-[25cqh] flex-col items-center justify-center">
          <span lang="km" className="font-moul text-[clamp(8.5px,min(6.4cqw,4.8cqh),17px)] leading-[1.8] whitespace-nowrap">{names.groomKm} &amp; {names.brideKm}</span>
          <span lang="en" className={cn(serif.className, "text-[clamp(14px,min(10.4cqw,7.4cqh),29px)] leading-[1.1] whitespace-nowrap")}>{names.groomEn} <span className="text-[#D6B77C] italic">&amp;</span> {names.brideEn}</span>
          <span lang="km" className="text-[clamp(8px,min(4.2cqw,3.4cqh),12.5px)] leading-[1.8] text-[#EBD5A6] [@container(max-height:190px)]:hidden">{toKhmerNumerals(inv.eventDate.split("-").reverse().join(" · "))}</span>
        </span>
      )}
    </div>
  );
}

export const celestialLoveThumb: ThumbSpec = { Custom: CelestialLoveThumb };
