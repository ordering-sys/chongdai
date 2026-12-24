"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { serif } from "./fonts";

const UNITS = [
  { km: "ថ្ងៃ", en: ["day", "days"], ms: 86_400_000 },
  { km: "ម៉ោង", en: ["hour", "hours"], ms: 3_600_000 },
  { km: "នាទី", en: ["minute", "minutes"], ms: 60_000 },
  { km: "វិនាទី", en: ["second", "seconds"], ms: 1000 },
] as const;

/** The event's start in Cambodia (UTC+7), as epoch ms. */
const startOf = (date: string, time: string) => Date.parse(`${date}T${time || "00:00"}:00+07:00`);

/**
 * The time left, in four columns between fine brass lines. The days take the width they
 * need, so three or four digits fit. It ticks only while on screen with the tab visible
 * (and is right again the moment it comes back), and says nothing to screen readers as
 * it changes. From the event's hour on it gives thanks instead; the date above it stays.
 */
export function Countdown({ date, time }: { date: string; time: string }) {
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
      <div ref={setEl} className="text-center">
        <p lang="km" className="font-moul text-[19px] leading-[1.95] text-balance">ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ</p>
        <p lang="en" className={cn(serif.className, "text-[32px] leading-tight text-balance")}>The day has come</p>
        <p lang="km" className="mt-1.5 text-[16.5px] leading-[1.9]">សូមអរគុណដែលបានអបអរជាមួយយើងខ្ញុំ</p>
        <p lang="en" className="mt-1.5 text-[16.5px]">Thank you for celebrating with us</p>
      </div>
    );
  }

  // Each unit is what is left over from the unit above it (days take the whole).
  const values = UNITS.map((u, i) => Math.floor((i === 0 ? left ?? 0 : (left ?? 0) % UNITS[i - 1].ms) / u.ms));
  const name = (i: number) => UNITS[i].en[values[i] === 1 ? 0 : 1];

  return (
    <div ref={setEl} role="timer" aria-live="off" className="text-center">
      <p className="text-[#6B4A22]">
        <span lang="km" className="block text-[16px] leading-[1.8]">ពេលវេលានៅសល់</span>
        <span lang="en" className={cn(serif.className, "block text-[21px] leading-[1.4] italic")}>Until we meet</span>
      </p>
      {/* One plain line for screen readers; the changing numbers below are for the eye only. */}
      {left !== null && (
        <>
          <span lang="km" className="sr-only">{toKhmerNumerals(`${values[0]} ថ្ងៃ ${values[1]} ម៉ោង ${values[2]} នាទី`)}</span>
          <span lang="en" className="sr-only">{`${values[0]} ${name(0)}, ${values[1]} ${name(1)}, ${values[2]} ${name(2)}`}</span>
        </>
      )}
      <div aria-hidden className={cn("cl-units mt-3 grid grid-cols-[minmax(min-content,1.3fr)_1fr_1fr_1fr] transition-opacity", left === null && "opacity-0")}>
        {UNITS.map((u, i) => {
          const s = i === 0 ? String(values[0]) : String(values[i]).padStart(2, "0");
          return (
            <span key={u.km} className="px-1.5 py-1">
              <span lang="km" className="block text-[clamp(29px,8.8cqw,38px)] leading-[1.45] font-medium tabular-nums">{toKhmerNumerals(s)}</span>
              <span lang="en" className={cn(serif.className, "block text-[clamp(35px,10.6cqw,46px)] leading-[1.15] font-light lining-nums tabular-nums")}>{s}</span>
              <span lang="km" className="block text-[14.5px] leading-[1.8]">{u.km}</span>
              <span lang="en" className="block text-[14.5px] leading-[1.6]">{name(i)}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
