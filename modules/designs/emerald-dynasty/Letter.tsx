/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { serif } from "./fonts";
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
          <div key={side} data-from={sides.length === 2 ? (at ? "right" : "left") : undefined} className="ed-rise min-w-0">
            <p className="mb-1 text-[14.5px] text-[#27594a]"><Both km={groom ? "មាតាបិតាខាងកូនប្រុស" : "មាតាបិតាខាងកូនស្រី"} en={groom ? "His parents" : "Her parents"} /></p>
            {/* A name given in one language only is shown in both. */}
            {[[p.fatherKm, p.fatherEn], [p.motherKm, p.motherEn]].map(([km, en], i) => (km || en) && (
              <p key={i} className="wrap-anywhere">
                <Both name km={<KmWords>{km || en}</KmWords>} en={en || km} kmClass="text-[16.5px] font-semibold" enClass="mt-0.5 text-[21px]" />
              </p>
            ))}
          </div>
        );
      })}
    </Settle>
  );
}

/**
 * The formal invitation on silk-backed paper, which comes up over the stone (./Hero). One
 * magnolia is pressed into it beside the greeting, and a branch is embroidered at its foot,
 * where no word ever comes. The sheet grows with what it has to say; anything the host left
 * out leaves no gap.
 */
export function Letter({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const t = eventType(type);
  const place = inv.venueNameKm || inv.venueNameEn;
  const partner = (km: string, en: string, at: number) => (
    <div data-drawn="name" className="ed-drawn" style={step(at)}>
      <span lang="km" className="block font-moul text-[clamp(21px,6.6cqw,30px)] leading-[1.95] wrap-anywhere"><KmWords className="font-moul">{km || en}</KmWords></span>
      <span lang="en" className={cn(serif.className, "block leading-[1.14] wrap-anywhere")} style={{ fontSize: fitWord("clamp(33px, 10.6cqw, 50px)", en || km, "100cqw - 64px", 23, 0.55) }}>{en || km}</span>
    </div>
  );
  return (
    <section aria-labelledby="ed-letter-title" className="ed-letter">
      <span aria-hidden className="ed-letter-light"><i className="ed-letter-ray" /></span>
      <div className="ed-letter-in">
        <Settle className="ed-greeting">
          <img src={ART.pressed} width={640} height={640} alt="" aria-hidden loading="lazy" decoding="async" data-drawn="press" className="ed-pressed ed-drawn" />
          <h2 id="ed-letter-title" className="ed-rise">
            <span lang="km" className="block font-moul text-[20px] leading-[1.95] text-balance">{t.headingKm}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(min(30px,12.5cqw),9cqw,40px)] leading-[1.14] text-balance")}>{t.headingEn}</span>
          </h2>
          {guest && (
            <p className="ed-rise mt-6" style={step(1)}>
              <span lang="km" className="block text-[15.5px] leading-[1.85] text-[#27594a]">ជូនចំពោះ</span>
              <span lang="km" className="block font-moul text-[18px] leading-[1.95] wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
              <span lang="en" className={cn(serif.className, "block text-[clamp(21px,6.6cqw,26px)] leading-[1.3] wrap-anywhere")}>Dear {guestNameEn(guest)},</span>
            </p>
          )}
        </Settle>

        <Families invitation={inv} />

        <Settle className="mt-10">
          <p lang="km" className="ed-rise mx-auto max-w-[352px] text-[17px] leading-[2.1] text-balance"><KmWords>{t.inviteKm}</KmWords></p>
          <p lang="en" className="ed-rise mx-auto max-w-[320px] text-[17px] leading-[1.75] text-balance">{t.inviteEn}</p>
        </Settle>

        <Settle className="mt-7">
          {partner(inv.groomKm, inv.groomEn, 0)}
          <span aria-hidden className="ed-amp"><i className="ed-line" /><b className={cn("lang-both", serif.className)}>&amp;</b><i className="ed-line" /></span>
          {partner(inv.brideKm, inv.brideEn, 2)}
        </Settle>

        {(inv.eventDate || inv.startTime || place) && (
          <Settle className="mt-8 text-[16.5px]">
            {inv.eventDate && <p className="ed-rise"><Both km={formatKhmerDate(inv.eventDate)} en={formatEnglishDate(inv.eventDate)} /></p>}
            {inv.startTime && <p className="ed-rise" style={step(1)}><Both km={`វេលា${formatTime(inv.startTime, "km")}`} en={`at ${formatTime(inv.startTime, "en")}`} /></p>}
            {place && <p className="ed-rise wrap-anywhere" style={step(2)}><Both km={place} en={inv.venueNameEn || place} kmClass="font-semibold" enClass="font-semibold" /></p>}
          </Settle>
        )}
        <Settle className="ed-sewn"><img src={ART.sewn} width={760} height={1006} alt="" aria-hidden loading="lazy" decoding="async" data-drawn="branch" className="ed-drawn" /></Settle>
      </div>
    </section>
  );
}
