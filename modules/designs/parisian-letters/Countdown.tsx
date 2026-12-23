"use client";
/* eslint-disable @next/next/no-img-element -- static design art */

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { LetterPaper } from "./art";
import { ART, GLIDE, PL } from "./palette";

const UNITS = [
  { key: "d", km: "ថ្ងៃ", en: ["day", "days"], ms: 86_400_000 },
  { key: "h", km: "ម៉ោង", en: ["hour", "hours"], ms: 3_600_000 },
  { key: "m", km: "នាទី", en: ["minute", "minutes"], ms: 60_000 },
  { key: "s", km: "វិនាទី", en: ["second", "seconds"], ms: 1000 },
] as const;

/** The event's start in Cambodia (UTC+7), as epoch ms. */
const startOf = (date: string, time: string) => Date.parse(`${date}T${time || "00:00"}:00+07:00`);

/** A number that turns to the next like a date stamp's wheel, in both scripts. */
function Numeral({ value, reduced, pad = false }: { value: number; reduced: boolean; pad?: boolean }) {
  const s = pad ? String(value).padStart(2, "0") : String(value);
  return (
    <span className="relative inline-grid justify-items-center overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.span
          key={value}
          className="col-start-1 row-start-1"
          initial={reduced ? false : { y: "-70%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { y: "70%", opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.38, ease: GLIDE }}
        >
          <span lang="km" className="font-khmer leading-[1.4] font-medium">{toKhmerNumerals(s)}</span>
          <span lang="en" className="leading-[1.12]">{s}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Chapter 6, Counting the Days: a slip of letter paper laid over the roofs, the
 * days written large and the rest in one line under the blue rule. Ticks only
 * while on screen and the tab is visible. Once the hour has come it gives thanks.
 */
export function PlCountdown({ date, time }: { date: string; time: string }) {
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

  const left = now === null ? null : startOf(date, time) - now;
  if (left !== null && left <= 0) {
    return (
      <LetterPaper>
        <div ref={setEl} className="px-4 py-5 text-center">
          <img src={ART.floret} alt="" aria-hidden loading="lazy" className="mx-auto mb-2 w-16 drop-shadow-[0_4px_4px_rgba(32,54,76,0.28)]" />
          <p lang="km" className="font-moul text-[18px] leading-[1.95] text-balance" style={{ color: PL.deep }}><span className="inline-block font-moul">ថ្ងៃដែលយើងរង់ចាំ</span> <span className="inline-block font-moul">បានមកដល់ហើយ</span></p>
          <p lang="en" className="font-serif text-[27px] leading-tight" style={{ color: PL.deep }}>Our day has come</p>
          <p lang="km" className="mt-2 text-[15px] leading-[1.9]">សូមអរគុណដែលបានអបអរជាមួយយើងខ្ញុំ</p>
          <p lang="en" className="mt-2 text-[15px]">Thank you for celebrating with us</p>
        </div>
      </LetterPaper>
    );
  }

  // Each unit is what is left over from the unit above it (days take the whole).
  const values = UNITS.map((u, i) => Math.floor((i === 0 ? left ?? 0 : (left ?? 0) % UNITS[i - 1].ms) / u.ms));
  const name = (i: number) => UNITS[i].en[values[i] === 1 ? 0 : 1];

  return (
    <LetterPaper>
      <div ref={setEl} role="timer" aria-live="off" className="px-3 pt-1 pb-3">
        {/* One plain line for screen readers; the changing numbers below are for the eye only. */}
        {left !== null && (
          <>
            <span lang="km" className="sr-only">{toKhmerNumerals(`${values[0]} ថ្ងៃ ${values[1]} ម៉ោង ${values[2]} នាទី`)}</span>
            <span lang="en" className="sr-only">{`${values[0]} ${name(0)}, ${values[1]} ${name(1)}, ${values[2]} ${name(2)}`}</span>
          </>
        )}
        <p aria-hidden className={cn("flex items-baseline gap-3 transition-opacity", left === null && "opacity-0")}>
          <span className="font-serif text-[clamp(76px,25cqw,118px)] leading-none lining-nums tabular-nums" style={{ color: PL.deep }}><Numeral value={values[0]} reduced={reduced} /></span>
          <span lang="km" className="text-[21px] leading-[1.7]">ថ្ងៃ</span>
          <span lang="en" className="font-serif text-[25px] italic">{name(0)}</span>
        </p>
        <span aria-hidden className="mt-1 mb-2.5 block h-[1.5px] opacity-70" style={{ background: PL.french }} />
        <p aria-hidden className={cn("flex items-baseline justify-between gap-2 transition-opacity", left === null && "opacity-0")}>
          {UNITS.slice(1).map((u, k) => (
            <span key={u.key} className="inline-flex items-baseline gap-1.5">
              <span className="font-serif text-[24px] lining-nums tabular-nums" style={{ color: PL.deep }}><Numeral value={values[k + 1]} reduced={reduced} pad /></span>
              <span lang="km" className="text-[13.5px] leading-[1.7]">{u.km}</span>
              <span lang="en" className="text-[13.5px]">{name(k + 1)}</span>
            </span>
          ))}
        </p>
      </div>
    </LetterPaper>
  );
}
