/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { ThumbSpec } from "../types";
import { ART, frostStill, themeVars } from "./palette";
import "./scene.css";

/** First Snow's card: the sample couple in the pine-green window with a clear oval in its frost, and the amaryllis on the sill. The smallest cards leave out the words. Quite still. */
function FirstSnowThumb({ template, text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const km = text.lang === "km", small = size === "sm";
  return (
    <div aria-hidden className={cn("fs-thumb", className)} data-small={small || undefined} style={{ ...themeVars(template.theme), ...style }}>
      <span className="fs-thumb-window">
        <img src="/sample/couple-1.webp" alt="" loading="lazy" className="fs-thumb-photo" />
        <i className="fs-rime" data-oval="" style={{ backgroundImage: `url(${frostStill("d")})` }} />
      </span>
      <img src={ART.amaryllis} alt="" loading="lazy" className="fs-thumb-flower" />
      {!small && (
        <span lang={text.lang} className="fs-thumb-words">
          <span className={km ? "font-moul" : "font-serif italic"}>{text.heading}</span>
          <b className={km ? "font-moul" : "font-serif"}>{text.groom} &amp; {text.bride}</b>
        </span>
      )}
    </div>
  );
}

export const firstSnowThumb: ThumbSpec = { Custom: FirstSnowThumb };
