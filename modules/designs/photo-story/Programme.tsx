"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { ease, going, mix, wind } from "./film";
import { Bee } from "./Flier";
import { ART } from "./palette";

/**
 * The day's programme in the host's own order and words, down one slim stem with a leaf beside
 * each time. A honeybee hovers at the leaf the guest is reading and goes from one to the
 * next, down the page and back up. Every line can always be read. A single item has no stem.
 */
export function Programme({ schedule }: { schedule: ScheduleItem[] }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    let places: number[] = [], long = -1, mark: ReturnType<typeof wind> | undefined;
    const stop = going(el, { from: 0.64, to: 0.5 }, {
      lag: 100,
      measure: () => {
        places = [...el.querySelectorAll<HTMLElement>("li")].map((li) => li.offsetTop);
        const now = places.at(-1) ?? 0;
        if (now === long) return;
        long = now;
        mark?.end();
        mark = wind(el.querySelector(".jg-mark"), [{ transform: "none" }, { transform: `translate3d(0, ${long}px, 0)` }]);
      },
      draw: (at) => {
        const last = places.length - 1;
        if (last < 1) return;
        const now = at * last, i = Math.min(Math.floor(now), last - 1);
        mark?.to(mix(places[i], places[i + 1], ease(0.3, 0.7, now - i)) / (long || 1));
      },
    });
    return () => { stop(); mark?.end(); };
  }, [reduced, schedule]);
  return (
    <div ref={box} className="jg-programme">
      <span aria-hidden className="jg-mark"><Bee /></span>
      <ol>
        {schedule.map((item, i) => (
          <li key={item.id ?? i}>
            <img src={ART.leaves[i % 3]} width={150} height={150} alt="" loading="lazy" className="jg-time-leaf" />
            {item.time && (
              <time dateTime={item.time}>
                <span lang="km">{formatTime(item.time, "km")}</span>
                <span lang="en">{formatTime(item.time, "en")}</span>
              </time>
            )}
            <p>
              <span lang="km" className="leading-[1.85]">{item.titleKm || item.titleEn}</span>
              <span lang="en" className="leading-[1.6]">{item.titleEn || item.titleKm}</span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
