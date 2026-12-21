import type { ComponentProps } from "react";
import Image from "next/image";
import { eventType } from "@/lib/event-types";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { sampleInvitation as inv, samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { SAPPHIRE, STAR_DUST, STAR_DUST_SIZE } from "./art";
import { SnDividerHalf } from "./ornaments";

const IVORY = "#F6EBD0";
const last = (name: string) => name.split(" ").at(-1);

/**
 * The night sky of the page (SapphireSky in ./art), held still: a card shows
 * the design, it shouldn't move with the page around it.
 */
const SKY = [
  "radial-gradient(70% 38% at 50% 0%, rgba(255,240,205,0.2), rgba(232,200,114,0.06) 50%, transparent 80%)",
  "radial-gradient(60% 34% at 12% 38%, rgba(47,93,168,0.45), transparent 72%)",
  "radial-gradient(60% 34% at 90% 72%, rgba(75,61,143,0.38), transparent 72%)",
  "radial-gradient(90% 30% at 50% 100%, rgba(232,200,114,0.12), rgba(31,111,139,0.2) 45%, transparent 80%)",
  `linear-gradient(180deg, #16305A 0%, ${SAPPHIRE.navy} 38%, #08122A 100%)`,
].join(", ");

function SapphireThumb({ template, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const sm = size === "sm";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg [container-type:size]", className)} style={{ background: SKY, color: IVORY, ...style }}>
      <span className="absolute inset-0 opacity-70" style={{ backgroundImage: STAR_DUST, backgroundSize: STAR_DUST_SIZE }} />
      {/* The doors' gold double rule. */}
      <span className={cn("absolute rounded-md border border-gold/80", sm ? "inset-1" : "inset-[3cqw]")} />
      <span className={cn("absolute rounded border border-gold/35", sm ? "hidden" : "inset-[4.5cqw]")} />

      <div className="relative flex h-full flex-col items-center justify-center gap-[1.5cqh] px-[8cqw] text-center">
        <div lang="km" className={cn("font-moul leading-[1.9] text-gold-light", sm ? "text-[8px]" : "text-[clamp(8px,5.4cqw,14px)]")}>
          {sm ? "សិរីមង្គល" : eventType(template.eventType).headingKm}
        </div>
        <div lang="en" className={cn("font-serif leading-tight italic text-[#f4d89c]", sm ? "text-sm" : "text-[clamp(13px,9.5cqw,26px)]")}>
          {last(inv.groomEn)} <span className="text-gold not-italic">&amp;</span> {last(inv.brideEn)}
        </div>

        {!sm && (
          <>
            <div className="relative hidden w-[min(61cqw,45cqh)] [@container(min-height:125px)]:block">
              <span className="relative z-10 -mb-px block aspect-[360/98] bg-[url('/templates/sapphire-night/lotus-plaque.webp')] bg-cover bg-top" />
              <div className="border border-[#e4bd73] bg-[#12233e] p-[1cqw] shadow-md">
                <Image src={samplePhotos[0].url} alt="" width={900} height={692} sizes="160px" className="block h-auto w-full ring-1 ring-[#ffe4a0]" />
              </div>
              <span className="relative -mt-[0.7cqw] block aspect-[900/166] bg-[url('/templates/sapphire-night/garland.webp')] bg-contain bg-no-repeat" />
            </div>
            {/* Short cards: a gold bead line instead. */}
            <div className="flex w-[70%] max-w-[160px] items-center [@container(min-height:125px)]:hidden">
              <SnDividerHalf className="min-w-0 grow" />
              <SnDividerHalf flip className="min-w-0 grow" />
            </div>
            <div lang="km" className="text-[clamp(8px,4.6cqw,12px)] leading-[1.7]" style={{ color: SAPPHIRE.goldLight }}>
              {toKhmerNumerals("13 · 12 · 2026")}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/** Sapphire Night: a small copy of its cover on the night sky. */
export const sapphireNightThumb: ThumbSpec = { Custom: SapphireThumb };
