"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";

const UNITS = [
  { km: "ថ្ងៃ", en: ["day", "days"], ms: 86_400_000 },
  { km: "ម៉ោង", en: ["hour", "hours"], ms: 3_600_000 },
  { km: "នាទី", en: ["minute", "minutes"], ms: 60_000 },
  { km: "វិនាទី", en: ["second", "seconds"], ms: 1000 },
] as const;

/** The event's start in Cambodia (UTC+7, no summer time), as epoch ms. */
const startOf = (date: string, time: string) => Date.parse(`${date}T${time || "00:00"}:00+07:00`);

/**
 * The time left, in four of the doors' bronze lotuses; each turns by one petal when its figure
 * changes. Worked out in the browser only, so the server's page never disagrees with it; until
 * then its place is kept. It ticks only while on screen with the tab in front. Screen readers get
 * one plain line. From the event's own hour on, a few words stand here instead.
 */
export function DuskCountdown({ date, time }: { date: string; time: string }) {
  const [now, setNow] = useState<number | null>(null);
  const [el, setEl] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!el) return;
    let timer = 0, visible = false;
    const over = new AbortController(), tick = () => setNow(Date.now());
    const sync = () => {
      clearInterval(timer);
      if (!visible || document.hidden) return;
      tick();
      timer = window.setInterval(tick, 1000);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { rootMargin: "120px" });
    io.observe(el);
    document.addEventListener("visibilitychange", sync, { signal: over.signal });
    return () => { io.disconnect(); clearInterval(timer); over.abort(); };
  }, [el]);

  const start = startOf(date, time);
  if (Number.isNaN(start)) return null;
  const left = now === null ? null : start - now;
  // Each unit is what the one before it leaves over; the days take the whole.
  const values = UNITS.map((u, i) => Math.floor((i === 0 ? left ?? 0 : (left ?? 0) % UNITS[i - 1].ms) / u.ms));
  const name = (i: number) => UNITS[i].en[values[i] === 1 ? 0 : 1];

  if (left !== null && left <= 0) {
    // The first day and night are still the day itself.
    const today = left > -UNITS[0].ms;
    return (
      <div ref={setEl} className="ad-count-over">
        <p lang="km" className="font-moul text-[17px] leading-[1.95]">{today ? "ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ" : "សូមអរគុណដែលបានអបអរជាមួយយើងខ្ញុំ"}</p>
        <p lang="en" className="font-serif text-[24px] leading-tight italic">{today ? "The day has come" : "Thank you for celebrating with us"}</p>
      </div>
    );
  }
  return (
    <div ref={setEl} role="timer" aria-live="off" className="mt-7">
      <p lang="km" className="text-[15px] leading-[1.8]">រាប់ថយក្រោយដល់ថ្ងៃមង្គល</p>
      <p lang="en" className="font-serif text-[18px] leading-snug italic">Counting down to our day</p>
      {left !== null && (
        <>
          <span lang="km" className="sr-only">{toKhmerNumerals(`${values[0]} ថ្ងៃ ${values[1]} ម៉ោង ${values[2]} នាទី`)}</span>
          <span lang="en" className="sr-only">{`${values[0]} ${name(0)}, ${values[1]} ${name(1)}, ${values[2]} ${name(2)}`}</span>
        </>
      )}
      <div aria-hidden className={cn("ad-count", left === null && "opacity-0")}>
        {UNITS.map((u, i) => {
          const v = String(values[i]).padStart(2, "0");
          return (
            <span key={u.km}>
              {/* The clasp has sixteen petals: one petal a step, always the same way round. */}
              <span className="ad-count-dial" data-long={v.length > 2 || undefined} style={{ "--turn": `${Math.floor((left ?? 0) / u.ms) * -22.5}deg` } as CSSProperties}>
                <b key={`km${v}`} lang="km">{toKhmerNumerals(v)}</b>
                <b key={`en${v}`} lang="en" className="font-serif lining-nums">{v}</b>
              </span>
              <span lang="km" className="block text-[14px] leading-[1.8]">{u.km}</span>
              <span lang="en" className="block text-[13.5px] leading-[1.7]">{name(i)}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
