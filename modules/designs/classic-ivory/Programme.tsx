"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { ease, going, mix, wind } from "./film";

/**
 * The day's programme in the host's own order and words, one small stitch beside each time. A warm
 * light rests on the stitch being read and goes on to the next, down the page and back up. Every
 * line can be read without it. A single item has nothing to join, so it stands without the light.
 */
export function Programme({ schedule }: { schedule: ScheduleItem[] }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    let places: number[] = [], long = -1, light: ReturnType<typeof wind> | undefined;
    const stop = going(el, { from: 0.64, to: 0.5 }, {
      lag: 100,
      measure: () => {
        places = [...el.querySelectorAll<HTMLElement>("li")].map((li) => li.offsetTop);
        const now = places.at(-1) ?? 0;
        if (now === long) return;
        long = now;
        light?.end();
        light = wind(el.querySelector(".ci-light"), [{ transform: "none" }, { transform: `translate3d(0, ${long}px, 0)` }]);
      },
      draw: (at) => {
        const last = places.length - 1;
        if (last < 1) return;
        const now = at * last, i = Math.min(Math.floor(now), last - 1);
        light?.to(mix(places[i], places[i + 1], ease(0.28, 0.72, now - i)) / (long || 1));
      },
    });
    return () => { stop(); light?.end(); };
  }, [reduced, schedule]);
  return (
    <div ref={box} className="ci-programme">
      {schedule.length > 1 && <span aria-hidden className="ci-light" />}
      <ol>
        {schedule.map((item, i) => (
          <li key={item.id ?? i}>
            <span aria-hidden className="ci-knot"><i className="ci-hole" /><i className="ci-hole" /><b /></span>
            <div>
              {item.time && (
                <time dateTime={item.time}>
                  <span lang="km">{formatTime(item.time, "km")}</span>
                  <span lang="en" className="font-serif">{formatTime(item.time, "en")}</span>
                </time>
              )}
              <p>
                <span lang="km">{item.titleKm || item.titleEn}</span>
                <span lang="en">{item.titleEn || item.titleKm}</span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
