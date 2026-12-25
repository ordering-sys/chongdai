"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { ease, going, mix } from "./film";
import { ART } from "./palette";
import { Both } from "./text";

/** "ម៉ោង ៥:០០" and "ល្ងាច" each stay in one piece: under each other in the narrow column, on one line above a title. */
function Hour({ time }: { time: string }) {
  const [word, clock, ...part] = formatTime(time, "km").split(" ");
  return <><span className="inline-block">{word} {clock}</span> <span className="inline-block">{part.join(" ")}</span></>;
}

/** One jade marker in its gold bezel: the same for every part of the day, so nothing is guessed about what it is. */
const Marker = () => (
  <span aria-hidden className="ed-marker">
    <img src={ART.marker} width={132} height={132} alt="" loading="lazy" decoding="async" />
    <img src={ART.markerLit} width={132} height={132} alt="" loading="lazy" decoding="async" />
  </span>
);

/**
 * The day along a gold inlay in the stone, in the host's own order and words. As the guest
 * scrolls, a light goes down it; each jade marker wakes as it comes by, and that part of the
 * day comes out of the line beside it. On the way up it all goes back. The inlay then turns to
 * the middle and ends over the gallery (theme.css). On a wide page it runs down the middle,
 * with the day to its left and right by turns. Without the film every marker is lit.
 */
export function Programme({ schedule }: { schedule: ScheduleItem[] }) {
  const box = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const lit = el.querySelector<HTMLElement>(".ed-rail > i")!, spark = el.querySelector<HTMLElement>(".ed-spark")!, end = el.querySelector<HTMLElement>(".ed-turnout i")!;
    const markers = [...el.querySelectorAll<HTMLElement>(".ed-marker")], lights = markers.map((m) => m.lastElementChild as HTMLElement);
    const entries = markers.map((m) => [...m.parentElement!.querySelectorAll<HTMLElement>(".ed-hour, .ed-title")]);
    let places: number[] = [], sides: number[][] = [], long = 1;
    const stop = going(el, { from: 0.8, to: 0.7 }, {
      measure: () => {
        const top = el.getBoundingClientRect().top, zoom = el.getBoundingClientRect().height / (el.offsetHeight || 1);
        places = markers.map((m) => { const b = m.getBoundingClientRect(); return (b.top + b.height / 2 - top) / zoom; });
        long = el.querySelector<HTMLElement>(".ed-rail")!.offsetHeight;
        // Each word comes from the line's side of its own place.
        sides = entries.map((parts, i) => { const line = markers[i].offsetLeft + markers[i].offsetWidth / 2; return parts.map((p) => (p.offsetLeft + p.offsetWidth / 2 < line ? 1 : -1)); });
      },
      draw: (at) => {
        const y = at * el.offsetHeight;
        lit.style.transform = `scaleY(${Math.min(1, y / long)})`;
        spark.style.transform = `translate3d(0, ${Math.min(y, long)}px, 0)`;
        spark.style.opacity = `${ease(0, 0.03, at) * (1 - ease(0.9, 0.97, at))}`;
        lights.forEach((l, i) => {
          l.style.opacity = `${ease(places[i] - 26, places[i] + 8, y)}`;
          markers[i].style.transform = `scale(${mix(0.62, 1, ease(places[i] - 70, places[i] + 14, y))})`;
          entries[i].forEach((p, j) => {
            const out = ease(places[i] - 74 + j * 14, places[i] + 34 + j * 14, y);
            p.style.opacity = `${out}`;
            p.style.transform = out === 1 ? "" : `translate3d(${sides[i][j] * (1 - out) * 46}px, 0, 0)`;
          });
        });
        end.style.opacity = `${ease(0.9, 1, at)}`;
      },
    });
    return () => { stop(); for (const e of [lit, spark, end, ...lights, ...markers, ...entries.flat()]) e.removeAttribute("style"); };
  }, [reduced, schedule]);

  return (
    <div ref={box} data-film={reduced ? undefined : ""} className="ed-programme">
      <span aria-hidden className="ed-rail"><i /></span>
      <span aria-hidden className="ed-spark" />
      <ol>
        {schedule.map((item, i) => (
          <li key={item.id ?? i}>
            <Marker />
            <div className="ed-entry">
              {item.time && <p className="ed-hour"><Both km={<Hour time={item.time} />} en={formatTime(item.time, "en")} enClass="leading-[1.9]" /></p>}
              <p className="ed-title"><Both name km={item.titleKm || item.titleEn} en={item.titleEn || item.titleKm} kmClass="text-[18px] leading-[1.75] font-semibold" enClass="text-[24px] leading-[1.3]" /></p>
            </div>
          </li>
        ))}
      </ol>
      {/* From the list's own line over to the middle of the page. */}
      <span aria-hidden className="ed-turnout">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0C0 62 100 34 100 100" vectorEffect="non-scaling-stroke" /></svg>
        <b><i /></b>
      </span>
    </div>
  );
}
