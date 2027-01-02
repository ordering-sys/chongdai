"use client";

import { useLanguage } from "@/lib/i18n";
import { eventType } from "@/lib/event-types";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { oneName } from "@/lib/event-names";
import { sampleFor, sampleInvitation, type Template } from "@/lib/mock-data";
import { KbachCorners } from "@/components/invitation/Kbach";
import { Lotus } from "@/components/invitation/Lotus";
import type { ThumbSize, ThumbSpec } from "../types";

const shortDate = sampleInvitation.eventDate.split("-").reverse().join(" \u00B7 ");

const thumbSizes: Record<ThumbSize, { pad: string; lotus: number; head: string; names: string; date: string }> = {
  sm: { pad: "p-1.5", lotus: 0, head: "text-[8px]", names: "text-sm", date: "hidden" },
  md: { pad: "p-2", lotus: 22, head: "text-[9px]", names: "text-[15px]", date: "text-[9px]" },
  lg: { pad: "p-2.5", lotus: 34, head: "text-[13px]", names: "text-2xl", date: "text-xs" },
};

export type ThumbProps = { template: Template; size?: ThumbSize; className?: string; style?: CSSProperties };

/** One design's card: the shared card plus its touch from its `Thumb.tsx` (`ThumbSpec`), for the list in `TemplateThumb`. */
export const thumbCard = (spec: ThumbSpec) => function DesignThumb(props: ThumbProps) {
  return <ThumbCard {...props} spec={spec} />;
};

/** Colours come from the template's own palette (data), so they're inline styles, not theme tokens. */
function ThumbCard({ template, size = "md", className, style, spec }: ThumbProps & { spec: ThumbSpec }) {
  const { lang } = useLanguage();
  const event = eventType(template.eventType), inv = sampleFor(template).invitation, one = oneName(inv);
  const text = {
    lang,
    heading: size === "sm" ? event[lang] : lang === "km" ? event.headingKm : event.headingEn,
    // An event about one name has it here, and no second one.
    groom: (one?.[lang] ?? (lang === "km" ? inv.groomKm : inv.groomEn)).split(" ").at(-1)!,
    bride: (lang === "km" ? inv.brideKm : inv.brideEn).split(" ").at(-1)!,
    date: lang === "km" ? toKhmerNumerals(shortDate) : shortDate,
  };
  const s = thumbSizes[size];
  const { bg, fg, accent } = template.theme;
  const { Custom, Decoration, frameStyle, noKbachCorners } = spec;
  if (Custom) return <Custom text={text} template={template} size={size} className={cn("invitation-theme", className)} style={style} />;
  return (
    <div className={cn("invitation-theme rounded-lg", s.pad, className)} style={{ background: bg, ...style }} aria-hidden>
      <div
        className="relative flex h-full flex-col items-center justify-center gap-0.5 rounded-md border p-1.5 text-center"
        style={{ borderColor: accent, color: fg, ...frameStyle }}
      >
        {Decoration && <Decoration lang={lang} accent={accent} size={size} />}
        {size === "lg" && !noKbachCorners && <KbachCorners color={accent} />}
        {s.lotus > 0 && <Lotus size={s.lotus} color={accent} />}
        <div lang={lang} className={cn("font-moul leading-[1.9]", size === "lg" && "mt-1", s.head)} style={{ color: accent }}>
          {text.heading}
        </div>
        <div lang={lang} className={cn(lang === "km" ? "font-moul leading-[1.8]" : "font-serif italic leading-snug", s.names)}>{text.groom}{text.bride && <> &amp; {text.bride}</>}</div>
        {size === "lg" && <div aria-hidden className="my-2 h-px w-12" style={{ background: accent }} />}
        <div lang={lang} className={s.date}>{text.date}</div>
      </div>
    </div>
  );
}
