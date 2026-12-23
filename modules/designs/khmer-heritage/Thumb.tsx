/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { toKhmerNumerals } from "@/lib/khmer";
import { sampleInvitation as inv, samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { Crest, GABLE_OPENING, GableFrame, Medallion, SILK } from "./art";
import { ART, KH, fitWords, initials, lastName } from "./palette";

/**
 * Khmer Heritage's card in the picker and on the landing page: a still from its
 * courtyard. Emerald silk under a carved teak lintel, golden shower hanging from
 * it, the couple under the gable (on a card tall enough; the gold seal on a
 * short one), then the heading, names and date.
 */
function KhmerHeritageThumb({ template, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const sm = size === "sm";
  const groom = lastName(inv.groomEn), bride = lastName(inv.brideEn);
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg [container-type:size]", className)} style={{ ...SILK, color: KH.parchment, ...style }}>
      <span className="absolute inset-0" style={{ background: "radial-gradient(80% 50% at 20% 0%, rgba(255,226,170,0.3), transparent 70%)" }} />
      {!sm && <img src={ART.spraySmall} alt="" className="absolute top-[4cqh] left-[-18%] w-[56%] -scale-x-100" />}
      {!sm && <img src={ART.spraySmall} alt="" className="absolute top-[4cqh] right-[-18%] w-[56%]" />}
      {/* The lintel. */}
      <span
        className="absolute inset-x-0 top-0 block h-[7cqh]"
        style={{ backgroundColor: KH.rosewood, backgroundImage: `linear-gradient(180deg, rgba(20,9,4,0.3), rgba(20,9,4,0.5)), url(${ART.teak})`, backgroundSize: "auto, cover", boxShadow: `inset 0 -1px 0 ${KH.champagne}, 0 4px 8px -4px rgba(16,8,3,0.7)` }}
      />
      <span className="absolute inset-x-0 bottom-0 h-[42%] bg-linear-to-t from-[#102E27]/80 to-transparent" />

      <div className="relative flex h-full flex-col items-center justify-end gap-[1cqh] px-[8cqw] pb-[7cqh] text-center">
        {sm ? (
          <Crest className="mb-auto mt-[14cqh] w-[12cqw]" />
        ) : (
          <>
            {/* Short cards: the gold seal from the gates. */}
            <Medallion size={34} monogram={initials(inv.groomEn, inv.brideEn)} className="mt-[11cqh] mb-auto [@container(min-height:220px)]:hidden" />
            {/* Tall cards: the couple under the gable. */}
            <div className="relative mb-[1.5cqh] hidden w-[42%] [@container(min-height:220px)]:block">
              <div className="relative aspect-10/17">
                <div className="absolute overflow-hidden" style={GABLE_OPENING}>
                  <img src={samplePhotos[0].url} alt="" className="size-full object-cover object-[50%_28%]" />
                </div>
                <GableFrame id={`kh-thumb-${size}`} />
              </div>
            </div>
          </>
        )}
        <div lang="km" className={cn("font-moul leading-[1.9]", sm ? "text-[8px]" : "text-[clamp(8px,4.4cqw,13px)]")} style={{ color: KH.champagne }}>
          {sm ? "មរតកខ្មែរ" : eventType(template.eventType).headingKm}
        </div>
        <div lang="en" className="font-serif leading-tight wrap-anywhere" style={{ fontSize: fitWords(sm ? "14px" : "clamp(14px, 10cqw, 30px)", `${groom} ${bride}`, "84cqw", sm ? 11 : 12) }}>
          {groom} <span className="italic" style={{ color: KH.champagne }}>&amp;</span> {bride}
        </div>
        {!sm && (
          <div lang="km" className="text-[clamp(8px,4.2cqw,12px)] leading-[1.7]" style={{ color: KH.softGold }}>
            {toKhmerNumerals(inv.eventDate.split("-").reverse().join(" · "))}
          </div>
        )}
      </div>
    </div>
  );
}

/** Khmer Heritage: a still of its courtyard, the couple under the gable under golden shower. */
export const khmerHeritageThumb: ThumbSpec = { Custom: KhmerHeritageThumb };
