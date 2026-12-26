/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { serif } from "./fonts";
import { ART } from "./palette";

const DIR = "/templates/scarlet-promise";

/** A lacquer roller across the card, with its caps past the silk. */
const Bar = ({ className }: { className: string }) => (
  <span className={cn("absolute inset-x-[3.5cqw] flex h-[max(5px,4.6cqw)] drop-shadow-[0_2px_2px_rgba(48,21,24,0.45)]", className)}>
    <img src={`${DIR}/roller-left.webp`} alt="" loading="lazy" className="h-full w-auto max-w-none" />
    <span className="flex-1" style={{ background: `url("${DIR}/roller-mid.webp") 0 0 / 100% 100%` }} />
    <img src={`${DIR}/roller-right.webp`} alt="" loading="lazy" className="h-full w-auto max-w-none" />
  </span>
);

/**
 * Scarlet Promise's card in the picker and on the landing page: the red silk scroll hanging
 * open between its two rollers, the couple in the round gate of its painting, a carnation
 * beside them, and the names on the silk below. Small cards have no names. Quite still.
 */
function ScarletPromiseThumb({ text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const small = size === "sm";
  // The gate is as large as both the card's width and its height allow.
  const gate = small ? "min(66cqw, 50cqh)" : "min(66cqw, 45cqh)";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg text-center text-[#FBF4E6] [container-type:size]", className)} style={{ background: `#e9dcc4 url("${DIR}/limewash-phone.webp") 50% 0 / 100% 100%`, ...style }}>
      <span className="absolute inset-x-[7cqw] top-[4cqh] bottom-[4cqh] block overflow-hidden shadow-[0_3px_7px_rgba(48,21,24,0.4)]" style={{ background: `#a62a31 url("${DIR}/silk.webp") 50% 0 / 140px` }}>
        <span className={cn("absolute inset-x-[2.4cqw] top-0 block overflow-hidden border-b-[1.5px] border-[#c49a5b]", small ? "bottom-[13%]" : "bottom-[27%]")}>
          <img src={small ? ART.wall.day : ART.wall.dayMid} alt="" loading="lazy" className="absolute top-[53%] left-1/2 h-auto max-w-none -translate-x-1/2 -translate-y-[50.5%]" style={{ width: small ? `calc(${gate} * 1.3)` : `calc(${gate} * 3)` }} />
          <span className="absolute top-[53%] left-1/2 block -translate-1/2 overflow-hidden rounded-full shadow-[0_0_0_1px_rgba(124,90,43,0.8)]" style={{ width: gate, height: gate }}>
            <img src={samplePhotos[0].url} alt="" loading="lazy" className="size-full max-w-none object-cover object-[50%_24%]" />
          </span>
          <img src={ART.sprayCorner} alt="" loading="lazy" className="absolute h-auto max-w-none" style={{ width: `calc(${gate} * 0.6)`, top: `calc(53% + ${gate} * 0.1)`, left: `calc(50% + ${gate} * 0.16)` }} />
        </span>
        {!small && (
          <span className="absolute inset-x-0 bottom-[2.3cqw] flex h-[26%] flex-col items-center justify-center px-[3cqw]">
            {text.lang === "km" ? (
              <span lang="km" className="font-moul text-[clamp(8px,min(5.6cqw,3.9cqh),17px)] leading-[1.8] whitespace-nowrap">{text.groom} &amp; {text.bride}</span>
            ) : (
              <span lang="en" className={cn(serif.className, "text-[clamp(13px,min(9cqw,6.2cqh),28px)] leading-[1.1] whitespace-nowrap")}>{text.groom} &amp; {text.bride}</span>
            )}
            <span lang={text.lang} className="text-[clamp(8px,min(4.2cqw,3.1cqh),12.5px)] leading-[1.8] text-[#F2D9A6] [@container(max-height:270px)]:hidden">{text.date}</span>
          </span>
        )}
      </span>
      <Bar className="top-[calc(4cqh-max(2.5px,2.3cqw))]" />
      <Bar className="bottom-[calc(4cqh-max(2.5px,2.3cqw))]" />
      <img src={ART.clasp} alt="" loading="lazy" className="absolute left-1/2 h-auto w-[max(11px,8.6cqw)] max-w-none -translate-x-1/2 drop-shadow-[0_1px_1.5px_rgba(48,21,24,0.6)]" style={{ bottom: "calc(4cqh - max(5.5px, 4.3cqw))" }} />
    </div>
  );
}

export const scarletPromiseThumb: ThumbSpec = { Custom: ScarletPromiseThumb };
