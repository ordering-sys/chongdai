"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useCallback, useRef } from "react";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { ease } from "./film";
import { ART } from "./palette";
import { Both, Heading } from "./text";
import { Thread } from "./Thread";
import { middleOf } from "./cord";

/** "ម៉ោង ៥:០០" and "ល្ងាច" each stay in one piece: under each other in the narrow column, on one line above a title. */
function Hour({ time }: { time: string }) {
  const [word, clock, ...part] = formatTime(time, "km").split(" ");
  return <><span className="inline-block">{word} {clock}</span> <span className="inline-block">{part.join(" ")}</span></>;
}

/**
 * The day along the red thread, in the host's own order and words. The thread goes through a
 * brass marker for each part, all alike, so nothing is guessed about what it is. As its end
 * passes a marker, amber light wakes in it; on the way up they rest again one by one. The
 * words themselves keep still. Without the film every marker is lit.
 */
export function Programme({ schedule }: { schedule: ScheduleItem[] }) {
  const box = useRef<HTMLElement>(null);
  const marks = useRef<{ light: HTMLElement; y: number }[]>([]);
  const measure = useCallback(() => {
    const host = box.current;
    if (host) marks.current = [...host.querySelectorAll<HTMLElement>(".sp-marker")].map((m) => ({ light: m.querySelector<HTMLElement>("i")!, y: middleOf(m, host).y }));
  }, []);
  const draw = useCallback((y: number) => { for (const m of marks.current) m.light.style.setProperty("opacity", `${ease(m.y - 24, m.y + 10, y)}`); }, []);
  return (
    <section ref={box} id="sp-schedule" aria-labelledby="sp-schedule-title" className="sp-ground sp-paper-deep px-7 pt-20 pb-28">
      <Thread route="programme" onMeasure={measure} onDraw={draw} />
      <Heading id="sp-schedule-title" km="កម្មវិធី" en="The day" className="pl-[52px]" />
      <ol className="sp-programme">
        {schedule.map((item, i) => (
          <li key={item.id ?? i}>
            <span aria-hidden className="sp-marker"><img src={ART.marker} width={120} height={120} alt="" loading="lazy" decoding="async" /><i /></span>
            <div className="sp-entry">
              {item.time && <p className="sp-hour"><Both km={<Hour time={item.time} />} en={formatTime(item.time, "en")} enClass="leading-[1.9]" /></p>}
              <p className="min-w-0 wrap-anywhere"><Both name km={item.titleKm || item.titleEn} en={item.titleEn || item.titleKm} kmClass="text-[18px] leading-[1.75] font-semibold" enClass="text-[25px] leading-[1.25]" /></p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
