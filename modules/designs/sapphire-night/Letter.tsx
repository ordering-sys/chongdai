/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import type { EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { inviteText } from "@/modules/guest/components/sections";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { ART, fitWord, upright } from "./palette";
import { Settle } from "./Settle";
import { Both, KmWords } from "./text";

/** The two families, beside each other where there is room. A side with nobody named is left out. */
function Families({ invitation: inv }: { invitation: Invitation }) {
  const sides = (["groom", "bride"] as const).filter((s) => Object.values(inv.parents[s]).some(Boolean));
  if (sides.length === 0) return null;
  return (
    <Settle className={cn("mt-9 grid gap-x-6 gap-y-6 border-t border-[#C9A24B]/45 pt-7", sides.length === 2 && "@min-[360px]:grid-cols-2")}>
      {sides.map((side, at) => {
        const p = inv.parents[side], groom = side === "groom";
        return (
          <div key={side} data-from={sides.length === 2 ? (at ? "right" : "left") : undefined} className="sn-rise min-w-0">
            <p className="mb-1 text-[14.5px] text-[#74501C]"><Both km={groom ? "កូនប្រុសរបស់" : "កូនស្រីរបស់"} en={groom ? "Son of" : "Daughter of"} /></p>
            {/* A name given in one language only is shown in both. */}
            {[[p.fatherKm, p.fatherEn], [p.motherKm, p.motherEn]].map(([km, en], i) => (km || en) && (
              <p key={i} className="wrap-anywhere"><Both name km={<KmWords>{km || en}</KmWords>} en={en || km} kmClass="text-[16px]" enClass="mt-0.5 text-[17.5px]" /></p>
            ))}
          </div>
        );
      })}
    </Settle>
  );
}

/**
 * The invitation itself: an embossed ivory card under a small gold crest, coming up over the
 * portrait. The light from the frame goes on along its upper rule. It grows with what it has to
 * say, and what the host left out leaves no gap.
 */
export function Letter({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const invite = inviteText(type);
  const partner = (km: string, en: string, from: "left" | "right") => (
    <div data-from={from} className="sn-rise">
      <span lang="km" className="block font-moul text-[clamp(20px,6.2cqw,28px)] leading-[1.95] wrap-anywhere"><KmWords className="font-moul">{km || en}</KmWords></span>
      <span lang="en" className="block font-serif leading-[1.25] wrap-anywhere italic" style={{ fontSize: fitWord("clamp(27px, 8.4cqw, 40px)", en || km, "min(100cqw, 560px) - 92px", 20, 0.58) }}><span className={upright(en || km)}>{en || km}</span></span>
    </div>
  );
  return (
    <section aria-labelledby="sn-letter-title" className="sn-letter">
      <div className="sn-sheet">
        <span aria-hidden className="sn-letter-rule"><i /></span>
        <img src={ART.crest} width={640} height={180} alt="" aria-hidden loading="lazy" decoding="async" className="sn-letter-crest" />
        <span aria-hidden className="sn-emboss" />
        <div className="relative">
          <Settle>
            {guest && (
              <p className="sn-rise mb-6">
                <span lang="km" className="block text-[15.5px] leading-[1.85] text-[#74501C]">ជូនចំពោះ</span>
                <span lang="km" className="block font-moul text-[17.5px] leading-[1.95] wrap-anywhere"><KmWords className="font-moul">{guestNameKm(guest)}</KmWords></span>
                <span lang="en" className="block font-serif text-[21px] leading-[1.4] wrap-anywhere italic">Dear {guestNameEn(guest)},</span>
              </p>
            )}
            <h2 id="sn-letter-title" className="sn-rise text-[#74501C]">
              <span lang="km" className="block font-moul text-[20px] leading-[1.95]">សូមគោរពអញ្ជើញ</span>
              <span lang="en" className="block font-serif text-[27px] leading-[1.35] text-balance italic">With joy, we invite you</span>
            </h2>
          </Settle>
          <Settle className="mt-5">
            <p lang="km" className="sn-rise mx-auto max-w-[350px] text-[16.5px] leading-[2.05] text-balance"><KmWords>{invite.km}</KmWords></p>
            <p lang="en" className="sn-rise mx-auto max-w-[32ch] font-serif text-[17.5px] leading-[1.7] text-balance">{invite.en}</p>
          </Settle>
          <Settle className="mt-7">
            {partner(inv.groomKm, inv.groomEn, "left")}
            <span aria-hidden className="sn-and"><i className="sn-line-out" /><b lang="km" className="font-normal">និង</b><b lang="en" className="font-serif text-[1.4em] font-normal">&amp;</b><i className="sn-line-out" /></span>
            {partner(inv.brideKm, inv.brideEn, "right")}
          </Settle>
          {(inv.eventDate || inv.startTime) && (
            <Settle className="mt-7 text-[16.5px]">
              {inv.eventDate && <p className="sn-rise"><Both name km={formatKhmerDate(inv.eventDate)} en={formatEnglishDate(inv.eventDate)} enClass="text-[18px] leading-[1.5]" /></p>}
              {inv.startTime && <p className="sn-rise tabular-nums"><Both km={`វេលា${formatTime(inv.startTime, "km")}`} en={`at ${formatTime(inv.startTime, "en")}`} /></p>}
            </Settle>
          )}
          <Families invitation={inv} />
        </div>
      </div>
    </section>
  );
}
