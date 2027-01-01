"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { toKhmerNumerals } from "@/lib/khmer";
import { going, wind } from "./film";
import { whileSeen } from "./quiet";

const UNITS = [
  { km: "ថ្ងៃ", en: ["day", "days"], ms: 86_400_000 },
  { km: "ម៉ោង", en: ["hour", "hours"], ms: 3_600_000 },
  { km: "នាទី", en: ["minute", "minutes"], ms: 60_000 },
  { km: "វិនាទី", en: ["second", "seconds"], ms: 1000 },
] as const;

/** The event's start in Cambodia (UTC+7), as epoch ms. */
const startOf = (date: string, time: string) => Date.parse(`${date}T${time || "00:00"}:00+07:00`);

/** A thin copper arc over the date. A green light goes along it with the scroll, and back. */
export function DayArc() {
  const box = useRef<SVGSVGElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const light = wind(el.querySelector(".pd-day-light"), [{ strokeDashoffset: "14" }, { strokeDashoffset: "-100" }]);
    const stop = going(el.parentElement ?? document.body, { from: 0.95, to: 0.25 }, { lag: 90, draw: (at) => light.to(at) });
    return () => { stop(); light.end(); };
  }, [reduced]);
  const d = "M4 78C70 8 330 8 396 78";
  return (
    <svg ref={box} viewBox="0 0 400 84" aria-hidden className="pd-day-arc">
      <path d={d} />
      <path d={d} pathLength={100} strokeDasharray="14 200" className="pd-day-light" />
    </svg>
  );
}

/**
 * The time left. It ticks only while on screen and says nothing to screen readers as it changes: they
 * get one plain line. From the event's hour on it says that the day has come.
 */
export function Countdown({ date, time }: { date: string; time: string }) {
  const [now, setNow] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let timer = 0;
    const tick = () => setNow(Date.now());
    const first = requestAnimationFrame(tick);
    const stop = whileSeen(el, (seen) => { window.clearInterval(timer); if (seen) { tick(); timer = window.setInterval(tick, 1000); } });
    return () => { cancelAnimationFrame(first); window.clearInterval(timer); stop(); };
  }, []);
  const left = now === null ? null : startOf(date, time) - now, past = left !== null && left <= 0;
  // Each unit is what is left over from the unit above it (days take the whole).
  const values = UNITS.map((u, i) => Math.floor((i === 0 ? left ?? 0 : (left ?? 0) % UNITS[i - 1].ms) / u.ms));
  const name = (i: number) => UNITS[i].en[values[i] === 1 ? 0 : 1];
  return (
    <div ref={box} className="pd-count-box">
      {past ? (
        <p className="pd-count-past">
          <span lang="km">ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ</span>
          <span lang="en" className="font-serif">The day has come</span>
        </p>
      ) : (
        <div role="timer" aria-live="off" className="pd-count" data-long={values[0] > 999 || undefined}>
          {left !== null && (
            <>
              <span lang="km" className="sr-only">{`នៅសល់ ${toKhmerNumerals(`${values[0]} ថ្ងៃ ${values[1]} ម៉ោង ${values[2]} នាទី`)}`}</span>
              <span lang="en" className="sr-only">{`${values[0]} ${name(0)}, ${values[1]} ${name(1)}, ${values[2]} ${name(2)} left`}</span>
            </>
          )}
          {UNITS.map((u, i) => {
            const s = i === 0 ? String(values[0]) : String(values[i]).padStart(2, "0");
            return (
              <span key={u.km} aria-hidden data-wait={left === null || undefined}>
                <b lang="km">{toKhmerNumerals(s)}</b><b lang="en" className="font-serif">{s}</b>
                <i lang="km">{u.km}</i><i lang="en">{name(i)}</i>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
