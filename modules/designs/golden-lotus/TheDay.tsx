"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar } from "@/modules/guest/components/islands";
import { ease, going } from "./film";
import { CalendarIcon } from "./icons";
import { GoldBud } from "./text";

/** The day between two curved stems, which grow as it comes up the screen and draw back on the way down. The date itself is plain type, always there. */
export function TheDay({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const stems = [...el.querySelectorAll<SVGPathElement>(".gl-stem path")], buds = [...el.querySelectorAll<HTMLElement>(".gl-stem-bud")], lit = [...el.querySelectorAll<HTMLElement>(".gl-lit")];
    const stop = going(el, { from: 0.98, to: 0.8 }, {
      draw: (at) => {
        const grown = ease(0, 0.82, at), open = ease(0.62, 0.95, at);
        for (const s of stems) { s.style.strokeDasharray = "1"; s.style.strokeDashoffset = `${1 - grown}`; }
        for (const b of buds) { b.style.scale = `${open}`; b.style.opacity = `${Math.min(1, open * 3)}`; }
        for (const l of lit) l.style.opacity = `${ease(0.8, 1, at)}`;
      },
    });
    return () => { stop(); for (const e of [...stems, ...buds, ...lit]) e.removeAttribute("style"); };
  }, [reduced]);
  return (
    <div className="text-center">
      <div ref={box} className="gl-day-frame">
        {(["left", "right"] as const).map((side) => (
          <span key={side} aria-hidden data-side={side} className="gl-stem">
            <svg viewBox="0 0 70 260"><path pathLength={1} d="M66 256C22 232 4 176 10 116 13 82 24 54 44 34" /><path pathLength={1} d="M12 150c-9-7-12-17-9-29 9 6 12 16 9 29ZM14 92c-3-11 0-21 10-28 3 11-1 21-10 28Z" /></svg>
            <GoldBud className="gl-stem-bud" />
          </span>
        ))}
        <p>
          <span lang="km" className="block text-[17px] leading-[1.8] font-medium text-[#6F5418]">{km.weekday}</span>
          <span lang="en" className="block font-serif text-[20px] leading-[1.5] text-[#6F5418] italic">{en({ weekday: "long" })}</span>
          <span lang="km" className="block text-[clamp(72px,23cqw,96px)] leading-[1.38] font-semibold">{km.day}</span>
          <span lang="en" className="block font-serif text-[clamp(84px,27cqw,112px)] leading-[1.06]">{en({ day: "numeric" })}</span>
          <span lang="km" className="block text-[18px] leading-[1.85]">{km.monthYear}</span>
          <span lang="en" className="block font-serif text-[21px] leading-[1.45]">{en({ month: "long" })} {en({ year: "numeric" })}</span>
          {inv.startTime && <span className="mt-1 block text-[16px] text-[#6F5418] tabular-nums"><span lang="km" className="block leading-[1.8]">{formatTime(inv.startTime, "km")}</span><span lang="en" className="block leading-[1.7]">{formatTime(inv.startTime, "en")}</span></span>}
        </p>
      </div>
      <AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={23} />} className="gl-btn gl-btn-line mx-auto mt-7 w-fit" />
    </div>
  );
}
