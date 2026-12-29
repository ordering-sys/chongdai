/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { ThumbSpec } from "../types";
import { ART, themeVars } from "./palette";
import { Header } from "./text";
import "./scene.css";

/** Rumduol's card: the woven head of the letter, a narrow stripe of afternoon sun across the paper, and the sprig. The smallest cards keep only those. */
function RumduolThumb({ template, text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const km = text.lang === "km", small = size === "sm";
  return (
    <div aria-hidden className={cn("rd-thumb", className)} data-small={small || undefined} style={{ ...themeVars(template.theme), ...style }}>
      <Header />
      <span className="rd-thumb-paper">
        <i className="rd-thumb-sun" />
        <img src={ART.sprigSmall} alt="" loading="lazy" />
        {!small && (
          <span lang={text.lang} className="rd-thumb-words">
            <span className={cn("rd-thumb-head", km ? "font-moul" : "font-serif italic")}>{text.heading}</span>
            <span className={cn("rd-thumb-names", km ? "font-moul [&_*]:font-moul" : "font-serif")}>{text.groom}<i>&amp;</i>{text.bride}</span>
            <span className="rd-thumb-date">{text.date}</span>
          </span>
        )}
      </span>
    </div>
  );
}

export const rumduolThumb: ThumbSpec = { Custom: RumduolThumb };
