/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { ThumbSpec } from "../types";
import { MEADOW, themeVars } from "./palette";
import { Ring } from "./Ring";
import "./scene.css";

/** Butterfly Waltz's card: the sample couple in the wreath of butterflies, over the meadow. The smallest cards leave out the words. Quite still. */
function ButterflyWaltzThumb({ template, text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const km = text.lang === "km", small = size === "sm";
  return (
    <div aria-hidden className={cn("bw-thumb", className)} data-small={small || undefined} style={{ ...themeVars(template.theme), ...style }}>
      <img src={MEADOW.morning.tall} alt="" loading="lazy" className="bw-thumb-sky" />
      <Ring still><img src="/sample/couple-1.webp" alt="" loading="lazy" className="bw-cover-photo" /></Ring>
      {!small && (
        <span lang={text.lang} className="bw-thumb-words">
          <span className={km ? "font-moul" : "font-serif italic"}>{text.heading}</span>
          <b className={km ? "font-moul" : "font-serif"}>{text.groom} &amp; {text.bride}</b>
        </span>
      )}
    </div>
  );
}

export const butterflyWaltzThumb: ThumbSpec = { Custom: ButterflyWaltzThumb };
