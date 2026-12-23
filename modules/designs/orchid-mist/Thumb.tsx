/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { eventType } from "@/lib/event-types";
import { toKhmerNumerals } from "@/lib/khmer";
import { sampleInvitation as inv, samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { GlassArch } from "./art";
import { ART, OM, fitWords, lastName } from "./palette";

/**
 * Orchid Mist's card in the picker and on the landing page: a still from the
 * conservatory. The couple under the glasshouse arch with orchids on its
 * shoulder (on a card tall enough; the wax seal on a short one), and their names
 * on the mist below.
 */
function OrchidMistThumb({ template, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const sm = size === "sm";
  const groom = lastName(inv.groomEn), bride = lastName(inv.brideEn);
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg [container-type:size]", className)} style={{ background: OM.mist, color: OM.ink, ...style }}>
      <img src={ART.conservatory[360]} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-[50%_40%]" />
      <span className="absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(0deg,#F8F7F2_24%,rgba(248,247,242,0.9)_52%,transparent)]" />
      <div className="relative flex h-full flex-col items-center justify-end px-[7cqw] pb-[6cqh] text-center">
        {sm ? (
          <img src={ART.seal} alt="" className="mt-[16cqh] mb-auto w-[34cqw] drop-shadow-[0_2px_3px_rgba(28,53,43,0.4)]" />
        ) : (
          <>
            <img src={ART.seal} alt="" className="mt-[12cqh] mb-auto w-[22cqw] max-w-14 drop-shadow-[0_3px_4px_rgba(28,53,43,0.4)] [@container(min-height:220px)]:hidden" />
            <div className="relative mb-[2cqh] hidden w-[min(50cqw,36cqh)] [@container(min-height:220px)]:block">
              <GlassArch small>
                <img src={samplePhotos[0].url} alt="" loading="lazy" className="size-full object-cover object-[50%_28%]" />
              </GlassArch>
              <img src={ART.cascadeSmall} alt="" loading="lazy" className="absolute top-[-8%] left-[-46%] w-[72%] max-w-none drop-shadow-[0_4px_5px_rgba(28,53,43,0.3)]" />
            </div>
          </>
        )}
        {!sm && <div lang="km" className="font-moul text-[clamp(8px,4.4cqw,13px)] leading-[1.9]" style={{ color: OM.botanical }}>{eventType(template.eventType).headingKm}</div>}
        <div lang="en" className="font-serif leading-tight wrap-anywhere" style={{ fontSize: fitWords(sm ? "12px" : "clamp(15px, 11cqw, 32px)", `${groom} ${bride}`, "84cqw", sm ? 9 : 12) }}>
          {groom} <span className="italic" style={{ color: OM.champagneInk }}>&amp;</span> {bride}
        </div>
        {!sm && <div lang="km" className="text-[clamp(8px,4.2cqw,12px)] leading-[1.7]">{toKhmerNumerals(inv.eventDate.split("-").reverse().join(" · "))}</div>}
      </div>
    </div>
  );
}

export const orchidMistThumb: ThumbSpec = { Custom: OrchidMistThumb };
