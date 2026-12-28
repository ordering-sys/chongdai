/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { ART } from "./palette";

/**
 * Golden Lotus's card in the picker and on the landing page: the couple in the gold arch of
 * petals with the pale yellow flower at its foot. Small cards have no words and a larger
 * flower, so that both can still be told at 56 px. Quite still.
 */
function GoldenLotusThumb({ text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const small = size === "sm";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg text-center text-[#2B2B2B] [container-type:size]", className)} style={{ background: "#FBF6EE", ...style }}>
      <span className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_40%,#FFFEF6,rgb(255_254_246/0%)),linear-gradient(165deg,#FDF9EF,#F1E7CF)]" />
      <img src={ART.leafSoft} alt="" loading="lazy" className="absolute -bottom-[14%] -left-[24%] w-[62%] max-w-none" />
      <span className="absolute left-1/2 block -translate-x-1/2" style={{ "--w": small ? "min(80cqw, 72cqh)" : "min(74cqw, 50cqh)", width: "var(--w)", height: "calc(var(--w) * 1.19)", top: small ? "calc(47cqh - var(--w) * 0.6)" : "9cqh" } as CSSProperties}>
        <span className="absolute inset-0 block [mask:url(/templates/golden-lotus/mask.webp)_0_0/100%_100%]"><img src={samplePhotos[0].url} alt="" loading="lazy" className="size-full max-w-none object-cover object-[50%_32%]" /></span>
        <img src={ART.arch} alt="" loading="lazy" className="absolute -left-[8%] h-auto w-[116%] max-w-none" style={{ top: "calc(var(--w) * -0.07)" }} />
        <span className="absolute -left-[4%] block h-[3.5%] w-[108%] rounded-full bg-[linear-gradient(#F3DDA0,#B08D3C_55%,#7B5A1F)]" style={{ bottom: "-1.5%" }} />
        <img src={ART.fullSmall} alt="" loading="lazy" className="absolute left-1/2 h-auto max-w-none -translate-x-1/2 drop-shadow-[0_2px_2px_rgba(74,60,18,0.35)]" style={{ width: small ? "74%" : "54%", bottom: small ? "-22%" : "-15%" }} />
      </span>
      {!small && (
        <span className="absolute inset-x-0 bottom-0 flex flex-col items-center px-[5cqw] pb-[4cqh] [@container(max-height:170px)]:pb-[2cqh]">
          <span lang={text.lang} className={cn("whitespace-nowrap", text.lang === "km" ? "font-moul text-[clamp(8px,min(6cqw,4.2cqh),18px)] leading-[1.9]" : "font-serif text-[clamp(12px,min(9cqw,6cqh),26px)] leading-[1.25] italic")}>{text.groom} <span className="text-[#8A6A1F] not-italic">&amp;</span> {text.bride}</span>
          <span lang={text.lang} className="text-[clamp(8px,min(4.2cqw,3.1cqh),12.5px)] leading-[1.8] text-[#6F5418] [@container(max-height:200px)]:hidden">{text.date}</span>
        </span>
      )}
    </div>
  );
}

export const goldenLotusThumb: ThumbSpec = { Custom: GoldenLotusThumb };
