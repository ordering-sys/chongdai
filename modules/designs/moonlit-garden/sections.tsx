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
import { Crescent, KmName, PaperCurve, Petal, WaterLine } from "./art";
import { serif } from "./fonts";
import { CalendarIcon, ClockIcon, DirectionsIcon } from "./icons";
import { ART, BUTTON, MG, fitWords } from "./palette";

/** The parts of the page that render on the server. Their entrances wait for the page to be opened. */

/** A section's title. `dark`: on the night, otherwise on paper. */
export function Heading({ km, en, dark = false, className, id }: { km: string; en: string; dark?: boolean; className?: string; id?: string }) {
  return (
    <GuestReveal className={cn("text-center", className)}>
      <h2 id={id} style={{ color: dark ? MG.pearl : MG.ink }}>
        <span lang="km" className="block font-moul text-[21px] leading-[1.9] text-balance">{km}</span>
        <span lang="en" className={cn(serif.className, "block text-[clamp(31px,9.2cqw,38px)] leading-[1.15] font-light text-balance")}>{en}</span>
      </h2>
      <WaterLine className={cn("mx-auto mt-3 w-28", dark ? "text-[#DDE5EE]" : "text-[#77649B]")} />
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
    <div className={cn("mx-auto grid gap-x-5 gap-y-6 text-center", sides.length === 2 && "grid-cols-2 max-[345px]:grid-cols-1")}>
      {sides.map((side) => {
        const p = inv.parents[side], groom = side === "groom";
        return (
          <div key={side} className="min-w-0">
            <p className="text-[14px]" style={{ color: MG.dusk }}>
              <span lang="km" className="block leading-[1.8]">{groom ? "មាតាបិតាខាងកូនប្រុស" : "មាតាបិតាខាងកូនស្រី"}</span>
              <span lang="en" className={cn(serif.className, "block text-[17px] leading-snug italic")}>{groom ? "His parents" : "Her parents"}</span>
            </p>
            {/* A name given in one language only is shown in both. */}
            {[[p.fatherKm, p.fatherEn], [p.motherKm, p.motherEn]].map(([nameKm, nameEn], i) => (nameKm || nameEn) && (
              <p key={i} className="wrap-anywhere">
                <span lang="km" className="block text-[16.5px] leading-[1.8] font-semibold"><KmName>{nameKm || nameEn}</KmName></span>
                <span lang="en" className={cn(serif.className, "mt-1 block text-[19.5px] leading-snug")}>{nameEn || nameKm}</span>
              </p>
            ))}
          </div>
        );
      })}
    </div>
  );
}

/**
 * The formal invitation, on pearl paper: families, the invitation sentence, the
 * guest's own name on a personal link, the couple's full names, then the date, hour
 * and place. The crescent is only embossed here, and one pressed flower lies at the foot.
 */
