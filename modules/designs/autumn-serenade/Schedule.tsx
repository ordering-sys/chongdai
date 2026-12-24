import { createElement, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { serif } from "./fonts";
import { momentIcon } from "./icons";
import { AutumnReveal } from "./Reveal";

/**
 * The day's programme, set like a concert's: the hour, a fine rule, and a brass
 * roundel at its end that catches the light as the entry comes into view. A moment the
 * icons know is drawn on the roundel; any other has a plain one.
 */
export function Schedule({ schedule }: { schedule: ScheduleItem[] }) {
  return (
    <ol className="as-programme">
      {schedule.map((item, i) => {
        const icon = momentIcon(item.titleEn, item.titleKm);
        return (
          <AutumnReveal as="li" key={item.id ?? i} className={cn(i > 0 && "mt-6")}>
            <div className="flex items-center gap-3">
              <p className="as-lift shrink-0 text-[#702F31]">
                <span lang="km" className="block text-[17.5px] leading-[1.75] font-semibold">{formatTime(item.time, "km")}</span>
                <span lang="en" className={cn(serif.className, "block text-[25px] leading-[1.25] lining-nums")}>{formatTime(item.time, "en")}</span>
              </p>
              <span aria-hidden className="as-rule as-rule-in h-px min-w-3 flex-1" />
              <span aria-hidden className={cn("as-stud as-glint", !icon && "as-stud-plain")} style={{ "--i": 2 } as CSSProperties}>{icon && createElement(icon, { size: 23, className: "relative z-1" })}</span>
            </div>
            <div className="as-lift" style={{ "--i": 1 } as CSSProperties}>
              <p lang="km" className="mt-0.5 text-[19px] leading-[1.8] font-semibold wrap-anywhere">{item.titleKm || item.titleEn}</p>
              <p lang="en" className={cn(serif.className, "text-[25.5px] leading-[1.24] wrap-anywhere")}>{item.titleEn || item.titleKm}</p>
            </div>
          </AutumnReveal>
        );
      })}
    </ol>
  );
}
