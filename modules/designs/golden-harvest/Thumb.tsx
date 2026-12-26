/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { serif } from "./fonts";
import { ART } from "./palette";

/**
 * Golden Harvest's card in the picker and on the landing page: the morning, just after
 * sunrise, with the couple's portrait in its woven frame, one sunflower and the low sun over
 * the rice. Small cards have no names. Quite still.
 */
function GoldenHarvestThumb({ text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const small = size === "sm";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg text-center text-[#FBF2DC] [container-type:size]", className)} style={{ background: "#26301C", ...style }}>
      <img src={ART.thumb} alt="" loading="lazy" className="absolute inset-0 size-full max-w-none object-cover object-[50%_60%]" />
      <span
        className="absolute left-1/2 block aspect-[4/5] -translate-x-1/2 drop-shadow-[1px_4px_5px_rgba(24,18,8,0.6)]"
        style={{ "--h": small ? "min(90cqh, 98cqw)" : "min(69cqh, 100cqw)", top: small ? "calc((100cqh - var(--h)) / 2)" : "4.5cqh", height: "var(--h)" } as CSSProperties}
      >
        <span className="absolute inset-0 block" style={{ borderWidth: "calc(var(--h) * 0.115)", borderStyle: "solid", borderColor: "transparent", borderImage: "url(/templates/golden-harvest/frame.webp) 27.78% / 1 round" }} />
        <img src={samplePhotos[0].url} alt="" loading="lazy" className="absolute max-w-none object-cover object-[50%_18%]" style={{ inset: "calc(var(--h) * 0.108)", width: "calc(100% - var(--h) * 0.216)", height: "calc(100% - var(--h) * 0.216)" }} />
        <img src={ART.sunflower} alt="" loading="lazy" className="absolute max-w-none" style={{ left: "calc(var(--h) * -0.075)", bottom: "calc(var(--h) * -0.07)", width: "calc(var(--h) * 0.32)" }} />
      </span>
      {!small && (
        <span className="absolute inset-x-0 bottom-0 flex h-[25cqh] flex-col items-center justify-end px-[5cqw] pb-[2.4cqh] [text-shadow:0_1px_4px_rgba(14,20,10,0.9)]">
          {text.lang === "km" ? (
            <span lang="km" className="font-moul text-[clamp(8px,min(6cqw,4.1cqh),17px)] leading-[1.8] whitespace-nowrap">{text.groom} &amp; {text.bride}</span>
          ) : (
            <span lang="en" className={cn(serif.className, "text-[clamp(12px,min(8.4cqw,5.8cqh),25px)] leading-[1.15] whitespace-nowrap")}>{text.groom} &amp; {text.bride}</span>
          )}
          <span lang={text.lang} className="text-[clamp(8px,min(4.2cqw,3.1cqh),12.5px)] leading-[1.8] text-[#F3D99A] [@container(max-height:270px)]:hidden">{text.date}</span>
        </span>
      )}
    </div>
  );
}

export const goldenHarvestThumb: ThumbSpec = { Custom: GoldenHarvestThumb };
