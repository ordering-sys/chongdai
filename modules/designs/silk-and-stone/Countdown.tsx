"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { serif } from "./fonts";
import { RingsIcon } from "./icons";
import { Lit } from "./Reveal";
import { Both, Rule } from "./text";

const UNITS = [
  { km: "ថ្ងៃ", en: ["day", "days"], ms: 86_400_000 },
  { km: "ម៉ោង", en: ["hour", "hours"], ms: 3_600_000 },
  { km: "នាទី", en: ["minute", "minutes"], ms: 60_000 },
  { km: "វិនាទី", en: ["second", "seconds"], ms: 1000 },
] as const;

/** The event's start in Cambodia (UTC+7, no summer time), as epoch ms. */
const startOf = (date: string, time: string) => Date.parse(`${date}T${time || "00:00"}:00+07:00`);

/**
 * The time left, under a fine rule of bronze. It is worked out in the browser only, so the
 * server's page never disagrees with it, and until then its place is kept. It ticks only
 * while on screen with the tab in front, and is right again the moment it comes back.
 * Screen readers get one plain line and no running commentary. From the event's own hour
 * on, two rings and a line of thanks stand here instead, in the same space; the date above
 * stays.
 */
export function Countdown({ date, time }: { date: string; time: string }) {
  const [now, setNow] = useState<number | null>(null);
  const [el, setEl] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!el) return;
    let timer = 0, visible = false;
    const tick = () => setNow(Date.now());
    const sync = () => {
      window.clearInterval(timer);
      if (!visible || document.hidden) return;
      tick();
      timer = window.setInterval(tick, 1000);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { rootMargin: "120px" });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    tick();
    return () => { io.disconnect(); window.clearInterval(timer); document.removeEventListener("visibilitychange", sync); };
  }, [el]);

  const left = now === null ? null : startOf(date, time) - now;
  const past = left !== null && left <= 0;
  // Each unit is what the one before it leaves over; the days take the whole.
  const values = UNITS.map((u, i) => Math.floor((i === 0 ? left ?? 0 : (left ?? 0) % UNITS[i - 1].ms) / u.ms));
  const name = (i: number) => UNITS[i].en[values[i] === 1 ? 0 : 1];

  return (
    <div ref={setEl}>
      <Lit className="ss-cut mx-auto max-w-[400px] text-center">
        <Rule className="mb-7" />
        <div className="min-h-[154px]">
          {past ? (
            <div className="ss-settle">
              <RingsIcon size={30} className="mx-auto mb-2.5 text-[#8C694A]" />
              <p lang="km" className="font-moul text-[19px] leading-[1.95] text-balance">ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ</p>
              <p lang="en" className={cn(serif.className, "text-[31px] leading-tight text-balance")}>The day has come</p>
              <p className="mt-2 text-[16.5px]"><Both km="សូមអរគុណដែលបានអបអរជាមួយយើងខ្ញុំ" en="Thank you for celebrating with us" /></p>
            </div>
          ) : (
            <div role="timer" aria-live="off" className="ss-settle">
              <p className="text-[16px] font-medium"><Both km="ពេលវេលានៅសល់" en="Until we meet" /></p>
              {left !== null && (
                <>
                  <span lang="km" className="sr-only">{toKhmerNumerals(`${values[0]} ថ្ងៃ ${values[1]} ម៉ោង ${values[2]} នាទី`)}</span>
                  <span lang="en" className="sr-only">{`${values[0]} ${name(0)}, ${values[1]} ${name(1)}, ${values[2]} ${name(2)}`}</span>
                </>
              )}
              <div aria-hidden className={cn("ss-units mt-3 grid grid-cols-[minmax(min-content,1.25fr)_1fr_1fr_1fr] transition-opacity @max-[300px]:grid-cols-2 @max-[300px]:gap-y-4", left === null && "opacity-0")}>
                {UNITS.map((u, i) => {
                  const v = i === 0 ? String(values[0]) : String(values[i]).padStart(2, "0");
                  return (
                    <span key={u.km} className="px-1.5">
                      <span lang="km" className="block text-[clamp(28px,8.6cqw,37px)] leading-[1.5] font-medium tabular-nums">{toKhmerNumerals(v)}</span>
                      <span lang="en" className={cn(serif.className, "block text-[clamp(32px,9.8cqw,42px)] leading-[1.25] tabular-nums")}>{v}</span>
                      <span lang="km" className="block text-[14.5px] leading-[1.8]">{u.km}</span>
                      <span lang="en" className="block text-[14.5px] leading-[1.7]">{name(i)}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </Lit>
    </div>
  );
}
