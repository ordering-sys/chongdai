import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { serif } from "./fonts";
import { PearlIcon, SkipIcon } from "./icons";
import type { Names } from "./palette";
import { Couple, KmWords } from "./text";

/** The names, the event and the day, on the dark water under the arch. */
export function FirstWords({ type, names, date, heading = true }: { type: EventType; names: Names; date: string; heading?: boolean }) {
  const t = eventType(type), Name = heading ? "h1" : "p";
  return (
    <>
      <p className="nn-title">
        <span lang="km" className="nn-size-title block font-moul leading-[1.95] text-balance">{t.headingKm}</span>
        <span lang="en" className={cn(serif.className, "nn-size-title-en block leading-[1.35] text-balance")}>{t.headingEn}</span>
      </p>
      <Name className="w-full"><Couple names={names} size="min(8cqw * var(--more, 1), var(--ph) * 0.036 * var(--more, 1))" sizeEn="min(11cqw * var(--more, 1), var(--ph) * 0.052 * var(--more, 1))" room="var(--pw) - 48px" /></Name>
      {date && (
        <p>
          <span lang="km" className="nn-size-text block leading-[1.8] text-balance"><KmWords>{formatKhmerDate(date)}</KmWords></span>
          <span lang="en" className={cn(serif.className, "nn-size-text-en block leading-[1.45] text-balance")}>{formatEnglishDate(date)}</span>
        </p>
      )}
    </>
  );
}

/** Under the water: the occasion, who is invited (or whose day it is), and how to open it. */
export function Waiting({ type, names, guest }: { type: EventType; names: Names; guest?: InvitedGuest }) {
  const t = eventType(type);
  return (
    <span className="nn-waiting">
      <span className="nn-waiting-words">
        <span lang="km" className="nn-size-title block font-moul leading-[1.95] text-balance text-[#FFE8B9]">{t.headingKm}</span>
        <span lang="en" className={cn(serif.className, "nn-size-title-en block leading-[1.35] text-balance text-[#FFE8B9]")}>{t.headingEn}</span>
        {guest ? (
          <span className="mt-[calc(var(--ph)*0.022)] block">
            <span lang="km" className="nn-size-text block leading-[1.8]">សូមគោរពអញ្ជើញ</span>
            <span lang="km" className="nn-size-guest block font-moul leading-[1.95] text-balance wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
            <span lang="en" className="nn-size-text block leading-[1.6]">For</span>
            <span lang="en" className={cn(serif.className, "nn-size-guest-en block leading-[1.2] text-balance wrap-anywhere")}>{guestNameEn(guest)}</span>
          </span>
        ) : (
          <span className="mt-[calc(var(--ph)*0.022)] block"><Couple names={names} size="calc(var(--ph) * 0.033)" sizeEn="calc(var(--ph) * 0.05)" room="var(--pw) - 56px" floor={16} /></span>
        )}
      </span>
      <span className="nn-tap">
        <PearlIcon size={22} />
        <span lang="km" className="leading-[1.75]">ចុចដើម្បីបើក</span>
        <span lang="en" className="leading-[1.6]">Tap to open</span>
      </span>
    </span>
  );
}

/** While it opens: any tap goes straight to the invitation. */
export function Skip() {
  return (
    <span className="nn-skip">
      <span lang="km" className="leading-[1.75]">ចុចដើម្បីរំលង</span>
      <span lang="en" className="leading-[1.6]">Tap to skip</span>
      <SkipIcon size={19} />
    </span>
  );
}
