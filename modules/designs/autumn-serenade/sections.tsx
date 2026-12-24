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
import { KmName, Leaf, Monogram, Staff } from "./art";
import { serif } from "./fonts";
import { CalendarIcon, DirectionsIcon } from "./icons";
import { ART, fitWords, oneLineName } from "./palette";
import { AutumnReveal } from "./Reveal";

/** The parts of the page that render on the server. */

/** A section's title: Khmer in Moul, English in Garamond. */
export function Heading({ km, en, className, id }: { km: string; en: string; className?: string; id?: string }) {
  return (
    <AutumnReveal className={className}>
      <h2 id={id} className="as-lift">
        <span lang="km" className="block font-moul text-[22px] leading-[1.9] text-balance">{km}</span>
        <span lang="en" className={cn(serif.className, "block text-[clamp(34px,9.8cqw,42px)] leading-[1.08] text-balance")}>{en}</span>
      </h2>
    </AutumnReveal>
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
    <AutumnReveal className="mt-8">
      <div className={cn("as-lift grid gap-x-4 gap-y-6", sides.length === 2 && "grid-cols-2 max-[345px]:grid-cols-1")}>
        {sides.map((side) => {
          const p = inv.parents[side], groom = side === "groom";
          return (
            <div key={side} className="min-w-0">
              <p className="text-[14.5px] text-[#702F31]">
                <span lang="km" className="block leading-[1.8]">{groom ? "មាតាបិតាខាងកូនប្រុស" : "មាតាបិតាខាងកូនស្រី"}</span>
                <span lang="en" className={cn(serif.className, "block text-[18.5px] leading-snug italic")}>{groom ? "His parents" : "Her parents"}</span>
              </p>
              {/* A name given in one language only is shown in both. */}
              {[[p.fatherKm, p.fatherEn], [p.motherKm, p.motherEn]].map(([nameKm, nameEn], i) => (nameKm || nameEn) && (
                <p key={i} className="wrap-anywhere">
                  <span lang="km" className="block text-[16px] leading-[1.85] font-semibold"><KmName>{nameKm || nameEn}</KmName></span>
                  <span lang="en" className={cn(serif.className, "mt-0.5 block text-[20px] leading-snug")}>{nameEn || nameKm}</span>
                </p>
              ))}
            </div>
          );
        })}
      </div>
    </AutumnReveal>
  );
}

/**
 * The formal invitation: the first leaf of a folio, bound in oxblood cloth on its left
 * side, laid over the piano's keys. It grows with its words. A dahlia has been pressed
 * between its pages, near the foot.
 */
