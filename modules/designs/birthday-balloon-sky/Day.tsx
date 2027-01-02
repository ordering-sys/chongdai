import { formatEnglishDate, formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar } from "@/modules/guest/components/islands";
import { Countdown } from "./Countdown";
import { Label } from "./text";

/** The day, over the gap in the clouds: four balloons with the time left carry a cloth card with a large numeral, its month and year, and the hour. */
export function Day({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate),
    [weekday, day, month, year] = formatEnglishDate(inv.eventDate).replace(",", "").split(" ");
  return (
    <section className="bs-date" aria-labelledby="bs-day">
      <Countdown date={inv.eventDate} time={inv.startTime} />
      <div className="bs-sign bs-day-card">
        <Label id="bs-day" km="ថ្ងៃកំណើតដ៏រីករាយ" en="The day" />
        <p className="bs-when" lang="km">
          <b className="font-moul">{km.day}</b>
          <span>
            <span>{km.weekday}</span>
            <span>{km.monthYear}</span>
            {inv.startTime && <time dateTime={inv.startTime}>{formatTime(inv.startTime, "km")}</time>}
          </span>
        </p>
        <p className="bs-when" lang="en">
          <b className="font-serif">{day}</b>
          <span>
            <span>{weekday}</span>
            <span>
              {month} {year}
            </span>
            {inv.startTime && <time dateTime={inv.startTime}>{formatTime(inv.startTime, "en")}</time>}
          </span>
        </p>
        <AddToCalendar invitation={inv} url={url} className="bs-btn bs-btn-canvas" />
      </div>
    </section>
  );
}
