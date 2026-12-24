import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { serif } from "./fonts";
import { fitWord } from "./palette";
import { Sunlit } from "./Reveal";
import { Both, Hairline, KmWords } from "./text";

const named = (inv: Invitation, side: "groom" | "bride") => {
  const p = inv.parents[side];
  return !!(p.fatherKm || p.motherKm || p.fatherEn || p.motherEn);
};

/** A part's place in the order its block comes in (reveal.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** The two families: beside each other where there is room, under each other on a phone. A side with nobody named is left out. */
function Families({ invitation: inv }: { invitation: Invitation }) {
  const sides = (["groom", "bride"] as const).filter((s) => named(inv, s));
  if (sides.length === 0) return null;
  return (
    <Sunlit className={cn("mt-9 grid gap-x-6 gap-y-7", sides.length === 2 && "@min-[420px]:grid-cols-2")}>
      {sides.map((side, at) => {
        const p = inv.parents[side], groom = side === "groom";
        return (
          <div key={side} className="lc-settle min-w-0" style={step(at)}>
            <p className="mb-1 text-[14.5px] text-[#6A5580]"><Both km={groom ? "មាតាបិតាខាងកូនប្រុស" : "មាតាបិតាខាងកូនស្រី"} en={groom ? "His parents" : "Her parents"} /></p>
            {/* A name given in one language only is shown in both. */}
            {[[p.fatherKm, p.fatherEn], [p.motherKm, p.motherEn]].map(([km, en], i) => (km || en) && (
              <p key={i} className="wrap-anywhere">
                <Both name km={<KmWords>{km || en}</KmWords>} en={en || km} kmClass="text-[16.5px] font-semibold" enClass="mt-0.5 text-[18.5px]" />
              </p>
            ))}
          </div>
        );
      })}
    </Sunlit>
  );
}

/**
 * The formal invitation: a sheet of warm linen paper that comes to lie over the lavender
 * outside (./Hero), with one stem pressed in its left margin, where no word ever comes. The
 * sheet grows with what it has to say; anything the host left out leaves no gap. Its lines
 * come one after another as they are reached.
 */
export function Letter({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const t = eventType(type);
  const place = inv.venueNameKm || inv.venueNameEn;
  const partner = (km: string, en: string, from: string) => (
    <div className={from}>
      <span lang="km" className="block font-moul text-[clamp(20px,6.1cqw,27px)] leading-[1.95] wrap-anywhere"><KmWords className="font-moul">{km || en}</KmWords></span>
      <span lang="en" className={cn(serif.className, "block leading-[1.24] wrap-anywhere")} style={{ fontSize: fitWord("clamp(27px, 8.2cqw, 38px)", en || km, "100cqw - 132px", 20, 0.6) }}>{en || km}</span>
    </div>
  );
  return (
    <section aria-labelledby="lc-letter-title" className="lc-sheet lc-paper">
      <Sunlit className="lc-margin"><span aria-hidden className="lc-pressed lc-draw" /></Sunlit>
      <Sunlit>
        <h2 id="lc-letter-title" className="lc-settle">
          <span lang="km" className="block font-moul text-[20px] leading-[1.95] text-balance">{t.headingKm}</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(min(27px,12.5cqw),7.7cqw,34px)] leading-[1.24] text-balance")}>{t.headingEn}</span>
        </h2>
        {guest && (
          <div className="mt-7">
            <p className="lc-settle" style={step(1)}>
              <span lang="km" className="block text-[15.5px] leading-[1.85] text-[#6A5580]">ជូនចំពោះ</span>
              <span lang="km" className="block font-moul text-[18px] leading-[1.95] wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
              <span lang="en" className={cn(serif.className, "block text-[clamp(17px,5.7cqw,22px)] leading-[1.35] wrap-anywhere")}>Dear {guestNameEn(guest)},</span>
            </p>
            <Hairline className="mt-4" />
          </div>
        )}
      </Sunlit>

      <Families invitation={inv} />

      <Sunlit className="mt-9">
        <p lang="km" className="lc-settle max-w-[372px] text-[17px] leading-[2.1]"><KmWords>{t.inviteKm}</KmWords></p>
        <p lang="en" className="lc-settle max-w-[340px] text-[17px] leading-[1.75] text-pretty">{t.inviteEn}</p>
      </Sunlit>

      <Sunlit className="mt-7">
        {partner(inv.groomKm, inv.groomEn, "lc-from-left")}
        <span aria-hidden style={step(2)} className={cn(serif.className, "lang-both lc-settle my-0.5 block text-[24px] leading-[1.4] text-[#796499]")}>&amp;</span>
        {partner(inv.brideKm, inv.brideEn, "lc-from-right")}
      </Sunlit>

      {(inv.eventDate || inv.startTime || place) && (
        <Sunlit className="mt-8 text-[16.5px]">
          {inv.eventDate && <p className="lc-settle"><Both km={formatKhmerDate(inv.eventDate)} en={formatEnglishDate(inv.eventDate)} /></p>}
          {inv.startTime && <p className="lc-settle" style={step(1)}><Both km={`វេលា${formatTime(inv.startTime, "km")}`} en={`at ${formatTime(inv.startTime, "en")}`} /></p>}
          {place && <p className="lc-settle wrap-anywhere" style={step(2)}><Both km={place} en={inv.venueNameEn || place} kmClass="font-semibold" enClass="font-semibold" /></p>}
        </Sunlit>
      )}
    </section>
  );
}
