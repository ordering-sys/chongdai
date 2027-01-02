/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { ThumbSpec } from "../types";
import { ART, themeVars } from "./palette";
import "./scene.css";

/** Balloon Sky's card: the basket's rail with the two bunches caught at the upper corners, and the sample name in the clear sky between them. The smallest cards leave out the words. Quite still. */
function BalloonSkyThumb({ template, text, size, className, style }: ComponentProps<NonNullable<ThumbSpec["Custom"]>>) {
  const face = text.lang === "km" ? "font-moul" : "font-serif";
  return (
    <div aria-hidden className={cn("bs-thumb", className)} style={{ ...themeVars(template.theme), ...style }}>
      <img src={ART.card} alt="" loading="lazy" />
      {size !== "sm" && (
        <span lang={text.lang} className="bs-thumb-words">
          <span className={face}>{text.heading}</span>
          <b className={face}>{text.groom}</b>
        </span>
      )}
    </div>
  );
}

export const balloonSkyThumb: ThumbSpec = { Custom: BalloonSkyThumb };
