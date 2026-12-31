"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { useLanguage } from "@/lib/i18n";
import { toKhmerNumerals } from "@/lib/khmer";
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

/** Snow inside the glass: it lies on the ground until the globe is shaken, whirls, and settles again. */
function useFlurry(reduced: boolean) {
  const canvas = useRef<HTMLCanvasElement>(null), shake = useRef<() => void>(() => {});
  useEffect(() => {
    const el = canvas.current, pen = el?.getContext("2d");
    if (!el || !pen || reduced) return;
    const S = 300, R = S / 2;
    el.width = el.height = S;
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const flakes = Array.from({ length: 90 }, () => ({ a: rnd() * 6.28, d: Math.sqrt(rnd()) * R * 0.92, y: rnd() * S, r: 0.8 + rnd() * 1.7, v: 0.4 + rnd() * 0.6 }));
    let id = 0, last = 0, stir = 0.12, seen = false;
    const step = (now: number) => {
      id = requestAnimationFrame(step);
      if (now - last < 30) return;
      const t = Math.min(now - last, 60) / 1000;
      last = now;
      stir += (0.12 - stir) * (1 - Math.exp(-t * 0.55));
      pen.clearRect(0, 0, S, S);
      pen.fillStyle = "#fff";
      const use = Math.round(24 + 66 * Math.min(1, stir));
      for (let i = 0; i < use; i++) {
        const f = flakes[i];
        f.a += t * (0.3 + 4.4 * stir) * f.v;
        f.y += t * (18 + 26 * f.v) - t * 190 * stir * Math.max(0, Math.sin(f.a * 0.7 + i));
        if (f.y > S * 0.9) f.y = stir > 0.3 ? S * 0.86 : S * 0.02;
        if (f.y < 6) f.y = 6;
        const x = R + Math.cos(f.a) * f.d, room = Math.sqrt(Math.max(0, R * R - (f.y - R) ** 2)) - 6;
        if (Math.abs(x - R) > room) continue;
        pen.globalAlpha = 0.55 + 0.4 * (0.5 + 0.5 * Math.sin(f.a));
        pen.beginPath();
        pen.arc(x, f.y, f.r * (1 + 0.35 * Math.sin(f.a)), 0, 6.29);
        pen.fill();
      }
    };
    const run = () => { cancelAnimationFrame(id); last = performance.now(); if (seen) id = requestAnimationFrame(step); };
    shake.current = () => { stir = 1.25; };
    const stop = whileSeen(el, (s) => { seen = s; run(); });
    return () => { cancelAnimationFrame(id); stop(); shake.current = () => {}; };
  }, [reduced]);
  return { canvas, shake };
}

/**
 * The time left, engraved on the wooden foot of a snow globe with the cabin in it. A tap whirls the
 * snow. It ticks only while on screen and says nothing to screen readers as it changes: they get one
 * plain line. From the event's hour on it gives thanks instead.
 */
export function Globe({ date, time }: { date: string; time: string }) {
  const [now, setNow] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null), glass = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const km = useLanguage().lang === "km";
  const { canvas, shake } = useFlurry(!!reduced);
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
  const swirl = () => {
    shake.current();
    if (!reduced) box.current?.querySelector(".fs-globe-in")?.animate([{ transform: "none" }, { transform: "rotate(-2.6deg)" }, { transform: "rotate(2.2deg)" }, { transform: "rotate(-1.2deg)" }, { transform: "none" }], { duration: 520, easing: "ease-in-out" });
  };
  return (
    <div ref={box} className="fs-globe">
      <div className="fs-globe-in">
        <img src={ART.globe} width={640} height={780} alt="" loading="lazy" />
        <img src={ART.doeSmall} width={140} height={115} alt="" loading="lazy" className="fs-globe-doe" />
        <button ref={glass} type="button" onClick={swirl} aria-label={km ? "អង្រួនបាល់ព្រិល" : "Shake the snow globe"} className="fs-globe-glass"><canvas ref={canvas} aria-hidden /></button>
        {past ? (
          <p className="fs-count fs-count-past">
            <span lang="km">ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ</span>
            <span lang="en" className="font-serif">The day has come</span>
          </p>
        ) : (
          <div role="timer" aria-live="off" className="fs-count" data-long={values[0] > 999 || undefined}>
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
                  <b lang="km">{toKhmerNumerals(s)}</b><b lang="en">{s}</b>
                  <i lang="km">{u.km}</i><i lang="en">{name(i)}</i>
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
