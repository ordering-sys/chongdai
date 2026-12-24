"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { createElement, useContext, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { DoorsOpenContext } from "@/modules/guest/components/reveal";
import { serif } from "./fonts";
import { momentIcon } from "./icons";
import { ART } from "./palette";

function Stop({ item, last }: { item: ScheduleItem; last: boolean }) {
  const opened = useContext(DoorsOpenContext);
  const ref = useRef<HTMLLIElement>(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !opened) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLit(true); io.disconnect(); } }, { rootMargin: "0px 0px -30% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [opened]);
  return (
    <li ref={ref} data-lit={lit || undefined} className={cn("relative grid grid-cols-[40px_1fr] gap-x-4", !last && "pb-9")}>
      <span aria-hidden className="cp-prism z-1 mx-auto mt-0.5 w-[26px]">
        <img src={ART.prism} alt="" loading="lazy" decoding="async" />
        <img src={ART.prismLit} alt="" loading="lazy" decoding="async" />
      </span>
      <div className="min-w-0">
        <p className="flex items-start justify-between gap-3 text-[#DCE8F2]">
          <span lang="km" className="text-[17px] leading-[1.75] font-medium">{formatTime(item.time, "km")}</span>
          <span lang="en" className={cn(serif.className, "text-[23px] leading-[1.3] lining-nums")}>{formatTime(item.time, "en")}</span>
          {createElement(momentIcon(item.titleEn, item.titleKm), { size: 27, className: "mt-0.5 shrink-0" })}
        </p>
        <p lang="km" className="text-[18.5px] leading-[1.8] font-semibold wrap-anywhere">{item.titleKm || item.titleEn}</p>
        <p lang="en" className={cn(serif.className, "mt-0.5 text-[24px] leading-[1.28] wrap-anywhere")}>{item.titleEn || item.titleKm}</p>
      </div>
    </li>
  );
}

/**
 * The day's programme down one silver line (./Layout hangs it from the chandelier), a prism hanging beside each hour. A prism
 * takes the light once, as its hour is reached; the words are there from the start.
 */
export function Schedule({ schedule }: { schedule: ScheduleItem[] }) {
  return (
    <ol className="relative">
      {schedule.map((item, i) => <Stop key={item.id ?? i} item={item} last={i === schedule.length - 1} />)}
    </ol>
  );
}
