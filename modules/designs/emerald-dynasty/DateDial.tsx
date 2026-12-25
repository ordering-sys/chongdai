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
import { CalendarIcon, ClockIcon } from "./icons";
import { ART } from "./palette";
import { Settle } from "./Settle";
import { step } from "./text";

/** How far the medallion swings out (degrees), and how often it goes over before it hangs still. */
const SWING = 17, TIMES = 1.75;

/**
 * The day in the ivory face of a small jade medallion that hangs on a gold thread from the
 * letter above, with the weekday, the month, the year and the hour in plain type beside it.
 * It swings in as the guest scrolls and comes to rest while the light goes once round its
 * rim; on the way up it swings out again.
 */
export function DateDial({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const [month, year] = km.monthYear.split(" ");
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const dial = el.querySelector<HTMLElement>(".ed-date-dial")!, light = el.querySelector<HTMLElement>(".ed-date-light > i")!;
    const stop = going(el, { from: 1.1, to: 0.62 }, {
      // The thread begins at the letter's edge, which is the top of this section.
      measure: () => {
        const box = el.getBoundingClientRect(), above = box.top - el.closest(".ed-ground")!.getBoundingClientRect().top;
        dial.style.setProperty("--thread", `${(above * el.offsetHeight) / box.height + dial.offsetTop - (dial.offsetParent === el ? 0 : el.offsetTop) + 3}px`);
      },
      draw: (at) => {
        const still = 1 - at;
        dial.style.transform = at === 1 ? "" : `rotate(${(SWING * still * Math.sqrt(still) * Math.cos(at * TIMES * 2 * Math.PI)).toFixed(3)}deg)`;
        light.style.opacity = `${ease(0.4, 0.55, at) * (1 - ease(0.86, 1, at))}`;
        light.style.transform = `rotate(${mix(-20, 340, ease(0.4, 1, at))}deg)`;
      },
    });
    return () => { stop(); for (const e of [dial, light]) e.removeAttribute("style"); };
  }, [reduced]);

  return (
    <div>
      <div ref={box} className="ed-date">
        <div className="ed-date-dial">
          <span aria-hidden className="ed-thread" />
          <img src={ART.dateDial} width={760} height={760} alt="" aria-hidden loading="lazy" decoding="async" />
          <span aria-hidden className="ed-date-light"><i /></span>
          <p>
            <span lang="km" className="block text-[clamp(44px,14cqw,66px)] leading-[1.55] font-medium">{km.day}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(56px,17.5cqw,84px)] leading-[1.1]")}>{en({ day: "numeric" })}</span>
          </p>
        </div>
        <Settle className="min-w-0">
          <p data-from="right" className="ed-rise">
            <span lang="km" className="block text-[17px] leading-[1.8] font-semibold">{km.weekday}</span>
            <span lang="en" className="block text-[16px] leading-[1.6] font-medium">{en({ weekday: "long" })}</span>
            <span lang="km" className="block font-moul text-[clamp(21px,6.6cqw,29px)] leading-[1.95]">{month}</span>
            <span lang="km" className="block text-[clamp(18px,5.4cqw,24px)] leading-[1.8] font-medium">{year}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(29px,8.8cqw,42px)] leading-[1.1]")}>{en({ month: "long" })}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(25px,7.6cqw,35px)] leading-[1.25]")}>{en({ year: "numeric" })}</span>
          </p>
          {inv.startTime && (
            <p data-from="right" className="ed-rise mt-1.5 flex items-start gap-2 text-[16px] font-medium @max-[330px]:justify-center" style={step(1)}>
              <ClockIcon size={21} className="mt-1 flex-none" />
              <span lang="km" className="leading-[1.85]">{formatTime(inv.startTime, "km")}</span>
              <span lang="en" className="leading-[1.8]">{formatTime(inv.startTime, "en")}</span>
            </p>
          )}
        </Settle>
      </div>
      <Settle className="mt-9"><div className="ed-rise"><AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={22} />} className="ed-btn ed-btn-ink mx-auto w-fit" /></div></Settle>
    </div>
  );
}