export function Letter({ invitation: inv, type, guest }: { invitation: Invitation; type: EventType; guest?: InvitedGuest }) {
  const t = eventType(type);
  const place = inv.venueNameKm || inv.venueNameEn;
  const full = (km: string, en: string) => (
    <>
      <span lang="km" className="block font-moul text-[clamp(20px,6.2cqw,26px)] leading-[1.95] text-balance wrap-anywhere"><KmName className="font-moul">{km || en}</KmName></span>
      <span lang="en" className={cn(serif.className, "block leading-[1.12] text-balance wrap-anywhere")} style={{ fontSize: fitWords("clamp(33px, 10cqw, 44px)", en || km, "100cqw - 84px", 24) }}>{en || km}</span>
    </>
  );
  return (
    <section aria-labelledby="as-letter-title" className="as-folio as-paper relative z-4 -mt-11 overflow-hidden pt-11 pr-7 pb-14 pl-[44px] text-center">
      <span aria-hidden className="as-binding"><span className="as-stitch" /></span>
      <Monogram groomEn={inv.groomEn} brideEn={inv.brideEn} className="mx-auto" />
      <AutumnReveal className="mt-6">
        <h2 id="as-letter-title" className="as-lift">
          <span lang="km" className="block font-moul text-[21px] leading-[1.9] text-balance">{t.headingKm}</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(33px,9.4cqw,40px)] leading-[1.1] text-balance")}>{t.headingEn}</span>
        </h2>
      </AutumnReveal>
      <Families invitation={inv} />

      <AutumnReveal className="mx-auto mt-9 max-w-[350px]">
        <div className="as-lift">
          {guest && (
            <p className="mb-7">
              <span lang="km" className="block text-[15px] leading-[1.8] text-[#702F31]">ជូនចំពោះ</span>
              <span lang="km" className="block font-moul text-[18px] leading-[1.9] text-balance wrap-anywhere"><KmName className="font-moul">{guestNameKm(guest)}</KmName></span>
              <span lang="en" className={cn(serif.className, "block text-[27px] leading-[1.25] text-balance wrap-anywhere")}><span className="text-[#702F31] italic">Dear</span> {guestNameEn(oneLineName(guest))},</span>
            </p>
          )}
          <p lang="km" className="text-[16.5px] leading-[2.05] text-balance"><KmName>{t.inviteKm}</KmName></p>
          <p lang="en" className={cn(serif.className, "text-[21.5px] leading-[1.45] text-balance")}>{t.inviteEn}</p>
        </div>
      </AutumnReveal>

      <AutumnReveal className="mt-7">
        <div className="as-lift">
          {full(inv.groomKm, inv.groomEn)}
          <span aria-hidden className={cn(serif.className, "my-1 block text-[30px] leading-tight text-[#A6482E] italic")}>&amp;</span>
          {full(inv.brideKm, inv.brideEn)}
        </div>
      </AutumnReveal>

      {(inv.eventDate || inv.startTime || place) && (
        <AutumnReveal className="mt-8 text-[16.5px]">
          <div className="as-lift">
            {inv.eventDate && (
              <p>
                <span lang="km" className="block leading-[1.9]">{formatKhmerDate(inv.eventDate)}</span>
                <span lang="en" className={cn(serif.className, "block text-[21px] leading-[1.4] lining-nums")}>{formatEnglishDate(inv.eventDate)}</span>
              </p>
            )}
            {inv.startTime && (
              <p>
                <span lang="km" className="block leading-[1.9]">វេលា{formatTime(inv.startTime, "km")}</span>
                <span lang="en" className={cn(serif.className, "block text-[21px] leading-[1.4] lining-nums")}>at {formatTime(inv.startTime, "en")}</span>
              </p>
            )}
            {place && (
              <p className="mt-1 wrap-anywhere">
                <span lang="km" className="block leading-[1.9] font-semibold">{place}</span>
                <span lang="en" className={cn(serif.className, "block text-[21px] leading-[1.4]")}>{inv.venueNameEn || place}</span>
              </p>
            )}
          </div>
        </AutumnReveal>
      )}
      {/* The pressed flower keeps its own place: it never lies under words. */}
      <img src={ART.dahliaPressed} alt="" aria-hidden loading="lazy" decoding="async" className="mx-auto mt-9 w-[128px] rotate-12 opacity-80 mix-blend-multiply" />
    </section>
  );
}

/**
 * The day, pencilled on the conductor's score: the weekday in the first measure, the
 * number between the bar lines with a ring drawn round it, the month and the year in
 * the last. A copper leaf has been left at the end of the line.
 */
