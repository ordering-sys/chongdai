import { khmerDateParts } from "@/lib/khmer";
import { sampleInvitation } from "@/lib/mock-data";
import type { ThumbSpec } from "../types";

/** Modern Minimal: the day of the month as a large faint numeral in the corner. */
export const modernMinimalThumb: ThumbSpec = {
  Decoration: ({ accent }) => (
    <span aria-hidden lang="km" className="pointer-events-none absolute top-0.5 left-1.5 text-[2.6em] leading-none font-semibold opacity-15" style={{ color: accent }}>
      {khmerDateParts(sampleInvitation.eventDate).day}
    </span>
  ),
};
