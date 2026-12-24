/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import type { ReactNode } from "react";
import { VenueMap } from "@/components/ui/VenueMap";
import { cn } from "@/lib/cn";
import { eventType, type EventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime, khmerDateParts } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";
import { AddToCalendar, DirectionsLink } from "@/modules/guest/components/islands";
import { hasMapPin } from "@/modules/guest/components/sections";
import { guestNameEn, guestNameKm, type InvitedGuest } from "@/modules/guest/lib/greeting";
import { EmbossedOrbits, KmName, starPath } from "./art";
import { serif } from "./fonts";
import { CalendarIcon, ClockIcon, DirectionsIcon } from "./icons";
import { ART, fitWords, oneLineName } from "./palette";
import { StarReveal } from "./Reveal";

/** The parts of the page that render on the server. */

/** A section's title: Khmer in Moul, English in Spectral. */
export function Heading({ km, en, className, id }: { km: string; en: string; className?: string; id?: string }) {
  return (
    <StarReveal className={className}>
      <h2 id={id} className="cl-lift">
        <span lang="km" className="block font-moul text-[22px] leading-[1.9] text-balance">{km}</span>
        <span lang="en" className={cn(serif.className, "block text-[clamp(31px,9cqw,38px)] leading-[1.15] font-light text-balance")}>{en}</span>
      </h2>
    </StarReveal>
  );
}

/** A section's box: its own space, and an id for links. */
export function Section({ id, children, className, labelledBy }: { id?: string; children: ReactNode; className?: string; labelledBy?: string }) {
  return <section id={id} aria-labelledby={labelledBy} className={cn("relative scroll-mt-4 px-7", className)}>{children}</section>;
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
    <StarReveal className="mt-8">
      <div className={cn("cl-lift grid gap-x-4 gap-y-6", sides.length === 2 && "grid-cols-2 max-[345px]:grid-cols-1")}>
        {sides.map((side) => {
          const p = inv.parents[side], groom = side === "groom";
          return (
            <div key={side} className="min-w-0">
              <p className="text-[14.5px] text-[#6B4A22]">
                <span lang="km" className="block leading-[1.8]">{groom ? "មាតាបិតាខាងកូនប្រុស" : "មាតាបិតាខាងកូនស្រី"}</span>
                <span lang="en" className={cn(serif.className, "block text-[17px] leading-snug italic")}>{groom ? "His parents" : "Her parents"}</span>
              </p>
              {/* A name given in one language only is shown in both. */}
              {[[p.fatherKm, p.fatherEn], [p.motherKm, p.motherEn]].map(([nameKm, nameEn], i) => (nameKm || nameEn) && (
                <p key={i} className="wrap-anywhere">
                  <span lang="km" className="block text-[16px] leading-[1.85] font-semibold"><KmName>{nameKm || nameEn}</KmName></span>
                  <span lang="en" className={cn(serif.className, "mt-0.5 block text-[18.5px] leading-snug")}>{nameEn || nameKm}</span>
                </p>
              ))}
            </div>
          );
        })}
      </div>
    </StarReveal>
  );
}

/**
 * The formal invitation: a leaf of the star atlas. Two orbits are embossed near its
 * edges, and a dotted one runs in from the margin to the guest's name. It grows with
 * its words; the stems pressed at its foot never lie under them.
 */
