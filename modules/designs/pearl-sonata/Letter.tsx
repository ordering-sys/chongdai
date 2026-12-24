import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { serif } from "./fonts";
import { fitWord } from "./palette";
import { Settle } from "./Settle";
import { Both, KmWords } from "./text";

const named = (inv: Invitation, side: "groom" | "bride") => {
  const p = inv.parents[side];
  return !!(p.fatherKm || p.motherKm || p.fatherEn || p.motherEn);
};

/** A part's place in the order its block comes in (settle.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** The two families: beside each other where there is room, under each other on a phone. A side with nobody named is left out. */
function Families({ invitation: inv }: { invitation: Invitation }) {
  const sides = (["groom", "bride"] as const).filter((s) => named(inv, s));
  if (sides.length === 0) return null;
  return (
    <Settle className={cn("mt-9 grid gap-x-8 gap-y-7", sides.length === 2 && "@min-[420px]:grid-cols-2")}>
      {sides.map((side, at) => {
        const p = inv.parents[side], groom = side === "groom";
        return (
          <div key={side} className="ps-rise min-w-0" style={step(at)}>
            <p className="mb-1 text-[14.5px] text-[#79505f]"><Both km={groom ? "មាតាបិតាខាងកូនប្រុស" : "មាតាបិតាខាងកូនស្រី"} en={groom ? "His parents" : "Her parents"} /></p>
            {/* A name given in one language only is shown in both. */}
            {[[p.fatherKm, p.fatherEn], [p.motherKm, p.motherEn]].map(([km, en], i) => (km || en) && (
              <p key={i} className="wrap-anywhere">
                <Both name km={<KmWords>{km || en}</KmWords>} en={en || km} kmClass="text-[16.5px] font-semibold" enClass="mt-0.5 text-[20px]" />
              </p>
            ))}
          </div>
        );
      })}
    </Settle>
  );
}

/**
 * The formal invitation: a flat ivory sheet with a fine double line, as the case is stitched,
 * rising over the paper found in the pendant (./Hero). The camellia is pressed into it without
 * ink under the last line, where no word ever comes. The sheet grows with what it has to say;
 * anything the host left out leaves no gap.
 */
export function Letter({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const t = eventType(type);
  const place = inv.venueNameKm || inv.venueNameEn;
  const partner = (km: string, en: string, at: number) => (
    <div className="ps-rise" style={step(at)}>
      <span lang="km" className="block font-moul text-[clamp(21px,6.6cqw,29px)] leading-[1.95] wrap-anywhere"><KmWords className="font-moul">{km || en}</KmWords></span>
      <span lang="en" className={cn(serif.className, "block leading-[1.16] wrap-anywhere")} style={{ fontSize: fitWord("clamp(33px, 10.4cqw, 48px)", en || km, "100cqw - 96px", 23, 0.52) }}>{en || km}</span>
    </div>
  );
  return (
    <section aria-labelledby="ps-letter-title" className="ps-sheet">
      <Settle>
        <h2 id="ps-letter-title" className="ps-rise">
          <span lang="km" className="block font-moul text-[20px] leading-[1.95] text-balance">{t.headingKm}</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(min(29px,12.5cqw),8.4cqw,38px)] leading-[1.16] text-balance")}>{t.headingEn}</span>
        </h2>
        {guest && (
          <p className="ps-rise mt-7" style={step(1)}>
            <span lang="km" className="block text-[15.5px] leading-[1.85] text-[#79505f]">ជូនចំពោះ</span>
            <span lang="km" className="block font-moul text-[18px] leading-[1.95] wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(20px,6.4cqw,25px)] leading-[1.3] wrap-anywhere")}>Dear {guestNameEn(guest)},</span>
          </p>
        )}
      </Settle>

      <Families invitation={inv} />

      <Settle className="mt-9">
        <p lang="km" className="ps-rise mx-auto max-w-[352px] text-[17px] leading-[2.1] text-balance"><KmWords>{t.inviteKm}</KmWords></p>
        <p lang="en" className="ps-rise mx-auto max-w-[320px] text-[17px] leading-[1.75] text-balance">{t.inviteEn}</p>
      </Settle>

      <Settle className="mt-7">
        {partner(inv.groomKm, inv.groomEn, 0)}
        <span aria-hidden style={step(1)} className={cn(serif.className, "lang-both ps-rise my-1 block text-[28px] leading-[1.3] text-[#8f5766]")}>&amp;</span>
        {partner(inv.brideKm, inv.brideEn, 2)}
      </Settle>

      {(inv.eventDate || inv.startTime || place) && (
        <Settle className="mt-8 text-[16.5px]">
          {inv.eventDate && <p className="ps-rise"><Both km={formatKhmerDate(inv.eventDate)} en={formatEnglishDate(inv.eventDate)} /></p>}
          {inv.startTime && <p className="ps-rise" style={step(1)}><Both km={`វេលា${formatTime(inv.startTime, "km")}`} en={`at ${formatTime(inv.startTime, "en")}`} /></p>}
          {place && <p className="ps-rise wrap-anywhere" style={step(2)}><Both km={place} en={inv.venueNameEn || place} kmClass="font-semibold" enClass="font-semibold" /></p>}
        </Settle>
      )}
      <Settle><span aria-hidden className="ps-pressed ps-emerge" /></Settle>
    </section>
  );
}
