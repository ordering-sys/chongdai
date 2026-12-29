/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { RoyalFrame } from "./art";
import { ART, themeVars } from "./palette";
import "./scene.css";

/**
 * Royal Maroon's card in the picker and on the landing page: the couple in the gilded arch on
 * lacquer, inside the double kbach border, with one burgundy orchid. Small cards have no words
 * and no carved corners, and a larger arch, so that it can still be told at 56 px. Quite still.
 */
function RoyalMaroonThumb({ template, text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const small = size === "sm";
  return (
    <div aria-hidden className={cn("rf-lacquered relative overflow-hidden rounded-lg text-center [container-type:size]", className)} style={{ ...themeVars(template.theme), ...style }}>
      <RoyalFrame color="var(--rf-accent)" className={small ? "inset-[3px]" : "inset-[max(4px,2.6cqw)]"} corner={small ? null : "17cqw"} />
      <span className="absolute left-1/2 block -translate-x-1/2" style={{ "--w": small ? "min(62cqw, 56cqh)" : "min(62cqw, 44cqh)", width: "var(--w)", height: "calc(var(--w) * 1.32)", top: small ? "calc(51cqh - var(--w) * 0.62)" : "13cqh" } as CSSProperties}>
        <span className="rf-recess" />
        <span className="rf-mat"><span className="rf-print"><img src={samplePhotos[0].url} alt="" loading="lazy" className="rf-portrait" /></span></span>
        <img src={ART.arch} alt="" loading="lazy" className="rf-arch-gold" />
        <span className="rf-sill" />
        <img src={ART.bloomSmall} alt="" loading="lazy" className="absolute h-auto max-w-none drop-shadow-[0_2px_2px_rgba(20,0,5,0.5)]" style={{ width: small ? "46%" : "32%", right: small ? "-14%" : "-11%", bottom: small ? "-13%" : "-9%" }} />
      </span>
      {!small && (
        <span className="absolute inset-x-0 bottom-0 flex flex-col items-center px-[6cqw] pb-[6cqh] text-[var(--rf-fg)] [@container(max-height:170px)]:pb-[4cqh]">
          <span lang={text.lang} className={cn("whitespace-nowrap", text.lang === "km" ? "font-moul text-[clamp(8px,min(5.6cqw,4cqh),18px)] leading-[1.9]" : "font-serif text-[clamp(11px,min(8.6cqw,5.8cqh),26px)] leading-[1.25] italic")}>{text.groom} <span className="text-[#E3BE73] not-italic">&amp;</span> {text.bride}</span>
          <span lang={text.lang} className="text-[clamp(8px,min(4.2cqw,3.1cqh),12.5px)] leading-[1.8] text-[#ECD196] [@container(max-height:200px)]:hidden">{text.date}</span>
        </span>
      )}
    </div>
  );
}

export const royalFrameThumb: ThumbSpec = { Custom: RoyalMaroonThumb };
