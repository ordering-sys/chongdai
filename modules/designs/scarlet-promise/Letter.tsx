import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { serif } from "./fonts";
import { fitWord } from "./palette";
import { Settle } from "./Settle";
import { Both, KmWords, step } from "./text";
import { Thread } from "./Thread";

const named = (inv: Invitation, side: "groom" | "bride") => {
  const p = inv.parents[side];
  return !!(p.fatherKm || p.motherKm || p.fatherEn || p.motherEn);
};

/** The two families, beside each other where there is room. A side with nobody named is left out. */
function Families({ invitation: inv }: { invitation: Invitation }) {
  const sides = (["groom", "bride"] as const).filter((s) => named(inv, s));
  if (sides.length === 0) return null;
  return (
    <Settle className={cn("mt-11 grid gap-x-7 gap-y-8", sides.length === 2 && "@min-[400px]:grid-cols-2")}>
      {sides.map((side, at) => {
        const p = inv.parents[side], groom = side === "groom";
        return (
          <div key={side} className="sp-rise min-w-0" style={step(at)}>
            <p className="mb-1 text-[14.5px] text-[#781d27]"><Both km={groom ? "មាតាបិតាខាងកូនប្រុស" : "មាតាបិតាខាងកូនស្រី"} en={groom ? "His parents" : "Her parents"} /></p>
            {/* A name given in one language only is shown in both. */}
            {[[p.fatherKm, p.fatherEn], [p.motherKm, p.motherEn]].map(([km, en], i) => (km || en) && (
              <p key={i} className="wrap-anywhere">
                <Both name km={<KmWords>{km || en}</KmWords>} en={en || km} kmClass="text-[16.5px] font-semibold" enClass="mt-0.5 text-[22px]" />
              </p>
            ))}
          </div>
        );
      })}
    </Settle>
  );
}

/**
 * The formal invitation on ivory paper, which comes up over the garden (./Hero). The cord from
 * the gate reaches its upper edge and goes down its left margin. The paper grows with what it
 * has to say; anything the host left out leaves no gap.
 */
export function Letter({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const t = eventType(type);
  const place = inv.venueNameKm || inv.venueNameEn;
  const partner = (km: string, en: string, at: number) => (
    <div className="sp-rise" style={step(at)}>
      <span lang="km" className="block font-moul text-[clamp(21px,6.6cqw,30px)] leading-[1.95] wrap-anywhere"><KmWords className="font-moul">{km || en}</KmWords></span>
      <span lang="en" className={cn(serif.className, "block leading-[1.12] wrap-anywhere")} style={{ fontSize: fitWord("clamp(34px, 11cqw, 52px)", en || km, "100cqw - 72px", 23, 0.54) }}>{en || km}</span>
    </div>
  );
  return (
    <section aria-labelledby="sp-letter-title" className="sp-letter">
      <Thread route="letter" />
      <div className="sp-letter-in">
        <Settle>
          <h2 id="sp-letter-title" className="sp-rise">
            <span lang="km" className="block font-moul text-[20px] leading-[1.95] text-balance text-[#781d27]">{t.headingKm}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(min(32px,13cqw),9.6cqw,42px)] leading-[1.12] text-balance text-[#781d27]")}>{t.headingEn}</span>
          </h2>
          {guest && (
            <p className="sp-rise mt-7" style={step(1)}>
              <span lang="km" className="block text-[15.5px] leading-[1.85] text-[#781d27]">ជូនចំពោះ</span>
              <span lang="km" className="block font-moul text-[18px] leading-[1.95] wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
              <span lang="en" className={cn(serif.className, "block text-[clamp(22px,7cqw,28px)] leading-[1.3] wrap-anywhere")}>Dear {guestNameEn(guest)},</span>
            </p>
          )}
        </Settle>

        <Families invitation={inv} />

        <Settle className="mt-11">
          <p lang="km" className="sp-rise mx-auto max-w-[352px] text-[17px] leading-[2.1] text-balance"><KmWords>{t.inviteKm}</KmWords></p>
          <p lang="en" className="sp-rise mx-auto max-w-[320px] text-[17px] leading-[1.75] text-balance">{t.inviteEn}</p>
        </Settle>

        <Settle className="mt-8">
          {partner(inv.groomKm, inv.groomEn, 0)}
          <span aria-hidden className={cn("lang-both sp-rise block text-[30px] leading-[1.5] text-[#a92b32]", serif.className)} style={step(1)}>&amp;</span>
          {partner(inv.brideKm, inv.brideEn, 2)}
        </Settle>

        {(inv.eventDate || inv.startTime || place) && (
          <Settle className="mt-9 text-[16.5px]">
            {inv.eventDate && <p className="sp-rise"><Both km={formatKhmerDate(inv.eventDate)} en={formatEnglishDate(inv.eventDate)} /></p>}
            {inv.startTime && <p className="sp-rise" style={step(1)}><Both km={`វេលា${formatTime(inv.startTime, "km")}`} en={`at ${formatTime(inv.startTime, "en")}`} /></p>}
            {place && <p className="sp-rise wrap-anywhere" style={step(2)}><Both km={place} en={inv.venueNameEn || place} kmClass="font-semibold" enClass="font-semibold" /></p>}
          </Settle>
        )}
      </div>
    </section>
  );
}
