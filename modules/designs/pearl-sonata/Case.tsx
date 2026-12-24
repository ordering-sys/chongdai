/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { serif } from "./fonts";
import { OpenIcon } from "./icons";
import { ART, areLong, coupleNames, fitWord, type Names } from "./palette";
import { KmWords } from "./text";
import "./case.css";
import "./theme.css";

/**
 * The lid: a real box, with its silk front (`children`, the names, are set on it), its
 * quilted lining on the other side and its front wall, turning on the case's upper edge.
 * The camellia lies in the same space, against the case, so the lid passes it properly.
 */
export function Lid({ children, eager }: { children?: ReactNode; eager?: boolean }) {
  const loading = eager ? "eager" : "lazy";
  return (
    <span aria-hidden className="ps-lidroom">
      <span className="ps-lid">
        <span className="ps-lid-back"><img src={ART.lining} width={792} height={1128} alt="" loading={loading} /></span>
        <span className="ps-lid-wall"><img src={ART.wall} width={792} height={101} alt="" loading={loading} /></span>
        <span className="ps-lid-front"><img src={ART.lid} width={990} height={1410} alt="" loading={loading} /><span className="ps-lid-words">{children}</span></span>
        <span className="ps-tongue"><img src={ART.claspTongue} width={235} height={344} alt="" loading={loading} /><img src={ART.claspPearl} width={162} height={162} alt="" loading={loading} className="ps-press" /></span>
      </span>
      <span className="ps-sprig"><img src={ART.sprig} width={900} height={900} alt="" loading={loading} /></span>
    </span>
  );
}

/** The case and what lies in it, flat on the table: `children` (the portrait, or the names) go under the strand. */
export function Tray({ children, light, eager }: { children?: ReactNode; light?: ReactNode; eager?: boolean }) {
  const loading = eager ? "eager" : "lazy";
  return (
    <>
      <img src={ART.tray} width={1200} height={1608} alt="" aria-hidden loading={loading} className="ps-frame ps-tray" />
      {children}
      <img src={ART.necklace} width={1200} height={1608} alt="" aria-hidden loading={loading} className="ps-frame ps-strand" />
      {light}
      <span aria-hidden className="ps-lidshade" />
      <img src={ART.claspPlate} width={302} height={260} alt="" aria-hidden loading={loading} className="ps-plate" />
    </>
  );
}

/** The couple's given names, whole, one line per language; long ones take a second line before they get small. `room`: the width one word may take. */
export function Couple({ names, size, sizeEn, room, floor = 20 }: { names: Names; size: string; sizeEn: string; room: string; floor?: number }) {
  // The "&" stays with the second name, so it counts as part of that word.
  const amp = <span className={cn(serif.className, "mx-[0.2em] text-[0.8em]")}>&amp;</span>;
  return (
    <>
      <span lang="km" className="block font-moul leading-[1.85] text-balance wrap-anywhere" style={{ fontSize: fitWord(size, `${names.groomKm} &-${names.brideKm}`, room, floor - 3, 0.55) }}>
        <KmWords className="font-moul">{names.groomKm}</KmWords><span className="inline-block max-w-full font-moul">{amp}{names.brideKm}</span>
      </span>
      <span lang="en" className={cn(serif.className, "block leading-[1.15] text-balance wrap-anywhere")} style={{ fontSize: fitWord(sizeEn, `${names.groomEn} &-${names.brideEn}`, room, floor, 0.52) }}>
        {names.groomEn}<span className="inline-block max-w-full">{amp}{names.brideEn}</span>
      </span>
    </>
  );
}

