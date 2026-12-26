import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { serif } from "./fonts";
import { MarginLines } from "./MarginLines";
import { ART, fitWord } from "./palette";
import { Settle } from "./Settle";
import { Both, KmWords, step } from "./text";

const named = (inv: Invitation, side: "groom" | "bride") => {
  const p = inv.parents[side];
  return !!(p.fatherKm || p.motherKm || p.fatherEn || p.motherEn);
};

/** The two families, beside each other where there is room. A side with nobody named is left out. */
function Families({ invitation: inv }: { invitation: Invitation }) {
  const sides = (["groom", "bride"] as const).filter((s) => named(inv, s));
  if (sides.length === 0) return null;
  return (
    <Settle className={cn("mt-10 grid gap-x-7 gap-y-7", sides.length === 2 && "@min-[400px]:grid-cols-2")}>
      {sides.map((side, at) => {
        const p = inv.parents[side], groom = side === "groom";
        return (
          <div key={side} data-from={sides.length === 2 ? (at ? "right" : "left") : undefined} className="kk-rise min-w-0">
            <p className="mb-1 text-[14.5px] text-[#4C6A82]"><Both km={groom ? "មាតាបិតាខាងកូនប្រុស" : "មាតាបិតាខាងកូនស្រី"} en={groom ? "His parents" : "Her parents"} /></p>
            {/* A name given in one language only is shown in both. */}
            {[[p.fatherKm, p.fatherEn], [p.motherKm, p.motherEn]].map(([km, en], i) => (km || en) && (
              <p key={i} className="wrap-anywhere">
                <Both name km={<KmWords>{km || en}</KmWords>} en={en || km} kmClass="text-[16.5px] font-semibold" enClass="mt-0.5 text-[18px]" />
              </p>
            ))}
          </div>
        );
      })}
    </Settle>
  );
}

/**
 * The formal invitation, on the thin white paper that the last cloud of the scene before it
 * (./Hero) turns into: two bamboo strips and the cut-paper kbach come out of the white, and one
 * pressed morning glory lies near its foot, where no word stands. It grows with what it has to say; what the host left out leaves no gap.
 */
export function Letter({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const t = eventType(type);
  const place = inv.venueNameKm || inv.venueNameEn;
  const partner = (km: string, en: string, from: "left" | "right") => (
    <div data-from={from} className="kk-rise">
      <span lang="km" className="block font-moul text-[clamp(21px,6.6cqw,30px)] leading-[1.95] wrap-anywhere"><KmWords className="font-moul">{km || en}</KmWords></span>
      <span lang="en" className={cn(serif.className, "block leading-[1.25] wrap-anywhere")} style={{ fontSize: fitWord("clamp(28px, 9cqw, 43px)", en || km, "100cqw - 76px", 21, 0.6) }}>{en || km}</span>
    </div>
  );
  return (
    <section aria-labelledby="kk-letter-title" className="kk-letter">
      <MarginLines />
      <div aria-hidden className="kk-letter-rim"><Settle><i data-from="left" className="kk-rise kk-rod" data-at="left" /><i data-from="right" className="kk-rise kk-rod" data-at="right" /></Settle></div>
      <div className="kk-letter-in">
        {/* eslint-disable-next-line @next/next/no-img-element -- static design art, sized by CSS */}
        <Settle className="kk-crest"><img src={ART.kbach} width={900} height={290} alt="" aria-hidden loading="lazy" decoding="async" className="kk-set" /></Settle>
        <Settle>
          <h2 id="kk-letter-title" className="kk-rise">
            <span lang="km" className="block font-moul text-[20px] leading-[1.95] text-balance">{t.headingKm}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(min(26px,11cqw),7.8cqw,36px)] leading-[1.25] text-balance")}>{t.headingEn}</span>
          </h2>
          {guest && (
            <p className="kk-rise mt-6" style={step(1)}>
              <span lang="km" className="block text-[15.5px] leading-[1.85] text-[#4C6A82]">ជូនចំពោះ</span>
              <span lang="km" className="block font-moul text-[18px] leading-[1.95] wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
              <span lang="en" className={cn(serif.className, "block text-[clamp(19px,5.8cqw,23px)] leading-[1.4] wrap-anywhere")}>Dear {guestNameEn(guest)},</span>
            </p>
          )}
        </Settle>

        <Families invitation={inv} />

        <Settle className="mt-10">
          <p lang="km" className="kk-rise mx-auto max-w-[352px] text-[17px] leading-[2.1] text-balance"><KmWords>{t.inviteKm}</KmWords></p>
          <p lang="en" className="kk-rise mx-auto max-w-[330px] text-[17px] leading-[1.75] text-balance">{t.inviteEn}</p>
        </Settle>

        <Settle className="mt-7">
          {partner(inv.groomKm, inv.groomEn, "left")}
          <span aria-hidden className="kk-amp"><i className="kk-line-out" /><b className={cn("lang-both", serif.className)}>&amp;</b><i className="kk-line-out" /></span>
          {partner(inv.brideKm, inv.brideEn, "right")}
        </Settle>

        {(inv.eventDate || inv.startTime || place) && (
          <Settle className="mt-8 text-[16.5px]">
            {inv.eventDate && <p className="kk-rise"><Both km={formatKhmerDate(inv.eventDate)} en={formatEnglishDate(inv.eventDate)} /></p>}
            {inv.startTime && <p className="kk-rise" style={step(1)}><Both km={`វេលា${formatTime(inv.startTime, "km")}`} en={`at ${formatTime(inv.startTime, "en")}`} /></p>}
            {place && <p className="kk-rise wrap-anywhere" style={step(2)}><Both km={place} en={inv.venueNameEn || place} kmClass="font-semibold" enClass="font-semibold" /></p>}
          </Settle>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element -- static design art, sized by CSS */}
        <Settle className="kk-pressed"><img src={ART.pressed} width={420} height={525} alt="" aria-hidden loading="lazy" decoding="async" className="kk-set" data-from="right" /></Settle>
      </div>
    </section>
  );
}
