/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { sampleInvitation } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { ART, dayParts, themeVars } from "./palette";
import "./scene.css";

const day = dayParts(sampleInvitation.eventDate)!;

/** Jasmine's card: the day as a huge numeral, the names left-aligned and one jasmine sprig in window light. The smallest cards keep only the day and the sprig. Quite still. */
function JasmineThumb({ template, text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const km = text.lang === "km", small = size === "sm";
  return (
    <div aria-hidden className={cn("jm-thumb", className)} data-small={small || undefined} style={{ ...themeVars(template.theme), ...style }}>
      <img src={ART.sunlight} alt="" loading="lazy" className="jm-cover-light" />
      <img src={ART.sprigSmall} width={520} height={358} alt="" loading="lazy" className="jm-thumb-sprig" />
      {!small && <span lang={text.lang} className={cn("jm-thumb-head", !km && "font-serif italic")}>{text.heading}</span>}
      <span lang={text.lang} className={cn("jm-thumb-day", !km && "jm-numeral-en")}>{day[text.lang].day}</span>
      {!small && <span lang={text.lang} className={cn("jm-thumb-names", km ? "font-moul [&_*]:font-moul" : "font-serif")}>{text.groom}<span className={cn("block text-[var(--jm-accent)]", !km && "italic")}>&amp; {text.bride}</span></span>}
    </div>
  );
}

export const modernMinimalThumb: ThumbSpec = { Custom: JasmineThumb };
