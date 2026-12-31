/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { ThumbSpec } from "../types";
import { ART, themeVars } from "./palette";
import "./scene.css";

/** Peacock Dance's card: the sample couple in the copper oval before the fan. The smallest cards leave out the words. Quite still. */
function PeacockDanceThumb({ template, text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const km = text.lang === "km", small = size === "sm";
  return (
    <div aria-hidden className={cn("pd-thumb", className)} data-small={small || undefined} style={{ ...themeVars(template.theme), ...style }}>
      <img src={ART.haze.tall} alt="" loading="lazy" className="pd-thumb-haze" />
      <span className="pd-thumb-fan">
        <img src={ART.fan} alt="" loading="lazy" />
        <span className="pd-portrait"><img src="/sample/couple-1.webp" alt="" loading="lazy" className="pd-cover-photo" /></span>
        <img src={ART.oval} alt="" loading="lazy" className="pd-ring" />
      </span>
      {!small && <img src={ART.head} alt="" loading="lazy" className="pd-thumb-flower" />}
      {!small && (
        <span lang={text.lang} className="pd-thumb-words">
          <span className={km ? "font-moul" : "font-serif italic"}>{text.heading}</span>
          <b className={km ? "font-moul" : "font-serif"}>{text.groom} &amp; {text.bride}</b>
        </span>
      )}
    </div>
  );
}

export const peacockDanceThumb: ThumbSpec = { Custom: PeacockDanceThumb };
