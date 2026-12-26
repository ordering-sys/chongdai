"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar } from "@/modules/guest/components/islands";
import { ease, going, mix } from "./film";
import { serif } from "./fonts";
import { CalendarIcon } from "./icons";
import { ART } from "./palette";
import { Settle } from "./Settle";
import { step } from "./text";

/**
 * The day under a pearl. Two thin gold wakes come in from both edges of the page and meet at
 * the pearl as the guest scrolls: the first sight of what closes the invitation. The date
 * itself is plain type and always there.
 */
export function DatePearl({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const [month, year] = km.monthYear.split(" ");
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const wakes = [...el.querySelectorAll<SVGPathElement>("path")], pearl = el.querySelector<HTMLElement>("img")!;
    const stop = going(el, { from: 0.95, to: 0.42 }, {
      draw: (at) => {
        const come = ease(0, 1, at);
        wakes.forEach((w, i) => { w.style.strokeDashoffset = `${1 - Math.min(1, come * (i % 2 ? 0.92 : 1.02))}`; });
        pearl.style.transform = `translate3d(0, ${mix(34, 0, come).toFixed(1)}px, 0) scale(${mix(0.8, 1, come).toFixed(3)})`;
      },
    });
    return () => { stop(); for (const e of [...wakes, pearl]) e.removeAttribute("style"); };
  }, [reduced]);

  return (
    <div>
      <div ref={box} aria-hidden className="nn-meeting">
        <svg viewBox="-200 0 400 120" className="nn-wakes">
          <path pathLength="1" d="M-1400-120C-700-70-330 96-34 60" /><path pathLength="1" d="M-1400-98C-700-46-340 112-34 66" />
          <path pathLength="1" d="M1400-120C700-70 330 96 34 60" /><path pathLength="1" d="M1400-98C700-46 340 112 34 66" />
        </svg>
        <img src={ART.pearl} width={360} height={369} alt="" loading="lazy" decoding="async" />
      </div>
      <Settle className="nn-date mt-4 text-center">
        <p className="nn-rise">
          <span lang="km" className="block text-[18px] leading-[1.8] font-semibold">{km.weekday}</span>
          <span lang="en" className="block text-[17px] leading-[1.6] font-medium">{en({ weekday: "long" })}</span>
          <span lang="km" className="nn-numeral block font-semibold leading-[1.5]">{km.day}</span>
          <span lang="en" className={cn(serif.className, "nn-numeral-en block leading-[1.02]")}>{en({ day: "numeric" })}</span>
          <span lang="km" className="block text-[clamp(20px,6.2cqw,27px)] leading-[1.95]"><span className="font-moul">{month}</span> <span className="font-semibold">{year}</span></span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(26px,8cqw,38px)] leading-[1.3]")}>{en({ month: "long" })} {en({ year: "numeric" })}</span>
        </p>
        {inv.startTime && (
          <p className="nn-rise mt-2 text-[17px] font-medium" style={step(1)}>
            <span lang="km" className="leading-[1.85]">{formatTime(inv.startTime, "km")}</span>
            <span lang="en" className="leading-[1.8]">{formatTime(inv.startTime, "en")}</span>
          </p>
        )}
        <div className="nn-rise mt-6" style={step(2)}><AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={23} />} className="nn-btn nn-btn-ink mx-auto w-fit" /></div>
      </Settle>
    </div>
  );
}
