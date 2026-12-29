/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { ThumbSpec } from "../types";
import { ART, themeVars } from "./palette";
import { Roller } from "./text";
import "./scene.css";

/** Classic Ivory's card: the head of the letter under its roller, one maroon stitch and one freesia. The smallest cards keep only those three. */
function IvoryThumb({ template, text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const km = text.lang === "km", small = size === "sm";
  return (
    <div aria-hidden className={cn("ci-thumb", className)} data-small={small || undefined} style={{ ...themeVars(template.theme), ...style }}>
      <Roller />
      <span className="ci-thumb-paper">
        <span className="ci-thumb-bind"><img src={ART.stitch} alt="" loading="lazy" /><img src={ART.bloom} alt="" loading="lazy" /></span>
        {!small && (
          <span lang={text.lang} className="ci-thumb-words">
            <span className={cn("ci-thumb-head", km ? "font-moul" : "font-serif italic")}>{text.heading}</span>
            <span className={cn("ci-thumb-names", km ? "font-moul [&_*]:font-moul" : "font-serif")}>{text.groom}<i>&amp;</i>{text.bride}</span>
            <span className="ci-thumb-date">{text.date}</span>
          </span>
        )}
      </span>
    </div>
  );
}

export const classicIvoryThumb: ThumbSpec = { Custom: IvoryThumb };
