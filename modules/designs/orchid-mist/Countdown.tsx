"use client";
/* eslint-disable @next/next/no-img-element -- static design art */

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { toKhmerNumerals } from "@/lib/khmer";
import { ART, DRIFT, OM } from "./palette";

const UNITS = [
  { key: "d", km: "ថ្ងៃ", en: ["day", "days"], ms: 86_400_000 },
  { key: "h", km: "ម៉ោង", en: ["hour", "hours"], ms: 3_600_000 },
  { key: "m", km: "នាទី", en: ["minute", "minutes"], ms: 60_000 },
  { key: "s", km: "វិនាទី", en: ["second", "seconds"], ms: 1000 },
] as const;

/** The event's start in Cambodia (UTC+7), as epoch ms. */
const startOf = (date: string, time: string) => Date.parse(`${date}T${time || "00:00"}:00+07:00`);

/** A number that dissolves into the next one like breath on glass, in both scripts. */
function Numeral({ value, reduced }: { value: number; reduced: boolean }) {
  return (
    <span className="relative inline-grid justify-items-center">
      <AnimatePresence initial={false}>
        <motion.span
          key={value}
          className="col-start-1 row-start-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.45, ease: DRIFT }}
        >
          <span lang="km" className="font-khmer font-light leading-[1.4]">{toKhmerNumerals(value)}</span>
          <span lang="en">{value}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Chapter 6, Until We Bloom: a countdown set as type, not as a widget. The days
 * stand large on the page; the hours, minutes and seconds run beneath them in
 * one quiet line. Ticks only while on screen and the tab is visible. Once the
 * start time has passed it gives thanks instead of counting.
 */
export function OmCountdown({ date, time }: { date: string; time: string }) {
  const reduced = useReducedMotion();
  const [now, setNow] = useState<number | null>(null);
  const [el, setEl] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!el) return;
    let timer = 0;
    let visible = false;
    const tick = () => setNow(Date.now());
    const sync = () => {
      window.clearInterval(timer);
      if (visible && !document.hidden) {
        tick();
        timer = window.setInterval(tick, 1000);
      }
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { rootMargin: "120px" });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    tick();
    return () => { io.disconnect(); window.clearInterval(timer); document.removeEventListener("visibilitychange", sync); };
  }, [el]);

  if (!date) return null;
  const left = now === null ? null : startOf(date, time) - now;

  if (left !== null && left <= 0) {
    return (
      <div ref={setEl} className="text-center" style={{ color: OM.ink }}>
        <img src={ART.bloom} alt="" aria-hidden loading="lazy" className="mx-auto mb-4 w-28 drop-shadow-[0_8px_8px_rgba(28,53,43,0.25)]" />
        <p lang="km" className="font-moul text-[19px] leading-[1.9] text-balance">ថ្ងៃដែលយើងរង់ចាំ បានរីកស្រស់ហើយ</p>
        <p lang="en" className="font-serif text-[30px] leading-tight italic">The day has bloomed</p>
        <p lang="km" className="mt-2 text-[15px] leading-[1.9]">សូមអរគុណដែលបានអបអរជាមួយយើងខ្ញុំ</p>
        <p lang="en" className="mt-2 text-[15px]">Thank you for celebrating with us</p>
      </div>
    );
  }

  // Each unit is what is left over from the unit above it (days take the whole).
  const values = UNITS.map((u, i) => Math.floor((i === 0 ? left ?? 0 : (left ?? 0) % UNITS[i - 1].ms) / u.ms));
  const name = (i: number) => UNITS[i].en[values[i] === 1 ? 0 : 1];

  return (
    <div ref={setEl} role="timer" aria-live="off" className="text-center" style={{ color: OM.ink }}>
      {/* One plain line for screen readers; the changing numbers below are for the eye only. */}
      {left !== null && (
        <>
          <span lang="km" className="sr-only">{toKhmerNumerals(`${values[0]} ថ្ងៃ ${values[1]} ម៉ោង ${values[2]} នាទី`)}</span>
          <span lang="en" className="sr-only">{`${values[0]} ${name(0)}, ${values[1]} ${name(1)}, ${values[2]} ${name(2)}`}</span>
        </>
      )}
      {/* Still a bud: it opens on the day itself (above). */}
      <img src={ART.bud} alt="" aria-hidden loading="lazy" className="mx-auto mb-1 h-16 w-auto rotate-[14deg] drop-shadow-[0_6px_6px_rgba(28,53,43,0.25)]" />
      <p aria-hidden className="flex items-baseline justify-center gap-3">
        <span className="font-serif lining-nums text-[clamp(84px,28cqw,132px)] leading-[1.05] tabular-nums" style={{ color: OM.forest }}>
          {left === null ? <span className="opacity-20">0</span> : <Numeral value={values[0]} reduced={reduced} />}
        </span>
        <span lang="km" className="text-[20px] leading-[1.7]">ថ្ងៃ</span>
        <span lang="en" className="font-serif text-[24px] italic">{name(0)}</span>
      </p>
      <p aria-hidden className="mt-3 flex flex-wrap items-baseline justify-center gap-x-[clamp(8px,4cqw,20px)] gap-y-1">
        {UNITS.slice(1).map((u, k) => (
          <span key={u.key} className="inline-flex items-baseline gap-1">
            <span className="min-w-[1.3em] text-right font-serif text-[26px] lining-nums tabular-nums">{left === null ? <span className="opacity-20">0</span> : <Numeral value={values[k + 1]} reduced={reduced} />}</span>
            <span lang="km" className="text-[14px] leading-[1.7]" style={{ color: OM.forest }}>{u.km}</span>
            <span lang="en" className="text-[14px]" style={{ color: OM.forest }}>{name(k + 1)}</span>
          </span>
        ))}
      </p>
    </div>
  );
}
