import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { starPath } from "./art";
import { serif } from "./fonts";
import { StarReveal } from "./Reveal";

/** Where each star stands across the 48 units of the path's column: never in a straight line, always inside it. */
const SWAY = [16, 34, 20, 38, 12, 30];
const at = (i: number) => SWAY[i % SWAY.length];

/**
 * The day's ceremonies as a path of stars, in the host's own order. Each entry draws
 * the piece of line from its star to the next one, from the side the guest comes from;
 * the words stand in one still column beside it.
 */
export function Schedule({ schedule }: { schedule: ScheduleItem[] }) {
  return (
    <ol>
      {schedule.map((item, i) => (
        <StarReveal as="li" key={item.id ?? i} className="relative grid grid-cols-[48px_1fr] gap-x-4">
          <span aria-hidden className="relative">
            {i < schedule.length - 1 && (
              // From this star to the next: the box is one entry high, so the line is stretched to it.
              <svg viewBox="0 0 48 100" preserveAspectRatio="none" fill="none" className="cl-draw absolute top-[19px] left-0 h-full w-12 overflow-visible">
                <path d={`M${at(i)} 0L${at(i + 1)} 100`} stroke="#D6B77C" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
            <svg viewBox="-16 -16 32 32" className="cl-kindle absolute top-[3px] size-8" style={{ left: at(i) - 16 } as CSSProperties}>
              <circle r="9" fill="#202C54" /><path d={starPath(14)} fill="#F0DDB4" /><circle r="2.6" fill="#FFFDF8" />
            </svg>
          </span>
          <div className={cn("min-w-0", i < schedule.length - 1 && "pb-9")}>
            {item.time && (
              <p className="text-[#EBD5A6]">
                <span lang="km" className="block text-[17px] leading-[1.8] font-semibold">{formatTime(item.time, "km")}</span>
                <span lang="en" className={cn(serif.className, "block text-[21px] leading-[1.6] lining-nums")}>{formatTime(item.time, "en")}</span>
              </p>
            )}
            <p lang="km" className="text-[19px] leading-[1.8] font-semibold wrap-anywhere">{item.titleKm || item.titleEn}</p>
            <p lang="en" className={cn(serif.className, "text-[23.5px] leading-[1.3] wrap-anywhere")}>{item.titleEn || item.titleKm}</p>
          </div>
        </StarReveal>
      ))}
    </ol>
  );
}
