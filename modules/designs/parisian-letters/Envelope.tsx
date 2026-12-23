/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { InkRule, LetterPaper, Postmark, ShortDate, WeddingStamp } from "./art";
import { script } from "./fonts";
import { ART, PL, coupleNames, fitWords, type Names } from "./palette";
import "./opening.css";

export const deskSrcSet = `${ART.desk[720]} 720w, ${ART.desk[1080]} 1080w`;

type Cover = { names: Names; date: string; type: EventType };

/**
 * The names as they stand on both sheets of the opening: written from the left
 * like a letter, with the couple's stamp and its cancellation at the right.
 * `heading`: the page's own h1 (the copy on the closed envelope is only paper).
 * `both`: one line per name pair, for previews that show the two languages at once.
 */
export function NamesBlock({ names, date, type, heading = false, both = false, className }: Cover & { heading?: boolean; both?: boolean; className?: string }) {
  const t = eventType(type);
  const H = heading ? "h1" : "p";
  const ink = heading ? "pl-ink" : undefined;
  // What the stamp leaves of each sheet's width.
  const room = heading ? "76cqw - 62px" : "54cqw - 42px";
  return (
    <div className={className} style={{ color: PL.ink }}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className={ink} style={{ color: PL.french }}>
            <span lang="km" className="block font-moul leading-[1.9]" style={{ fontSize: both ? "min(3.2cqw, 13px)" : "clamp(11px, calc(var(--ph) * 0.0155), 13px)" }}>{t.headingKm}</span>
            <span lang="en" className="block font-serif italic" style={{ fontSize: both ? "min(4cqw, 16px)" : "clamp(14px, calc(var(--ph) * 0.0195), 17px)" }}>{t.headingEn}</span>
          </p>
          <H className={cn("mt-[calc(var(--ph)*0.004)] flex flex-col", ink)} style={{ "--i": 1 } as React.CSSProperties}>
            <span lang="km" className="font-moul leading-[1.72] wrap-anywhere" style={{ fontSize: both ? "min(5.6cqw, calc(var(--ph) * 0.031))" : fitWords(heading ? "min(8.6cqw, calc(var(--ph) * 0.043))" : "min(7.6cqw, calc(var(--ph) * 0.037))", `${names.groomKm} &_${names.brideKm}`, room, 15) }}>
              {names.groomKm} {!both && <br />}<span className={cn("font-moul", !both && "whitespace-nowrap")}><span className="font-khmer text-[0.72em]" style={{ color: PL.french }}>&amp;</span> {names.brideKm}</span>
            </span>
            <span
              lang="en"
              className={cn(script.className, "wrap-anywhere", both ? "leading-[1.15]" : "leading-[0.98]")}
              style={{ fontSize: both ? fitWords("min(7.4cqw, calc(var(--ph) * 0.04))", `${names.groomEn}_&_${names.brideEn}`, "54cqw - 40px", 12) : fitWords(heading ? "min(16.4cqw, calc(var(--ph) * 0.08))" : "min(15cqw, calc(var(--ph) * 0.071))", `${names.groomEn} &_${names.brideEn}`, room, 24) }}
            >
              {names.groomEn} {!both && <br />}<span className={both ? undefined : "whitespace-nowrap"}>&amp; {names.brideEn}</span>
            </span>
          </H>
        </div>
        {/* The postmark strikes the stamp's upper corner, over its empty sky, so the initials and year under the picture stay clear.
            Hidden from screen readers: the same date is written in full below. */}
        <div aria-hidden className={cn("relative mt-[calc(var(--ph)*0.012)] w-[min(24cqw,calc(var(--ph)*0.115))] shrink-0 rotate-[3deg]", heading && "pl-ink")}>
          <WeddingStamp names={names} date={date} />
          {date && (
            <Postmark id={heading ? "pl-hero-mark" : "pl-cover-mark"} names={names} type={type} className={cn("absolute! -top-[17%] -left-[43%] w-[86%] -rotate-12", heading && "pl-strike")}>
              <span className="text-[min(1.8cqw,8px)] font-semibold whitespace-nowrap" style={{ color: PL.deep }}><ShortDate date={date} /></span>
            </Postmark>
          )}
        </div>
      </div>
      {date && (
        <div className={cn("mt-[calc(var(--ph)*0.008)]", ink)} style={{ "--i": 2 } as React.CSSProperties}>
          <InkRule className="mb-[calc(var(--ph)*0.007)] max-w-[172px]" />
          <p style={{ fontSize: both ? "min(3.6cqw, calc(var(--ph) * 0.0165))" : "clamp(12.5px, calc(var(--ph) * 0.0185), 16px)" }}>
            <span lang="km" className="block leading-[1.75]">{formatKhmerDate(date)}</span>
            <span lang="en" className="block leading-[1.6]">{formatEnglishDate(date)}</span>
          </p>
        </div>
      )}
    </div>
  );
}