export function Letter({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const t = eventType(type);
  const place = inv.venueNameKm || inv.venueNameEn;
  const full = (km: string, en: string) => (
    <>
      <span lang="km" className="block font-moul text-[clamp(20px,6.2cqw,26px)] leading-[1.95] text-balance wrap-anywhere"><KmName className="font-moul">{km || en}</KmName></span>
      <span lang="en" className={cn(serif.className, "block leading-[1.18] font-light text-balance wrap-anywhere")} style={{ fontSize: fitWords("clamp(31px, 9.2cqw, 40px)", en || km, "100cqw - 72px", 23) }}>{en || km}</span>
    </>
  );
  return (
    <section aria-labelledby="cl-letter-title" className="cl-leaf cl-paper relative isolate overflow-hidden px-8 pt-16 text-center">
      <EmbossedOrbits className="absolute -top-16 left-1/2 -z-1 w-[132%] max-w-none -translate-x-1/2" />
      <StarReveal className="relative">
        <h2 id="cl-letter-title" className="cl-lift">
          <span lang="km" className="block font-moul text-[21px] leading-[1.9] text-balance">{t.headingKm}</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(30px,8.6cqw,36px)] leading-[1.15] font-light text-balance")}>{t.headingEn}</span>
        </h2>
      </StarReveal>

      {guest && (
        <StarReveal className="relative mt-7">
          <svg aria-hidden viewBox="0 0 390 74" fill="none" className="cl-draw-x -mx-8 block w-[calc(100%+4rem)]">
            <path d="M-6 8C70 6 118 58 184 63" stroke="#A8884E" strokeWidth="1.7" strokeLinecap="round" strokeDasharray="0.1 6.2" />
            <path d={starPath(10)} transform="translate(195 64)" fill="#A8884E" className="cl-kindle [transform-box:fill-box]" />
          </svg>
          <p className="cl-lift mt-1">
            <span lang="km" className="block text-[15px] leading-[1.8] text-[#6B4A22]">ជូនចំពោះ</span>
            <span lang="km" className="block font-moul text-[18px] leading-[1.9] text-balance wrap-anywhere"><KmName className="font-moul">{guestNameKm(guest)}</KmName></span>
            <span lang="en" className={cn(serif.className, "block text-[24px] leading-[1.3] text-balance wrap-anywhere")}><span className="text-[#6B4A22] italic">Dear</span> {guestNameEn(oneLineName(guest))},</span>
          </p>
        </StarReveal>
      )}

      <Families invitation={inv} />

      <StarReveal className="relative mx-auto mt-9 max-w-[350px]">
        <div className="cl-lift">
          <p lang="km" className="text-[16.5px] leading-[2.05] text-balance"><KmName>{t.inviteKm}</KmName></p>
          <p lang="en" className={cn(serif.className, "text-[19.5px] leading-[1.55] text-balance")}>{t.inviteEn}</p>
        </div>
      </StarReveal>

      <StarReveal className="mt-7">
        <div className="cl-lift">
          {full(inv.groomKm, inv.groomEn)}
          <span aria-hidden className={cn(serif.className, "my-1 block text-[27px] leading-tight text-[#8A6A34] italic")}>&amp;</span>
          {full(inv.brideKm, inv.brideEn)}
        </div>
      </StarReveal>

      {(inv.eventDate || inv.startTime || place) && (
        <StarReveal className="mt-8 text-[16.5px]">
          <div className="cl-lift">
            {inv.eventDate && (
              <p>
                <span lang="km" className="block leading-[1.9]">{formatKhmerDate(inv.eventDate)}</span>
                <span lang="en" className={cn(serif.className, "block text-[19px] leading-[1.5] lining-nums")}>{formatEnglishDate(inv.eventDate)}</span>
              </p>
            )}
            {inv.startTime && (
              <p>
                <span lang="km" className="block leading-[1.9]">វេលា{formatTime(inv.startTime, "km")}</span>
                <span lang="en" className={cn(serif.className, "block text-[19px] leading-[1.5] lining-nums")}>at {formatTime(inv.startTime, "en")}</span>
              </p>
            )}
            {place && (
              <p className="mt-1 wrap-anywhere">
                <span lang="km" className="block leading-[1.9] font-semibold">{place}</span>
                <span lang="en" className={cn(serif.className, "block text-[19px] leading-[1.5]")}>{inv.venueNameEn || place}</span>
              </p>
            )}
          </div>
        </StarReveal>
      )}
      <img src={ART.pressed} alt="" aria-hidden width={340} height={540} loading="lazy" decoding="async" className="mt-6 -mr-9 -mb-2 ml-auto h-[250px] w-auto opacity-90 mix-blend-multiply" />
    </section>
  );
}

/**
 * The day, inside an engraved brass dial; the weekday, the month, the year and the hour
 * stay in plain type round it. Coming into view, a small star comes round to the top.
 */
