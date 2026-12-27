/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { ART } from "./palette";

/**
 * Sapphire Night's card in the picker and on the landing page: the portrait settled in the
 * palace, in its gold and pearl rim under the lotus crest, with one blue lily. Small cards have
 * no words and a larger sapphire, so that the crown can still be told at 60 px. Quite still.
 */
function SapphireThumb({ text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const small = size === "sm";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg text-center text-[#F6EBD0] [container-type:size]", className)} style={{ background: "#0A1730", ...style }}>
      <img src={ART.thumb.palace} alt="" loading="lazy" className="absolute inset-0 size-full max-w-none object-cover object-[50%_60%]" />
      <span className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_34%,rgb(150_190_255/28%),rgb(150_190_255/0%)),linear-gradient(rgb(10_24_51/10%),rgb(10_24_51/20%)_56%,rgb(7_18_39/88%)_86%)]" />
      <span className="absolute left-1/2 block -translate-x-1/2" style={{ "--w": small ? "min(70cqw, 74cqh)" : "min(76cqw, 62cqh)", "--b": small ? "4px" : "calc(var(--w) * 0.05)", width: "var(--w)", top: small ? "36cqh" : "calc(26cqh - var(--w) * 0.02)" } as CSSProperties}>
        <span className="absolute bottom-[calc(100%+var(--b)*0.6)] left-1/2 z-10 block -translate-x-1/2" style={{ width: small ? "86%" : "66%" }}>
          <img src={ART.crest} alt="" loading="lazy" className="block h-auto w-full max-w-none" />
          <img src={ART.thumb.jewel} alt="" loading="lazy" className="absolute top-[60%] left-1/2 h-auto max-w-none -translate-1/2" style={{ width: small ? "27%" : "17%" }} />
        </span>
        <img src={samplePhotos[0].url} alt="" loading="lazy" className="block aspect-[1.3] w-full max-w-none object-cover" />
        <span className="absolute" style={{ inset: "calc(var(--b) * -1)", border: "calc(var(--b) * 1.82) solid transparent", borderImage: `url(${ART.thumb.rim}) 80 / calc(var(--b) * 1.82) round` }} />
      </span>
      {!small && <img src={ART.thumb.lily} alt="" loading="lazy" className="absolute w-[36cqw] max-w-none rotate-[8deg] drop-shadow-[0_3px_4px_rgba(2,8,22,0.6)] [@container(max-height:170px)]:hidden" style={{ left: "-9cqw", bottom: "20cqh" }} />}
      {!small && (
        <span className="absolute inset-x-0 bottom-0 flex flex-col items-center px-[5cqw] pb-[4cqh] [text-shadow:0_1px_4px_rgba(4,12,30,0.95)] [@container(max-height:170px)]:pb-[2cqh]">
          <span lang={text.lang} className={cn("whitespace-nowrap", text.lang === "km" ? "font-moul text-[clamp(8px,min(6cqw,4.2cqh),18px)] leading-[1.9]" : "font-serif text-[clamp(12px,min(9cqw,6cqh),26px)] leading-[1.25] italic")}>{text.groom} <span className="text-[#E8C872] not-italic">&amp;</span> {text.bride}</span>
          <span lang={text.lang} className="text-[clamp(8px,min(4.2cqw,3.1cqh),12.5px)] leading-[1.8] text-[#F3D795] [@container(max-height:200px)]:hidden">{text.date}</span>
        </span>
      )}
    </div>
  );
}

export const sapphireNightThumb: ThumbSpec = { Custom: SapphireThumb };
