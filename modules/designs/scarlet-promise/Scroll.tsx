/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { serif } from "./fonts";
import { TieIcon } from "./icons";
import { ART, type Names } from "./palette";
import { Couple, KmWords } from "./text";
import "./scene.css";
import "./theme.css";

/** The hanging scroll's own parts, for the live first screen (./Hero.tsx) and for the still covers (./cover.tsx). */

/** A black lacquer rod between two brass caps; its length is drawn out, its caps never are. */
export const Rod = ({ className }: { className?: string }) => <span aria-hidden className={cn("sp-rod", className)}><i /><i /><i /></span>;

/** The lower roller: the rod with the silk still wound on it, which thins as the scroll comes down (`--open`, scene.css). */
export function Roller({ children }: { children?: ReactNode }) {
  return (
    <span aria-hidden className="sp-roller">
      <span className="sp-roller-shade" />
      <Rod />
      <span className="sp-bolt"><i /><b /></span>
      {children}
    </span>
  );
}

/** The event's title, at the size the first screen has room for. */
export function EventTitle({ type }: { type: EventType }) {
  const t = eventType(type);
  return (
    <>
      <span lang="km" className="sp-size-title block font-moul leading-[1.95] text-balance">{t.headingKm}</span>
      <span lang="en" className={cn(serif.className, "sp-size-title-en block leading-[1.25] text-balance")}>{t.headingEn}</span>
    </>
  );
}

/** The date in both languages, at the first screen's size. */
export function FirstDate({ date }: { date: string }) {
  if (!date) return null;
  return (
    <>
      <span lang="km" className="sp-size-text block leading-[1.8] text-balance"><KmWords>{formatKhmerDate(date)}</KmWords></span>
      <span lang="en" className={cn(serif.className, "sp-size-text-en block leading-[1.4] text-balance")}>{formatEnglishDate(date)}</span>
    </>
  );
}

/** The silk that shows while the scroll is still tied: what is being celebrated, who, and when. */
export function TitleSilk({ type, names, date }: { type: EventType; names: Names; date: string }) {
  return (
    <span className="sp-title">
      <Rod className="sp-rod-top" />
      <span className="sp-title-words">
        <span className="block text-[#f2d9a6]"><EventTitle type={type} /></span>
        <span className="sp-title-names block w-full"><Couple names={names} size="min(max(var(--pw) * 0.1, var(--sw) * 0.075), var(--ch) * 0.053)" sizeEn="min(max(var(--pw) * 0.152, var(--sw) * 0.11), var(--ch) * 0.08)" room="var(--sw) - 68px" /></span>
        <span className="block"><FirstDate date={date} /></span>
      </span>
    </span>
  );
}

/** The ivory tag under the tied cord: the guest's own name on a personal link, and what to do. */
export function Tag({ guest }: { guest?: InvitedGuest }) {
  return (
    <span className="sp-tag">
      <img src={ART.sprayTag} width={420} height={379} alt="" aria-hidden className="sp-tag-spray" />
      <span className="sp-tag-paper">
        {guest && (
          <span className="mb-[0.35em] block border-b border-[#d9c39a] pb-[0.35em]">
            <span lang="km" className="sp-size-text block leading-[1.75] text-[#781d27]">សូមគោរពអញ្ជើញ</span>
            <span lang="km" className="sp-size-guest block font-moul leading-[1.9] text-balance wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
            <span lang="en" className="sp-size-text block leading-[1.5] text-[#781d27]">For</span>
            <span lang="en" className={cn(serif.className, "sp-size-guest-en block leading-[1.2] text-balance wrap-anywhere")}>{guestNameEn(guest)}</span>
          </span>
        )}
        <span className="sp-tag-how">
          <TieIcon size={22} />
          <span lang="km" className="leading-[1.75]">ចុចលើចំណង ដើម្បីបើក</span>
          <span lang="en" className="leading-[1.6]">Untie the cord to open</span>
        </span>
      </span>
    </span>
  );
}

/** The cord tied round the closed roll, with the clasp that holds it. */
export const Tied = () => (
  <span aria-hidden className="sp-tied">
    <img src={ART.tie} width={420} height={682} alt="" className="sp-tie" />
  </span>
);

/** The brass clasp: it stays on the rod when the cord has let go, and the page's red thread begins at it. */
export const Clasp = () => <img src={ART.clasp} width={220} height={220} alt="" aria-hidden className="sp-clasp" />;