export function DateScore({ invitation: inv, url }: { invitation: Invitation; url: string }) {
  const km = khmerDateParts(inv.eventDate);
  const d = new Date(`${inv.eventDate}T00:00:00Z`);
  const en = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  const [month, year] = km.monthYear.split(" ");
  return (
    <>
      <AutumnReveal className="-mx-7">
        <div className="as-score">
          <Staff gap={15} className="as-score-lines" />
          <span aria-hidden className="as-bar left-[31%]" /><span aria-hidden className="as-bar left-[69%]" />
          <p className="as-lift relative grid grid-cols-[31%_38%_31%] items-center text-center">
            <span className="as-measure">
              <span lang="km" className="block text-[16.5px] leading-[1.75] font-semibold">{km.weekday}</span>
              <span lang="en" className={cn(serif.className, "block text-[21px] leading-[1.3] italic")}>{en({ weekday: "long" })}</span>
            </span>
            <span className="relative flex min-h-[148px] items-center justify-center gap-2 text-[#702F31]">
              <span lang="km" className="as-halo font-khmer text-[clamp(66px,20cqw,88px)] leading-[1.35] font-semibold">{km.day}</span>
              <span lang="en" className={cn(serif.className, "as-halo text-[clamp(80px,24cqw,106px)] leading-none lining-nums")}>{en({ day: "numeric" })}</span>
              {/* The pencil goes round once, and a little past where it began. */}
              <svg aria-hidden viewBox="0 0 150 130" fill="none" className="absolute inset-[-3%] size-[106%] overflow-visible">
                <path pathLength="1" className="as-trace" stroke="#A6482E" strokeWidth="2" strokeLinecap="round" d="M98 13C66 4 27 17 13 47-1 78 18 112 60 120c42 7 79-13 82-51C145 33 112 9 70 13c-12 1-22 4-31 9" vectorEffect="non-scaling-stroke" />
              </svg>
            </span>
            <span className="as-measure">
              <span lang="km" className="block text-[16.5px] leading-[1.75] font-semibold">{month}<span className="block">{year}</span></span>
              <span lang="en" className={cn(serif.className, "block text-[21px] leading-[1.25] lining-nums")}>{en({ month: "long" })}<span className="block">{en({ year: "numeric" })}</span></span>
            </span>
          </p>
          <span aria-hidden className="as-score-leaf"><Leaf kind="copper" className="[--w:44px]" /></span>
        </div>
      </AutumnReveal>
      {inv.startTime && (
        <p className="mt-6 text-center">
          <span lang="km" className="block text-[19px] leading-[1.8] font-semibold">{formatTime(inv.startTime, "km")}</span>
          <span lang="en" className={cn(serif.className, "block text-[26px] leading-[1.3] lining-nums")}>{formatTime(inv.startTime, "en")}</span>
        </p>
      )}
      <AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={22} />} className="as-btn as-btn-line mx-auto mt-4 w-fit" />
    </>
  );
}

/** The place, on bright paper: the avenue's maples above it, then its name, the address, the hour, the way there and the host's map pin if there is one. */
export function Venue({ invitation: inv }: { invitation: Invitation }) {
  const name = inv.venueNameKm || inv.venueNameEn, address = inv.venueAddressKm || inv.venueAddressEn;
  return (
    <>
      <AutumnReveal>
        <img src={ART.branch} alt="" aria-hidden width={760} height={498} loading="lazy" decoding="async" className="as-bloom -mt-6 -mr-7 ml-auto w-[min(82cqw,380px)] max-w-none" />
      </AutumnReveal>
      <Heading km="ទីកន្លែង" en="The venue" className="mt-1" />
      <AutumnReveal className="mt-5">
        <div className="as-lift">
          {name && (
            <p>
              <span lang="km" className="block text-[20px] leading-[1.75] font-bold wrap-anywhere">{name}</span>
              <span lang="en" className={cn(serif.className, "block text-[29px] leading-[1.18] wrap-anywhere")}>{inv.venueNameEn || name}</span>
            </p>
          )}
          {address && (
            <p className="mt-2 text-[16.5px]">
              <span lang="km" className="block leading-[1.9] wrap-anywhere">{address}</span>
              <span lang="en" className="block leading-[1.6] wrap-anywhere">{inv.venueAddressEn || address}</span>
            </p>
          )}
          {inv.eventDate && (
            <p className="mt-4 text-[16.5px] font-medium text-[#702F31]">
              <span lang="km" className="block leading-[1.9]">{formatKhmerDate(inv.eventDate)}{inv.startTime && <span className="block">{formatTime(inv.startTime, "km")}</span>}</span>
              <span lang="en" className="block leading-[1.65]">{formatEnglishDate(inv.eventDate)}{inv.startTime && <span className="block">{formatTime(inv.startTime, "en")}</span>}</span>
            </p>
          )}
        </div>
      </AutumnReveal>
      {hasMapPin(inv) && (
        <>
          <DirectionsLink invitation={inv} icon={<DirectionsIcon size={22} />} className="as-btn as-btn-cloth mt-6 w-full" />
          <div className="as-map mt-5"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} label={`ផែនទី · Map: ${inv.venueNameEn || inv.venueNameKm}`} className="h-64" /></div>
        </>
      )}
    </>
  );
}
