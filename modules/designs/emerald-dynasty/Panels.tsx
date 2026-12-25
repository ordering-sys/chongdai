/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import type { DoorSide } from "../types";
import { serif } from "./fonts";
import { SealIcon } from "./icons";
import { ART, type Names } from "./palette";
import { Couple, KmWords } from "./text";
import "./scene.css";
import "./theme.css";

/** The seal: a jade medallion with a magnolia, and its gold ring, which turns by itself. */
export function Seal({ className, eager = true }: { className: string; eager?: boolean }) {
  const loading = eager ? "eager" : "lazy";
  return (
    <span aria-hidden className={cn("ed-seal", className)}>
      <img src={ART.sealCore} width={480} height={480} alt="" loading={loading} />
      <img src={ART.sealRing} width={480} height={480} alt="" loading={loading} className="ed-ring" />
      <span className="ed-seal-light" />
    </span>
  );
}

/** The magnolia branch at the upper right. */
export function Bough({ eager = true }: { eager?: boolean }) {
  return <img src={ART.bough.src} srcSet={ART.bough.srcSet} sizes="(min-width: 700px) 44vw, 100vw" width={1400} height={1071} alt="" aria-hidden loading={eager ? "eager" : "lazy"} className="ed-bough" />;
}

/** One panel, with its half of the gold inlay. It moves as a rigid slab; only its cut edge and its shadow are drawn as it goes. */
export function JadePanel({ side, opening = false }: { side: DoorSide; opening?: boolean }) {
  return (
    <span aria-hidden data-side={side} data-opening={opening || undefined} className="ed-geo-doors absolute inset-0 block">
      <span className="ed-cast" />
      <span className="ed-face"><span className="ed-inlay" /></span>
      <span className="ed-cut" />
    </span>
  );
}

/** The event's title, at the size the first screen has room for. */
export function EventTitle({ type }: { type: EventType }) {
  const t = eventType(type);
  return (
    <>
      <span lang="km" className="ed-size-title ed-gilt block font-moul leading-[1.95] text-balance">{t.headingKm}</span>
      <span lang="en" className={cn(serif.className, "ed-size-title-en ed-gilt block leading-[1.25] text-balance")}>{t.headingEn}</span>
    </>
  );
}

/** The date in both languages, at the first screen's size. */
export function FirstDate({ date }: { date: string }) {
  if (!date) return null;
  return (
    <>
      <span lang="km" className="ed-size-text block leading-[1.8] text-balance"><KmWords>{formatKhmerDate(date)}</KmWords></span>
      <span lang="en" className={cn(serif.className, "ed-size-text-en block leading-[1.4] text-balance")}>{formatEnglishDate(date)}</span>
    </>
  );
}

/** What is said on the closed panels: the event, the names and the day over the seal; the guest and how to open it under it. */
export function CoverWords({ type, names, date, guest, children }: { type: EventType; names: Names; date: string; guest?: InvitedGuest; children?: ReactNode }) {
  return (
    <>
      <span className="ed-over text-[#fbf6e9]">
        <span className="block"><EventTitle type={type} /></span>
        <span className="ed-over-names block w-full"><Couple names={names} size="min(var(--pw) * 0.082, var(--ph) * 0.037)" sizeEn="min(var(--pw) * 0.118, var(--ph) * 0.056)" room="var(--pw) - 60px" /></span>
        <span className="block"><FirstDate date={date} /></span>
      </span>
      <span className="ed-under text-[#fbf6e9]">
        {guest && (
          <span className="ed-hush mb-[calc(var(--ph)*0.012)]">
            <span lang="km" className="ed-size-text ed-gilt block leading-[1.75]">សូមគោរពអញ្ជើញ</span>
            <span lang="km" className="ed-size-title block font-moul leading-[1.95] text-balance wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
            <span lang="en" className="ed-size-text ed-gilt block leading-[1.5]">For</span>
            <span lang="en" className={cn(serif.className, "ed-size-title-en block leading-[1.2] text-balance wrap-anywhere")}>{guestNameEn(guest)}</span>
          </span>
        )}
        <span className="ed-tap">
          <SealIcon size={21} />
          <span lang="km" className="leading-[1.75]">ចុចលើត្រា ដើម្បីបើក</span>
          <span lang="en" className="leading-[1.6]">Touch the seal to open</span>
        </span>
        {children}
      </span>
    </>
  );
}
