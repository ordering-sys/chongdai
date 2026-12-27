import type { ComponentProps } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { AdLotus, DUSK, Stone } from "./art";

/**
 * Angkor Dusk's card, held still: the temple at sunset, the couple in the stone window (on a card
 * tall enough) and one pink lotus in the moat.
 */
function AngkorThumb({ text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const sm = size === "sm";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg [container-type:size]", className)} style={{ background: DUSK.night, color: DUSK.ivory, ...style }}>
      <Image src="/templates/angkor-dusk/angkor-wat-640.webp" alt="" fill sizes="(max-width: 640px) 50vw, 300px" className={cn("object-cover", sm ? "object-[50%_44%]" : "object-[50%_20%]")} />
      <span className="absolute inset-0" style={{ background: "linear-gradient(rgba(24,15,46,.82), rgba(30,20,60,.35) 34%, transparent 50%, rgba(24,15,46,.35))" }} />
      <div className="relative flex h-full flex-col items-center px-[7cqw] pt-[6cqh] text-center">
        <div lang={text.lang} className={cn("font-moul leading-[1.9]", sm ? "text-[7px]" : "text-[clamp(8px,5.2cqw,14px)]")} style={{ color: DUSK.goldLight }}>{text.heading}</div>
        <div lang={text.lang} className={text.lang === "km" ? cn("font-moul leading-[1.8]", sm ? "text-[8px]" : "text-[clamp(10px,6cqw,18px)]") : cn("font-serif leading-tight", sm ? "text-[11px]" : "text-[clamp(13px,9cqw,26px)]")}>
          {text.groom} <span className="italic" style={{ color: DUSK.goldLight }}>&amp;</span> {text.bride}
        </div>
        {!sm && <div lang={text.lang} className="text-[clamp(8px,4.6cqw,12px)] leading-[1.7]" style={{ color: DUSK.goldLight }}>{text.date}</div>}
        {!sm && (
          <div className="relative mt-auto mb-[11cqh] hidden aspect-[1.05] w-[50%] [--s:clamp(8px,5cqw,17px)] [@container(min-height:210px)]:block">
            <Image src={samplePhotos[0].url} alt="" fill sizes="160px" className="object-cover" />
            <Stone light={false} />
          </div>
        )}
      </div>
      <AdLotus className={cn("absolute", sm ? "bottom-[5%] left-1/2 w-[46%] -translate-x-1/2" : "bottom-[4%] left-[8%] w-[31%]")} />
    </div>
  );
}

/** Angkor Dusk: a small copy of its cover, Angkor Wat at dusk. */
export const angkorDuskThumb: ThumbSpec = { Custom: AngkorThumb };
