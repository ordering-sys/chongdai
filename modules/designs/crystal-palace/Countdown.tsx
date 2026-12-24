"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { serif } from "./fonts";

const UNITS = [
  { key: "d", km: "ថ្ងៃ", en: ["day", "days"], ms: 86_400_000 },
  { key: "h", km: "ម៉ោង", en: ["hour", "hours"], ms: 3_600_000 },
  { key: "m", km: "នាទី", en: ["minute", "minutes"], ms: 60_000 },
  { key: "s", km: "វិនាទី", en: ["second", "seconds"], ms: 1000 },
] as const;

/** The event's start in Cambodia (UTC+7), as epoch ms. */
const startOf = (date: string, time: string) => Date.parse(`${date}T${time || "00:00"}:00+07:00`);

/**
 * The time left, in one row of aligned numerals with a silver line between them. The
 * days take the width they need, so three or four digits fit. It ticks only while on
 * screen with the tab visible, and says nothing to screen readers as it changes. From
 * the event's hour on, it gives thanks instead; the date above it stays.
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
      <div ref={setEl}>
        <p lang="km" className="font-moul text-[19px] leading-[1.95] text-balance">ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ</p>
        <p lang="en" className={cn(serif.className, "text-[30px] leading-tight text-balance")}>The day has come</p>
        <p lang="km" className="mt-1.5 text-[16px] leading-[1.9] text-[#334B64]">សូមអរគុណដែលបានអបអរជាមួយយើងខ្ញុំ</p>
        <p lang="en" className="mt-1.5 text-[16px] text-[#334B64]">Thank you for celebrating with us</p>
      </div>
    );
  }

  // Each unit is what is left over from the unit above it (days take the whole).
  const values = UNITS.map((u, i) => Math.floor((i === 0 ? left ?? 0 : (left ?? 0) % UNITS[i - 1].ms) / u.ms));
  const name = (i: number) => UNITS[i].en[values[i] === 1 ? 0 : 1];

  return (
    <div ref={setEl} role="timer" aria-live="off">
      {/* One plain line for screen readers; the changing numbers below are for the eye only. */}
      {left !== null && (
        <>
          <span lang="km" className="sr-only">{toKhmerNumerals(`${values[0]} ថ្ងៃ ${values[1]} ម៉ោង ${values[2]} នាទី`)}</span>
          <span lang="en" className="sr-only">{`${values[0]} ${name(0)}, ${values[1]} ${name(1)}, ${values[2]} ${name(2)}`}</span>
        </>
      )}
      <div aria-hidden className={cn("grid grid-cols-[auto_1fr_1fr_1fr] items-end divide-x divide-[#8FA1B3]/60 transition-opacity", left === null && "opacity-0")}>
        {UNITS.map((u, i) => {
          const s = i === 0 ? String(values[0]) : String(values[i]).padStart(2, "0");
          return (
            <span key={u.key} className={cn("text-center", i === 0 && "min-w-[24cqw] pr-3 text-left")}>
              <span lang="km" className={cn("block leading-[1.45] font-medium tabular-nums", i === 0 ? "text-[clamp(42px,13.5cqw,56px)]" : "text-[clamp(25px,7.8cqw,32px)]")}>{toKhmerNumerals(s)}</span>
              <span lang="en" className={cn(serif.className, "block leading-[1.15] lining-nums tabular-nums", i === 0 ? "text-[clamp(48px,15.5cqw,64px)]" : "text-[clamp(29px,9cqw,37px)]")}>{s}</span>
              <span lang="km" className="block text-[14px] leading-[1.8] text-[#334B64]">{u.km}</span>
              <span lang="en" className="block text-[14px] leading-[1.6] text-[#334B64]">{name(i)}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
