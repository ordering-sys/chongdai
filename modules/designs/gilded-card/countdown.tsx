"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { toKhmerNumerals } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { GOLD_INK } from "./night";
import { useScene } from "./scene";
import "./scene.css";

/**
 * Seconds left until the event (its date and start time in Cambodia, UTC+7), ticking
 * every second. `null` until the page has loaded (the server cannot know the guest's
 * "now"), then 0 once the time has come.
 */
function useSecondsLeft(date: string, time?: string) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const t = setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(t); };
  }, []);
  if (!date || now === null) return null;
  const target = Date.parse(`${date}T${time || "00:00"}:00+07:00`);
  return Math.max(0, Math.floor((target - now) / 1000));
}

/** A number turning over: the old one leaves downwards, the new one comes in from above. The box never changes size. */
function Roll({ text, still }: { text: string; still: boolean | null }) {
  if (still) return <span className="block">{text}</span>;
  return (
    <span className="relative block overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={text} className="block" initial={{ y: "-70%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} exit={{ y: "70%", opacity: 0 }} transition={{ duration: 0.32, ease: [0.3, 0, 0.2, 1] }}>
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** The countdown: four small ivory plates that lift off the paper as they come up (./scene.css) and keep real time. Gone once the time has come. */
export function GcCountdown({ invitation: inv, className }: { invitation: Invitation; className?: string }) {
  const still = useReducedMotion();
  const ref = useScene({ from: [0, 0.94], to: [0, 0.68] });
  const s = useSecondsLeft(inv.eventDate, inv.startTime || inv.schedule[0]?.time);
  if (!inv.eventDate || s === 0) return null;
  const parts = [
    { km: "ថ្ងៃ", en: "Days", v: s === null ? null : Math.floor(s / 86400) },
    { km: "ម៉ោង", en: "Hours", v: s === null ? null : Math.floor(s / 3600) % 24 },
    { km: "នាទី", en: "Minutes", v: s === null ? null : Math.floor(s / 60) % 60 },
    { km: "វិនាទី", en: "Seconds", v: s === null ? null : s % 60 },
  ];
  return (
    <div ref={ref} className={cn(className)}>
      <p className="text-center" style={{ color: GOLD_INK }}>
        <span lang="km" className="text-[13px] leading-[1.8] font-semibold">រាប់ថយក្រោយ</span>
        <span lang="en" className="font-serif text-[16px] italic">Counting down</span>
      </p>
      <div role="timer" aria-label="រាប់ថយក្រោយ · Countdown" className="mt-3 flex items-start justify-center gap-[clamp(5px,2.4vw,12px)]">
        {parts.map((p, i) => {
          const two = p.v === null ? "––" : String(p.v).padStart(2, "0");
          return (
            <div key={p.en} className="gc-plate flex w-[min(62px,21%)] flex-col items-center" style={{ "--i": i } as React.CSSProperties}>
              <div className="gc-plate-face flex h-[58px] w-full items-center justify-center overflow-hidden text-[#1F2A44] tabular-nums">
                <span lang="km" className="font-serif text-[25px] leading-[1.6] font-medium"><Roll text={p.v === null ? two : toKhmerNumerals(two)} still={still} /></span>
                <span lang="en" className="font-serif text-[26px] leading-[1.3] font-medium"><Roll text={two} still={still} /></span>
              </div>
              <span lang="km" className="mt-1.5 text-[12px] leading-[1.7] text-[#1F2A44]/80">{p.km}</span>
              <span lang="en" className="mt-1.5 text-[11.5px] text-[#1F2A44]/80">{p.en}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
