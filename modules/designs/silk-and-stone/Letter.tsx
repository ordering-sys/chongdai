import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { serif } from "./fonts";
import { fitWord } from "./palette";
import { Lit } from "./Reveal";
import { Both, KmWords, Seam } from "./text";

const named = (inv: Invitation, side: "groom" | "bride") => {
  const p = inv.parents[side];
  return !!(p.fatherKm || p.motherKm || p.fatherEn || p.motherEn);
};

/** The two families: beside each other where there is room, under each other on a small phone. A side with nobody named is left out. */
function Families({ invitation: inv }: { invitation: Invitation }) {
  const sides = (["groom", "bride"] as const).filter((s) => named(inv, s));
  if (sides.length === 0) return null;
  return (
    <div className={cn("mt-9 grid gap-x-5 gap-y-7", sides.length === 2 && "@min-[372px]:grid-cols-2")}>
      {sides.map((side) => {
        const p = inv.parents[side], groom = side === "groom";
        return (
          <div key={side} className="min-w-0">
            <p className="mb-1 text-[14.5px] text-[#6B5845]"><Both km={groom ? "មាតាបិតាខាងកូនប្រុស" : "មាតាបិតាខាងកូនស្រី"} en={groom ? "His parents" : "Her parents"} /></p>
            {/* A name given in one language only is shown in both. */}
            {[[p.fatherKm, p.fatherEn], [p.motherKm, p.motherEn]].map(([km, en], i) => (km || en) && (
              <p key={i} className="wrap-anywhere">
                <Both name km={<KmWords>{km || en}</KmWords>} en={en || km} kmClass="text-[16.5px] font-semibold" enClass="mt-0.5 text-[18.5px]" />
              </p>
            ))}
          </div>
        );
      })}
    </div>
  );
}

/**
 * The formal invitation: a sheet of heavy cotton paper, after the depth of the arch quite
 * flat. One slim line is pressed into it beside the words, where the walls' seam was. The
 * sheet grows with what it has to say; anything the host left out leaves no gap.
 */
export function Letter({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const t = eventType(type);
  const place = inv.venueNameKm || inv.venueNameEn;
  const partner = (km: string, en: string) => (
    <>
      <span lang="km" className="block font-moul text-[clamp(20px,6.1cqw,26px)] leading-[1.95] wrap-anywhere"><KmWords className="font-moul">{km || en}</KmWords></span>
      <span lang="en" className={cn(serif.className, "block leading-[1.22] wrap-anywhere")} style={{ fontSize: fitWord("clamp(29px, 8.6cqw, 38px)", en || km, "100cqw - 92px", 21, 0.58) }}>{en || km}</span>
    </>
  );
  return (
    <section aria-labelledby="ss-letter-title" className="ss-paper relative py-18 pr-7 pl-[clamp(44px,14.5cqw,68px)]">
      <Lit>
        <Seam className="inset-y-18 left-[clamp(20px,6.6cqw,32px)]" />
        <div className="ss-settle">
          <h2 id="ss-letter-title">
            <span lang="km" className="block font-moul text-[20px] leading-[1.95] text-balance">{t.headingKm}</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(min(28px,12.5cqw),8cqw,34px)] leading-[1.2] text-balance")}>{t.headingEn}</span>
          </h2>

          {guest && (
            <p className="mt-7">
              <span lang="km" className="block text-[15.5px] leading-[1.85] text-[#6B5845]">ជូនចំពោះ</span>
              <span lang="km" className="block font-moul text-[18px] leading-[1.95] wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
              <span lang="en" className={cn(serif.className, "block text-[23px] leading-[1.35] wrap-anywhere")}>Dear {guestNameEn(guest)},</span>
            </p>
          )}

          <Families invitation={inv} />

          <p lang="km" className="mt-9 max-w-[352px] text-[17px] leading-[2.1]"><KmWords>{t.inviteKm}</KmWords></p>
          <p lang="en" className="mt-9 max-w-[320px] text-[17px] leading-[1.75] text-pretty">{t.inviteEn}</p>

          <div className="mt-7">
            {partner(inv.groomKm, inv.groomEn)}
            <span aria-hidden className={cn(serif.className, "my-0.5 block text-[24px] leading-[1.4] text-[#6B5845]")}>&amp;</span>
            {partner(inv.brideKm, inv.brideEn)}
          </div>

          {(inv.eventDate || inv.startTime || place) && (
            <div className="mt-8 text-[16.5px]">
              {inv.eventDate && <p><Both km={formatKhmerDate(inv.eventDate)} en={formatEnglishDate(inv.eventDate)} /></p>}
              {inv.startTime && <p><Both km={`វេលា${formatTime(inv.startTime, "km")}`} en={`at ${formatTime(inv.startTime, "en")}`} /></p>}
              {place && <p className="wrap-anywhere"><Both km={place} en={inv.venueNameEn || place} kmClass="font-semibold" enClass="font-semibold" /></p>}
            </div>
          )}
        </div>
      </Lit>
    </section>
  );
}
