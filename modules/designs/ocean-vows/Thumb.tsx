/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps } from "react";
import { eventType } from "@/lib/event-types";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { sampleInvitation as inv, samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { ARCH_CLIP, ARCH_OPENING, PearlArch, PearlSeal } from "./art";
import { ART, OV, fitWords } from "./palette";

const last = (name: string) => name.split(" ").at(-1);

/**
 * Ocean Vows' card in the picker and on the landing page: a still from its
 * first chapter. The turquoise shore, silk at the edge, the couple in the pearl
 * arch with a hibiscus at its foot (on a card tall enough), the names and date.
 */
function OceanThumb({ template, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const sm = size === "sm";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg [container-type:size]", className)} style={{ background: OV.mist, color: OV.deep, ...style }}>
      <img src={ART.ocean[720]} alt="" className="absolute inset-0 size-full object-cover" />
      <span className="absolute inset-x-0 top-0 h-[45%] bg-linear-to-b from-[#FCFBF7]/70 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 h-[48%] bg-linear-to-t from-[#FCFBF7] via-[#FCFBF7]/80 to-transparent" />
      {!sm && <img src={ART.silk} alt="" className="absolute top-0 left-0 h-full w-auto max-w-none -translate-x-[45%] opacity-90" />}
      {!sm && <img src={ART.silk} alt="" className="absolute top-0 right-0 h-full w-auto max-w-none translate-x-[45%] -scale-x-100 opacity-90" />}

      <div className="relative flex h-full flex-col items-center justify-end gap-[1cqh] px-[8cqw] pb-[7cqh] text-center">
        {!sm && (
          // Short cards: the pearl seal from the opening, high in the pale sky.
          <PearlSeal initials={`${last(inv.groomEn)?.charAt(0)}&${last(inv.brideEn)?.charAt(0)}`} size={44} className="mt-[9cqh] mb-auto [@container(min-height:220px)]:hidden" />
        )}
        {!sm && (
          // The couple in the pearl arch: tall cards only.
          <div className="relative mb-[1cqh] hidden w-[38%] [@container(min-height:220px)]:block">
            <div className="relative aspect-[5/7]">
              <div className="absolute overflow-hidden" style={{ ...ARCH_OPENING, clipPath: ARCH_CLIP }}>
                <img src={samplePhotos[0].url} alt="" className="size-full object-cover object-[50%_30%]" />
              </div>
              <PearlArch id={`ov-thumb-${size}`} className="absolute inset-0 size-full" />
            </div>
            <img src={ART.hibiscusSmall} alt="" className="absolute -bottom-[8%] -left-[24%] w-[54%] -rotate-12" />
          </div>
        )}
        <div lang="km" className={cn("font-moul leading-[1.9]", sm ? "text-[8px]" : "text-[clamp(8px,4.6cqw,13px)]")} style={{ color: OV.lagoon }}>
          {sm ? "សិរីមង្គល" : eventType(template.eventType).headingKm}
        </div>
        <div lang="en" className="font-serif leading-tight wrap-anywhere" style={{ fontSize: fitWords(sm ? "14px" : "clamp(14px, 10cqw, 30px)", `${last(inv.groomEn)} ${last(inv.brideEn)}`, "84cqw", sm ? 11 : 12) }}>
          {last(inv.groomEn)} <span className="italic" style={{ color: OV.champagneInk }}>&amp;</span> {last(inv.brideEn)}
        </div>
        {!sm && (
          <div lang="km" className="text-[clamp(8px,4.2cqw,12px)] leading-[1.7]" style={{ color: OV.lagoon }}>
            {toKhmerNumerals("13 · 12 · 2026")}
          </div>
        )}
      </div>
    </div>
  );
}

/** Ocean Vows: a still of its first chapter, the couple in the pearl arch by the sea. */
export const oceanVowsThumb: ThumbSpec = { Custom: OceanThumb };
