/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { Dahlia, KmName, Leaf, Staff } from "./art";
import { serif } from "./fonts";
import { ART, coupleNames, fitLine, fitWords, oneLineName, type LeafKind, type Names } from "./palette";
import "./opening.css";
import "./theme.css";

/** The music room. One picture that never moves; the light on it is quieter while the page is closed, so the words above the frame can be read. */
export function Room({ lazy = false }: { lazy?: boolean }) {
  return (
    <span aria-hidden className="contents">
      <span className="as-room">
        <img src={ART.room.src} srcSet={ART.room.srcSet} sizes="(min-width: 480px) 560px, 134vw" alt="" loading={lazy ? "lazy" : "eager"} fetchPriority={lazy ? undefined : "high"} />
      </span>
      <span className="as-haze" />
      <span className="as-foot" />
    </span>
  );
}

/** The couple's names, one line per language. `room` is the width one word may take. `tight`: on the strip, whose height is needed for the date, long names get smaller before they take a second line. */
export function NamesLines({ names, size, sizeEn, room, floor = 22, tight = false }: { names: Names; size: string; sizeEn: string; room: string; floor?: number; tight?: boolean }) {
  const fit = (s: string, km: boolean) => {
    const text = km ? `${names.groomKm} ${names.brideKm}` : `${names.groomEn} ${names.brideEn}`;
    return tight ? fitLine(s, text, room, km ? 0.55 : 0.47) : fitWords(s, text, room, km ? floor - 3 : floor, km ? 0.55 : 0.5);
  };
  const amp = <span className={cn(serif.className, "mx-[0.2em] text-[0.84em] italic opacity-75")}>&amp;</span>;
  return (
    <>
      <span lang="km" className={cn("block font-moul text-balance wrap-anywhere", tight ? "leading-[1.7]" : "leading-[1.8]")} style={{ fontSize: fit(size, true) }}>
        <KmName className="font-moul">{names.groomKm}</KmName><span className="inline-block font-moul">{amp}{names.brideKm}</span>
      </span>
      <span lang="en" className={cn(serif.className, "block leading-[1.1] text-balance wrap-anywhere")} style={{ fontSize: fit(sizeEn, false) }}>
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
      <span lang="km" className="as-size-title block font-moul leading-[1.85]">{t.headingKm}</span>
      <span lang="en" className={cn(serif.className, "as-size-title-en block leading-[1.35] italic")}>{t.headingEn}</span>
    </>
  );
}

/** Above the closed frame, in the quiet light of the window: the event and the couple. */
function CoverHead({ names, type }: { names: Names; type: EventType }) {
  return (
    <span aria-hidden className="as-head as-cover">
      <span className="block text-[#522E24]"><EventTitle type={type} /></span>
      <span className="mt-[calc(var(--ph)*0.004)] block w-full">
        <NamesLines names={names} floor={12} room="var(--pw) * 0.82" size="min(9.4cqw, calc(var(--ph) * 0.042))" sizeEn="min(14.5cqw, calc(var(--ph) * 0.066))" />
      </span>
    </span>
  );
}

/** The date in both languages, at the strip's size. */
export function CoverDate({ date }: { date: string }) {
  if (!date) return null;
  return (
    <>
      <span lang="km" className="as-size-text block leading-[1.75] font-medium text-balance">{formatKhmerDate(date)}</span>
      <span lang="en" className={cn(serif.className, "as-size-text-en block leading-[1.4] text-balance lining-nums")}>{formatEnglishDate(date)}</span>
    </>
  );
}

/** The leaves over the frame, from the lowest to the last but one: where each lies on the glass (% of it), how wide, how far turned, and when the breeze takes it. */
const COVERING: { kind: LeafKind; x: number; y: number; w: number; r: number; at: number; rise?: boolean }[] = [
  { kind: "wine", x: 72, y: 73, w: 0.6, r: 34, at: 1.14 },
  { kind: "amber", x: 24, y: 71, w: 0.62, r: -28, at: 1.08 },
  { kind: "oxblood", x: 78, y: 27, w: 0.54, r: 26, at: 0.62, rise: true },
  { kind: "gold", x: 22, y: 27, w: 0.68, r: -24, at: 0.5, rise: true },
];

/**
 * The walnut frame and everything that lies on it. `children` is the picture. The
 * leaves over the glass are only there while the page is closed; the copper one, the
 * last to land, is always there: it comes to rest beside the dahlia and stays.
 */
