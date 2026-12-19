import { cn } from "@/lib/cn";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { GuestStagger, GuestStaggerItem } from "../reveal";

/** The day's programme as a vertical timeline. Renders nothing for an empty schedule. */
export function ScheduleList({ schedule }: { schedule: ScheduleItem[] }) {
  if (schedule.length === 0) return null;
  return (
    <GuestStagger as="ol" stagger={0.1} delay={0.2}>
      {schedule.map((ev, i) => (
        <GuestStaggerItem as="li" key={ev.id ?? i} className="flex gap-3.5">
          <div aria-hidden className="flex w-4 flex-col items-center">
            <span className="mt-1 flex size-4 items-center justify-center rounded-full border-2 border-gold-soft bg-white">
              <span className="size-1.5 rounded-full bg-gold" />
            </span>
            <span className={cn("w-px grow", i < schedule.length - 1 && "bg-line-strong")} />
          </div>
          <div className="min-w-0 pb-5">
            {ev.time && (
              <div className="inline-flex rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-bold text-maroon">
                <span lang="km">{formatTime(ev.time, "km")}</span><span className="lang-sep">&nbsp;·&nbsp;</span><span lang="en">{formatTime(ev.time, "en")}</span>
              </div>
            )}
            <div lang="km" className="mt-1 text-[15px] font-semibold">{ev.titleKm}</div>
            <div lang="en" className="text-[13px] text-muted">{ev.titleEn}</div>
          </div>
        </GuestStaggerItem>
      ))}
    </GuestStagger>
  );
}
