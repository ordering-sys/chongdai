"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { ease, going } from "./film";
import { Both } from "./text";

/** "ម៉ោង ៥:០០" and "ល្ងាច" each stay in one piece. */
function Hour({ time }: { time: string }) {
  const [word, clock, ...part] = formatTime(time, "km").split(" ");
  return <><span className="inline-block">{word} {clock}</span> <span className="inline-block">{part.join(" ")}</span></>;
}

/**
 * The day along one stem of bamboo, in the host's own order and words: every part of it
 * stands at a node, and the smooth pieces between them repeat for as long as they need to
 * (theme.css). Sunlight goes down the stem as the guest scrolls, and back up; each node is
 * lit as it comes by. Every line can be read before the light gets there.
 */
export function Programme({ schedule }: { schedule: ScheduleItem[] }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const shade = el.querySelector<HTMLElement>(".gh-stem-shade")!, spot = el.querySelector<HTMLElement>(".gh-stem-spot")!;
    const lights = [...el.querySelectorAll<HTMLElement>(".gh-node-light")];
    let places: number[] = [], long = 1;
    const stop = going(el, { from: 0.72, to: 0.62 }, {
      measure: () => {
        const box = el.getBoundingClientRect(), zoom = box.height / (el.offsetHeight || 1);
        long = el.offsetHeight;
        places = lights.map((l) => { const b = l.getBoundingClientRect(); return (b.top + b.height / 2 - box.top) / zoom; });
      },
      draw: (at) => {
        const y = at * long;
        shade.style.transform = `translate3d(0, ${y}px, 0)`;
        spot.style.transform = `translate3d(0, ${y}px, 0)`;
        lights.forEach((l, i) => { const lit = ease(places[i] - 44, places[i] + 6, y); l.style.opacity = `${lit}`; l.style.transform = `scale(${0.5 + lit * 0.5})`; });
      },
    });
    return () => { stop(); for (const e of [shade, spot, ...lights]) e.removeAttribute("style"); };
  }, [reduced, schedule]);

  return (
    <div ref={box} className="gh-programme">
      <span aria-hidden className="gh-stem" />
      <span aria-hidden className="gh-stem gh-stem-over"><i className="gh-stem-shade" /><i className="gh-stem-spot" /></span>
      <ol>
        {schedule.map((item, i) => (
          <li key={item.id ?? i}>
            <span aria-hidden className="gh-node"><i className="gh-node-light" /></span>
            {item.time && <p className="gh-hour"><Both km={<Hour time={item.time} />} en={formatTime(item.time, "en")} enClass="leading-[1.9]" /></p>}
            <p className="gh-part"><Both name km={item.titleKm || item.titleEn} en={item.titleEn || item.titleKm} kmClass="text-[18.5px] leading-[1.75] font-semibold" enClass="text-[21px] leading-[1.4]" /></p>
          </li>
        ))}
      </ol>
    </div>
  );
}
