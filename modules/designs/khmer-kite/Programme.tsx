"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { ease, going, viewOf } from "./film";
import { Both } from "./text";

/** "ម៉ោង ៥:០០" and "ល្ងាច" each stay in one piece. */
function Hour({ time }: { time: string }) {
  const [word, clock, ...part] = formatTime(time, "km").split(" ");
  return <><span className="inline-block">{word} {clock}</span> <span className="inline-block">{part.join(" ")}</span></>;
}

/**
 * The day as paper tags pegged to the two lines, in the host's own order and words. As the page
 * brings a tag by, the wind lifts its free side and lets it settle again: only where the page is
 * decides how far, so it is the same on the way back. Every tag can be read all the time.
 */
export function Programme({ schedule }: { schedule: ScheduleItem[] }) {
  const box = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const tags = [...el.querySelectorAll<HTMLElement>(".kk-tag")];
    let places: number[] = [], high = 1;
    const stop = going(el, { from: 1, to: 0 }, {
      measure: () => { const top = el.getBoundingClientRect().top; high = el.getBoundingClientRect().height; places = tags.map((t) => { const b = t.parentElement!.getBoundingClientRect(); return b.top - top + b.height / 2; }); },
      draw: (at) => {
        const view = viewOf(el), top = view - at * (view + high);
        tags.forEach((tag, i) => {
          const y = (top + places[i]) / view, come = ease(1.02, 0.8, y), lift = come * (1 - ease(0.8, 0.5, y)) + ease(0.3, 0.06, y) * 0.7;
          tag.style.transform = `translate3d(${((1 - come) * 26).toFixed(1)}px, 0, 0) rotate(${(-3.4 * lift * (i % 2 ? 1 : 0.8)).toFixed(3)}deg)`;
          tag.style.setProperty("--lift", lift.toFixed(3));
        });
      },
    });
    return () => { stop(); for (const t of tags) t.removeAttribute("style"); };
  }, [reduced, schedule]);

  return (
    <ol ref={box} className="kk-programme">
      {schedule.map((item, i) => (
        <li key={item.id ?? i}>
          <div className="kk-tag" data-red={i % 3 === 2 || undefined}>
            <i aria-hidden className="kk-clip" />
            {item.time && <p className="kk-hour"><Both km={<Hour time={item.time} />} en={formatTime(item.time, "en")} enClass="leading-[1.9]" /></p>}
            <p className="min-w-0 wrap-anywhere"><Both name km={item.titleKm || item.titleEn} en={item.titleEn || item.titleKm} kmClass="text-[18px] leading-[1.75] font-semibold" enClass="text-[21.5px] leading-[1.35]" /></p>
          </div>
        </li>
      ))}
    </ol>
  );
}
