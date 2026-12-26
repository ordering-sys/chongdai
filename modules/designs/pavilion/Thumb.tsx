import { cn } from "@/lib/cn";
import { sampleInvitation as inv } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { PavilionCanvaCard } from "./Cover";

/** Blush Pavilion: the Canva cover artwork with the sample couple's names and date. */
export const pavilionThumb: ThumbSpec = {
  Custom: ({ text, size, className, style }) => (
    <PavilionCanvaCard
      groomEn={inv.groomEn}
      brideEn={inv.brideEn}
      groomKm={inv.groomKm}
      brideKm={inv.brideKm}
      eventDate={inv.eventDate}
      variant={size === "lg" || text.lang === "km" ? "full" : "thumb"}
      sizes="(min-width: 1024px) 320px, 200px"
      className={cn("guest-one-lang rounded-lg", className)}
      style={style}
    />
  ),
};
