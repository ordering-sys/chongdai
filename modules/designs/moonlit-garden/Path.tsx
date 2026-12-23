"use client";

import { createElement, useContext, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { serif } from "./fonts";
import { momentIcon } from "./icons";

/** A small silver lantern on the path. Its light is on once it has been reached (theme.css). */
function Lantern({ lit }: { lit: boolean }) {
  return (
    <svg width="34" height="50" viewBox="0 0 34 50" fill="none" aria-hidden data-lit={lit || undefined} className="relative block overflow-visible">
      <g className="mg-lantern-light">
        <circle cx="17" cy="27" r="17" fill="url(#mg-lantern-halo)" />
      </g>
      <path d="M8.5 18h17l1.8 20H6.7z" fill="#201c37" />
      <path className="mg-lantern-light" d="M9.5 19h15l1.6 18H7.9z" fill="url(#mg-lantern-glass)" />
      <g stroke="#DDE5EE" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round">
        <path d="M17 1.5v4.2M12 11.5c0-3.6 2-5.8 5-5.8s5 2.2 5 5.8" />
        <path d="M7.5 17.5c1-3.6 3.5-6 9.5-6s8.5 2.4 9.5 6zM8.5 18h17l1.8 20H6.7zM5.5 38.3h23v3.2h-23zM17 18v20" />
      </g>
    </svg>
  );
}

function Stop({ item, last }: { item: ScheduleItem; last: boolean }) {
  const opened = useContext(DoorsOpenContext);
  const ref = useRef<HTMLLIElement>(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !opened) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLit(true); io.disconnect(); } }, { rootMargin: "0px 0px -28% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [opened]);
  return (
    <li ref={ref} className="relative grid grid-cols-[34px_1fr] gap-x-5 pb-9 last:pb-0">
      {!last && <span aria-hidden className="absolute top-[48px] -bottom-1 left-[16.5px] w-px bg-[#DDE5EE]/50" />}
      <Lantern lit={lit} />
      <div className="min-w-0 pt-2.5">
        <p className="flex items-center justify-between gap-3 text-[#D6C9EC]">
          <span lang="km" className="text-[16px] leading-[1.7] font-medium">{formatTime(item.time, "km")}</span>
          <span lang="en" className={cn(serif.className, "text-[21px] leading-[1.35] lining-nums")}>{formatTime(item.time, "en")}</span>
          {createElement(momentIcon(item.titleEn, item.titleKm), { size: 26, className: "shrink-0" })}
        </p>
        <p lang="km" className="mt-0.5 text-[18.5px] leading-[1.75] font-semibold wrap-anywhere">{item.titleKm || item.titleEn}</p>
        <p lang="en" className={cn(serif.className, "mt-0.5 text-[24px] leading-[1.3] wrap-anywhere")}>{item.titleEn || item.titleKm}</p>
      </div>
    </li>
  );
}

/**
 * The day's programme along a thin silver line. Each lantern lights as its moment is
 * reached; the words are there from the start, so nothing depends on the light.
 */
export function LanternPath({ schedule }: { schedule: ScheduleItem[] }) {
  return (
    <>
      <svg width="0" height="0" aria-hidden className="absolute">
        <defs>
          <radialGradient id="mg-lantern-halo"><stop stopColor="#F4CA76" stopOpacity=".55" /><stop offset=".45" stopColor="#F4CA76" stopOpacity=".16" /><stop offset="1" stopColor="#F4CA76" stopOpacity="0" /></radialGradient>
          <radialGradient id="mg-lantern-glass" cx=".5" cy=".62" r=".62"><stop stopColor="#FFF4D8" /><stop offset=".42" stopColor="#F4CA76" /><stop offset="1" stopColor="#B98A3C" stopOpacity=".5" /></radialGradient>
        </defs>
      </svg>
      <ol className="mx-auto max-w-[360px]">
        {schedule.map((item, i) => <Stop key={item.id ?? i} item={item} last={i === schedule.length - 1} />)}
      </ol>
    </>
  );
}
