/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { sampleInvitation as inv, samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { Dahlia, Leaf } from "./art";
import { serif } from "./fonts";
import { ART, AS, coupleNames } from "./palette";
import "./opening.css";
import "./theme.css";

/**
 * Autumn Serenade's card in the picker and on the landing page: the couple already in
 * their walnut frame, one maple leaf at its brass corner and one copper dahlia below.
 * Larger cards are bound in oxblood cloth, with a golden bookmark, the names and the
 * date. Sized by whichever is short, width or height, so it fits every card. Quite still.
 */
function AutumnSerenadeThumb({ size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const names = coupleNames(inv);
  const small = size === "sm";
  const w = small ? "min(72cqw, 62cqh)" : "min(60cqw, 47cqh)";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg [container-type:size]", className)} style={{ background: AS.paper, color: AS.espresso, ...style }}>
      <img src={ART.room.small} alt="" loading="lazy" className="absolute inset-x-0 top-0 w-full max-w-none object-cover object-[50%_52%]" style={{ height: small ? "100cqh" : "76cqh" }} />
      {small ? <span className="absolute inset-0 bg-linear-to-t from-[#1D0E09]/50 to-[#FCF8EE]/25" /> : <span className="as-paper absolute inset-x-0 bottom-0 h-[25.5cqh] shadow-[0_-1px_6px_rgba(29,14,9,0.45)]" />}
      <span className="absolute left-1/2 block" style={{ top: small ? "50%" : "9cqh", translate: small ? "-50% -50%" : "-50% 0", width: w, aspectRatio: "281 / 337", "--fm": `calc(${w} * 0.098)`, "--sm": `calc(${w} * 0.098)`, "--sw": w } as CSSProperties}>
        <span className="absolute inset-0 bg-[#3A2117] shadow-[0_6px_14px_rgba(29,14,9,0.6)]" />
        <span className="as-aperture"><img src={samplePhotos[0].url} alt="" loading="lazy" className="size-full object-cover object-[50%_28%]" /></span>
        <span className="as-frame" />
        <Leaf kind="copper" className="absolute! top-[-7%] left-[-9%] z-4 -rotate-[38deg]" style={{ "--w": `calc(${w} * 0.36)` } as CSSProperties} />
        <Dahlia small className="absolute right-[-13%] bottom-[-10%] z-4 w-[45%]" />
      </span>
      {!small && (
        <>
          <span className="as-binding w-[max(6px,3.4cqw)]!" />
          <span className="absolute top-0 right-[7cqw] h-[13cqh] w-[max(5px,3.4cqw)] bg-[#702F31] shadow-[0_2px_3px_rgba(29,14,9,0.5)]" />
          <Leaf kind="gold" className="absolute! top-[10.5cqh] right-[2.4cqw] rotate-180" style={{ "--w": "max(14px, 12.6cqw)", transformOrigin: "50% 50%" } as CSSProperties} />
          <span className="absolute inset-x-[5cqw] bottom-0 flex h-[25cqh] flex-col items-center justify-center pl-[3cqw] text-center">
            <span lang="km" className="font-moul text-[clamp(8.5px,min(6cqw,4.6cqh),16px)] leading-[1.8] whitespace-nowrap">{names.groomKm} &amp; {names.brideKm}</span>
            <span lang="en" className={cn(serif.className, "text-[clamp(14px,min(10.4cqw,7.4cqh),29px)] leading-[1.1] whitespace-nowrap")}>{names.groomEn} <span className="italic opacity-80">&amp;</span> {names.brideEn}</span>
            <span lang="km" className="text-[clamp(8px,min(4.2cqw,3.4cqh),12.5px)] leading-[1.8] text-[#702F31] [@container(max-height:190px)]:hidden">{toKhmerNumerals(inv.eventDate.split("-").reverse().join(" · "))}</span>
          </span>
        </>
      )}
    </div>
  );
}

export const autumnSerenadeThumb: ThumbSpec = { Custom: AutumnSerenadeThumb };
