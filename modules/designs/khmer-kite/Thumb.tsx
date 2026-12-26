/* eslint-disable @next/next/no-img-element -- static art and the sample photo, sized by CSS */
import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { samplePhotos } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { serif } from "./fonts";
import { ART } from "./palette";

const Line = ({ d }: { d: string }) => <><path d={d} stroke="rgb(40 62 90 / 60%)" strokeWidth="2.6" /><path d={d} stroke="#fffaf0" strokeWidth="1.500" /></>;

/**
 * Khmer Kite's card in the picker and on the landing page: the settled sky, a portrait in its
 * bamboo frame, a red and a white Khleng Ek over it, their lines crossing below. Small cards
 * keep only the crossing and the two big wings, larger. Quite still.
 */
function KhmerKiteThumb({ text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const small = size === "sm";
  const kite = (src: string, css: CSSProperties) => <img src={src} alt="" loading="lazy" className="absolute max-w-none" style={css} />;
  return (
    <div aria-hidden className={cn("relative overflow-hidden rounded-lg text-center text-[#173650] [container-type:size]", className)} style={{ background: "#6FB3E0", ...style }}>
      <img src={ART.thumb.sky} alt="" loading="lazy" className="absolute inset-0 size-full max-w-none object-cover" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full [&_path]:[vector-effect:non-scaling-stroke]">
        {small ? <><Line d="M24 26C34 72 66 88 104 94" /><Line d="M76 26C66 72 34 88-4 94" /></> : <><Line d="M17 16C22 66 54 76 104 80" /><Line d="M83 16C78 66 46 76-4 80" /></>}
      </svg>
      {small ? (
        <>
          {kite(ART.thumb.red, { width: "62cqw", left: "-7cqw", top: "5cqh", rotate: "5deg" })}
          {kite(ART.thumb.white, { width: "62cqw", right: "-7cqw", top: "9cqh", rotate: "3deg" })}
        </>
      ) : (
        <>
          {kite(ART.thumb.red, { width: "min(37cqw, 27cqh)", left: "-2cqw", top: "4cqh", rotate: "5deg" })}
          {kite(ART.thumb.white, { width: "min(37cqw, 27cqh)", right: "-2cqw", top: "4cqh", rotate: "3deg" })}
          <span className="absolute left-1/2 block -translate-x-1/2 border-[#D9B87C] bg-[#FDFCF8] shadow-[0_5px_12px_rgba(23,54,80,0.35)]" style={{ "--h": "min(43cqh, 66cqw)", top: "calc(48cqh - var(--h) / 2)", height: "var(--h)", width: "calc(var(--h) * 0.76)", borderWidth: "max(2px, 1.1cqw)" } as CSSProperties}>
            <img src={samplePhotos[0].url} alt="" loading="lazy" className="absolute max-w-none object-cover object-[50%_18%]" style={{ left: "6%", top: "5%", width: "88%", height: "77%" }} />
            <img src={ART.kbach} alt="" loading="lazy" className="absolute bottom-[3.500%] left-[27%] w-[46%] max-w-none" />
          </span>
          <span className="absolute inset-x-0 bottom-0 flex h-[21cqh] flex-col items-center justify-end bg-[linear-gradient(rgb(236_246_251/0%),rgb(236_246_251/80%)_40%)] px-[5cqw] pb-[2.6cqh]">
            {text.lang === "km" ? (
              <span lang="km" className="font-moul text-[clamp(8px,min(6.2cqw,4.2cqh),18px)] leading-[1.8] whitespace-nowrap">{text.groom} &amp; {text.bride}</span>
            ) : (
              <span lang="en" className={cn(serif.className, "text-[clamp(12px,min(9cqw,6.2cqh),27px)] leading-[1.15] whitespace-nowrap")}>{text.groom} &amp; {text.bride}</span>
            )}
            <span lang={text.lang} className="text-[clamp(8px,min(4.2cqw,3.1cqh),12.5px)] leading-[1.8] [@container(max-height:270px)]:hidden">{text.date}</span>
          </span>
        </>
      )}
    </div>
  );
}

export const khmerKiteThumb: ThumbSpec = { Custom: KhmerKiteThumb };
