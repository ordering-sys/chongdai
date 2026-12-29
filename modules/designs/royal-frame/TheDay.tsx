"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar } from "@/modules/guest/components/islands";
import { ease, going } from "./film";
import { CalendarIcon } from "./icons";
import { Gem } from "./text";

/** The day between two brass diamonds. Their lines draw out and they catch the light as the date comes up the screen, and draw back on the way down. The date itself is plain type, always there. */
export function TheDay({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const all = (name: string) => [...el.querySelectorAll<HTMLElement>(name)];
    const lines = all(".rf-date-line"), gems = all(".rf-gem"), lit = all(".rf-lit");
    const stop = going(el, { from: 0.96, to: 0.74 }, {
      draw: (at) => {
        for (const l of lines) l.style.scale = `${ease(0, 0.8, at)} 1`;
        for (const g of gems) g.style.rotate = `${((1 - ease(0.1, 0.9, at)) * 90).toFixed(1)}deg`;
        for (const l of lit) l.style.opacity = `${ease(0.7, 1, at)}`;
      },
    });
    return () => { stop(); for (const e of [...lines, ...gems, ...lit]) e.removeAttribute("style"); };
  }, [reduced]);
  return (
    <div className="text-center">
      <p className="text-[var(--rf-bg)]">
        <span lang="km" className="block text-[18px] leading-[1.8] font-medium">{km.weekday}</span>
        <span lang="en" className="block font-serif text-[22px] leading-[1.5] italic">{en({ weekday: "long" })}</span>
      </p>
      <div ref={box} className="rf-date-row">
        <span aria-hidden className="rf-date-line" /><Gem />
        <p>
          <span lang="km" className="block text-[clamp(68px,21cqw,96px)] leading-[1.38] font-semibold">{km.day}</span>
          <span lang="en" className="block font-serif text-[clamp(78px,24cqw,112px)] leading-[1.1] lining-nums">{en({ day: "numeric" })}</span>
        </p>
        <Gem /><span aria-hidden className="rf-date-line" data-side="right" />
      </div>
      <p>
        <span lang="km" className="block text-[19px] leading-[1.85]">{km.monthYear}</span>
        <span lang="en" className="block font-serif text-[22px] leading-[1.45]">{en({ month: "long" })} {en({ year: "numeric" })}</span>
        {inv.startTime && <span className="mt-1 block text-[16.5px] text-[var(--rf-bg)] tabular-nums"><span lang="km" className="block leading-[1.8]">{formatTime(inv.startTime, "km")}</span><span lang="en" className="block leading-[1.7]">{formatTime(inv.startTime, "en")}</span></span>}
      </p>
      <AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={23} />} className="rf-btn rf-btn-line mx-auto mt-6 w-fit" />
    </div>
  );
}
