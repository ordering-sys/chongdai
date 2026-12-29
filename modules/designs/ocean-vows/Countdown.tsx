"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { OV, TIDE } from "./palette";
import { Rise } from "./Rise";

const UNITS = [
  { key: "d", km: "ថ្ងៃ", en: "Days", ms: 86_400_000 },
  { key: "h", km: "ម៉ោង", en: "Hours", ms: 3_600_000 },
  { key: "m", km: "នាទី", en: "Minutes", ms: 60_000 },
  { key: "s", km: "វិនាទី", en: "Seconds", ms: 1000 },
] as const;

/** The event's start in Cambodia (UTC+7), as epoch ms. */
const startOf = (date: string, time: string) => Date.parse(`${date}T${time || "00:00"}:00+07:00`);

/** One number that rolls up like a wave when it changes, in both scripts. */
function Digit({ value, reduced }: { value: number; reduced: boolean }) {
  const text = String(value).padStart(2, "0");
  return (
    <span className="relative block h-[1.6em] overflow-hidden leading-[1.6]">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={text}
          className="block"
          initial={reduced ? false : { y: "70%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={reduced ? undefined : { y: "-70%", opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.5, ease: TIDE }}
        >
          {/* Every digit has the same width, so nothing shifts as it counts. */}
          <span lang="km" className="font-khmer font-semibold">{[...toKhmerNumerals(text)].map((d, i) => <span key={i} className="ov-digit">{d}</span>)}</span>
          <span lang="en">{[...text].map((d, i) => <span key={i} className="ov-digit">{d}</span>)}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Chapter 6, Counting the Moments: days, hours, minutes and seconds to the
 * ceremony, on four small discs of mother-of-pearl like the seal's. Ticks once a second only while it is on screen and the tab is visible.
 * After the start time it says thank you instead of counting.
 */
export function OvCountdown({ date, time }: { date: string; time: string }) {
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
      <div ref={setEl} className="flex flex-col items-center text-center" style={{ color: OV.deep }}>
        <p lang="km" className="font-moul text-[17px] leading-[1.9]" style={{ color: OV.lagoon }}>ថ្ងៃដ៏មានន័យបានមកដល់ហើយ</p>
        <p lang="en" className="font-serif text-[22px] italic" style={{ color: OV.lagoon }}>The day has arrived</p>
        <p lang="km" className="mt-1 text-[14px] leading-[1.8]">សូមអរគុណដែលបានអបអរជាមួយយើង</p>
        <p lang="en" className="mt-1 text-[14px]">Thank you for celebrating with us</p>
      </div>
    );
  }

  // Each unit is what is left over from the unit above it (days take the whole).
  const values = UNITS.map((u, i) => Math.floor((i === 0 ? left ?? 0 : (left ?? 0) % UNITS[i - 1].ms) / u.ms));

  return (
    <div ref={setEl} role="timer" aria-live="off" className="relative mx-auto grid max-w-[400px] grid-cols-4 items-start gap-4 px-1" style={{ color: OV.deep }}>
      {/* One plain line for screen readers; the rolling digits below are for the eye only. */}
      {left !== null && (
        <>
          <span lang="km" className="sr-only">{toKhmerNumerals(`${values[0]} ថ្ងៃ ${values[1]} ម៉ោង ${values[2]} នាទី`)}</span>
          <span lang="en" className="sr-only">{`${values[0]} ${values[0] === 1 ? "day" : "days"}, ${values[1]} ${values[1] === 1 ? "hour" : "hours"}, ${values[2]} ${values[2] === 1 ? "minute" : "minutes"}`}</span>
        </>
      )}
      {UNITS.map((u, i) => (
        <div key={u.key} aria-hidden className="min-w-0">
          <Rise late={i} className="flex flex-col items-center">
          <span className={cn("ov-dial font-serif tabular-nums", values[i] > 99 ? "text-[clamp(20px,6vw,28px)]" : "text-[clamp(25px,8vw,36px)]")}>
            {left === null ? <span className="opacity-40">–</span> : <Digit value={values[i]} reduced={reduced} />}
          </span>
          <span lang="km" className="mt-3 text-[14px] leading-[1.7] font-semibold">{u.km}</span>
          <span lang="en" className="mt-3 font-serif text-[16px] italic">{u.en}</span>
          </Rise>
        </div>
      ))}
    </div>
  );
}
