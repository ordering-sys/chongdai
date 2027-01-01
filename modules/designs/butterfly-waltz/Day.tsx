"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { toKhmerNumerals } from "@/lib/khmer";
import { ease, going, wind } from "./film";
import { ART } from "./palette";
import { whileSeen } from "./quiet";

const UNITS = [
  { km: "ថ្ងៃ", en: ["day", "days"], ms: 86_400_000 },
  { km: "ម៉ោង", en: ["hour", "hours"], ms: 3_600_000 },
  { km: "នាទី", en: ["minute", "minutes"], ms: 60_000 },
  { km: "វិនាទី", en: ["second", "seconds"], ms: 1000 },
] as const;

/** The event's start in Cambodia (UTC+7), as epoch ms. */
const startOf = (date: string, time: string) => Date.parse(`${date}T${time || "00:00"}:00+07:00`);

/** The tendril over the date: it grows along its curve with the scroll, and back, and its one bud turns to the light. */
export function Tendril() {
  const box = useRef<HTMLSpanElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const lines = [...el.querySelectorAll("path")].map((p) => wind(p, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }]));
    const bud = wind(el.querySelector("img"), [{ transform: "rotate(-46deg) scale(0.3)", opacity: 0 }, { transform: "rotate(-34deg) scale(0.55)", opacity: 1, offset: 0.35 }, { transform: "none", opacity: 1 }]);
    const stop = going(el, { from: 0.95, to: 0.42 }, { lag: 90, draw: (at) => { for (const l of lines) l.to(ease(0, 0.75, at)); bud.to(ease(0.45, 1, at)); } });
    return () => { stop(); for (const l of lines) l.end(); bud.end(); };
  }, [reduced]);
  return (
    <span ref={box} aria-hidden className="bw-tendril">
      <svg viewBox="0 0 320 120" fill="none">
        <path pathLength={1} d="M8 112C20 54 74 16 142 22c58 5 92 30 124 22" stroke="#5f8f52" strokeWidth="3" strokeLinecap="round" />
        <path pathLength={1} d="M58 48C40 44 30 26 42 18c10-6 20 6 12 13-5 4-11-1-8-6" stroke="#74a262" strokeWidth="2" strokeLinecap="round" />
        <path pathLength={1} d="M196 32c14 8 20 28 6 36-11 6-20-7-12-14 5-4 11 1 8 6" stroke="#74a262" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <img src={ART.bud} width={240} height={269} alt="" loading="lazy" />
    </span>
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
    <div ref={box} className="bw-count-box">
      {past ? (
        <p className="bw-count-past">
          <span lang="km">ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ</span>
          <span lang="en" className="font-serif">The day has come</span>
        </p>
      ) : (
        <div role="timer" aria-live="off" className="bw-count" data-long={values[0] > 999 || undefined}>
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
