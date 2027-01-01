"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { toKhmerNumerals } from "@/lib/khmer";
import { going, wind } from "./film";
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

/** A shallow pierced arc over the date. The lamp goes along behind it with the scroll, and back, and its light comes through the cuts. */
export function Arc() {
  const box = useRef<HTMLSpanElement>(null), reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const lamp = wind(el.querySelector(".st-arc-lamp"), [{ transform: "translate(-44%, 9%)" }, { transform: "none", offset: 0.5 }, { transform: "translate(44%, 9%)" }]);
    const shade = wind(el.querySelector(".st-arc-branch"), [{ transform: "translate3d(26%, 0, 0) scale(1.25)" }, { transform: "translate3d(-22%, 0, 0) scale(1.1)" }]);
    const stop = going(el.parentElement ?? document.body, { from: 0.98, to: 0.2 }, { lag: 90, draw: (at) => { lamp.to(at); shade.to(at); } });
    return () => { stop(); lamp.end(); shade.end(); };
  }, [reduced]);
  return (
    <span ref={box} aria-hidden className="st-arc">
      <img src={ART.branchShade} width={732} height={334} alt="" loading="lazy" className="st-arc-branch" />
      <i className="st-arc-lamp" />
      <img src={ART.arc} width={1000} height={243} alt="" loading="lazy" className="st-arc-wood" />
      <img src={ART.bloom} width={340} height={363} alt="" loading="lazy" className="st-arc-bloom" />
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
    <div ref={box} className="st-count-box">
      {past ? (
        <p className="st-count-past">
          <span lang="km">ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ</span>
          <span lang="en" className="font-serif">The day has come</span>
        </p>
      ) : (
        <div role="timer" aria-live="off" className="st-count" data-long={values[0] > 999 || undefined}>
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
