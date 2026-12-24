/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { KmName, PairGlows, PairStar, Spray, starPath } from "./art";
import { CHART, SIGNATURE } from "./constellation";
import { serif } from "./fonts";
import { OPENING_KEYFRAMES } from "./orbit";
import { ART, coupleNames, fitLine, fitWords, oneLineName, type Names } from "./palette";
import "./opening.css";
import "./theme.css";

/** The dome, open to an empty sky. One picture that never moves. */
export function Dome({ lazy = false }: { lazy?: boolean }) {
  return (
    <span aria-hidden className="contents">
      <span className="cl-dome">
        <img src={ART.dome.src} srcSet={ART.dome.srcSet} sizes="(min-width: 480px) 540px, 116vw" alt="" loading={lazy ? "lazy" : "eager"} fetchPriority={lazy ? undefined : "high"} />
      </span>
      <span className="cl-foot" />
    </span>
  );
}

/** The gallery's six-star shape, a little wider than the portrait. */
const FIGURE = SIGNATURE.map(([x, y]) => [((x - CHART.w / 2) * 1.16).toFixed(1), ((y - CHART.h / 2) * 1.16).toFixed(1)] as const);
/** Turned over, no star of it touches the couple's own two. */
const LINE = FIGURE.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("");

/**
 * The twin orbits and what they hold: ring images behind the print, then the print,
 * then the one short piece of ring that passes in front of its lower left corner. The
 * two stars, the constellation and the comet are drawn in an svg with the rings' own
 * coordinates (./orbit.ts). `still`: no stars, for a single framed photo.
 */
export function Orbits({ children, lazy = false, still = false }: { children: ReactNode; lazy?: boolean; still?: boolean }) {
  const loading = lazy ? "lazy" : "eager";
  const ringA = <img src={ART.ringA.src} srcSet={ART.ringA.srcSet} sizes="(min-width: 480px) 460px, 105vw" alt="" loading={loading} decoding="async" className="cl-ring cl-ring-a" />;
  return (
    <div className="cl-stage">
      <span aria-hidden className="contents">
        {ringA}
        <img src={ART.ringB.src} srcSet={ART.ringB.srcSet} sizes="(min-width: 480px) 460px, 105vw" alt="" loading={loading} decoding="async" className="cl-ring cl-ring-b" />
        {!still && (
          <svg viewBox="-200 -200 400 400" className="cl-sky">
            <path d={LINE} fill="none" stroke="#D6B77C" strokeWidth="1.1" className="cl-figure-line" />
            <g className="cl-figure-stars" fill="#FAF6ED">{FIGURE.map(([x, y]) => <path key={x} d={starPath(6)} transform={`translate(${x} ${y})`} />)}</g>
          </svg>
        )}
      </span>
      <span className="cl-print">{children}</span>
      <span aria-hidden className="contents">
        <span className="cl-ring-front">{ringA}</span>
        {!still && (
          <svg viewBox="-200 -200 400 400" className="cl-sky">
            <PairGlows />
            <g className="cl-comet"><path d="M4 0C-20 -1.6 -52 -1.4 -84 0C-52 1.4 -20 1.6 4 0z" fill="url(#cl-tail)" /><circle r="2.6" fill="#FFFDF8" /></g>
            <defs><linearGradient id="cl-tail" x1="1" x2="0"><stop offset="0" stopColor="#FFF6DF" /><stop offset="1" stopColor="#D6B77C" stopOpacity="0" /></linearGradient></defs>
            <g className="cl-star cl-star-1"><g className="cl-star-light"><PairStar /></g></g>
            <g className="cl-star cl-star-2"><g className="cl-star-light"><PairStar second r={13.5} /></g></g>
          </svg>
        )}
      </span>
    </div>
  );
}

/** The couple's names, one line per language. `room` is the width one word may take. `tight`: long names get smaller before they take a second line. */
export function NamesLines({ names, size, sizeEn, room, floor = 22, tight = false }: { names: Names; size: string; sizeEn: string; room: string; floor?: number; tight?: boolean }) {
  const fit = (s: string, km: boolean) => {
    const text = km ? `${names.groomKm} ${names.brideKm}` : `${names.groomEn} ${names.brideEn}`;
    // The "&" stays with the second name, so it counts as part of that word.
    const words = fitWords(s, text.replace(" ", " &-"), room, km ? floor - 3 : floor, km ? 0.55 : 0.54);
    return tight ? `min(${fitLine(s, text, room, km ? 0.55 : 0.5)}, ${words})` : words;
  };
  const amp = <span className={cn(serif.className, "mx-[0.2em] text-[0.8em] text-[#D6B77C] italic")}>&amp;</span>;
  return (
    <>
      <span lang="km" className="block font-moul leading-[1.75] text-balance wrap-anywhere" style={{ fontSize: fit(size, true) }}>
        <KmName className="font-moul">{names.groomKm}</KmName><span className="inline-block font-moul">{amp}{names.brideKm}</span>
      </span>
      <span lang="en" className={cn(serif.className, "block leading-[1.16] font-light text-balance wrap-anywhere")} style={{ fontSize: fit(sizeEn, false) }}>
        {names.groomEn}<span className="inline-block">{amp}{names.brideEn}</span>
      </span>
    </>
  );
}

