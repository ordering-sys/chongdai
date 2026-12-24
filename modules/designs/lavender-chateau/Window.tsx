/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { serif } from "./fonts";
import { OpenIcon } from "./icons";
import { ART, coupleNames, fitWord, type Names } from "./palette";
import { KmWords } from "./text";
import "./scene.css";
import "./theme.css";

/**
 * The window from inside the house, in layers from the fields to the flowers on the sill.
 * `children` (the portrait, or the names) stand between the open casements and the stone.
 * `linen` replaces the still curtain with the one that can move (Linen.tsx).
 */
export function WindowScene({ children, linen, eager = false }: { children?: ReactNode; linen?: ReactNode; eager?: boolean }) {
  const loading = eager ? "eager" : "lazy";
  return (
    <div className="lc-window">
      {/* A picture of its own, so the camera can move it on its own (flight.ts): the fields, with clouds and a gust of wind over them. */}
      <span aria-hidden className="lc-out"><span className="lc-view"><i className="lc-drift" /><i className="lc-gust" /></span></span>
      <span aria-hidden className="lc-leaves">
        <span data-side="right" className="lc-leaf" />
        <span data-side="left" className="lc-leaf">
          <span className="lc-latch">
            <span className="lc-plate"><img src={ART.plate} width={380} height={380} alt="" loading={loading} /></span>
            <span className="lc-turn"><img src={ART.handle} width={380} height={380} alt="" loading={loading} /></span>
          </span>
        </span>
      </span>
      {children}
      <span aria-hidden className="lc-stone" />
      <span aria-hidden className="lc-sun" />
      <span aria-hidden className="lc-beam"><i /></span>
      {linen ?? <span aria-hidden className="lc-linen"><img src={ART.linen} width={300} height={1356} alt="" loading={loading} /></span>}
      <img src={ART.bundle} width={520} height={972} alt="" aria-hidden loading={loading} className="lc-bundle" />
      <img src={ART.floretA} width={96} height={78} alt="" aria-hidden loading="lazy" className="lc-floret" />
      <img src={ART.floretB} width={96} height={76} alt="" aria-hidden loading="lazy" className="lc-floret" />
    </div>
  );
}

/** The couple's given names, whole, one line per language; long ones take a second line before they get small. `room`: the width one word may take. */
export function Couple({ names, size, sizeEn, room, floor = 20 }: { names: Names; size: string; sizeEn: string; room: string; floor?: number }) {
  // The "&" stays with the second name, so it counts as part of that word.
  const amp = <span className={cn(serif.className, "mx-[0.18em] text-[0.82em]")}>&amp;</span>;
  return (
    <>
      <span lang="km" className="block font-moul leading-[1.8] text-balance wrap-anywhere" style={{ fontSize: fitWord(size, `${names.groomKm} &-${names.brideKm}`, room, floor - 3, 0.55) }}>
        <KmWords className="font-moul">{names.groomKm}</KmWords><span className="inline-block max-w-full font-moul">{amp}{names.brideKm}</span>
      </span>
      <span lang="en" className={cn(serif.className, "block leading-[1.2] text-balance wrap-anywhere")} style={{ fontSize: fitWord(sizeEn, `${names.groomEn} &-${names.brideEn}`, room, floor, 0.6) }}>
        {names.groomEn}<span className="inline-block max-w-full">{amp}{names.brideEn}</span>
      </span>
    </>
  );
}

/** The event's title, at the size the first screen has room for. */
export function EventTitle({ type }: { type: EventType }) {
  const t = eventType(type);
  return (
    <>
      <span lang="km" className="lc-size-title block font-moul leading-[1.9] text-balance">{t.headingKm}</span>
      <span lang="en" className={cn(serif.className, "lc-size-title-en block leading-[1.4] text-balance")}>{t.headingEn}</span>
    </>
  );
}

/** The date in both languages, at the first screen's size. */
export function FirstDate({ date }: { date: string }) {
  if (!date) return null;
  return (
    <>
      <span lang="km" className="lc-size-text block leading-[1.8] text-balance"><KmWords>{formatKhmerDate(date)}</KmWords></span>
      <span lang="en" className={cn(serif.className, "lc-size-text-en block leading-[1.45] text-balance")}>{formatEnglishDate(date)}</span>
    </>
  );
}

/** On a personal link, the guest's own name; otherwise a general word of invitation. */
function Greeting({ guest }: { guest?: InvitedGuest }) {
  if (!guest) {
    return (
      <>
        <span lang="km" className="lc-size-guest block font-semibold leading-[1.8]">សូមគោរពអញ្ជើញ</span>
        <span lang="en" className={cn(serif.className, "lc-size-guest-en block leading-[1.35]")}>You are warmly invited</span>
      </>
    );
  }
  return (
    <>
      <span lang="km" className="lc-size-text block leading-[1.75]">សូមគោរពអញ្ជើញ</span>
      <span lang="km" className="lc-size-guest block font-moul leading-[1.85] text-balance wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
      <span lang="en" className={cn(serif.className, "lc-size-guest-en block leading-[1.35] text-balance wrap-anywhere")}>Dear {guestNameEn(guest)}</span>
    </>
  );
}

/** The words on the closed window: the event, the couple and the date on one sheet above the latch, the greeting and what to do below the sill. */
export function WindowWords({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  return (
    <span aria-hidden className="contents">
      <span className="lc-hung">
        <EventTitle type={type} />
        <span className="my-[calc(var(--ph)*0.007)] block w-full">
          <Couple names={coupleNames(inv)} size="min(var(--pw) * 0.074, var(--ph) * 0.034)" sizeEn="min(var(--pw) * 0.088, var(--ph) * 0.041)" room="var(--q) * 772 - 28px" floor={18} />
        </span>
        <FirstDate date={inv.eventDate} />
      </span>
      <span className="lc-low">
        <span className="lc-low-in">
          <span className="lc-incised block w-full"><Greeting guest={guest} /></span>
          <span className="lc-btn lc-tap">
            <OpenIcon size={23} />
            <span lang="km" className="leading-[1.75]">ចុចដើម្បីបើកបង្អួច</span>
            <span lang="en">Tap to open the window</span>
          </span>
        </span>
      </span>
    </span>
  );
}

/** The closed window held still: preview cards (`card`, always in both languages) and the Basic plan's opening. */
export function ClosedWindow({ invitation: inv, type, guest, card = false }: { invitation: Invitation; type: EventType; guest?: InvitedGuest; card?: boolean }) {
  return (
    <span className={cn("lc-geo lc-closed lc-wall-in absolute inset-0 isolate block overflow-hidden text-[#483653] [container-type:size]", card && "lc-geo-card")}>
      <WindowScene eager={!card} />
      <WindowWords invitation={inv} type={type} guest={guest} />
    </span>
  );
}
