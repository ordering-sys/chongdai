"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { ease, going, mix } from "./film";
import { Both, Gem } from "./text";

/** "ម៉ោង ៥:០០" and "ល្ងាច" each stay in one piece. */
function Hour({ time }: { time: string }) {
  const [word, clock, ...part] = formatTime(time, "km").split(" ");
  return <><span className="inline-block">{word} {clock}</span> <span className="inline-block">{part.join(" ")}</span></>;
}

/**
 * The day as brass diamonds down one slim gold margin, in the host's own order and words. The diamond nearest
 * to where the guest is reading catches the light, down the page and back up it. Every line can
 * always be read. A day with one part is one diamond, without a line.
 */
export function Programme({ schedule }: { schedule: ScheduleItem[] }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const line = el.querySelector<HTMLElement>(".rf-day-line"), grown = line?.querySelector<HTMLElement>("i"), gems = [...el.querySelectorAll<HTMLElement>(".rf-time-gem")];
    const lights = gems.map((s) => s.querySelector<HTMLElement>(".rf-lit")!);
    let places: number[] = [], long = 1, near = 60;
    const stop = going(el, { from: 0.72, to: 0.5 }, {
      measure: () => {
        places = gems.map((s) => (s.offsetParent as HTMLElement).offsetTop + s.offsetTop + s.offsetHeight / 2);
        long = Math.max(1, (places.at(-1) ?? 0) - places[0]);
        near = places.length > 1 ? long / (places.length - 1) : 60;
        // From the first diamond to the last.
        if (line) { line.style.top = `${places[0]}px`; line.style.height = `${long}px`; }
      },
      draw: (at) => {
        const y = at * long;
        if (grown) grown.style.transform = `scaleY(${at.toFixed(4)})`;
        gems.forEach((s, i) => {
          const lit = long > 1 ? 1 - ease(near * 0.2, near * 0.8, Math.abs(places[i] - places[0] - y)) : ease(0, 0.5, at);
          s.style.transform = `scale(${mix(0.88, 1.12, lit).toFixed(3)})`;
          lights[i].style.opacity = `${lit}`;
        });
      },
    });
    return () => { stop(); for (const e of [line, grown, ...gems, ...lights]) e?.removeAttribute("style"); };
  }, [reduced, schedule]);
  return (
    <div ref={box} className="rf-day" data-one={schedule.length === 1 || undefined}>
      {schedule.length > 1 && <span aria-hidden className="rf-day-line"><i /></span>}
      <ol>
        {schedule.map((item, i) => (
          <li key={item.id ?? i}>
            <Gem className="rf-time-gem" />
            {item.time && <time dateTime={item.time} className="block text-[17px] font-semibold text-[var(--rf-bg)] tabular-nums"><Both km={<Hour time={item.time} />} en={formatTime(item.time, "en")} /></time>}
            <p className="wrap-anywhere"><Both name km={item.titleKm || item.titleEn} en={item.titleEn || item.titleKm} kmClass="text-[17.5px] leading-[1.8]" enClass="text-[21px] leading-[1.4]" /></p>
          </li>
        ))}
      </ol>
    </div>
  );
}