export function Letter({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const t = eventType(type);
  const place = inv.venueNameKm || inv.venueNameEn;
  const full = (km: string, en: string) => (
    <>
      <span lang="km" className="block font-moul text-[clamp(20px,6.4cqw,26px)] leading-[1.9] text-balance wrap-anywhere"><KmName className="font-moul">{km || en}</KmName></span>
      <span lang="en" className={cn(serif.className, "block leading-[1.15] font-light text-balance wrap-anywhere")} style={{ fontSize: fitWords("clamp(32px, 10cqw, 42px)", en || km, "100cqw - 60px", 24) }}>{en || km}</span>
    </>
  );
  return (
    <section aria-labelledby="mg-letter-title" className="mg-paper mg-sheet px-6 pt-10 pb-0 text-center">
      <PaperCurve />
      <Petal kind={1} className="top-11 right-[12%] w-8 rotate-[24deg] drop-shadow-[0_3px_3px_rgba(40,33,57,0.28)]" />
      <Crescent className="mg-emboss mx-auto w-24" sizes="96px" />
      <GuestReveal>
        <h2 id="mg-letter-title" className="mt-1">
          <span lang="km" className="block font-moul text-[21px] leading-[1.9] text-balance">{t.headingKm}</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(31px,9.2cqw,38px)] leading-[1.15] font-light text-balance")}>{t.headingEn}</span>
        </h2>
      </GuestReveal>
      <GuestReveal className="mt-8"><Families invitation={inv} /></GuestReveal>

      <GuestReveal className="mx-auto mt-9 max-w-[350px]">
        <p lang="km" className="text-[16px] leading-[2.05] text-balance">{t.inviteKm}</p>
        <p lang="en" className={cn(serif.className, "text-[20.5px] leading-[1.5] text-balance")}>{t.inviteEn}</p>
        {guest && (
          <p className="mt-6">
            <span lang="km" className="block text-[14.5px] leading-[1.8]" style={{ color: MG.dusk }}>ជូនចំពោះ</span>
            <span lang="km" className="block font-moul text-[18px] leading-[1.9] text-balance wrap-anywhere"><KmName className="font-moul">{guestNameKm(guest)}</KmName></span>
            <span lang="en" className={cn(serif.className, "block text-[17px] italic")} style={{ color: MG.dusk }}>For</span>
            <span lang="en" className={cn(serif.className, "block text-[25px] leading-[1.25] text-balance wrap-anywhere")}>{guestNameEn(guest)}</span>
          </p>
        )}
      </GuestReveal>

      <GuestReveal className="mt-8">
        {full(inv.groomKm, inv.groomEn)}
        <span aria-hidden className={cn(serif.className, "my-1 block text-[26px] leading-tight italic")} style={{ color: MG.violet }}>&amp;</span>
        {full(inv.brideKm, inv.brideEn)}
      </GuestReveal>

      <GuestReveal className="relative mt-8">
        <WaterLine className="mx-auto w-40 text-[#77649B]" />
        <p className="mt-6 text-[16px]">
          {inv.eventDate && (
            <>
              <span lang="km" className="block leading-[1.9]">{formatKhmerDate(inv.eventDate)}</span>
              <span lang="en" className={cn(serif.className, "block text-[20px] leading-[1.45] lining-nums")}>{formatEnglishDate(inv.eventDate)}</span>
            </>
          )}
          {inv.startTime && (
            <>
              <span lang="km" className="block leading-[1.9]">វេលា{formatTime(inv.startTime, "km")}</span>
              <span lang="en" className={cn(serif.className, "block text-[20px] leading-[1.45] lining-nums")}>at {formatTime(inv.startTime, "en")}</span>
            </>
          )}
          {place && (
            <>
              <span lang="km" className="mt-1 block leading-[1.9] font-semibold wrap-anywhere">{place}</span>
              <span lang="en" className={cn(serif.className, "mt-1 block text-[20px] leading-[1.45] wrap-anywhere")}>{inv.venueNameEn || place}</span>
            </>
          )}
        </p>
        <img src={ART.pressed} alt="" aria-hidden loading="lazy" decoding="async" className="mx-auto mt-5 -mb-3 w-[116px] rotate-[14deg] mix-blend-multiply" />
      </GuestReveal>
      <div className="h-20" />
    </section>
  );
}

/**
 * The day, standing in an open silver arc that rises like a moon over water: the
 * weekday, the numeral, then month and year. It is only ever the event's own date.
 */
