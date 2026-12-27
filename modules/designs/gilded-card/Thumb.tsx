import type { ComponentProps } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { RumdulCorner } from "./flora";
import { GOLD_INK, NIGHT } from "./night";
import { PHOTO, WREATH } from "./wreath";

/**
 * Gilded Card, held still: the couple in the rumdul arch on navy cloth and the ivory card in
 * front of it. A low card keeps the ivory card and one spray; the smallest only the card and its rule.
 */
function GildedThumb({ template, text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const sm = size === "sm";
  const { bg, fg, accent } = template.theme;
  const km = text.lang === "km";
  return (
    <div aria-hidden className={cn("relative flex flex-col items-center justify-center overflow-hidden rounded-lg [container-type:size]", className)} style={{ background: `${NIGHT} url(/templates/gilded-card/cloth.webp) 0 0 / 220px`, color: fg, ...style }}>
      {!sm && (
        <div className="relative mt-[4cqh] hidden aspect-[3/4] h-[62cqh] max-w-[88cqw] [@container(min-height:190px)]:block">
          <span className="absolute overflow-hidden rounded-t-full border" style={{ ...PHOTO, borderColor: accent }}>
            <Image src={samplePhotos[0].url} alt="" fill sizes="200px" className="object-cover object-top" />
          </span>
          <Image src={WREATH} alt="" fill sizes="(max-width: 640px) 50vw, 300px" className="object-contain" />
        </div>
      )}
      <div className={cn("relative flex flex-col items-center justify-center text-center shadow-[0_6px_14px_-4px_rgba(3,7,18,0.7)]", sm ? "h-[84%] w-[84%]" : "w-[84%] px-2 py-[7px] [@container(min-height:190px)]:-mt-[3cqh]")} style={{ background: `${bg} url(/templates/gilded-card/cotton.webp) 0 0 / 160px` }}>
        <span className="absolute inset-[2px] border" style={{ borderColor: accent }} />
        {!sm && <RumdulCorner size={26} className="-top-1 -left-1 [@container(min-height:190px)]:hidden" />}
        <div lang={text.lang} className={cn("relative max-w-full", km ? "font-moul leading-[1.8]" : "font-serif leading-[1.4]", sm ? "text-[6px]" : "text-[clamp(8px,5cqw,13px)]")} style={{ color: GOLD_INK }}>{text.heading}</div>
        <div lang={text.lang} className={cn("relative max-w-full", km ? "font-moul leading-[1.8]" : "font-serif leading-[1.25]", sm ? (km ? "text-[7px]" : "text-[9px]") : km ? "text-[clamp(11px,7.4cqw,20px)]" : "text-[clamp(13px,9cqw,25px)]")}>
          {text.groom} <span className="font-serif italic" style={{ color: GOLD_INK }}>&amp;</span> {text.bride}
        </div>
        {!sm && <div lang={text.lang} className="relative text-[clamp(8px,4.4cqw,12px)] leading-[1.7]">{text.date}</div>}
      </div>
    </div>
  );
}

/** Gilded Card: a small copy of its own cover. */
export const gildedCardThumb: ThumbSpec = { Custom: GildedThumb };
