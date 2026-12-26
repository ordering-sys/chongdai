import { khmerDateParts } from "@/lib/khmer";
import { sampleInvitation } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";

/** Modern Minimal: the day of the month as a large faint numeral in the corner. */
export const modernMinimalThumb: ThumbSpec = {
  Decoration: ({ accent, lang }) => (
    <span aria-hidden lang={lang} className="pointer-events-none absolute top-0.5 left-1.5 text-[2.6em] leading-none font-semibold opacity-15" style={{ color: accent }}>
      {lang === "en" ? sampleInvitation.eventDate.slice(-2) : khmerDateParts(sampleInvitation.eventDate).day}
    </span>
  ),
};
