/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { ThumbSpec } from "../types";
import { ART, themeVars } from "./palette";
import "./scene.css";

/** Jade Garden's card: the sample couple in the oval trellis, a dark fade under their names and one hellebore. The smallest cards keep only the oval and the flower. Quite still. */
function JadeThumb({ template, text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const km = text.lang === "km", small = size === "sm";
  return (
    <div aria-hidden className={cn("jg-thumb", className)} data-small={small || undefined} style={{ ...themeVars(template.theme), ...style }}>
      <img src="/sample/couple-1.webp" alt="" loading="lazy" className="jg-thumb-photo" />
      <img src={ART.trellis} alt="" loading="lazy" className="jg-thumb-frame" />
      {!small && (
        <span lang={text.lang} className="jg-thumb-words">
          <span className={km ? "jg-thumb-head font-moul" : "jg-thumb-head font-serif italic"}>{text.heading}</span>
          <span className={km ? "jg-thumb-names font-moul" : "jg-thumb-names font-serif italic"}>{text.groom} &amp; {text.bride}</span>
        </span>
      )}
      <img src={ART.bloomSmall} alt="" loading="lazy" className="jg-thumb-bloom" />
    </div>
  );
}

export const photoStoryThumb: ThumbSpec = { Custom: JadeThumb };
