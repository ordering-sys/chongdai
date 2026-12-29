"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { ease, enter, going, mix, wind } from "./film";
import { ART } from "./palette";

/**
 * The day's programme in the host's own order and words, down one slim sage rule. A jasmine bud
 * rests beside the time the guest is reading and goes from one to the next, down the page and
 * back up. Every line can always be read. A single item has no rule.
 */
export function Programme({ schedule }: { schedule: ScheduleItem[] }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const line = el.querySelector<HTMLElement>(".jm-day-line"), read = wind(line?.firstElementChild, [{ transform: "scaleY(0)" }, { transform: "none" }]);
    let places: number[] = [], long = 0, bud: ReturnType<typeof wind> | undefined;
    const stop = going(el, { from: 0.66, to: 0.52 }, {
      lag: 110,
      measure: () => {
        places = [...el.querySelectorAll<HTMLElement>("li")].map((li) => li.offsetTop);
        const now = places.at(-1) ?? 0;
        if (bud && now === long) return;
        long = now;
        if (line) line.style.height = `${long}px`;
        bud?.end();
        bud = wind(el.querySelector(".jm-bud"), [{ transform: "none" }, { transform: `translate3d(0, ${long}px, 0)` }]);
      },
      draw: (at) => {
        const last = places.length - 1, now = at * last, i = Math.min(Math.floor(now), Math.max(0, last - 1));
        if (last > 0) bud?.to(mix(places[i], places[i + 1], ease(0.25, 0.75, now - i)) / (long || 1));
        read.to(at);
      },
    });
    const lines = [...el.querySelectorAll<HTMLElement>("li > *")].map((e) => enter(e, [{ transform: "translate3d(40px, 0, 0)" }, { transform: "none" }]));
    return () => { stop(); for (const end of lines) end(); bud?.end(); read.end(); if (line) line.style.height = ""; };
  }, [reduced, schedule]);
  return (
    <div ref={box} className="jm-programme">
      {schedule.length > 1 && <span aria-hidden className="jm-day-line"><i /></span>}
      <span aria-hidden className="jm-bud"><img src={ART.bud} width={71} height={120} alt="" loading="lazy" /></span>
      <ol>
        {schedule.map((item, i) => (
          <li key={item.id ?? i}>
            {item.time && (
              <time dateTime={item.time} className="block text-[15px] font-semibold text-[var(--jm-accent)] tabular-nums">
                <span lang="km" className="block leading-[1.8]">{formatTime(item.time, "km")}</span>
                <span lang="en" className="block leading-[1.7]">{formatTime(item.time, "en")}</span>
              </time>
            )}
            <p className="text-[17px] wrap-anywhere">
              <span lang="km" className="block leading-[1.85]">{item.titleKm || item.titleEn}</span>
              <span lang="en" className="block leading-[1.6]">{item.titleEn || item.titleKm}</span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
