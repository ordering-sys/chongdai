"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar } from "@/modules/guest/components/islands";
import { ease, going } from "./film";
import { CalendarIcon } from "./icons";
import { ART } from "./palette";
import { Setting } from "./text";

/**
 * The day inside a slim gold dial with one blue stone at its head. The dial turns the last few
 * degrees into place as it comes up, and the stone takes the light. The date itself is plain
 * type, always there and always level.
 */
export function DateDial({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const ring = el.querySelector<HTMLElement>(".sn-dial-ring")!, lit = el.querySelector<HTMLElement>(".sn-lit")!;
    const stop = going(el, { from: 0.96, to: 0.86 }, {
      draw: (at) => { ring.style.transform = `rotate(${((1 - ease(0, 0.9, at)) * -58).toFixed(2)}deg)`; lit.style.opacity = `${ease(0.62, 1, at)}`; },
    });
    return () => { stop(); ring.removeAttribute("style"); lit.removeAttribute("style"); };
  }, [reduced]);
  return (
    <div className="text-center">
      <div ref={box} className="sn-dial">
        <span aria-hidden className="sn-dial-ring"><img src={ART.dial} width={720} height={720} alt="" loading="lazy" decoding="async" /><Setting className="sn-dial-stone" /></span>
        <p className="sn-dial-date">
          <span lang="km" className="block text-[16.5px] leading-[1.8] font-medium text-[#F3D795]">{km.weekday}</span>
          <span lang="en" className="block font-serif text-[19px] leading-[1.5] text-[#F3D795] italic">{en({ weekday: "long" })}</span>
          <span lang="km" className="block text-[clamp(62px,20cqw,84px)] leading-[1.38] font-semibold">{km.day}</span>
          <span lang="en" className="block font-serif text-[clamp(72px,24cqw,100px)] leading-[1.06]">{en({ day: "numeric" })}</span>
          <span lang="km" className="block text-[17px] leading-[1.85]">{km.monthYear}</span>
          <span lang="en" className="block font-serif text-[20px] leading-[1.45]">{en({ month: "long" })} {en({ year: "numeric" })}</span>
          {inv.startTime && <><span lang="km" className="block text-[15.5px] leading-[1.8] text-[#F3D795] tabular-nums">{formatTime(inv.startTime, "km")}</span><span lang="en" className="block text-[15.5px] leading-[1.7] text-[#F3D795] tabular-nums">{formatTime(inv.startTime, "en")}</span></>}
        </p>
      </div>
      <AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={23} />} className="sn-btn sn-btn-line mx-auto mt-7 w-fit" />
    </div>
  );
}