export function DateDial({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  return (
    <div className="text-center">
      <p>
        <span lang="km" className="block text-[18px] leading-[1.8] font-semibold">{km.weekday}</span>
        <span lang="en" className={cn(serif.className, "block text-[25px] leading-[1.3]")}>{en({ weekday: "long" })}</span>
      </p>
      <StarReveal className="mx-auto mt-3 w-[min(64cqw,272px)]">
        <div className="cl-dial">
          <img src={ART.dial} alt="" aria-hidden width={560} height={560} loading="lazy" decoding="async" className="absolute inset-0 size-full" />
          <span aria-hidden className="cl-hand"><svg viewBox="-12 -12 24 24"><circle r="8" fill="#10152D" /><path d={starPath(11)} fill="#FAF6ED" stroke="#10152D" strokeWidth="1" /></svg></span>
          <span lang="km" className="relative font-khmer text-[clamp(64px,20cqw,86px)] leading-[1.4] font-semibold">{km.day}</span>
          <span lang="en" className={cn(serif.className, "relative text-[clamp(76px,23cqw,98px)] leading-none font-light lining-nums")}>{en({ day: "numeric" })}</span>
        </div>
      </StarReveal>
      <p className="mt-4">
        <span lang="km" className="block text-[20px] leading-[1.8] font-semibold">{km.monthYear}</span>
        <span lang="en" className={cn(serif.className, "block text-[27px] leading-[1.3] lining-nums")}>{en({ month: "long", year: "numeric" })}</span>
      </p>
      {inv.startTime && (
        <p className="mt-1 flex items-center justify-center gap-2 text-[#6B4A22]">
          <ClockIcon size={21} />
          <span lang="km" className="text-[17px] leading-[1.8] font-medium">{formatTime(inv.startTime, "km")}</span>
          <span lang="en" className={cn(serif.className, "text-[21px] leading-[1.4] lining-nums")}>{formatTime(inv.startTime, "en")}</span>
        </p>
      )}
      <AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={22} />} className="cl-btn cl-btn-line mx-auto mt-5 w-fit" />
    </div>
  );
}

/** The place, on bright paper: its name, the address, the hour, the way there and the host's map pin if there is one. */
export function Venue({ invitation: inv }: { invitation: Invitation }) {
  const name = inv.venueNameKm || inv.venueNameEn, address = inv.venueAddressKm || inv.venueAddressEn;
  return (
    <>
      <Heading id="cl-venue-title" km="ទីកន្លែង" en="The venue" />
      <StarReveal className="mt-5">
        <span aria-hidden className="cl-draw-x mb-5 block h-px w-24 bg-[#A8884E]" />
        <div className="cl-lift">
          {name && (
            <p>
              <span lang="km" className="block text-[20px] leading-[1.75] font-bold wrap-anywhere">{name}</span>
              <span lang="en" className={cn(serif.className, "block text-[26px] leading-[1.25] wrap-anywhere")}>{inv.venueNameEn || name}</span>
            </p>
          )}
          {address && (
            <p className="mt-2 text-[16.5px]">
              <span lang="km" className="block leading-[1.9] wrap-anywhere">{address}</span>
              <span lang="en" className="block leading-[1.6] wrap-anywhere">{inv.venueAddressEn || address}</span>
            </p>
          )}
          {inv.eventDate && (
            <p className="mt-4 text-[16.5px] font-medium text-[#6B4A22]">
              <span lang="km" className="block leading-[1.9]">{formatKhmerDate(inv.eventDate)}{inv.startTime && <span className="block">{formatTime(inv.startTime, "km")}</span>}</span>
              <span lang="en" className="block leading-[1.65]">{formatEnglishDate(inv.eventDate)}{inv.startTime && <span className="block">{formatTime(inv.startTime, "en")}</span>}</span>
            </p>
          )}
        </div>
      </StarReveal>
      {hasMapPin(inv) && (
        <>
          <DirectionsLink invitation={inv} icon={<DirectionsIcon size={22} />} className="cl-btn cl-btn-ink mt-6 w-full" />
          <div className="cl-map mt-5"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-64" /></div>
        </>
      )}
    </>
  );
}
