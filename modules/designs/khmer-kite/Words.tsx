import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { serif } from "./fonts";
import { SkipIcon, WindIcon } from "./icons";
import type { Names } from "./palette";
import { Couple, KmWords } from "./text";

/** The names, the event and the day, in ink on the pale sky under the crossing. */
export function FirstWords({ type, names, date, heading = true }: { type: EventType; names: Names; date: string; heading?: boolean }) {
  const t = eventType(type), Name = heading ? "h1" : "p";
  return (
    <>
      <p>
        <span lang="km" className="kk-size-title block font-moul leading-[1.95] text-balance">{t.headingKm}</span>
        <span lang="en" className={cn(serif.className, "kk-size-title-en block leading-[1.35] text-balance")}>{t.headingEn}</span>
      </p>
      <Name className="w-full"><Couple names={names} size="min(8cqw * var(--more, 1), var(--ph) * 0.036 * var(--more, 1))" sizeEn="min(10.4cqw * var(--more, 1), var(--ph) * 0.049 * var(--more, 1))" room="var(--pw) - 48px" /></Name>
      {date && (
        <p>
          <span lang="km" className="kk-size-text block leading-[1.8] text-balance"><KmWords>{formatKhmerDate(date)}</KmWords></span>
          <span lang="en" className={cn(serif.className, "kk-size-text-en block leading-[1.45] text-balance")}>{formatEnglishDate(date)}</span>
        </p>
      )}
    </>
  );
}

/** Before the wind: the occasion, whose day it is, who is invited (on a small paper tag), and how to open it. */
export function Waiting({ type, names, guest }: { type: EventType; names: Names; guest?: InvitedGuest }) {
  const t = eventType(type);
  return (
    <span className="kk-waiting">
      <span className="kk-waiting-words">
        <span lang="km" className="kk-size-title block font-moul leading-[1.95] text-balance">{t.headingKm}</span>
        <span lang="en" className={cn(serif.className, "kk-size-title-en block leading-[1.35] text-balance")}>{t.headingEn}</span>
        <span className="mt-[calc(var(--ph)*0.008)] block"><Couple names={names} size="calc(var(--ph) * 0.034)" sizeEn="calc(var(--ph) * 0.05)" room="var(--pw) - 56px" floor={16} /></span>
        {guest && (
          <span className="kk-guest">
            <i className="kk-peg" />
            <span lang="km" className="kk-size-text block leading-[1.8]">សូមគោរពអញ្ជើញ</span>
            <span lang="km" className="kk-size-guest block font-moul leading-[1.95] text-balance wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
            <span lang="en" className="kk-size-text block leading-[1.6]">For</span>
            <span lang="en" className={cn(serif.className, "kk-size-guest-en block leading-[1.2] text-balance wrap-anywhere")}>{guestNameEn(guest)}</span>
          </span>
        )}
      </span>
      <span className="kk-tap">
        <WindIcon size={22} />
        <span lang="km" className="leading-[1.75]">ចុចដើម្បីបើក</span>
        <span lang="en" className="leading-[1.6]">Tap to open</span>
      </span>
    </span>
  );
}

/** While it opens: any tap goes straight to the invitation. */
export function Skip() {
  return (
    <span className="kk-skip">
      <span lang="km" className="leading-[1.75]">ចុចដើម្បីរំលង</span>
      <span lang="en" className="leading-[1.6]">Tap to skip</span>
      <SkipIcon size={19} />
    </span>
  );
}
