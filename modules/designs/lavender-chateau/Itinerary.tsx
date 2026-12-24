/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { formatTime } from "@/lib/khmer";
import type { ScheduleItem } from "@/lib/mock-data";
import { ART } from "./palette";
import { PathWay } from "./PathWay";
import { Sunlit } from "./Reveal";
import { Both } from "./text";

/**
 * The day as a garden path, laid as the guest goes along it (./PathWay.tsx): a small
 * limestone marker for each part, the hour on one side and its name on the other, and a
 * sprig of lavender where the path ends. On a small
 * phone the hour goes above the name. The host's own order and words, and the same
 * marker for every one, so nothing is guessed about what it is.
 */
export function Itinerary({ schedule }: { schedule: ScheduleItem[] }) {
  return (
    <div className="lc-path relative">
      <PathWay />
      <ol>
        {schedule.map((item, i) => (
          <li key={item.id ?? i}><Sunlit className="relative grid grid-cols-[22px_1fr] items-start gap-x-5 pb-8 @min-[372px]:grid-cols-[88px_22px_1fr] @min-[372px]:gap-x-3.5">
            <span aria-hidden className="lc-marker lc-pop mt-1 @min-[372px]:col-start-2 @min-[372px]:row-start-1" />
            <div className="min-w-0 @min-[372px]:contents">
              {item.time && (
                <p className="lc-from-left text-[16px] font-medium text-[#6A5580] @min-[372px]:col-start-1 @min-[372px]:row-start-1 @min-[372px]:text-right">
                  <Both km={<Hour time={item.time} />} en={formatTime(item.time, "en")} enClass="leading-[1.8]" />
                </p>
              )}
              <p className="lc-from-right min-w-0 wrap-anywhere @min-[372px]:col-start-3 @min-[372px]:row-start-1">
                <Both name km={item.titleKm || item.titleEn} en={item.titleEn || item.titleKm} kmClass="text-[18px] leading-[1.75] font-semibold" enClass="text-[20.5px] leading-[1.4]" />
              </p>
            </div>
          </Sunlit></li>
        ))}
      </ol>
      <Sunlit><span aria-hidden className="lc-path-end lc-draw"><img src={ART.stem} width={240} height={556} alt="" loading="lazy" decoding="async" className="lc-stir" /></span></Sunlit>
    </div>
  );
}

/** "ម៉ោង ៥:០០" and "ល្ងាច" each stay in one piece: under each other in the narrow column, on one line above a title. */
function Hour({ time }: { time: string }) {
  const [word, clock, ...part] = formatTime(time, "km").split(" ");
  return <><span className="inline-block">{word} {clock}</span> <span className="inline-block">{part.join(" ")}</span></>;
}