export function Portrait({ children, lazy = false }: { children: ReactNode; lazy?: boolean }) {
  return (
    <div className="as-portrait">
      <span className="as-aperture">{children}<span aria-hidden className="as-vellum" /></span>
      <span aria-hidden className="as-frame" />
      <span aria-hidden className="as-fillet"><span className="as-fillet-light" /></span>
      <span aria-hidden className="as-cover contents">
        {COVERING.map((l) => (
          <span key={l.kind} className={cn("as-cover-leaf", l.rise && "as-cover-leaf-rise")} style={{ left: `${l.x}%`, top: `${l.y}%`, "--w": `calc(var(--lw) * ${l.w})`, "--r": `${l.r}deg`, "--at": `${l.at}s` } as CSSProperties}>
            <Leaf kind={l.kind} large lazy={lazy} />
          </span>
        ))}
      </span>
      <span aria-hidden className="as-breeze"><Leaf kind="copper" large lazy={lazy} /></span>
      <Dahlia lazy={lazy} className="as-frame-dahlia" />
    </div>
  );
}

/** The strip of music paper under the frame. What is written on it changes as the page opens; the date stays where it is. */
export function MusicStrip({ cover, children, date }: { cover: ReactNode; children?: ReactNode; date: string }) {
  return (
    <div className="as-strip as-paper">
      <Staff gap={4} className="as-strip-staff" />
      <div className="relative grid items-end">
        <span aria-hidden className="as-cover as-strip-cover [grid-area:1/1]">{cover}</span>
        {children && <div className="as-strip-open [grid-area:1/1]">{children}</div>}
      </div>
      <p className="relative"><CoverDate date={date} /></p>
    </div>
  );
}

/** On a personal link, the guest's own name; otherwise a general word of invitation. */
function Greeting({ guest }: { guest?: InvitedGuest }) {
  if (!guest) {
    return (
      <span className="block text-[#702F31]">
        <span lang="km" className="as-size-name block font-moul leading-[1.85]">សូមគោរពអញ្ជើញ</span>
        <span lang="en" className={cn(serif.className, "as-size-name-en block leading-[1.3] italic")}>You are warmly invited</span>
      </span>
    );
  }
  return (
    <span className="block">
      <span lang="km" className="as-size-text block leading-[1.7] text-[#702F31]">សូមគោរពអញ្ជើញ</span>
      <span lang="km" className="as-size-name block font-moul leading-[1.85] text-balance wrap-anywhere"><KmName className="font-moul">{guestNameKm(guest)}</KmName></span>
      <span lang="en" className={cn(serif.className, "as-size-name-en block leading-[1.3] text-balance wrap-anywhere")}><span className="text-[#702F31] italic">Dear</span> {guestNameEn(oneLineName(guest))}</span>
    </span>
  );
}

/** What to do: an oxblood cloth label held by a brass maple leaf. The whole screen takes the tap; this says so. */
function TapLabel() {
  return (
    <span aria-hidden className="as-tap as-cover">
      <img src={ART.clasp} alt="" className="as-clasp" />
      <span className="as-tap-words">
        <span lang="km" className="as-size-text leading-[1.75] font-semibold">ចុចដើម្បីបើក</span>
        <span lang="en" className={cn(serif.className, "as-size-tap-en leading-[1.3]")}>Tap to open</span>
      </span>
    </span>
  );
}

/** A row of old ivory keys at the foot of the scene. */
export const Keys = ({ className }: { className?: string }) => <span aria-hidden className={cn("as-keys block", className)} />;

/** The first screen's parts in order, shared by the page (open or closed) and the still covers. */
export function FirstScreen({ names, date, type, guest, portrait, open }: { names: Names; date: string; type: EventType; guest?: InvitedGuest; portrait: ReactNode; open?: ReactNode }) {
  return (
    <div className="as-first">
      <CoverHead names={names} type={type} />
      {portrait}
      <MusicStrip date={date} cover={<Greeting guest={guest} />}>{open}</MusicStrip>
      <TapLabel />
    </div>
  );
}

/** The closed cover held still: preview cards (`card`, always in both languages) and the Basic plan's opening. */
export function SealedRoom({ invitation: inv, type, guest, card = false }: { invitation: Invitation; type: EventType; guest?: InvitedGuest; card?: boolean }) {
  return (
    <div data-state="sealed" className={cn("as-geo as-hero absolute inset-0 overflow-hidden text-center [container-type:size]", card && "as-geo-card")}>
      <Room lazy={card} />
      <FirstScreen names={coupleNames(inv)} date={inv.eventDate} type={type} guest={guest} portrait={<Portrait lazy={card}><span className="as-paper block size-full" /></Portrait>} />
    </div>
  );
}
