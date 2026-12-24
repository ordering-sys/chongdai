/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ReactNode } from "react";
import { VenueMap } from "@/components/ui/VenueMap";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar, DirectionsLink } from "@/modules/guest/components/islands";
import { GuestReveal } from "@/modules/guest/components/reveal";
import { hasMapPin } from "@/modules/guest/components/sections";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { KmName, Rule } from "./art";
import { serif } from "./fonts";
import { CalendarIcon, DirectionsIcon, PinIcon } from "./icons";
import { ART, fitWords } from "./palette";

/** The parts of the page that render on the server. Their entrances wait for the page to be opened. */

/** A section's title: Khmer in Moul, English in Bodoni. Left by default; the letter and the closing centre theirs. */
export function Heading({ km, en, className, id }: { km: string; en: string; className?: string; id?: string }) {
  return (
    <GuestReveal className={className}>
      <h2 id={id}>
        <span lang="km" className="block font-moul text-[22px] leading-[1.9] text-balance">{km}</span>
        <span lang="en" className={cn(serif.className, "block text-[clamp(33px,9.6cqw,41px)] leading-[1.1] text-balance [--opsz:26]")}>{en}</span>
      </h2>
    </GuestReveal>
  );
}

const hasParents = (inv: Invitation, s: "groom" | "bride") => {
  const p = inv.parents[s];
  return !!(p.fatherKm || p.motherKm || p.fatherEn || p.motherEn);
};

/** The two families, side by side. A side with nobody named is left out; long names wrap inside their own column. */
function Families({ invitation: inv }: { invitation: Invitation }) {
  const sides = (["groom", "bride"] as const).filter((s) => hasParents(inv, s));
  if (sides.length === 0) return null;
  return (
    <GuestReveal className={cn("mt-7 grid gap-x-4 gap-y-6", sides.length === 2 && "grid-cols-2 max-[345px]:grid-cols-1")}>
      {sides.map((side) => {
        const p = inv.parents[side], groom = side === "groom";
        return (
          <div key={side} className="min-w-0">
            <p className="text-[14px] text-[#334B64]">
              <span lang="km" className="block leading-[1.8]">{groom ? "មាតាបិតាខាងកូនប្រុស" : "មាតាបិតាខាងកូនស្រី"}</span>
              <span lang="en" className={cn(serif.className, "block text-[17px] leading-snug italic")}>{groom ? "His parents" : "Her parents"}</span>
            </p>
            {/* A name given in one language only is shown in both. */}
            {[[p.fatherKm, p.fatherEn], [p.motherKm, p.motherEn]].map(([nameKm, nameEn], i) => (nameKm || nameEn) && (
              <p key={i} className="wrap-anywhere">
                <span lang="km" className="block text-[16px] leading-[1.85] font-semibold"><KmName>{nameKm || nameEn}</KmName></span>
                <span lang="en" className={cn(serif.className, "mt-1 block text-[18.5px] leading-snug")}>{nameEn || nameKm}</span>
              </p>
            ))}
          </div>
        );
      })}
    </GuestReveal>
  );
}

/** The couple's initials in a small cut stone. Latin letters in both languages: a Khmer name can't be cut to one letter. */
function Monogram({ invitation: inv }: { invitation: Invitation }) {
  const letter = (s: string) => /^[A-Za-z]/.exec(s.trim().split(/\s+/).at(-1) ?? "")?.[0].toUpperCase();
  const a = letter(inv.groomEn), b = letter(inv.brideEn);
  if (!a || !b) return null;
  return (
    <span aria-hidden className={cn("lang-both cp-plate mx-auto flex h-[58px] w-[76px] items-center justify-center text-[25px] text-[#334B64] [--cut:14px] [--fill:#F4F7F9]", serif.className)}>
      {a}<span className="mx-1 h-6 w-px bg-[#8FA1B3]" />{b}
    </span>
  );
}

/**
 * The formal invitation: one tall sheet of porcelain paper with its corners cut, laid
 * over the edge of the hall. It grows with its words. The gardenia near its foot is
 * pressed into the paper without ink.
 */