/** The event's title, in the size the first screen has room for. */
export function EventTitle({ type }: { type: EventType }) {
  const t = eventType(type);
  return (
    <>
      <span lang="km" className="cl-size-title block font-moul leading-[1.85]">{t.headingKm}</span>
      <span lang="en" className={cn(serif.className, "cl-size-title-en block leading-[1.35]")}>{t.headingEn}</span>
    </>
  );
}

/** Inside the open ellipse of the closed cover: the event and the couple. */
function CoverHead({ names, type }: { names: Names; type: EventType }) {
  return (
    <span aria-hidden className="cl-head cl-cover">
      <span className="block text-[#EBD5A6]"><EventTitle type={type} /></span>
      <span className="mt-[calc(var(--u)*6)] block w-full">
        <NamesLines names={names} floor={15} room="var(--sw) * 0.64" size="calc(var(--u) * 40)" sizeEn="calc(var(--u) * 56)" />
      </span>
    </span>
  );
}

/** The date in both languages, at the first screen's size. */
export function CoverDate({ date }: { date: string }) {
  if (!date) return null;
  return (
    <>
      <span lang="km" className="cl-size-text block leading-[1.75] text-balance">{formatKhmerDate(date)}</span>
      <span lang="en" className={cn(serif.className, "cl-size-text-en block leading-[1.45] text-balance lining-nums")}>{formatEnglishDate(date)}</span>
    </>
  );
}

/** On a personal link, the guest's own name; otherwise a general word of invitation. */
function Greeting({ guest }: { guest?: InvitedGuest }) {
  if (!guest) {
    return (
      <>
        <span lang="km" className="cl-size-name block font-moul leading-[1.85]">សូមគោរពអញ្ជើញ</span>
        <span lang="en" className={cn(serif.className, "cl-size-name-en block leading-[1.3]")}>You are warmly invited</span>
      </>
    );
  }
  return (
    <>
      <span lang="km" className="cl-size-text block leading-[1.7] text-[#EBD5A6]">សូមគោរពអញ្ជើញ</span>
      <span lang="km" className="cl-size-name block font-moul leading-[1.85] text-balance wrap-anywhere"><KmName className="font-moul">{guestNameKm(guest)}</KmName></span>
      <span lang="en" className={cn(serif.className, "cl-size-name-en block leading-[1.3] text-balance wrap-anywhere")}><span className="text-[#EBD5A6] italic">Dear</span> {guestNameEn(oneLineName(guest))}</span>
    </>
  );
}

/** What to do: one button with the compass clasp on it. The whole screen takes the tap; this says so. */
function TapLabel({ lazy }: { lazy: boolean }) {
  return (
    <span aria-hidden className="cl-tap">
      <span className="cl-clasp">
        <img src={ART.clasp.src} alt="" loading={lazy ? "lazy" : "eager"} />
        <span className="cl-clasp-pearl" />
      </span>
      <span>
        <span lang="km" className="cl-size-text block leading-[1.75] font-semibold">ចុចដើម្បីបើក</span>
        <span lang="en" className="cl-size-text block leading-[1.5] font-semibold">Tap to open</span>
      </span>
    </span>
  );
}

/** The first screen's parts in order, shared by the page (open or closed) and the still covers. */
export function FirstScreen({ names, date, type, guest, orbits, open, lazy = false }: { names: Names; date: string; type: EventType; guest?: InvitedGuest; orbits: ReactNode; open?: ReactNode; lazy?: boolean }) {
  return (
    <div className="cl-first">
      <style>{OPENING_KEYFRAMES}</style>
      {open && <p className="cl-open-title text-[#EBD5A6]"><EventTitle type={type} /></p>}
      <Spray lazy={lazy} small={lazy} className="cl-spray" />
      {orbits}
      <CoverHead names={names} type={type} />
      <div className="cl-words">
        <span aria-hidden className="cl-cover cl-words-cover">
          {date && <span className="block"><CoverDate date={date} /></span>}
          <span className="block"><Greeting guest={guest} /></span>
          <TapLabel lazy={lazy} />
        </span>
        {open && <div className="cl-words-open">{open}</div>}
      </div>
    </div>
  );
}

/** The closed cover held still: preview cards (`card`, always in both languages) and the Basic plan's opening. */
export function SealedSky({ invitation: inv, type, guest, card = false }: { invitation: Invitation; type: EventType; guest?: InvitedGuest; card?: boolean }) {
  return (
    <div data-state="sealed" className={cn("cl-geo cl-hero absolute inset-0 overflow-hidden text-center [container-type:size]", card && "cl-geo-card")}>
      <Dome lazy={card} />
      <FirstScreen names={coupleNames(inv)} date={inv.eventDate} type={type} guest={guest} lazy={card} orbits={<Orbits lazy={card}>{null}</Orbits>} />
    </div>
  );
}
