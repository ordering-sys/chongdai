"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { ease, going, mix, wind } from "./film";

/** Where on the screen a row is read, as a share of its height. */
const READ = 0.45;

/**
 * The day's programme, printed like an evening's menu in the host's own order and words: what happens first, then its
 * time at the end of a short leader. A strip of lamplight goes down the blank margin to the row being read, and
 * back up. The print itself never moves.
 */
export function Programme({ schedule }: { schedule: ScheduleItem[] }) {
  const box = useRef<HTMLDivElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const rows = [...el.querySelectorAll<HTMLElement>("li")];
    let places: number[] = [], long = -1, tall = 1, mark: ReturnType<typeof wind> | undefined;
    const stop = going(el, { from: READ, to: READ }, {
      lag: 90,
      measure: () => {
        places = rows.map((row) => row.offsetTop);
        tall = el.offsetHeight || 1;
        const now = (places.at(-1) ?? 0) - (places[0] ?? 0);
        if (now === long) return;
        long = now;
        mark?.end();
        mark = wind(el.querySelector(".ds-lamplight"), [{ transform: "none" }, { transform: `translate3d(0, ${long}px, 0)` }]);
      },
      draw: (at) => {
        const y = at * tall, last = places.length - 1;
        if (last < 1) return;
        let i = 0;
        while (i < last - 1 && places[i + 1] <= y) i++;
        const t = (y - places[i]) / (places[i + 1] - places[i] || 1);
        mark?.to((mix(places[i], places[i + 1], ease(0.15, 0.85, t)) - places[0]) / (long || 1));
      },
    });
    return () => { stop(); mark?.end(); };
  }, [reduced, schedule]);
  return (
    <div ref={box} className="ds-programme">
      <span aria-hidden className="ds-lamplight" />
      <ol>
        {schedule.map((item, i) => (
          <li key={item.id ?? i}>
            <p><span lang="km">{item.titleKm || item.titleEn}</span><span lang="en" className="font-serif">{item.titleEn || item.titleKm}</span></p>
            {item.time && <time dateTime={item.time}><span lang="km">{formatTime(item.time, "km")}</span><span lang="en">{formatTime(item.time, "en")}</span></time>}
          </li>
        ))}
      </ol>
    </div>
  );
}
