/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { ThumbSpec } from "../types";
import { Pair } from "./Bird";
import { ART, CLOTH, themeVars } from "./palette";
import "./scene.css";
import "./rig.css";

/** Shadow Theatre's card: the sample couple in the carved arch between the two birds' wings. The smallest cards leave out the words. Quite still. */
function ShadowTheatreThumb({ template, text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const km = text.lang === "km", small = size === "sm";
  return (
    <div aria-hidden className={cn("st-thumb", className)} data-small={small || undefined} style={{ ...themeVars(template.theme), ...style }}>
      <img src={CLOTH.tall} alt="" loading="lazy" className="st-thumb-cloth" />
      <span className="st-set">
        <span className="st-portrait"><img src="/sample/couple-1.webp" alt="" loading="lazy" className="st-cover-photo" /></span>
        <img src={ART.arch} alt="" loading="lazy" className="st-arch" />
        <span className="st-meet"><Pair /></span>
      </span>
      {!small && (
        <span lang={text.lang} className="st-thumb-words">
          <span className={km ? "font-moul" : "font-serif italic"}>{text.heading}</span>
          <b className={km ? "font-moul" : "font-serif"}>{text.groom} &amp; {text.bride}</b>
        </span>
      )}
    </div>
  );
}

export const shadowTheatreThumb: ThumbSpec = { Custom: ShadowTheatreThumb };
