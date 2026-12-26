/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar } from "@/modules/guest/components/islands";
import { serif } from "./fonts";
import { CalendarIcon, ClockIcon } from "./icons";
import { ART } from "./palette";
import { Settle } from "./Settle";
import { step } from "./text";

/**
 * The day in a round vermilion impression: two worn rings and a carnation, with nothing
 * written in it that isn't the date. The weekday, the month, the year and the hour stand beside
 * it in plain type. The red thread comes down the margin and goes once round it (./routes.ts).
 */
export function DateSeal({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const [month, year] = km.monthYear.split(" ");
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  return (
    <div>
      <div className="sp-date">
        {/* Measured by the thread, so it never moves itself; what is printed in it does. */}
        <div className="sp-day">
          <Settle className="relative size-full">
            <img src={ART.seal} width={760} height={760} alt="" aria-hidden loading="lazy" decoding="async" className="sp-press" />
            <p className="sp-press">
              <span lang="km" className="block text-[clamp(46px,14.6cqw,70px)] leading-[1.55] font-semibold">{km.day}</span>
              <span lang="en" className={cn(serif.className, "block text-[clamp(58px,18.5cqw,88px)] leading-[1.1]")}>{en({ day: "numeric" })}</span>
            </p>
          </Settle>
        </div>
        <Settle className="min-w-0">
          <p className="sp-rise">
            <span lang="km" className="block text-[17px] leading-[1.8] font-semibold">{km.weekday}</span>
            <span lang="en" className="block text-[16px] leading-[1.6] font-medium">{en({ weekday: "long" })}</span>
            <span lang="km" className="block font-moul text-[clamp(21px,6.6cqw,29px)] leading-[1.95]">{month}</span>
            <span lang="km" className="block text-[clamp(18px,5.4cqw,24px)] leading-[1.8] font-medium">{year}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(30px,9.2cqw,44px)] leading-[1.1]")}>{en({ month: "long" })}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(25px,7.6cqw,35px)] leading-[1.25]")}>{en({ year: "numeric" })}</span>
          </p>
          {inv.startTime && (
            <p className="sp-rise mt-1.5 flex items-start gap-2 text-[16px] font-medium @max-[330px]:justify-center" style={step(1)}>
              <ClockIcon size={21} className="mt-1 flex-none text-[#781d27]" />
              <span lang="km" className="leading-[1.85]">{formatTime(inv.startTime, "km")}</span>
              <span lang="en" className="leading-[1.8]">{formatTime(inv.startTime, "en")}</span>
            </p>
          )}
        </Settle>
      </div>
      <AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={22} />} className="sp-btn sp-btn-red mx-auto mt-11 flex w-fit" />
    </div>
  );
}
