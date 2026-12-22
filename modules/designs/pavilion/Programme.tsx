"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { useSlowMotion } from "./motion";
import { scrollsWithWindow } from "./Reel";

const PARTS = [
  { km: "ពេលព្រឹក", en: "Morning" },
  { km: "ពេលរសៀល", en: "Afternoon" },
  { km: "ពេលល្ងាច", en: "Evening" },
] as const;

/** Before 12:00 is morning, before 17:00 afternoon, then evening. An item with no time stays with the one before it. */
function partOf(schedule: ScheduleItem[]): number[] {
  let at = 0;
  return schedule.map((item) => {
    const hour = Number.parseInt(item.time, 10);
    if (!Number.isNaN(hour)) at = hour < 12 ? 0 : hour < 17 ? 1 : 2;
    return at;
  });
}

/**
 * The day's programme as one list along a gold line. It plays with the scroll:
 * the line draws down as the guest reads, and each event's card slides in from
 * the side and comes sharp as it rises up the screen, then goes back the same
 * way when the guest scrolls up. Across the day, a small label marks morning,
 * afternoon and evening. In a preview (a frame that scrolls itself) and for
 * "reduce motion" it is the same list, still.
 */
export function PvProgramme({ schedule }: { schedule: ScheduleItem[] }) {
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const [live, setLive] = useState(false);
  useEffect(() => {
    // Deferred a tick, so the first paint matches the server's (the still list).
    const t = setTimeout(() => setLive(!reduce && scrollsWithWindow(list.current)));
    return () => clearTimeout(t);
  }, [reduce]);

  const parts = partOf(schedule);
  const labelled = new Set(parts).size > 1;
  const draw = useSlowMotion(useScroll({ target: list, offset: ["start 80%", "end 60%"] }).scrollYProgress);

  return (
    <ol ref={list} className="relative mt-5 text-left">
      {/* The gold line under the dots, drawn down with the scroll. */}
      <span aria-hidden className="absolute top-2 bottom-6 left-[0.75rem] w-px bg-pv-gold/25" />
      <motion.span
        aria-hidden
        className="absolute top-2 bottom-6 left-[0.75rem] w-px origin-top bg-linear-to-b from-pv-gold-deep via-pv-gold to-pv-gold/40"
        style={live ? { scaleY: draw } : undefined}
      />
      {schedule.map((ev, i) => (
        <Fragment key={ev.id ?? `${ev.time}-${i}`}>
          {labelled && parts[i] !== parts[i - 1] && <PartLabel part={parts[i]} first={i === 0} live={live} />}
          <Row ev={ev} index={i} live={live} />
        </Fragment>
      ))}
    </ol>
  );
}

/** Scroll progress of one element across the lower part of the screen, slowed like the rest of the page. */
function useRise(ref: React.RefObject<HTMLElement | null>): MotionValue<number> {
  return useSlowMotion(useScroll({ target: ref, offset: ["start 96%", "start 62%"] }).scrollYProgress);
}

function PartLabel({ part, first, live }: { part: number; first: boolean; live: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const p = useRise(ref);
  const opacity = useTransform(p, [0, 1], [0, 1]);
  const spread = useTransform(p, [0, 1], [0.2, 1]);
  return (
    <li ref={ref} aria-hidden className={cn("relative z-[1] flex items-center gap-2.5 pb-4", !first && "pt-3")}>
      <motion.span className="h-px grow origin-right bg-pv-gold/60" style={live ? { scaleX: spread, opacity } : undefined} />
      <motion.span
        className="rounded-full border border-pv-gold/60 bg-pv-paper px-3 py-0.5 text-pv-gold-deep"
        style={live ? { opacity } : undefined}
      >
        <span lang="km" className="text-[12px] leading-[1.7] font-semibold">{PARTS[part].km}</span>
        <span lang="en" className="font-serif text-[13px] italic">{PARTS[part].en}</span>
      </motion.span>
      <motion.span className="h-px grow origin-left bg-pv-gold/60" style={live ? { scaleX: spread, opacity } : undefined} />
    </li>
  );
}

function Row({ ev, index, live }: { ev: ScheduleItem; index: number; live: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const p = useRise(ref);
  const from = index % 2 ? 1 : -1;
  const opacity = useTransform(p, [0, 0.7], [0, 1]);
  const cardX = useTransform(p, [0, 1], [56, 0]);
  const cardRotate = useTransform(p, [0, 1], [from * 3, 0]);
  const filter = useTransform(p, [0, 0.8], ["blur(6px)", "blur(0px)"]);
  const timeX = useTransform(p, [0, 1], [-16, 0]);
  const dot = useTransform(p, [0.2, 0.75], [0, 1]);
  const glow = useTransform(p, [0.55, 1], [0, 1]);

  return (
    <li ref={ref} className="relative grid grid-cols-[1.5rem_1fr] items-start gap-x-3 pb-3.5">
      <div aria-hidden className="relative flex justify-center pt-5">
        <motion.span className="absolute top-[1.05rem] size-6 rounded-full bg-pv-gold/30 blur-[3px]" style={live ? { opacity: glow, scale: glow } : { opacity: 0 }} />
        <motion.span
          className="relative size-3.5 rounded-full border-[3px] border-pv-paper bg-pv-gold-deep shadow-[0_0_0_1px_var(--color-pv-gold)]"
          style={live ? { scale: dot } : undefined}
        />
      </div>
      {/* The time sits on the card as a small gold label, so a long Khmer time always has room. */}
      <motion.div
        className="min-w-0 rounded-2xl border border-pv-gold/50 bg-pv-paper/85 px-4 py-2.5 shadow-[0_8px_20px_-12px_rgba(126,44,65,0.35)]"
        style={live ? { x: cardX, rotate: cardRotate, opacity, filter, transformOrigin: "left center" } : undefined}
      >
        {ev.time && (
          <motion.div className="mb-0.5 flex items-center gap-2 text-pv-gold-deep" style={live ? { x: timeX } : undefined}>
            <span lang="km" className="text-[13px] leading-[1.7] font-bold">{formatTime(ev.time, "km")}</span>
            <span lang="en" className="font-serif text-[14px] font-semibold tracking-wide">{formatTime(ev.time, "en")}</span>
            <span aria-hidden className="h-px grow bg-linear-to-r from-pv-gold/60 to-transparent" />
          </motion.div>
        )}
        <div lang="km" className="text-[15px] leading-[1.7] font-semibold text-pv-rose">{ev.titleKm}</div>
        <div lang="en" className="font-serif text-[16px] leading-snug font-semibold text-pv-rose">{ev.titleEn}</div>
      </motion.div>
    </li>
  );
}
