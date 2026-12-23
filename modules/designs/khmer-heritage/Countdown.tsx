"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { toKhmerNumerals } from "@/lib/khmer";
import { GRACE, KH } from "./palette";

const UNITS = [
  { key: "d", km: "ថ្ងៃ", en: "Days", ms: 86_400_000 },
  { key: "h", km: "ម៉ោង", en: "Hours", ms: 3_600_000 },
  { key: "m", km: "នាទី", en: "Minutes", ms: 60_000 },
  { key: "s", km: "វិនាទី", en: "Seconds", ms: 1000 },
] as const;

/** The event's start in Cambodia (UTC+7), as epoch ms. */
const startOf = (date: string, time: string) => Date.parse(`${date}T${time || "00:00"}:00+07:00`);

/** One number that settles into place when it changes, in both scripts. */
function Digit({ value, reduced }: { value: number; reduced: boolean }) {
  const text = String(value).padStart(2, "0");
  return (
    <span className="relative block h-[1.25em] overflow-hidden">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={text}
          className="block"
          initial={reduced ? { opacity: 0 } : { y: "-45%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { y: "45%", opacity: 0 }}
          transition={{ duration: reduced ? 0.1 : 0.6, ease: GRACE }}
        >
          <span lang="km" className="font-moul text-[0.82em] leading-[1.5]">{toKhmerNumerals(text)}</span>
          <span lang="en">{text}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Chapter 6, Counting the Days: days, hours, minutes and seconds to the
 * ceremony in champagne gold on emerald silk, separated by small gold
 * lozenges. Ticks once a second only while it is on screen and the tab is
 * visible. Once the start time has passed it gives thanks instead of counting.
 */
export function KhCountdown({ date, time }: { date: string; time: string }) {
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
      <div ref={setEl} className="flex flex-col items-center text-center">
        <p lang="km" className="font-moul text-[17px] leading-[1.9]" style={{ color: KH.softGold }}>ថ្ងៃដ៏មានសិរីមង្គលបានមកដល់ហើយ</p>
        <p lang="en" className="font-serif text-[22px] italic" style={{ color: KH.softGold }}>The day has arrived</p>
        <p lang="km" className="mt-1 text-[14px] leading-[1.8]" style={{ color: KH.parchment }}>សូមអរគុណដែលបានអបអរជាមួយយើងខ្ញុំ</p>
        <p lang="en" className="mt-1 text-[14px]" style={{ color: KH.parchment }}>Thank you for celebrating with us</p>
      </div>
    );
  }

  // Each unit is what is left over from the unit above it (days take the whole).
  const values = UNITS.map((u, i) => Math.floor((i === 0 ? left ?? 0 : (left ?? 0) % UNITS[i - 1].ms) / u.ms));

  return (
    <div ref={setEl} role="timer" aria-live="off" className="relative grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-start" style={{ color: KH.parchment }}>
      {/* One plain line for screen readers; the moving digits below are for the eye only. */}
      {left !== null && (
        <>
          <span lang="km" className="sr-only">{toKhmerNumerals(`${values[0]} ថ្ងៃ ${values[1]} ម៉ោង ${values[2]} នាទី`)}</span>
          <span lang="en" className="sr-only">{`${values[0]} ${values[0] === 1 ? "day" : "days"}, ${values[1]} ${values[1] === 1 ? "hour" : "hours"}, ${values[2]} ${values[2] === 1 ? "minute" : "minutes"}`}</span>
        </>
      )}
      {UNITS.map((u, i) => (
        <div key={u.key} className="contents">
          <div aria-hidden className="flex min-w-0 flex-col items-center">
            <span className="font-serif text-[clamp(32px,10vw,44px)] leading-none tabular-nums" style={{ color: KH.softGold, textShadow: "0 2px 6px rgba(6,20,16,0.45)" }}>
              {left === null ? <span className="block h-[1.25em] opacity-40">–</span> : <Digit value={values[i]} reduced={reduced} />}
            </span>
            <span lang="km" className="mt-1 text-[13px] leading-[1.7]">{u.km}</span>
            <span lang="en" className="mt-1 text-[13px]">{u.en}</span>
          </div>
          {i < UNITS.length - 1 && <span aria-hidden className="mt-4 size-1.5 rotate-45" style={{ background: KH.champagne }} />}
        </div>
      ))}
    </div>
  );
}
