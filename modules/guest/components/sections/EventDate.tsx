import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar } from "../islands";

/** Khmer date and time, the Western date smaller under it, and "Add to calendar". */
export function EventDate({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const timeEn = inv.startTime ? ` · ${formatTime(inv.startTime, "en")}` : "";
  return (
    <>
      <div lang="km" className="text-lg leading-[1.9] font-semibold text-maroon">{formatKhmerDate(inv.eventDate)}</div>
      {inv.startTime && <div lang="km" className="text-sm text-ink-soft">{formatTime(inv.startTime, "km")}</div>}
      <div lang="en" className="text-[13px] text-muted">{formatEnglishDate(inv.eventDate)}{timeEn}</div>
      <AddToCalendar invitation={inv} url={url} />
    </>
  );
}
