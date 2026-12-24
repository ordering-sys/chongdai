import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { Lit } from "./Reveal";
import { Both, Seam } from "./text";

/**
 * The day's ceremonies like a directory engraved in the wall by the door: the hour in a
 * narrow column, an oval cut into the stone, the title, which wraps in its own column.
 * On a small phone the hour goes above the title. The host's own order and words.
 */
export function Schedule({ schedule }: { schedule: ScheduleItem[] }) {
  return (
    <Lit className="relative">
      {/* The rule the light runs along goes behind the ovals. */}
      <Seam className="top-7 bottom-9 left-[3px] @min-[372px]:left-[107px]" />
      <ol className="ss-cut">
        {schedule.map((item, i) => (
          <li key={item.id ?? i} className="ss-engraved relative grid grid-cols-[9px_1fr] items-start gap-x-5 pt-5 pb-6 @min-[372px]:grid-cols-[90px_9px_1fr] @min-[372px]:gap-x-3.5">
            <span aria-hidden className="ss-inset relative z-1 mt-1.5 @min-[372px]:col-start-2 @min-[372px]:row-start-1" />
            <div className="min-w-0 @min-[372px]:contents">
              {item.time && (
                <p className="text-[16px] font-medium text-[#4A3A2B] @min-[372px]:col-start-1 @min-[372px]:row-start-1 @min-[372px]:text-right">
                  <Both km={<Hour time={item.time} />} en={formatTime(item.time, "en")} enClass="leading-[1.8]" />
                </p>
              )}
              <p className="min-w-0 wrap-anywhere @min-[372px]:col-start-3 @min-[372px]:row-start-1">
                <Both name km={item.titleKm || item.titleEn} en={item.titleEn || item.titleKm} kmClass="text-[18px] leading-[1.75] font-semibold" enClass="text-[21px]" />
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Lit>
  );
}

/** "ម៉ោង ៥:០០" and "ល្ងាច" each stay in one piece: under each other in the narrow column, on one line above a title. */
function Hour({ time }: { time: string }) {
  const [word, clock, ...part] = formatTime(time, "km").split(" ");
  return <><span className="inline-block">{word} {clock}</span> <span className="inline-block">{part.join(" ")}</span></>;
}
