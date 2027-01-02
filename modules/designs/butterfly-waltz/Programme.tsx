"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { Butterfly } from "./Butterfly";
import { ease, going, mix, wind } from "./film";
import { facing } from "./flight";
import { ART } from "./palette";

/**
 * The day's programme in the host's own order and words, each beside a bud on a climbing stem. One small
 * butterfly goes along the stem to the time being read, down the page and back up. Every line can always
 * be read. A single item has no stem and no butterfly.
 */
export function Programme({ schedule }: { schedule: ScheduleItem[] }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    let places: number[] = [], long = -1, mark: ReturnType<typeof wind> | undefined;
    const here = el.querySelector(".bw-here"), face = facing(here ? [here] : []);
    const stop = going(el, { from: 0.64, to: 0.5 }, {
      lag: 100,
      measure: () => {
        places = [...el.querySelectorAll<HTMLElement>("li")].map((li) => li.offsetTop);
        const now = places.at(-1) ?? 0;
        if (now === long) return;
        long = now;
        mark?.end();
        mark = wind(el.querySelector(".bw-here"), [{ transform: "none" }, { transform: `translate3d(0, ${long}px, 0)` }]);
      },
      draw: (at) => {
        face.look(at);
        const last = places.length - 1;
        if (last < 1) return;
        const now = at * last, i = Math.min(Math.floor(now), last - 1);
        mark?.to(mix(places[i], places[i + 1], ease(0.3, 0.7, now - i)) / (long || 1));
      },
    });
    return () => { stop(); mark?.end(); };
  }, [reduced, schedule]);
  return (
    <div ref={box} className="bw-programme" data-one={schedule.length < 2 || undefined}>
      <span aria-hidden data-live className="bw-here"><Butterfly kind="a" mood="rest" /></span>
      <ol>
        {schedule.map((item, i) => (
          <li key={item.id ?? i}>
            <img src={ART.bud} width={240} height={269} alt="" loading="lazy" className="bw-li-bud" />
            {item.time && (
              <time dateTime={item.time}>
                <span lang="km">{formatTime(item.time, "km")}</span>
                <span lang="en">{formatTime(item.time, "en")}</span>
              </time>
            )}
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
