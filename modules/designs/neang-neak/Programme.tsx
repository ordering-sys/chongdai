"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { ease, going } from "./film";
import { ART } from "./palette";
import { Both } from "./text";

/** "ម៉ោង ៥:០០" and "ល្ងាច" each stay in one piece. */
function Hour({ time }: { time: string }) {
  const [word, clock, ...part] = formatTime(time, "km").split(" ");
  return <><span className="inline-block">{word} {clock}</span> <span className="inline-block">{part.join(" ")}</span></>;
}

/**
 * The day as pearls on one thin gold line, in the host's own order and words. A glint goes down
 * the line as the guest scrolls, and back up; each pearl is lit as it comes by. Every line can
 * be read before the light gets there. A day with one part is one pearl, without a line.
 */
export function Programme({ schedule }: { schedule: ScheduleItem[] }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const thread = el.querySelector<HTMLElement>(".nn-thread"), glint = el.querySelector<HTMLElement>(".nn-thread > i"), pearls = [...el.querySelectorAll<HTMLElement>(".nn-part-pearl")];
    let places: number[] = [], start = 0, long = 1;
    const stop = going(el, { from: 0.74, to: 0.6 }, {
      measure: () => {
        places = pearls.map((p) => (p.offsetParent as HTMLElement).offsetTop + p.offsetTop + p.offsetHeight / 2);
        start = places[0] ?? 0;
        long = Math.max(1, (places.at(-1) ?? 0) - start);
        // From the first pearl to the last.
        if (thread) { thread.style.top = `${start}px`; thread.style.bottom = "auto"; thread.style.height = `${long}px`; }
      },
      draw: (at) => {
        const y = at * long;
        if (glint) glint.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        pearls.forEach((p, i) => {
          const lit = long > 1 ? ease(places[i] - start - 40, places[i] - start + 8, y) : ease(0, 0.5, at);
          p.style.transform = `scale(${(0.72 + lit * 0.28).toFixed(3)})`;
          (p.firstElementChild as HTMLElement).style.opacity = `${lit}`;
        });
      },
    });
    return () => { stop(); for (const e of [thread, glint, ...pearls, ...pearls.map((p) => p.firstElementChild)]) e?.removeAttribute("style"); };
  }, [reduced, schedule]);

  return (
    <div ref={box} className="nn-programme" data-one={schedule.length === 1 || undefined}>
      {schedule.length > 1 && <span aria-hidden className="nn-thread"><i /></span>}
      <ol>
        {schedule.map((item, i) => (
          <li key={item.id ?? i}>
            <span aria-hidden className="nn-part-pearl"><i /><img src={ART.pearl} width={360} height={369} alt="" loading="lazy" decoding="async" /></span>
            {item.time && <p className="nn-hour"><Both km={<Hour time={item.time} />} en={formatTime(item.time, "en")} enClass="leading-[1.9]" /></p>}
            <p className="nn-part"><Both name km={item.titleKm || item.titleEn} en={item.titleEn || item.titleKm} kmClass="text-[18.5px] leading-[1.75] font-semibold" enClass="text-[23px] leading-[1.35]" /></p>
          </li>
        ))}
      </ol>
    </div>
  );
}
