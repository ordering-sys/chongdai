import { formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar } from "@/modules/guest/components/islands";
import { cn } from "@/lib/cn";
import { serif } from "./fonts";
import { CalendarIcon, ClockIcon } from "./icons";
import { Lit } from "./Reveal";
import { Seam } from "./text";

/**
 * The day, set across the original seam: the numeral large on the left slab, the month,
 * the year and the hour on the right one. On a very narrow screen they stand one above
 * the other and the seam goes.
 */
export function DateWall({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const [month, year] = km.monthYear.split(" ");
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  return (
    <>
      <Lit className="relative">
        <Seam className="inset-y-0 left-1/2 -translate-x-1/2 @max-[300px]:hidden" />
        <div className="ss-cut grid grid-cols-2 items-center gap-x-[clamp(28px,9cqw,44px)] @max-[300px]:grid-cols-1 @max-[300px]:text-center">
          <p className="ss-settle text-right @max-[300px]:text-center">
            <span lang="km" className="block text-[17px] leading-[1.8] font-semibold">{km.weekday}</span>
            <span lang="en" className="block text-[16px] font-medium">{en({ weekday: "long" })}</span>
            <span lang="km" className="block text-[clamp(88px,29cqw,132px)] leading-[1.36] font-medium">{km.day}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(104px,34cqw,156px)] leading-[1.02]")}>{en({ day: "numeric" })}</span>
          </p>
          <div className="ss-settle" style={{ "--i": 1 } as React.CSSProperties}>
            <p>
              <span lang="km" className="block font-moul text-[clamp(20px,6.4cqw,27px)] leading-[1.95]">{month}</span>
              <span lang="km" className="block text-[clamp(19px,5.8cqw,25px)] leading-[1.8] font-medium">{year}</span>
              <span lang="en" className={cn(serif.className, "block text-[clamp(25px,7.6cqw,34px)] leading-[1.3]")}>{en({ month: "long" })}</span>
              <span lang="en" className={cn(serif.className, "block text-[clamp(25px,7.6cqw,34px)] leading-[1.3]")}>{en({ year: "numeric" })}</span>
            </p>
            {inv.startTime && (
              <p className="mt-2 flex items-start gap-2 text-[16px] font-medium @max-[300px]:justify-center">
                <ClockIcon size={21} className="mt-1 flex-none" />
                <span lang="km" className="leading-[1.85]">{formatTime(inv.startTime, "km")}</span>
                <span lang="en" className="leading-[1.8]">{formatTime(inv.startTime, "en")}</span>
              </p>
            )}
          </div>
        </div>
      </Lit>
      <AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={22} />} className="ss-btn ss-btn-line mx-auto mt-9 w-fit" />
    </>
  );
}
