"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar } from "@/modules/guest/components/islands";
import { Countdown } from "./Countdown";
import { ease, going } from "./film";
import { serif } from "./fonts";
import { CalendarIcon } from "./icons";
import { ART } from "./palette";
import { Lashing } from "./Scene";
import { Settle } from "./Settle";
import { step } from "./text";
import { blow } from "./wind";

/** The ribbon's outline: `n` steps down, waving more the further it hangs. `t`: seconds of wind. */
function ribbon(t: number, force: number, width = 60, high = 400) {
  const n = 26, left: string[] = [], right: string[] = [];
  for (let i = 0; i <= n; i++) {
    const s = i / n, x = width / 2 + Math.sin(s * 10 - t * 1.9) * 7 * (0.3 + s * 0.7) * force, half = 4.6 * (0.7 + 0.3 * Math.cos(s * 12 - t * 1.3));
    left.push(`${(x - half).toFixed(1)} ${(s * high).toFixed(1)}`);
    right.unshift(`${(x + half).toFixed(1)} ${(s * high).toFixed(1)}`);
  }
  return `M${left.join("L")}L${right.join("L")}Z`;
}
const STILL = ribbon(0.6, 0.7);

/**
 * The day on a small square paper kite that hangs between the two lines, with everything else
 * about the date in plain type under it. Its one ribbon carries the countdown. The kite only
 * sways as the page brings it by; a few whole blooms drift down in the paper's margins, never
 * over a word.
 */
export function DateKite({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const [month, year] = km.monthYear.split(" ");
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const kite = el.querySelector<HTMLElement>(".kk-day-kite")!, band = el.querySelector<SVGPathElement>(".kk-ribbon > path")!, blooms = [...el.querySelectorAll<HTMLElement>(".kk-drift")];
    let high = 1;
    const stops = [
      going(el, { from: 1, to: 0 }, {
        measure: () => { high = el.offsetHeight; },
        draw: (at) => {
          const come = ease(0.05, 0.42, at);
          kite.style.transform = `translate3d(0, ${((1 - come) * 60).toFixed(1)}px, 0) rotate(${((1 - come) * -7 + ease(0.62, 1, at) * 4).toFixed(2)}deg)`;
          blooms.forEach((b, i) => { const v = at * 1.25 - i * 0.16; b.style.transform = `translate3d(${(Math.sin(v * 9 + i * 2) * 9).toFixed(1)}px, ${(v * high * 0.95).toFixed(1)}px, 0) rotate(${(v * (i % 2 ? -200 : 170)).toFixed(1)}deg) scale(${(0.86 + 0.14 * Math.cos(v * 14)).toFixed(3)}, 1)`; b.style.opacity = `${ease(0, 0.1, v) * (1 - ease(0.88, 1, v))}`; });
        },
      }),
      blow(el, ({ t, force }) => { band.setAttribute("d", ribbon(t, force)); }),
    ];
    return () => { for (const stop of stops) stop(); for (const e of [kite, ...blooms]) e.removeAttribute("style"); };
  }, [reduced]);

  return (
    <div ref={box} className="kk-date">
      {[0, 1, 2].map((i) => <img key={i} src={ART.bloom} width={320} height={305} alt="" aria-hidden loading="lazy" decoding="async" data-side={i % 2 ? "right" : "left"} className="kk-drift" />)}
      <div className="kk-hang">
        <span aria-hidden className="kk-hang-lines">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0C6 60 60 88 100 100" /><path d="M0 0C6 60 60 88 100 100" /></svg>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M100 0C94 60 40 88 0 100" /><path d="M100 0C94 60 40 88 0 100" /></svg>
        </span>
        <div className="kk-day-kite">
          {(["left", "right", "top", "bottom"] as const).map((at) => <i key={at} aria-hidden data-at={at} className="kk-rod" />)}
          {["left top", "right top", "left bottom", "right bottom"].map((at) => <Lashing key={at} at={at} />)}
          <img src={ART.kbach} width={900} height={290} alt="" aria-hidden loading="lazy" decoding="async" />
          <p>
            <span lang="km" className="kk-numeral block font-semibold leading-[1.45]">{km.day}</span>
            <span lang="en" className={cn(serif.className, "kk-numeral-en block leading-[1.1]")}>{en({ day: "numeric" })}</span>
          </p>
        </div>
      </div>
      <div className="kk-date-rest">
        <Settle className="kk-date-words">
          <p className="kk-rise">
            <span lang="km" className="block text-[18px] leading-[1.8] font-semibold">{km.weekday}</span>
            <span lang="en" className="block text-[17px] leading-[1.6] font-medium">{en({ weekday: "long" })}</span>
            <span lang="km" className="block font-moul text-[clamp(18px,5.8cqw,27px)] leading-[1.95]">{month}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(25px,8cqw,40px)] leading-[1.25]")}>{en({ month: "long" })}</span>
            <span lang="km" className="block text-[clamp(18px,5.4cqw,24px)] leading-[1.8] font-semibold">{year}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(22px,6.4cqw,31px)] leading-[1.3]")}>{en({ year: "numeric" })}</span>
          </p>
          {inv.startTime && (
            <p className="kk-rise mt-2 text-[17px] font-medium" style={step(1)}>
              <span lang="km" className="leading-[1.85]">{formatTime(inv.startTime, "km")}</span>
              <span lang="en" className="leading-[1.8]">{formatTime(inv.startTime, "en")}</span>
            </p>
          )}
          <div className="kk-rise mt-5" style={step(2)}><AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={22} />} className="kk-btn kk-btn-line w-fit" /></div>
        </Settle>
        <div className="kk-count">
          <svg aria-hidden viewBox="0 0 60 400" preserveAspectRatio="none" className="kk-ribbon"><path d={STILL} /></svg>
          <Countdown date={inv.eventDate} time={inv.startTime} />
        </div>
      </div>
    </div>
  );
}
