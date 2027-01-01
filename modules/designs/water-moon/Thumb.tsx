/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { ThumbSpec } from "../types";
import { ART, RIVER, themeVars } from "./palette";
import "./scene.css";

/** Water Moon's card: the sample couple in the leaf lantern on the moonlit river. The smallest cards leave out the words. Quite still. */
function WaterMoonThumb({ template, text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const km = text.lang === "km", small = size === "sm";
  return (
    <div aria-hidden className={cn("wm-thumb", className)} data-small={small || undefined} style={{ ...themeVars(template.theme), ...style }}>
      <img src={RIVER.river.tall} alt="" loading="lazy" className="wm-thumb-river" />
      <span className="wm-thumb-float">
        <span className="wm-portrait"><img src="/sample/couple-1.webp" alt="" loading="lazy" className="wm-cover-photo" /></span>
        <img src={ART.crown} alt="" loading="lazy" className="wm-crown" />
        <img src={ART.rim} alt="" loading="lazy" className="wm-rim" />
      </span>
      {!small && (
        <span lang={text.lang} className="wm-thumb-words">
          <span className={km ? "font-moul" : "font-serif italic"}>{text.heading}</span>
          <b className={km ? "font-moul" : "font-serif"}>{text.groom} &amp; {text.bride}</b>
        </span>
      )}
    </div>
  );
}

export const waterMoonThumb: ThumbSpec = { Custom: WaterMoonThumb };
