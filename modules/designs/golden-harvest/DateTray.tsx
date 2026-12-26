"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar } from "@/modules/guest/components/islands";
import { going, mix } from "./film";
import { serif } from "./fonts";
import { CalendarIcon, ClockIcon } from "./icons";
import { ART } from "./palette";
import { Settle } from "./Settle";
import { step } from "./text";

/**
 * The day in a winnowing tray, seen from above, with the weekday, the month, the year and the
 * hour in plain type beside it. One stalk of rice stands at the tray's rim, and its thin
 * shadow goes round outside the rim as the guest scrolls: shortest in the middle, near noon. It
 * is an ornament, not a clock, and it never reaches the numeral.
 */
export function DateTray({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const [month, year] = km.monthYear.split(" ");
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const shade = el.querySelector<HTMLElement>(".gh-stalk-shade")!;
    const stop = going(el, { from: 1, to: 0 }, {
      draw: (at) => {
        const noon = Math.abs(at - 0.5) * 2;
        shade.style.transform = `rotate(${mix(52, 156, at).toFixed(2)}deg) scaleY(${mix(0.4, 1, noon).toFixed(3)})`;
      },
    });
    return () => { stop(); shade.removeAttribute("style"); };
  }, [reduced]);

  return (
    <div>
      <div ref={box} className="gh-date">
        <div className="gh-tray">
          <img src={ART.tray} width={640} height={640} alt="" aria-hidden loading="lazy" decoding="async" />
          <span aria-hidden className="gh-stalk"><i className="gh-stalk-shade" /><img src={ART.stalkC} width={280} height={600} alt="" loading="lazy" decoding="async" /></span>
          <p>
            <span lang="km" className="block text-[clamp(44px,14cqw,66px)] leading-[1.55] font-semibold">{km.day}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(50px,16cqw,76px)] leading-[1.2]")}>{en({ day: "numeric" })}</span>
          </p>
        </div>
        <Settle className="min-w-0">
          <p data-from="right" className="gh-rise">
            <span lang="km" className="block text-[17px] leading-[1.8] font-semibold">{km.weekday}</span>
            <span lang="en" className="block text-[16px] leading-[1.6] font-medium">{en({ weekday: "long" })}</span>
            <span lang="km" className="block font-moul text-[clamp(21px,6.6cqw,29px)] leading-[1.95]">{month}</span>
            <span lang="km" className="block text-[clamp(18px,5.4cqw,24px)] leading-[1.8] font-medium">{year}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(24px,7.4cqw,36px)] leading-[1.2]")}>{en({ month: "long" })}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(21px,6.6cqw,31px)] leading-[1.35]")}>{en({ year: "numeric" })}</span>
          </p>
          {inv.startTime && (
            <p data-from="right" className="gh-rise mt-1.5 flex items-start gap-2 text-[16px] font-medium @max-[330px]:justify-center" style={step(1)}>
              <ClockIcon size={21} className="mt-1 flex-none" />
              <span lang="km" className="leading-[1.85] whitespace-nowrap">{formatTime(inv.startTime, "km")}</span>
              <span lang="en" className="leading-[1.8] whitespace-nowrap">{formatTime(inv.startTime, "en")}</span>
            </p>
          )}
        </Settle>
      </div>
      <Settle className="mt-9"><div className="gh-rise"><AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={22} />} className="gh-btn gh-btn-ink mx-auto w-fit" /></div></Settle>
    </div>
  );
}
