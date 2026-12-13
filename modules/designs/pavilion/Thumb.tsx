import { cn } from "@/lib/cn";
import { sampleInvitation as inv } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";
import { PavilionCanvaCard } from "./Cover";

/** Blush Pavilion: the Canva cover artwork with the sample couple's names and date. */
export const pavilionThumb: ThumbSpec = {
  Custom: ({ size, className, style }) => (
    <PavilionCanvaCard
      groomEn={inv.groomEn}
      brideEn={inv.brideEn}
      eventDate={inv.eventDate}
      variant={size === "lg" ? "full" : "thumb"}
      sizes="(min-width: 1024px) 320px, 200px"
      className={cn("rounded-lg", className)}
      style={style}
    />
  ),
};
