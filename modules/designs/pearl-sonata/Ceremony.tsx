import type { CSSProperties } from "react";
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { Cord } from "./Cord";
import { Settle } from "./Settle";
import { Both } from "./text";

/**
 * The day along a silk cord: a pearl for each part, the hour on one side and its name on the
 * other. On a small phone the hour goes above the name. The host's own order and words, and
 * the same kind of pearl for every one, so nothing is guessed about what it is.
 */
export function Ceremony({ schedule }: { schedule: ScheduleItem[] }) {
  return (
    <Cord>
      <ol className="grid gap-y-9">
        {schedule.map((item, i) => (
          <li key={item.id ?? i}><Settle className="relative grid grid-cols-[26px_1fr] items-start gap-x-5 @min-[372px]:grid-cols-[92px_26px_1fr] @min-[372px]:gap-x-4">
            <span aria-hidden className="ps-pearl mt-1 @min-[372px]:col-start-2 @min-[372px]:row-start-1" style={{ "--b": i % 4 } as CSSProperties}><i /></span>
            <div className="min-w-0 @min-[372px]:contents">
              {item.time && (
                <p className="ps-rise text-[16px] font-medium text-[#79505f] @min-[372px]:col-start-1 @min-[372px]:row-start-1 @min-[372px]:text-right">
                  <Both km={<Hour time={item.time} />} en={formatTime(item.time, "en")} enClass="leading-[1.9]" />
                </p>
              )}
              <p className="ps-rise min-w-0 wrap-anywhere @min-[372px]:col-start-3 @min-[372px]:row-start-1" style={{ "--i": 1 } as CSSProperties}>
                <Both name km={item.titleKm || item.titleEn} en={item.titleEn || item.titleKm} kmClass="text-[18px] leading-[1.75] font-semibold" enClass="text-[23px] leading-[1.32]" />
              </p>
            </div>
          </Settle></li>
        ))}
      </ol>
    </Cord>
  );
}

/** "ម៉ោង ៥:០០" and "ល្ងាច" each stay in one piece: under each other in the narrow column, on one line above a title. */
function Hour({ time }: { time: string }) {
  const [word, clock, ...part] = formatTime(time, "km").split(" ");
  return <><span className="inline-block">{word} {clock}</span> <span className="inline-block">{part.join(" ")}</span></>;
}
