"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { ease, going, mix } from "./film";
import { Both, Setting } from "./text";

/** "ម៉ោង ៥:០០" and "ល្ងាច" each stay in one piece. */
function Hour({ time }: { time: string }) {
  const [word, clock, ...part] = formatTime(time, "km").split(" ");
  return <><span className="inline-block">{word} {clock}</span> <span className="inline-block">{part.join(" ")}</span></>;
}

/**
 * The day as sapphires in gold settings along one engraved line, in the host's own order and
 * words. The light goes down the line as the guest reads, and back up; each stone takes it as
 * it comes by. Every line can be read before the light gets there. A day with one part is one
 * stone, without a line.
 */
export function Programme({ schedule }: { schedule: ScheduleItem[] }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const line = el.querySelector<HTMLElement>(".sn-day-line"), glint = line?.querySelector<HTMLElement>("i"), stones = [...el.querySelectorAll<HTMLElement>(".sn-stone")];
    const lights = stones.map((s) => s.querySelector<HTMLElement>(".sn-lit")!);
    let places: number[] = [], long = 1;
    const stop = going(el, { from: 0.76, to: 0.62 }, {
      measure: () => {
        places = stones.map((s) => (s.offsetParent as HTMLElement).offsetTop + s.offsetTop + s.offsetHeight / 2);
        long = Math.max(1, (places.at(-1) ?? 0) - places[0]);
        // From the first stone to the last.
        if (line) { line.style.top = `${places[0]}px`; line.style.height = `${long}px`; }
      },
      draw: (at) => {
        const y = at * long;
        if (glint) glint.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        stones.forEach((s, i) => {
          const lit = long > 1 ? ease(places[i] - places[0] - 44, places[i] - places[0] + 6, y) : ease(0, 0.5, at);
          s.style.transform = `scale(${mix(0.84, 1, lit).toFixed(3)})`;
          lights[i].style.opacity = `${lit}`;
        });
      },
    });
    return () => { stop(); for (const e of [line, glint, ...stones, ...lights]) e?.removeAttribute("style"); };
  }, [reduced, schedule]);
  return (
    <div ref={box} className="sn-day" data-one={schedule.length === 1 || undefined}>
      {schedule.length > 1 && <span aria-hidden className="sn-day-line"><i /></span>}
      <ol>
        {schedule.map((item, i) => (
          <li key={item.id ?? i}>
            <Setting className="sn-stone" />
            {item.time && <time dateTime={item.time} className="block text-[17px] font-semibold text-[#F3D795] tabular-nums"><Both km={<Hour time={item.time} />} en={formatTime(item.time, "en")} /></time>}
            <p className="wrap-anywhere"><Both name km={item.titleKm || item.titleEn} en={item.titleEn || item.titleKm} kmClass="text-[17.5px] leading-[1.8]" enClass="text-[21px] leading-[1.4]" /></p>
          </li>
        ))}
      </ol>
    </div>
  );
}