export function Letter({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const t = eventType(type);
  const place = inv.venueNameKm || inv.venueNameEn;
  const full = (km: string, en: string) => (
    <>
      <span lang="km" className="block font-moul text-[clamp(20px,6.2cqw,26px)] leading-[1.95] text-balance wrap-anywhere"><KmName className="font-moul">{km || en}</KmName></span>
      <span lang="en" className={cn(serif.className, "block leading-[1.15] text-balance wrap-anywhere")} style={{ fontSize: fitWords("clamp(31px, 9.6cqw, 42px)", en || km, "100cqw - 92px", 23) }}>{en || km}</span>
    </>
  );
  return (
    <section aria-labelledby="cp-letter-title" className="relative flow-root px-3.5 min-[430px]:px-5">
      <div className="cp-card relative z-6 -mt-14">
        <div className="cp-plate cp-plate-paper px-7 pt-9 pb-11 text-center [--cut:30px]">
          <span aria-hidden className="cp-plate cp-plate-paper absolute inset-[9px] -z-1 [--cut:25px] [--edge:#D5DCE2] [--w:1px]" />
          <img src={ART.emboss} alt="" aria-hidden loading="lazy" decoding="async" className="absolute bottom-5 left-1/2 -z-1 w-[176px] -translate-x-1/2 opacity-80" />
          <Monogram invitation={inv} />
          <GuestReveal className="mt-5">
            <h2 id="cp-letter-title">
              <span lang="km" className="block font-moul text-[21px] leading-[1.9] text-balance">{t.headingKm}</span>
              <span lang="en" className={cn(serif.className, "block text-[clamp(31px,9cqw,38px)] leading-[1.14] text-balance")}>{t.headingEn}</span>
            </h2>
          </GuestReveal>
          <Families invitation={inv} />
          <Rule className="mx-auto mt-8 w-[78%]" />

          <GuestReveal className="mx-auto mt-7 max-w-[340px]">
            {guest && (
              <p className="mb-6">
                <span lang="km" className="block text-[14.5px] leading-[1.8] text-[#334B64]">ជូនចំពោះ</span>
                <span lang="km" className="block font-moul text-[18px] leading-[1.9] text-balance wrap-anywhere"><KmName className="font-moul">{guestNameKm(guest)}</KmName></span>
                <span lang="en" className={cn(serif.className, "block text-[25px] leading-[1.3] text-balance wrap-anywhere")}><span className="text-[#334B64] italic">Dear</span> {guestNameEn(guest)},</span>
              </p>
            )}
            <p lang="km" className="text-[16px] leading-[2.05] text-balance"><KmName>{t.inviteKm}</KmName></p>
            <p lang="en" className={cn(serif.className, "text-[20px] leading-[1.5] text-balance")}>{t.inviteEn}</p>
          </GuestReveal>

          <GuestReveal className="mt-6">
            {full(inv.groomKm, inv.groomEn)}
            <span aria-hidden className={cn(serif.className, "my-1 block text-[26px] leading-tight text-[#334B64] italic")}>&amp;</span>
            {full(inv.brideKm, inv.brideEn)}
          </GuestReveal>

          {(inv.eventDate || inv.startTime || place) && (
            <GuestReveal className="mt-7 text-[16px]">
              {inv.eventDate && (
                <p>
                  <span lang="km" className="block leading-[1.9]">{formatKhmerDate(inv.eventDate)}</span>
                  <span lang="en" className={cn(serif.className, "block text-[19.5px] leading-[1.45] lining-nums")}>{formatEnglishDate(inv.eventDate)}</span>
                </p>
              )}
              {inv.startTime && (
                <p>
                  <span lang="km" className="block leading-[1.9]">វេលា{formatTime(inv.startTime, "km")}</span>
                  <span lang="en" className={cn(serif.className, "block text-[19.5px] leading-[1.45] lining-nums")}>at {formatTime(inv.startTime, "en")}</span>
                </p>
              )}
              {place && (
                <p className="mt-1 wrap-anywhere">
                  <span lang="km" className="block leading-[1.9] font-semibold">{place}</span>
                  <span lang="en" className={cn(serif.className, "block text-[19.5px] leading-[1.45]")}>{inv.venueNameEn || place}</span>
                </p>
              )}
            </GuestReveal>
          )}
          {/* Room for the pressed flower: it never lies under words. */}
          <div className="h-[142px]" />
        </div>
      </div>
    </section>
  );
}

/**
 * The day, cut into a square crystal with the month, the year and the hour beside
 * it. On the narrowest phones they stand under it.
 */
export function DateStone({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  return (
    <>
      <GuestReveal className="grid grid-cols-[min(46cqw,200px)_1fr] items-center gap-x-5 gap-y-3 max-[345px]:grid-cols-1 max-[345px]:justify-items-center max-[345px]:text-center">
        <p className="relative aspect-square w-full max-[345px]:w-[190px]">
          <span aria-hidden className="absolute inset-[9.4%] bg-linear-to-br from-white via-[#EAF4FA] to-[#CFDDE9] [clip-path:polygon(12%_0,88%_0,100%_12%,100%_88%,88%_100%,12%_100%,0_88%,0_12%)]" />
          <img src={ART.dateFrame} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 size-full" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span lang="km" className="cp-engraved font-khmer text-[clamp(70px,22cqw,98px)] leading-[1.4] font-semibold">{km.day}</span>
            <span lang="en" className={cn(serif.className, "cp-engraved text-[clamp(80px,25cqw,112px)] leading-none font-medium lining-nums [--opsz:16]")}>{en({ day: "numeric" })}</span>
          </span>
        </p>
        <p className="min-w-0">
          <span lang="km" className="block text-[17px] leading-[1.8] text-[#334B64]">{km.weekday}</span>
          <span lang="en" className={cn(serif.className, "block text-[21px] leading-[1.4] text-[#334B64] italic")}>{en({ weekday: "long" })}</span>
          <span lang="km" className="block text-[19px] leading-[1.75] font-semibold text-balance">{km.monthYear}</span>
          <span lang="en" className={cn(serif.className, "block text-[29px] leading-[1.15] lining-nums")}>{en({ month: "long" })}<span className="block">{en({ year: "numeric" })}</span></span>
          {inv.startTime && (
            <>
              <span lang="km" className="mt-1 block text-[17px] leading-[1.8]">{formatTime(inv.startTime, "km")}</span>
              <span lang="en" className={cn(serif.className, "mt-1.5 block text-[20px] leading-[1.4] lining-nums")}>{formatTime(inv.startTime, "en")}</span>
            </>
          )}
        </p>
      </GuestReveal>
      <GuestReveal className="mt-6"><AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={22} />} className="cp-btn cp-btn-line w-full" /></GuestReveal>
    </>
  );
}

/** The place, on bright paper: its name first, the address, the hour, the host's map pin if there is one, and the way there. */
export function Venue({ invitation: inv }: { invitation: Invitation }) {
  const name = inv.venueNameKm || inv.venueNameEn, address = inv.venueAddressKm || inv.venueAddressEn;
  return (
    <GuestReveal>
      <div className="mt-5 grid grid-cols-[44px_1fr] gap-x-4">
        <span aria-hidden className="cp-plate mt-1 flex size-11 items-center justify-center text-[#172337] [--cut:10px] [--fill:#DCE8F2]"><PinIcon size={25} /></span>
        <div className="min-w-0">
          {name && (
            <p>
              <span lang="km" className="block text-[20px] leading-[1.75] font-bold wrap-anywhere">{name}</span>
              <span lang="en" className={cn(serif.className, "block text-[27px] leading-[1.22] wrap-anywhere")}>{inv.venueNameEn || name}</span>
            </p>
          )}
          {address && (
            <p className="mt-1.5 text-[16px] text-[#334B64]">
              <span lang="km" className="block leading-[1.9] wrap-anywhere">{address}</span>
              <span lang="en" className="block leading-[1.6] wrap-anywhere">{inv.venueAddressEn || address}</span>
            </p>
          )}
          {inv.eventDate && (
            <p className="mt-3 text-[16px] font-medium">
              <span lang="km" className="block leading-[1.9]">{formatKhmerDate(inv.eventDate)}{inv.startTime && <span className="block">{formatTime(inv.startTime, "km")}</span>}</span>
              <span lang="en" className="block leading-[1.65]">{formatEnglishDate(inv.eventDate)}{inv.startTime && <span className="block">{formatTime(inv.startTime, "en")}</span>}</span>
            </p>
          )}
        </div>
      </div>
      {hasMapPin(inv) && (
        <>
          <DirectionsLink invitation={inv} icon={<DirectionsIcon size={22} />} className="cp-btn cp-btn-ink mt-6 w-full" />
          <VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="cp-map mt-4 h-64 rounded-[3px] ring-1 ring-[#8FA1B3]" />
        </>
      )}
    </GuestReveal>
  );
}

/** A section's box: its own space, and an id for links. */
export function Section({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return <section id={id} className={cn("relative scroll-mt-4 px-6", className)}>{children}</section>;
}
