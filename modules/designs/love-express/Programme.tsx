"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { ease, going, mix, roomFor, wind } from "./film";

/** Where on the screen a row is read (a share of its height), and how far before that its flap begins to fall. */
const READ = 0.45, FALL = 0.3;

/**
 * The day's programme in the host's own order and words, as a timetable: one stop for each part of the day on one
 * continuous rule. A brass pointer runs along the rule to the row being read, down the page and back up; it shows the
 * place on the page, never the hour. As a row comes up, the blade over its time falls open. The time itself is
 * plain text under the blade, the same on both faces, so nothing false is ever shown.
 */
export function Programme({ schedule }: { schedule: ScheduleItem[] }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const rows = [...el.querySelectorAll<HTMLElement>("li")];
    let places: number[] = [], long = -1, tall = 1, span = 1, mark: ReturnType<typeof wind> | undefined;
    // From shut (turned up against the hinge) to flat against the cassette, with one small bounce.
    const blades = rows.map((row) => wind(row.querySelector(".lx-blade"), [{ transform: "rotateX(0deg)", filter: "brightness(1)" }, { transform: "rotateX(-92deg)", filter: "brightness(0.55)", offset: 0.5 }, { transform: "rotateX(-180deg)", filter: "brightness(0.9)", offset: 0.86 }, { transform: "rotateX(-168deg)", filter: "brightness(1)", offset: 0.93 }, { transform: "rotateX(-180deg)", filter: "brightness(1)" }]));
    const stop = going(el, { from: READ, to: READ }, {
      lag: 90,
      measure: () => {
        places = rows.map((row) => row.offsetTop);
        tall = el.offsetHeight || 1;
        span = roomFor(el);
        const now = (places.at(-1) ?? 0) - (places[0] ?? 0);
        if (now === long) return;
        long = now;
        mark?.end();
        mark = wind(el.querySelector(".lx-pointer"), [{ transform: "none" }, { transform: `translate3d(0, ${long}px, 0)` }]);
      },
      draw: (at) => {
        const y = at * tall, last = places.length - 1;
        places.forEach((p, i) => blades[i].to((y - p + span * FALL) / (span * FALL * 0.7)));
        if (last < 1) return;
        let i = 0;
        while (i < last - 1 && places[i + 1] <= y) i++;
        const t = (y - places[i]) / (places[i + 1] - places[i] || 1);
        mark?.to((mix(places[i], places[i + 1], ease(0.15, 0.85, t)) - places[0]) / (long || 1));
      },
    });
    return () => { stop(); mark?.end(); for (const b of blades) b.end(); };
  }, [reduced, schedule]);
  const time = (t: string) => <><span lang="km">{formatTime(t, "km")}</span><span lang="en">{formatTime(t, "en")}</span></>;
  return (
    <div ref={box} className="lx-programme" data-one={schedule.length < 2 || undefined}>
      <span aria-hidden className="lx-pointer" />
      <ol>
        {schedule.map((item, i) => (
          <li key={item.id ?? i}>
            {item.time ? <time dateTime={item.time} className="lx-flap">{time(item.time)}<span aria-hidden className="lx-blade" /></time> : <span />}
            <i aria-hidden className="lx-stop" />
            <p>
              <span lang="km">{item.titleKm || item.titleEn}</span>
              <span lang="en">{item.titleEn || item.titleKm}</span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
