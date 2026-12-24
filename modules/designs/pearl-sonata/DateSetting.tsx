/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar } from "@/modules/guest/components/islands";
import { serif } from "./fonts";
import { CalendarIcon, ClockIcon } from "./icons";
import { ART } from "./palette";
import { Settle } from "./Settle";

/**
 * The day in a small round setting of seed pearls, like a brooch, with the weekday, the month,
 * the year and the hour in plain type beside it. On a very narrow screen they stand under it.
 */
export function DateSetting({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const [month, year] = km.monthYear.split(" ");
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  return (
    <div>
      <Settle className="mx-auto grid w-fit grid-cols-[auto_auto] items-center gap-x-[clamp(14px,4.6cqw,28px)] gap-y-5 @max-[310px]:grid-cols-1 @max-[310px]:justify-items-center @max-[310px]:text-center">
        <p className="ps-setting ps-land">
          <img src={ART.setting} width={660} height={690} alt="" aria-hidden loading="lazy" decoding="async" />
          <span aria-hidden className="ps-setting-light" />
          <span lang="km" className="ps-setting-day text-[clamp(50px,15.6cqw,70px)] leading-[1.5] font-medium">{km.day}</span>
          <span lang="en" className={cn(serif.className, "ps-setting-day text-[clamp(62px,19.4cqw,88px)] leading-[1.1]")}>{en({ day: "numeric" })}</span>
        </p>
        <div className="ps-rise min-w-0" style={{ "--i": 1 } as CSSProperties}>
          <p>
            <span lang="km" className="block text-[17px] leading-[1.8] font-semibold">{km.weekday}</span>
            <span lang="en" className="block text-[16px] leading-[1.6] font-medium">{en({ weekday: "long" })}</span>
            <span lang="km" className="block font-moul text-[clamp(21px,6.6cqw,28px)] leading-[1.95]">{month}</span>
            <span lang="km" className="block text-[clamp(18px,5.4cqw,23px)] leading-[1.8] font-medium">{year}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(29px,9cqw,40px)] leading-[1.1]")}>{en({ month: "long" })}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(24px,7.4cqw,33px)] leading-[1.25]")}>{en({ year: "numeric" })}</span>
          </p>
          {inv.startTime && (
            <p className="mt-1.5 flex items-start gap-2 text-[16px] font-medium @max-[310px]:justify-center">
              <ClockIcon size={21} className="mt-1 flex-none text-[#8f5766]" />
              <span lang="km" className="leading-[1.85]">{formatTime(inv.startTime, "km")}</span>
              <span lang="en" className="leading-[1.8]">{formatTime(inv.startTime, "en")}</span>
            </p>
          )}
        </div>
      </Settle>
      <AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={22} />} className="ps-btn ps-btn-line mx-auto mt-9 w-fit" />
    </div>
  );
}
