/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { serif } from "./fonts";
import { ART } from "./palette";

/** The opening in the arch, as in scene.css, with fewer corners. */
const CUT = "polygon(50% 21%, 57% 21.6%, 63.2% 23.3%, 69.5% 26.1%, 75.2% 30.1%, 77.6% 32.6%, 77.8% 91%, 22.2% 91%, 22.3% 32.6%, 24.7% 30.1%, 30.4% 26.1%, 36.7% 23.3%, 43% 21.6%)";

/**
 * Neang Neak Legend's card in the picker and on the landing page: the Twin Naga Arch settled in
 * the teal pool with the couple's portrait, the pearl between the two heads, and one white lily.
 * Small cards have the upper arch only, so that the two heads and the gap between them can
 * still be told apart. Quite still.
 */
function NeangNeakThumb({ text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const small = size === "sm";
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg text-center text-[#F7F1E4] [container-type:size]", className)} style={{ background: "#0B5054", ...style }}>
      <img src={ART.thumb.pool} alt="" loading="lazy" className="absolute inset-0 size-full max-w-none object-cover object-[50%_0%]" />
      <span className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_16%,rgb(255_232_185/40%),rgb(255_232_185/0%)),linear-gradient(rgb(11_80_84/72%),rgb(11_80_84/62%)_40%,rgb(6_45_50/92%)_82%)]" />
      <span className="absolute left-1/2 block aspect-[0.767] -translate-x-1/2 drop-shadow-[0_4px_6px_rgba(4,24,28,0.55)]" style={{ "--h": small ? "min(128cqh, 142cqw)" : "min(78cqh, 122cqw)", top: small ? "6cqh" : "calc((80cqh - var(--h)) * 0.42)", height: "var(--h)" } as CSSProperties}>
        <span className="absolute inset-0 block bg-[#F7F1E4]" style={{ clipPath: CUT }}>
          <img src={samplePhotos[0].url} alt="" loading="lazy" className="absolute max-w-none object-cover object-[50%_18%]" style={{ left: "22%", top: "21%", width: "56%", height: "70%" }} />
        </span>
        <img src={ART.thumb.arch} alt="" loading="lazy" className="absolute inset-0 size-full max-w-none" />
        <img src={ART.pearl} alt="" loading="lazy" className="absolute left-[49.6%] w-[8.5%] max-w-none -translate-1/2" style={{ top: "14.7%" }} />
      </span>
      {!small && <img src={ART.thumb.lily} alt="" loading="lazy" className="absolute w-[46cqw] max-w-none rotate-[24deg]" style={{ left: "-15cqw", bottom: "17cqh" }} />}
      {!small && (
        <span className="absolute inset-x-0 bottom-0 flex h-[22cqh] flex-col items-center justify-end px-[5cqw] pb-[2.6cqh] [text-shadow:0_1px_4px_rgba(4,24,28,0.95)]">
          {text.lang === "km" ? (
            <span lang="km" className="font-moul text-[clamp(8px,min(6.4cqw,4.3cqh),18px)] leading-[1.8] whitespace-nowrap">{text.groom} &amp; {text.bride}</span>
          ) : (
            <span lang="en" className={cn(serif.className, "text-[clamp(13px,min(9.4cqw,6.4cqh),28px)] leading-[1.15] whitespace-nowrap")}>{text.groom} &amp; {text.bride}</span>
          )}
          <span lang={text.lang} className="text-[clamp(8px,min(4.2cqw,3.1cqh),12.5px)] leading-[1.8] text-[#FFE8B9] [@container(max-height:270px)]:hidden">{text.date}</span>
        </span>
      )}
    </div>
  );
}

export const neangNeakThumb: ThumbSpec = { Custom: NeangNeakThumb };
