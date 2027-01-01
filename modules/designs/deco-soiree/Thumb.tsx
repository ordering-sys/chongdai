/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { ThumbSpec } from "../types";
import { ART, themeVars } from "./palette";
import "./scene.css";

/** Deco Soirée's card: the ballroom from above, through the chandelier, with the sample names in the middle of the floor. The smallest cards leave out the words. Quite still. */
function DecoSoireeThumb({ template, text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const face = text.lang === "km" ? "font-moul" : "font-serif";
  return (
    <div aria-hidden className={cn("ds-thumb", className)} style={{ ...themeVars(template.theme), ...style }}>
      <img src={ART.card} alt="" loading="lazy" />
      {size !== "sm" && (
        <span lang={text.lang} className="ds-thumb-words">
          <span className={face}>{text.heading}</span>
          <b className={face}>{text.groom}<i>&amp;</i>{text.bride}</b>
        </span>
      )}
    </div>
  );
}

export const decoSoireeThumb: ThumbSpec = { Custom: DecoSoireeThumb };
