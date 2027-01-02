/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { ThumbSpec } from "../types";
import { ART, themeVars } from "./palette";
import "./scene.css";

/** Love Express's card: the sample couple at a carriage window, the train on its bridge behind them. The smallest cards leave out the words. Quite still. */
function LoveExpressThumb({ template, text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const km = text.lang === "km", small = size === "sm";
  return (
    <div aria-hidden className={cn("lx-thumb", className)} data-small={small || undefined} style={{ ...themeVars(template.theme), ...style }}>
      <img src={ART.card} alt="" loading="lazy" className="lx-thumb-view" />
      <span className="lx-thumb-photo"><img src="/sample/couple-1.webp" alt="" loading="lazy" className="lx-cover-photo" /></span>
      <span className="lx-thumb-frame" />
      {!small && (
        <span lang={text.lang} className="lx-thumb-words">
          <span className={km ? "font-moul" : "font-serif"}>{text.heading}</span>
          <b className={km ? "font-moul" : "font-serif"}>{text.groom} &amp; {text.bride}</b>
        </span>
      )}
    </div>
  );
}

export const loveExpressThumb: ThumbSpec = { Custom: LoveExpressThumb };
