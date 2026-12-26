import type { ComponentProps } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { AdLotus, AngkorPhoto, DUSK, DUSK_DUST } from "./art";

/** The cover's sunset, held still: a card shows the design, it shouldn't move. */
const SKY = "linear-gradient(180deg, #1C1230 0%, #2E2150 35%, #4A3A78 60%, #6E5A9C 100%)";
const ARCH = "polygon(0 100%, 0 40%, 6% 24%, 20% 10%, 50% 0, 80% 10%, 94% 24%, 100% 40%, 100% 100%)";

/**
 * Angkor Dusk's card: a small copy of its cover. A lotus, the event heading and
 * the names over the sunset, the couple in the temple-window arch (on a card tall
 * enough), the date, and the photograph of Angkor Wat at dusk along the bottom.
 */
function AngkorThumb({ text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const sm = size === "sm";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg [container-type:size]", className)} style={{ background: SKY, color: DUSK.ivory, ...style }}>
      <span className="absolute inset-x-0 top-0 h-1/2 opacity-80" style={DUSK_DUST} />
      <span className={cn("absolute rounded-md border border-gold/70", sm ? "inset-1" : "inset-2")} />

      <div className="relative flex h-full flex-col items-center justify-start gap-[1.2cqh] px-[8cqw] pt-[8cqh] text-center">
        {!sm && <AdLotus className="w-[22%] max-w-[64px]" />}
        <div lang={text.lang} className={cn("font-moul leading-[1.9]", sm ? "text-[8px]" : "text-[clamp(8px,5.2cqw,14px)]")} style={{ color: DUSK.goldLight }}>
          {text.heading}
        </div>
        <div lang={text.lang} className={text.lang === "km" ? "font-moul text-[clamp(10px,6cqw,18px)] leading-[1.8]" : cn("font-serif leading-tight", sm ? "text-sm" : "text-[clamp(13px,9cqw,26px)]")}>
          {text.groom} <span className="italic" style={{ color: DUSK.goldLight }}>&amp;</span> {text.bride}
        </div>
        {!sm && (
          <>
            {/* The couple in the arch: tall cards only. */}
            <div className="relative mt-[2cqh] hidden w-[32%] [@container(min-height:250px)]:block">
              <div className="relative aspect-[100/130] bg-gold p-[1.5px]" style={{ clipPath: ARCH }}>
                <div className="relative size-full" style={{ clipPath: ARCH }}>
                  <Image src={samplePhotos[0].url} alt="" fill sizes="140px" className="object-cover" />
                </div>
              </div>
            </div>
            <div lang={text.lang} className="text-[clamp(8px,4.6cqw,12px)] leading-[1.7]" style={{ color: DUSK.goldLight }}>
              {text.date}
            </div>
          </>
        )}
      </div>
      <AngkorPhoto fade="top" sizes="240px" className="absolute inset-x-0 bottom-0 h-[42%] w-full object-[50%_40%]" />
    </div>
  );
}

/** Angkor Dusk: a small copy of its cover, Angkor Wat at dusk. */
export const angkorDuskThumb: ThumbSpec = { Custom: AngkorThumb };
