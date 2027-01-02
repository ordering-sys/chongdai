"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { toKhmerNumerals } from "@/lib/khmer";
import { ease, going, wind } from "@/modules/designs/shared/film";
import { whileSeen } from "@/modules/designs/shared/quiet";
import { ART } from "./palette";

/** `x`, `y`: where each balloon's neck is, in hundredths of the bunch's width, from its top left corner. Light balloons only: the numbers are dark. */
const UNITS = [
  { km: "ថ្ងៃ", en: ["day", "days"], ms: 86_400_000, art: ART["b-lemon"], x: 14, y: 40 },
  { km: "ម៉ោង", en: ["hour", "hours"], ms: 3_600_000, art: ART["b-mint"], x: 38, y: 33 },
  { km: "នាទី", en: ["minute", "minutes"], ms: 60_000, art: ART["b-white"], x: 62, y: 33 },
  { km: "វិនាទី", en: ["second", "seconds"], ms: 1000, art: ART["b-coral"], x: 86, y: 40 },
] as const;
/** The bow all four strings are tied to. */
const BOW = { x: 50, y: 62 };

/** The event's start in Cambodia (UTC+7), as epoch ms. */
const startOf = (date: string, time: string) => Date.parse(`${date}T${time || "00:00"}:00+07:00`);

/**
 * The time left, on four party balloons tied to the date's card. They fill and spread as the guest scrolls to them, and
 * lean a little on their strings. It ticks only while on screen and says nothing to screen readers as it changes: they
 * get one plain line. From the event's hour on, the balloons carry no numbers and a line says that the day has come.
 */
export function Countdown({ date, time }: { date: string; time: string }) {
  const [now, setNow] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null),
    reduced = useReducedMotion();
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let timer = 0;
    const tick = () => setNow(Date.now());
    const first = requestAnimationFrame(tick);
    const stop = whileSeen(el, (seen) => {
      window.clearInterval(timer);
      el.toggleAttribute("data-live", seen);
      if (!seen) return;
      tick();
      timer = window.setInterval(tick, 1000);
    });
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(timer);
      stop();
    };
  }, []);
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    // Each turns and grows round the bow, string and all, so nothing ever comes untied.
    const films = [...el.querySelectorAll(".bs-tied")].map((b, i) =>
      wind(b, [{ transform: `rotate(${[44, 16, -16, -44][i]}deg) scale(0.42)` }, { transform: "none" }]),
    );
    const stop = going(
      el,
      { from: 1, to: 0.42, edge: "top" },
      { lag: 90, draw: (at) => films.forEach((f, i) => f.to(ease(0.12 + i * 0.07, 0.74 + i * 0.07, at))) },
    );
    return () => {
      stop();
      for (const f of films) f.end();
    };
  }, [reduced]);

  const left = now === null ? null : startOf(date, time) - now,
    past = left !== null && left <= 0;
  // Each unit is what is left over from the unit above it (days take the whole).
  const values = UNITS.map((u, i) => Math.floor((i === 0 ? (left ?? 0) : (left ?? 0) % UNITS[i - 1].ms) / u.ms));
  const name = (i: number) => UNITS[i].en[values[i] === 1 ? 0 : 1];
  return (
    <div ref={box} className="bs-count" role="timer" aria-live="off">
      {left !== null && !past && (
        <>
          <span lang="km" className="sr-only">
            {`នៅសល់ ${toKhmerNumerals(`${values[0]} ថ្ងៃ ${values[1]} ម៉ោង ${values[2]} នាទី`)}`}
          </span>
          <span lang="en" className="sr-only">
            {`${values[0]} ${name(0)}, ${values[1]} ${name(1)}, ${values[2]} ${name(2)} left`}
          </span>
        </>
      )}
      {UNITS.map((u, i) => {
        const text = i === 0 ? String(values[0]) : String(values[i]).padStart(2, "0");
        return (
          <span key={u.km} aria-hidden className="bs-tied">
            <span className="bs-tied-sway" style={{ "--i": i } as CSSProperties}>
              <svg viewBox={`0 0 100 ${BOW.y}`}>
                <path d={`M${u.x} ${u.y}Q${u.x} ${u.y + 13} ${BOW.x} ${BOW.y}`} />
              </svg>
              <span className="bs-number" style={{ "--x": u.x, "--y": u.y } as CSSProperties}>
                <img src={u.art} alt="" loading="lazy" />
                {left !== null && !past && (
                  <span data-long={text.length > 3 || undefined}>
                    <b lang="km" key={`km${text}`}>
                      {toKhmerNumerals(text)}
                    </b>
                    <b lang="en" key={`en${text}`}>
                      {text}
                    </b>
                    <em lang="km">{u.km}</em>
                    <em lang="en">{name(i)}</em>
                  </span>
                )}
              </span>
            </span>
          </span>
        );
      })}
      <img src={ART.knot} alt="" aria-hidden loading="lazy" className="bs-count-bow" />
      {past && (
        <p className="bs-count-past">
          <span lang="km">ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ</span>
          <span lang="en">The day has come</span>
        </p>
      )}
    </div>
  );
}
