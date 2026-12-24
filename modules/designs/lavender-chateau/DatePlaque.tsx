import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar } from "@/modules/guest/components/islands";
import { serif } from "./fonts";
import { CalendarIcon, ClockIcon } from "./icons";
import { Sunlit } from "./Reveal";

/**
 * The day on a porcelain plaque, like the number beside a country house's door, with the
 * weekday, the month, the year and the hour in plain type beside it. On a very narrow
 * screen they stand under the plaque.
 */
export function DatePlaque({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const [month, year] = km.monthYear.split(" ");
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  return (
    <div>
      <Sunlit className="mx-auto grid w-fit grid-cols-[auto_auto] items-center gap-x-[clamp(20px,6.4cqw,32px)] gap-y-5 @max-[310px]:grid-cols-1 @max-[310px]:justify-items-center @max-[310px]:text-center">
        <p className="lc-plaque lc-swing">
          <span lang="km" className="block text-[clamp(68px,21cqw,96px)] leading-[1.5] font-medium">{km.day}</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(76px,24cqw,108px)] leading-[1.3]")}>{en({ day: "numeric" })}</span>
        </p>
        <div className="lc-from-right min-w-0" style={{ "--i": 1 } as CSSProperties}>
          <p>
            <span lang="km" className="block text-[17px] leading-[1.8] font-semibold">{km.weekday}</span>
            <span lang="en" className="block text-[16px] leading-[1.6] font-medium">{en({ weekday: "long" })}</span>
            <span lang="km" className="block font-moul text-[clamp(21px,6.6cqw,28px)] leading-[1.95]">{month}</span>
            <span lang="km" className="block text-[clamp(18px,5.4cqw,23px)] leading-[1.8] font-medium">{year}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(25px,7.8cqw,34px)] leading-[1.25]")}>{en({ month: "long" })}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(22px,6.8cqw,30px)] leading-[1.3]")}>{en({ year: "numeric" })}</span>
          </p>
          {inv.startTime && (
            <p className="mt-1.5 flex items-start gap-2 text-[16px] font-medium @max-[310px]:justify-center">
              <ClockIcon size={21} className="mt-1 flex-none text-[#796499]" />
              <span lang="km" className="leading-[1.85]">{formatTime(inv.startTime, "km")}</span>
              <span lang="en" className="leading-[1.8]">{formatTime(inv.startTime, "en")}</span>
            </p>
          )}
        </div>
      </Sunlit>
      <AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={22} />} className="lc-btn lc-btn-line mx-auto mt-9 w-fit" />
    </div>
  );
}