export function DateArc({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  return (
    <div className="text-center">
      <GuestReveal className="relative mx-auto w-[min(72cqw,300px)]">
        <svg viewBox="0 0 300 250" fill="none" aria-hidden className="block w-full overflow-visible">
          <defs>
            <linearGradient id="mg-arc" x1="20" y1="230" x2="270" y2="60" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DDE5EE" stopOpacity="0" /><stop offset=".3" stopColor="#A9B7CA" /><stop offset=".72" stopColor="#F2F6FA" /><stop offset="1" stopColor="#A9B7CA" stopOpacity=".15" />
            </linearGradient>
          </defs>
          <path d="M40.7 226A140 140 0 1 1 285.8 187.5" stroke="url(#mg-arc)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M54 212A126 126 0 0 1 199 34.4" stroke="url(#mg-arc)" strokeWidth="1" strokeLinecap="round" opacity=".7" />
        </svg>
        <p className="absolute inset-x-0 top-[17%] bottom-0 flex flex-col items-center justify-center">
          <span lang="km" className="text-[17px] leading-[1.7] text-[#D6C9EC]">{km.weekday}</span>
          <span lang="en" className={cn(serif.className, "text-[21px] leading-[1.3] text-[#D6C9EC] italic")}>{en({ weekday: "long" })}</span>
          <span lang="km" className="font-khmer text-[clamp(76px,25cqw,104px)] leading-[1.3] font-medium">{km.day}</span>
          <span lang="en" className={cn(serif.className, "text-[clamp(92px,30cqw,126px)] leading-[1] font-light lining-nums")}>{en({ day: "numeric" })}</span>
          <span lang="km" className="text-[18px] leading-[1.7]">{km.monthYear}</span>
          <span lang="en" className={cn(serif.className, "text-[23px] leading-[1.35] lining-nums")}>{en({ month: "long", year: "numeric" })}</span>
        </p>
      </GuestReveal>
      <GuestReveal className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
        {inv.startTime && (
          <p className="flex items-center gap-2.5 text-[17px]">
            <span className="text-[#D6C9EC]"><ClockIcon size={22} /></span>
            <span lang="km" className="leading-[1.8]">{formatTime(inv.startTime, "km")}</span>
            <span lang="en" className={cn(serif.className, "text-[21px] lining-nums")}>{formatTime(inv.startTime, "en")}</span>
          </p>
        )}
        <AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={21} />} className={BUTTON.night} />
      </GuestReveal>
    </div>
  );
}

/** The place, on bright paper: its name and address, the hour, the host's map pin if there is one, and the way there. */
export function Venue({ invitation: inv }: { invitation: Invitation }) {
  const name = inv.venueNameKm || inv.venueNameEn, address = inv.venueAddressKm || inv.venueAddressEn;
  return (
    <GuestReveal className="text-center">
      {name && (
        <p className="mt-6">
          <span lang="km" className="block text-[20px] leading-[1.8] font-bold text-balance wrap-anywhere">{name}</span>
          <span lang="en" className={cn(serif.className, "block text-[27px] leading-[1.25] text-balance wrap-anywhere")}>{inv.venueNameEn || name}</span>
        </p>
      )}
      {address && (
        <p className="mx-auto mt-1.5 max-w-[320px] text-[15.5px]" style={{ color: MG.dusk }}>
          <span lang="km" className="block leading-[1.9] text-balance wrap-anywhere">{address}</span>
          <span lang="en" className="block leading-[1.6] text-balance wrap-anywhere">{inv.venueAddressEn || address}</span>
        </p>
      )}
      {inv.eventDate && (
        <p className="mt-3 text-[15.5px]">
          <span lang="km" className="block leading-[1.9]">{formatKhmerDate(inv.eventDate)}{inv.startTime && <span className="block">{formatTime(inv.startTime, "km")}</span>}</span>
          <span lang="en" className="block leading-[1.65]">{formatEnglishDate(inv.eventDate)}{inv.startTime && <>, {formatTime(inv.startTime, "en")}</>}</span>
        </p>
      )}
      {hasMapPin(inv) && (
        <>
          <VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="mg-map mt-6 h-64 rounded-[14px] ring-1 ring-[#77649B]/45" />
          <DirectionsLink invitation={inv} icon={<DirectionsIcon size={22} />} className={cn(BUTTON.violet, "mt-5 w-full")} />
        </>
      )}
    </GuestReveal>
  );
}

/** A section's box: its own space, and an id for links. */
export function Section({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return <section id={id} className={cn("relative scroll-mt-4 px-6", className)}>{children}</section>;
}
