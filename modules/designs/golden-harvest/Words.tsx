import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { serif } from "./fonts";
import { TapIcon } from "./icons";
import type { Names } from "./palette";
import { Couple, KmWords } from "./text";

/** The names, the event and the day, under the frame. The page has them once: they are the same words before, during and after the opening. */
export function FirstWords({ type, names, date, heading = true }: { type: EventType; names: Names; date: string; heading?: boolean }) {
  const t = eventType(type), Name = heading ? "h1" : "p";
  return (
    <>
      <p className="gh-title">
        <span lang="km" className="gh-size-title block font-moul leading-[1.95] text-balance">{t.headingKm}</span>
        <span lang="en" className={cn(serif.className, "gh-size-title-en block leading-[1.35] text-balance")}>{t.headingEn}</span>
      </p>
      <Name className="w-full"><Couple names={names} size="min(7.6cqw * var(--more, 1), var(--ph) * 0.034 * var(--more, 1))" sizeEn="min(10cqw * var(--more, 1), var(--ph) * 0.046 * var(--more, 1))" room="var(--pw) - 48px" /></Name>
      {date && (
        <p>
          <span lang="km" className="gh-size-text block leading-[1.8] text-balance"><KmWords>{formatKhmerDate(date)}</KmWords></span>
          <span lang="en" className={cn(serif.className, "gh-size-text-en block leading-[1.45] text-balance")}>{formatEnglishDate(date)}</span>
        </p>
      )}
    </>
  );
}

/** Before the sun: who is invited, and how to open it. */
export function Waiting({ guest }: { guest?: InvitedGuest }) {
  return (
    <span className="gh-waiting">
      {guest && (
        <span className="mb-[calc(var(--ph)*0.012)] block">
          <span lang="km" className="gh-size-text block leading-[1.75]">សូមគោរពអញ្ជើញ</span>
          <span lang="km" className="gh-size-title block font-moul leading-[1.95] text-balance wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
          <span lang="en" className="gh-size-text block leading-[1.5]">For</span>
          <span lang="en" className={cn(serif.className, "gh-size-title-en block leading-[1.25] text-balance wrap-anywhere")}>{guestNameEn(guest)}</span>
        </span>
      )}
      <span className="gh-tap">
        <TapIcon size={21} />
        <span lang="km" className="leading-[1.75]">ចុចដើម្បីបើក</span>
        <span lang="en" className="leading-[1.6]">Tap to open</span>
      </span>
    </span>
  );
}
