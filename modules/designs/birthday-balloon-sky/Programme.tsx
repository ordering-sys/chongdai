import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";

/** The programme in the canvas pocket, in the host's own order and words: times at the left, what happens at the right, a few stitches between. It stands still. */
export function Programme({ schedule }: { schedule: ScheduleItem[] }) {
  return (
    <ol className="bs-programme">
      {schedule.map((item, i) => (
        <li key={item.id ?? i}>
          {item.time && (
            <time dateTime={item.time}>
              <span lang="km">{formatTime(item.time, "km")}</span>
              <span lang="en">{formatTime(item.time, "en")}</span>
            </time>
          )}
          <p>
            <span lang="km">{item.titleKm || item.titleEn}</span>
            <span lang="en">{item.titleEn || item.titleKm}</span>
          </p>
        </li>
      ))}
    </ol>
  );
}