/** The announcement tucked behind the envelope. */
export function Announcement(props: Cover & { both?: boolean }) {
  return (
    <div className="pl-ann pl-cover">
      <LetterPaper className="h-full"><NamesBlock {...props} className="px-[4.4cqw] pt-[calc(var(--ph)*0.012)]" /></LetterPaper>
    </div>
  );
}

/** Whom the letter is for, in the couple's hand on the lower flap: the guest's own name on a personal link. */
function Address({ guest }: { guest?: InvitedGuest }) {
  const en = guest ? guestNameEn(guest) : "Our honoured guest";
  const km = guest ? guestNameKm(guest) : "ភ្ញៀវកិត្តិយស";
  // A long name and title take smaller writing, so the address stays between the wax and the envelope's edge.
  const hand = en.length > 40 ? 0.06 : en.length > 24 ? 0.075 : 0.092;
  return (
    <span className="pl-address" style={{ color: PL.ink }}>
      <span lang="km" className="text-[max(var(--floor),calc(var(--w)*0.038))] leading-[1.7]" style={{ color: PL.french }}>ជូនចំពោះ</span>
      <span lang="en" className="font-serif text-[max(var(--floor),calc(var(--w)*0.042))] italic" style={{ color: PL.french }}>To</span>
      <span lang="km" className="leading-[1.65] font-semibold text-balance wrap-anywhere" style={{ fontSize: `max(var(--floor), calc(var(--w) * ${km.length > 44 ? 0.044 : 0.052}))` }}>{km}</span>
      <span lang="en" className={cn(script.className, "leading-[1.02] text-balance wrap-anywhere")} style={{ fontSize: `calc(var(--w) * ${hand})` }}>{en}</span>
      <InkRule className="mt-1.5 max-w-[58%] opacity-80" />
    </span>
  );
}

/** The envelope's back panel (behind the postcard), then its pocket with the address and the flap's shadow (in front of it). */
export const EnvelopeBack = () => <span aria-hidden className="pl-env pl-back pl-cover"><img src={ART.envelope.back} alt="" /></span>;
export const EnvelopePocket = ({ guest }: { guest?: InvitedGuest }) => (
  <span className="pl-env pl-pocket pl-cover">
    <img src={ART.envelope.pocket} alt="" />
    <Address guest={guest} />
    <img src={ART.envelope.shade} alt="" className="pl-shade" />
  </span>
);
/** The flap, both faces, with the wax on its tip. */
export const EnvelopeFlap = () => (
  <span aria-hidden className="pl-env pl-flap pl-cover">
    <span>
      <img src={ART.envelope.flap} alt="" />
      <span className="pl-seal"><img src={ART.seal} alt="" /><span className="pl-glint" /></span>
    </span>
    <span className="pl-flap-in"><img src={ART.envelope.flapIn} alt="" /></span>
  </span>
);
export const EnvelopeBloom = () => <img src={ART.hydrangea} alt="" aria-hidden className="pl-bloom pl-cover" />;

/** The writing desk behind everything. */
export function Desk({ eager = false }: { eager?: boolean }) {
  return (
    <img
      src={ART.desk[1080]}
      srcSet={deskSrcSet}
      sizes="(min-width: 480px) 480px, 100vw"
      alt=""
      aria-hidden
      fetchPriority={eager ? "high" : undefined}
      className="absolute inset-x-0 top-0 h-[var(--ph)] w-full object-cover object-[50%_40%]"
    />
  );
}

/** What to do, under the envelope. */
export function TapWords({ className }: { className?: string }) {
  return (
    <span className={cn("absolute inset-x-0 z-10 block pr-[36%] text-left text-[max(var(--floor),min(15px,calc(var(--pw)*0.0385)))] font-medium", className)} style={{ top: "calc(var(--ey) + var(--h) + var(--ph) * 0.02)", paddingLeft: "calc((var(--pw) - var(--w)) / 2 + 4px)", color: PL.ink }}>
      <span lang="km" className="block leading-[1.8]">ចុចលើត្រា ដើម្បីបើកសំបុត្រ</span>
      <span lang="en" className="block">Tap the seal to open</span>
    </span>
  );
}

/**
 * The sealed envelope on the desk, held still: the Basic cover (`plainCover`)
 * and the opening card in previews (`card`, which shows both languages).
 */
export function SealedScene({ invitation: inv, type, guest, card = false }: { invitation: Invitation; type: EventType; guest?: InvitedGuest; card?: boolean }) {
  const cover = { names: coupleNames(inv), date: inv.eventDate, type };
  return (
    <span className={cn("absolute inset-0 block overflow-hidden text-left", card ? "[container-type:size]" : "[container-type:inline-size]")} style={{ background: PL.linen }}>
      <span className={cn("pl-geo absolute inset-0 block", card && "pl-geo-card")}>
        <Desk eager />
        <img src={ART.cornerSmall} alt="" aria-hidden className="pl-corner" />
        <Announcement {...cover} both={card} />
        <EnvelopeBack />
        <EnvelopePocket guest={guest} />
        <EnvelopeFlap />
        <EnvelopeBloom />
        <TapWords />
      </span>
    </span>
  );
}
