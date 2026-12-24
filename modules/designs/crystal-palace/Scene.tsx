/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { Chandelier, KmName, Pendant } from "./art";
import { serif } from "./fonts";
import { ART, coupleNames, fitWords, type Names } from "./palette";
import "./opening.css";
import "./theme.css";

/**
 * The hall. One picture at blue hour stays still; the chandelier's light is the same
 * picture again on top, in two parts (ceiling, then floor), so no wall can drift.
 */
export function Hall({ lazy = false }: { lazy?: boolean }) {
  const loading = lazy ? "lazy" : "eager";
  const sizes = "(min-width: 480px) 540px, 126vw";
  return (
    <span aria-hidden className="contents">
      <span className="cp-hall">
        <img src={ART.dusk.src} srcSet={ART.dusk.srcSet} sizes={sizes} alt="" loading={loading} fetchPriority={lazy ? undefined : "high"} />
        <img src={ART.lit.src} srcSet={ART.lit.srcSet} sizes={sizes} alt="" loading={loading} className="cp-lit cp-lit-ceiling" />
        <img src={ART.lit.src} srcSet={ART.lit.srcSet} sizes={sizes} alt="" loading={loading} className="cp-lit cp-lit-floor" />
      </span>
      <span className="cp-shade" />
      <span className="cp-shade-cover" />
    </span>
  );
}

/** What hangs in the hall: the chandelier, the silver line from it, and the pendant at the line's end. */
export function Fixture({ lazy = false }: { lazy?: boolean }) {
  return (
    <span aria-hidden className="contents">
      <Chandelier lazy={lazy} className="cp-hang" />
      <span className="cp-hoist"><span className="cp-line" /><span className="cp-line cp-line-warm" /></span>
      <span className="cp-drop"><Pendant lazy={lazy} /></span>
    </span>
  );
}

/** The couple's names, one line per language. `room` is the width one word may take. */
export function NamesLines({ names, size, sizeEn, room, floor = 20, both = false }: { names: Names; size: string; sizeEn: string; room: string; floor?: number; both?: boolean }) {
  const amp = <span className={cn(serif.className, "mx-[0.2em] text-[0.82em] italic opacity-75")}>&amp;</span>;
  return (
    <>
      <span lang="km" className={cn("block font-moul text-balance wrap-anywhere", both ? "leading-[1.7]" : "leading-[1.8]")} style={{ fontSize: fitWords(size, `${names.groomKm} ${names.brideKm}`, room, floor - 2, 0.55) }}>
        <KmName className="font-moul">{names.groomKm}</KmName><span className="inline-block font-moul">{amp}{names.brideKm}</span>
      </span>
      <span lang="en" className={cn(serif.className, "block leading-[1.14] text-balance wrap-anywhere [--opsz:22]")} style={{ fontSize: fitWords(sizeEn, `${names.groomEn} ${names.brideEn}`, room, floor) }}>
        {names.groomEn}<span className="inline-block">{amp}{names.brideEn}</span>
      </span>
    </>
  );
}

/** The words under the unlit chandelier: the event, the names, the date and, on a personal link, a place card with the guest's name. */
function CoverWords({ names, date, type, guest, both }: { names: Names; date: string; type: EventType; guest?: InvitedGuest; both?: boolean }) {
  const t = eventType(type);
  const small = both ? "calc(var(--ph) * 0.0185)" : "clamp(14px, calc(var(--ph) * 0.0185), 16.5px)";
  return (
    <span className="cp-cover-words flex flex-col items-center text-center">
      <span lang="km" className="block font-moul leading-[1.9] text-[#DCE8F2]" style={{ fontSize: both ? "calc(var(--ph) * 0.0175)" : "clamp(13px, calc(var(--ph) * 0.0175), 16px)" }}>{t.headingKm}</span>
      <span lang="en" className={cn(serif.className, "block leading-[1.4] text-[#DCE8F2] italic")} style={{ fontSize: both ? "calc(var(--ph) * 0.022)" : "clamp(16px, calc(var(--ph) * 0.0235), 21px)" }}>{t.headingEn}</span>
      <span className="mt-[calc(var(--ph)*0.006)] block w-full">
        <NamesLines names={names} both={both} floor={both ? 10 : 22} room="var(--pw) * 0.76" size={both ? "calc(var(--ph) * 0.03)" : "min(8.2cqw, calc(var(--ph) * 0.039))"} sizeEn={both ? "calc(var(--ph) * 0.042)" : "min(12cqw, calc(var(--ph) * 0.057))"} />
      </span>
      {date && (
        <span className="mt-[calc(var(--ph)*0.008)] block" style={{ fontSize: small }}>
          <span lang="km" className="block leading-[1.8]">{formatKhmerDate(date)}</span>
          <span lang="en" className="block leading-[1.6]">{formatEnglishDate(date)}</span>
        </span>
      )}
      {guest && (
        <span className="cp-plate cp-plate-night mt-[calc(var(--ph)*0.018)] block max-w-[min(100%,330px)] px-6 pt-1.5 pb-2 [--cut:10px]">
          <span lang="km" className="block leading-[1.75] text-[#DCE8F2]" style={{ fontSize: small }}>សូមគោរពអញ្ជើញ</span>
          <span lang="km" className="block font-moul leading-[1.85] text-balance wrap-anywhere" style={{ fontSize: "clamp(15px, calc(var(--ph) * 0.0205), 18px)" }}><KmName className="font-moul">{guestNameKm(guest)}</KmName></span>
          <span lang="en" className={cn(serif.className, "block leading-[1.35] text-balance wrap-anywhere")} style={{ fontSize: "clamp(18px, calc(var(--ph) * 0.0255), 23px)" }}><span className="text-[#DCE8F2] italic">Dear</span> {guestNameEn(guest)}</span>
        </span>
      )}
      <span className="cp-thread" />
    </span>
  );
}

/** The closed cover's own parts: the words, and what to do under the waiting pendant. */
export function CoverLayer(props: { names: Names; date: string; type: EventType; guest?: InvitedGuest; both?: boolean }) {
  return (
    <span aria-hidden className="cp-cover contents">
      <CoverWords {...props} />
      <span className="cp-tap block text-center font-semibold" style={{ fontSize: props.both ? "calc(var(--ph) * 0.0185)" : "clamp(15px, calc(var(--ph) * 0.0185), 17px)" }}>
        <span lang="km" className="leading-[1.75]">ចុចដើម្បីបើក</span>{props.both && <span> · </span>}<span lang="en">Tap to open</span>
      </span>
    </span>
  );
}

/** The closed cover held still: preview cards (`card`, always in both languages) and the Basic plan's opening. */
export function SealedHall({ invitation: inv, type, guest, card = false }: { invitation: Invitation; type: EventType; guest?: InvitedGuest; card?: boolean }) {
  return (
    <span data-state="sealed" data-paused="" className={cn("cp-geo cp-hero absolute inset-0 block overflow-hidden [container-type:size]", card && "cp-geo-card")} style={{ "--i": 0 } as CSSProperties}>
      <Hall lazy={card} />
      <Fixture lazy={card} />
      <CoverLayer names={coupleNames(inv)} date={inv.eventDate} type={type} guest={guest} both={card} />
    </span>
  );
}