/** The names under each other on the lid's panel, and the day below them. */
export function LidWords({ names, date }: { names: Names; date: string }) {
  const line = (km: string, en: string) => (
    <>
      <span lang="km" className="block max-w-full font-moul leading-[1.85] text-balance wrap-anywhere" style={{ fontSize: fitWord("calc(var(--u) * 0.27)", km, "var(--u) * 2.14", 15, 0.56) }}>{km}</span>
      <span lang="en" className={cn(serif.className, "block max-w-full leading-[1.08] text-balance wrap-anywhere")} style={{ fontSize: fitWord("calc(var(--u) * 0.44)", en, "var(--u) * 2.14", 17, 0.5) }}>{en}</span>
    </>
  );
  return (
    <>
      {line(names.groomKm, names.groomEn)}
      <span className={cn(serif.className, "block text-[calc(var(--u)*0.24)] leading-[1.3]")}>&amp;</span>
      {line(names.brideKm, names.brideEn)}
      {date && (
        <span className="ps-lid-date">
          <span lang="km" className="block leading-[1.8] text-balance"><KmWords>{formatKhmerDate(date)}</KmWords></span>
          <span lang="en" className={cn(serif.className, "block text-[1.12em] leading-[1.4] text-balance")}>{formatEnglishDate(date)}</span>
        </span>
      )}
    </>
  );
}

/** The event's title, at the size the first screen has room for. */
export function EventTitle({ type }: { type: EventType }) {
  const t = eventType(type);
  return (
    <>
      <span lang="km" className="ps-size-title block font-moul leading-[1.95] text-balance">{t.headingKm}</span>
      <span lang="en" className={cn(serif.className, "ps-size-title-en block leading-[1.3] text-balance")}>{t.headingEn}</span>
    </>
  );
}

/** The date in both languages, at the first screen's size. */
export function FirstDate({ date }: { date: string }) {
  if (!date) return null;
  return (
    <>
      <span lang="km" className="ps-size-text block leading-[1.8] text-balance"><KmWords>{formatKhmerDate(date)}</KmWords></span>
      <span lang="en" className={cn(serif.className, "ps-size-text-en block leading-[1.4] text-balance")}>{formatEnglishDate(date)}</span>
    </>
  );
}

/** On a personal link, the guest's own name; otherwise a general word of invitation. */
function Greeting({ guest }: { guest?: InvitedGuest }) {
  if (!guest) {
    return (
      <>
        <span lang="km" className="ps-size-guest block font-semibold leading-[1.8]">សូមគោរពអញ្ជើញ</span>
        <span lang="en" className={cn(serif.className, "ps-size-guest-en block leading-[1.3]")}>You are warmly invited</span>
      </>
    );
  }
  return (
    <>
      <span lang="km" className="ps-size-text block leading-[1.75]">សូមគោរពអញ្ជើញ</span>
      <span lang="km" className="ps-size-guest block font-moul leading-[1.9] text-balance wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
      <span lang="en" className={cn(serif.className, "ps-size-guest-en block leading-[1.3] text-balance wrap-anywhere")}>Dear {guestNameEn(guest)}</span>
    </>
  );
}

/** The words round the closed case: the event above it, the greeting and what to do under its clasp. */
export function CaseWords({ type, guest }: { type: EventType; guest?: InvitedGuest }) {
  return (
    <span aria-hidden className="contents">
      <span className="ps-over"><EventTitle type={type} /></span>
      <span className="ps-under">
        <span className="ps-under-in">
          <span className="block w-full"><Greeting guest={guest} /></span>
          <span className="ps-btn ps-tap">
            <OpenIcon size={23} />
            <span lang="km" className="leading-[1.75]">ចុចដើម្បីបើកប្រអប់</span>
            <span lang="en">Tap to open the case</span>
          </span>
        </span>
      </span>
    </span>
  );
}

/** The closed case held still: preview cards (`card`, always in both languages) and the Basic plan's opening. */
export function ClosedCase({ invitation: inv, type, guest, card = false }: { invitation: Invitation; type: EventType; guest?: InvitedGuest; card?: boolean }) {
  const names = coupleNames(inv);
  return (
    <span data-long={areLong(names)} className={cn("ps-geo ps-closed absolute inset-0 isolate block overflow-hidden text-[#392936] [container-type:size]", card && "ps-geo-card")}>
      <span aria-hidden className="ps-table" />
      <span aria-hidden className="ps-at"><Tray eager={!card} /></span>
      <span aria-hidden className="ps-at"><Lid eager={!card}><LidWords names={names} date={inv.eventDate} /></Lid></span>
      <CaseWords type={type} guest={guest} />
    </span>
  );
}
