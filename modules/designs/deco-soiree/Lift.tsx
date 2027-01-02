/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { CSSProperties, ReactNode } from "react";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { Invitation, Template } from "@/lib/mock-data";
import { ART } from "./palette";
import { Names } from "./text";

/** One leaf of the lift: brushed gold with a fountain in relief. The left one is its own picture, lit from the same side as the right. */
export function Leaf({ side, opening }: { side: "left" | "right"; opening?: boolean }) {
  return <span aria-hidden className="ds-leaf" data-side={side} data-opening={opening || undefined}><img src={ART.leaf[side]} alt="" fetchPriority="high" /></span>;
}

/** Over the lift: the stepped lintel and its fan of seven lamps. The lamps carry no numbers, so no floor of a real building is ever named. */
export function Lintel() {
  return (
    <span aria-hidden className="ds-lintel">
      <img src={ART.lintel} width={960} height={346} alt="" fetchPriority="high" />
      {Array.from({ length: 7 }, (_, i) => <i key={i} className="ds-mark" style={{ "--a": `${168 - i * 26}deg`, "--i": i } as CSSProperties} />)}
      <span className="ds-needle"><img src={ART.needle} alt="" /></span>
    </span>
  );
}

/** The couple's plaque, hung across the seam from the lintel, and the lift's round call button under it. */
export function Plaque({ invitation: inv, template, greeting, ask }: { invitation: Invitation; template: Template; greeting?: ReactNode; ask: ReactNode }) {
  const type = eventType(template.eventType);
  return (
    <span className="ds-plaque-run">
      <span className="ds-plaque">
        <span className="ds-heading">
          <span lang="km" className="font-moul">{type.headingKm}</span>
          <span lang="en" className="font-serif">{type.headingEn}</span>
        </span>
        <Names invitation={inv} km={29} en={44} room="min(100vw, var(--dw)) * 0.66" />
        {inv.eventDate && (
          <span className="ds-plaque-date">
            <span lang="km">{formatKhmerDate(inv.eventDate)}</span>
            <span lang="en" className="font-serif">{formatEnglishDate(inv.eventDate)}</span>
          </span>
        )}
        {greeting}
      </span>
      <span className="ds-call">
        <span aria-hidden className="ds-call-works"><img src={ART.callRing} alt="" /><img src={ART.callKey} alt="" className="ds-call-key" /></span>
        {ask}
      </span>
    </span>
  );
}

export const Ask = () => <span className="ds-ask"><span lang="km">ចុចដើម្បីបើក</span><span lang="en">Tap to open</span></span>;
