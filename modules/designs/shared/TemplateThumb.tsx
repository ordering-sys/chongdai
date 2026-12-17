import { eventType } from "@/lib/event-types";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { sampleInvitation as inv, type Template } from "@/lib/mock-data";
import { KbachCorners } from "@/components/invitation/Kbach";
import { Lotus } from "@/components/invitation/Lotus";
import { getDesign } from "../registry";
import type { ThumbSize } from "../types";

const shortNamesEn = `${inv.groomEn.split(" ").at(-1)} & ${inv.brideEn.split(" ").at(-1)}`;
const shortDate = toKhmerNumerals("13 · 12 · 2026");

const thumbSizes: Record<ThumbSize, { pad: string; lotus: number; head: string; names: string; date: string }> = {
  sm: { pad: "p-1.5", lotus: 0, head: "text-[8px]", names: "text-sm", date: "hidden" },
  md: { pad: "p-2", lotus: 22, head: "text-[9px]", names: "text-[15px]", date: "text-[9px]" },
  lg: { pad: "p-2.5", lotus: 34, head: "text-[13px]", names: "text-2xl", date: "text-xs" },
};

/**
 * The small invitation artwork used on template cards: the shared card plus each
 * design's touch from its `Thumb.tsx` (see `ThumbSpec`). Colours come from the
 * template's own palette (data), so they're inline styles, not theme tokens.
 */
export function TemplateThumb({
  template, size = "md", className, style,
}: { template: Template; size?: ThumbSize; className?: string; style?: CSSProperties }) {
  const s = thumbSizes[size];
  const { bg, fg, accent } = template.theme;
  const { Custom, Decoration, frameStyle, noKbachCorners } = getDesign(template.theme.layout).thumb;
  if (Custom) return <Custom template={template} size={size} className={className} style={style} />;
  return (
    <div className={cn("rounded-lg", s.pad, className)} style={{ background: bg, ...style }} aria-hidden>
      <div
        className="relative flex h-full flex-col items-center justify-center gap-0.5 rounded-md border p-1.5 text-center"
        style={{ borderColor: accent, color: fg, ...frameStyle }}
      >
        {Decoration && <Decoration accent={accent} size={size} />}
        {size === "lg" && !noKbachCorners && <KbachCorners color={accent} />}
        {s.lotus > 0 && <Lotus size={s.lotus} color={accent} />}
        <div lang="km" className={cn("font-moul leading-[1.9]", size === "lg" && "mt-1", s.head)} style={{ color: accent }}>
          {size === "sm" ? "សិរីមង្គល" : eventType(template.eventType).headingKm}
        </div>
        <div lang="en" className={cn("font-serif italic leading-snug", s.names)}>{shortNamesEn}</div>
        {size === "lg" && <div aria-hidden className="my-2 h-px w-12" style={{ background: accent }} />}
        <div lang="km" className={s.date}>{shortDate}</div>
      </div>
    </div>
  );
}
