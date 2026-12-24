"use client";

import { Fragment, useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import { serif } from "./fonts";
import { RingsIcon } from "./icons";
import { Settle } from "./Settle";
import { Both } from "./text";

const UNITS = [
  { km: "ថ្ងៃ", en: ["day", "days"], ms: 86_400_000 },
  { km: "ម៉ោង", en: ["hour", "hours"], ms: 3_600_000 },
  { km: "នាទី", en: ["minute", "minutes"], ms: 60_000 },
  { km: "វិនាទី", en: ["second", "seconds"], ms: 1000 },
] as const;

/** The event's start in Cambodia (UTC+7, no summer time), as epoch ms. */
const startOf = (date: string, time: string) => Date.parse(`${date}T${time || "00:00"}:00+07:00`);

/**
 * The time left, on one fine strand with a pearl between each two numbers. It is worked out in
 * the browser only, so the server's page never disagrees with it, and until then its place is
 * kept. It ticks only while on screen with the tab in front, and is right again the moment it
 * comes back. Screen readers get one plain line and no running commentary. From the event's
 * own hour on, two rings and a few words stand here in the same space, and after that day a
 * line of thanks; the date above stays.
 */
export function Countdown({ date, time }: { date: string; time: string }) {
  const [now, setNow] = useState<number | null>(null);
  const [el, setEl] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!el) return;
    let timer = 0, visible = false;
    const over = new AbortController(), tick = () => setNow(Date.now());
    const sync = () => {
      window.clearInterval(timer);
      if (!visible || document.hidden) return;
      tick();
      timer = window.setInterval(tick, 1000);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { rootMargin: "120px" });
    io.observe(el);
    document.addEventListener("visibilitychange", sync, { signal: over.signal });
    tick();
    return () => { io.disconnect(); window.clearInterval(timer); over.abort(); };
  }, [el]);

  const left = now === null ? null : startOf(date, time) - now;
  // The first day and night are still the day itself; after them only the thanks stay.
  const today = left !== null && left > -UNITS[0].ms;
  // Each unit is what the one before it leaves over; the days take the whole.
  const values = UNITS.map((u, i) => Math.floor((i === 0 ? left ?? 0 : (left ?? 0) % UNITS[i - 1].ms) / u.ms));
  const name = (i: number) => UNITS[i].en[values[i] === 1 ? 0 : 1];

  return (
    <div ref={setEl}>
      <Settle className="mx-auto max-w-[410px] text-center">
        <div className="min-h-[156px]">
          {left !== null && left <= 0 ? (
            <div className="ps-rise">
              <RingsIcon size={32} className="mx-auto mb-2.5 text-[#8f5766]" />
              <p lang="km" className="font-moul text-[19px] leading-[1.95] text-balance">{today ? "ថ្ងៃដែលយើងរង់ចាំបានមកដល់ហើយ" : "សូមអរគុណដែលបានអបអរជាមួយយើងខ្ញុំ"}</p>
              <p lang="en" className={cn(serif.className, "text-[32px] leading-tight text-balance")}>{today ? "The day has come" : "Thank you for celebrating with us"}</p>
              {today && <p className="mt-2 text-[16.5px]"><Both km="យើងខ្ញុំរីករាយណាស់ ដែលបានអបអរជាមួយលោកអ្នក" en="We are so glad to celebrate it with you" /></p>}
            </div>
          ) : (
            <div role="timer" aria-live="off" className="ps-rise">
              <p className="text-[16px] font-medium"><Both km="ពេលវេលានៅសល់" en="Until we meet" /></p>
              {left !== null && (
                <>
                  <span lang="km" className="sr-only">{toKhmerNumerals(`${values[0]} ថ្ងៃ ${values[1]} ម៉ោង ${values[2]} នាទី`)}</span>
                  <span lang="en" className="sr-only">{`${values[0]} ${name(0)}, ${values[1]} ${name(1)}, ${values[2]} ${name(2)}`}</span>
                </>
              )}
              <div aria-hidden className={cn("ps-count", left === null && "opacity-0")}>
                {UNITS.map((u, i) => {
                  const v = i === 0 ? String(values[0]) : String(values[i]).padStart(2, "0");
                  return (
                    <Fragment key={u.km}>
                      {i > 0 && <i data-between={i} className="ps-bead" />}
                      <span className="min-w-0">
                        <span key={`km${v}`} lang="km" className="ps-tick block text-[clamp(27px,8.4cqw,36px)] leading-[1.5] font-medium tabular-nums">{toKhmerNumerals(v)}</span>
                        <span key={`en${v}`} lang="en" className={cn(serif.className, "ps-tick block text-[clamp(34px,10.4cqw,46px)] leading-[1.15] tabular-nums")}>{v}</span>
                        <span lang="km" className="block text-[14.5px] leading-[1.8]">{u.km}</span>
                        <span lang="en" className="block text-[14.5px] leading-[1.7]">{name(i)}</span>
                      </span>
                    </Fragment>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </Settle>
    </div>
  );
}
