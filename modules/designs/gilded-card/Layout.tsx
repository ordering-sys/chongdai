import { formatTime, khmerDateParts } from "@/lib/khmer";
import { MadeWith } from "@/modules/guest/components/islands";
import { GuestGreeting, InviteText, coverPhoto, galleryPhotos, photoAlt, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { GildedBand, GildedDayReel, GildedJoin, GildedRise, GildedSeal, GildedSheet, GildedSprig } from "./motion";
import { GcCountdown } from "./countdown";
import { GildedHero } from "./hero";
import { GcSilkBand } from "./silk";
import { GcCalendar, GcCouple, GcHeading, GcSchedule, GcVenue } from "./sections";
import { GilderPrints } from "./prints";
import { BLUSH, GOLD_INK } from "./night";
import { GcViewer } from "./viewer";

/**
 * Gilded Card (Premium), "The Gold Leaf Invitation": one ivory card untied from blush silk.
 * The portrait in its rumdul arch, on navy cloth; the card, which rises out of the cloth into the
 * light and carries the wording, the date and the programme; the photographs, each under its
 * protective sheet on the same cloth; then the card again, with the place, the thanks and the
 * couple's initials pressed into it. Everything after the opening follows the scroll, both ways (./scene).
 */
export function GildedCardLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const { fg, accent } = template.theme;
  const cover = coverPhoto(inv, photos);
  // Every photo in gallery order (the cover first), for the viewer: the photo in the opening arch opens it at the first.
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  // The date in pieces: Khmer ("ថ្ងៃពុធ", "២៣", "ខែធ្នូ", "ឆ្នាំ២០២៦") and English, and the day before it.
  const kmDate = khmerDateParts(inv.eventDate);
  const [kmMonth, kmYear] = kmDate.monthYear.split(" ");
  const day = inv.eventDate ? new Date(`${inv.eventDate}T00:00:00Z`) : null;
  const en = (o: Intl.DateTimeFormatOptions) => (day ? day.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" }) : "");
  const eve = day ? new Date(day.getTime() - 86_400_000).toISOString().slice(0, 10) : "";
  const names = { groomEn: shortName(inv.groomEn), brideEn: shortName(inv.brideEn), groomKm: shortName(inv.groomKm), brideKm: shortName(inv.brideKm) };
  const initial = (s: string) => (s.charAt(0) || "").toUpperCase();
  const initials = [initial(names.groomEn), initial(names.brideEn)].filter(Boolean).join("&");
  const together = (a: string, b: string) => [a, b].filter(Boolean).join(" & ");
  const diamond = <span aria-hidden className="size-[6px] rotate-45" style={{ background: BLUSH, boxShadow: `0 0 0 1px ${accent}` }} />;

  return (
    <GcViewer photos={shots}>
      <div className="gc-page">
        <div className="gc-column">
          <GildedHero names={names} date={inv.eventDate} eventType={template.eventType} photo={cover?.url} />
        </div>
        <div aria-hidden className="gc-silk"><GcSilkBand /></div>

        <div className="gc-first" style={{ color: fg }}>
          <GildedSheet>
            <header className="flex flex-col items-center">
              <GildedSprig width={170} />
              <GildedRise className="mt-2">
                <span lang="km" className="block font-moul text-[17px] leading-[1.9]" style={{ color: GOLD_INK }}>សូមគោរពអញ្ជើញ</span>
                <span lang="en" className="block font-serif text-[23px] leading-[1.4] italic" style={{ color: GOLD_INK }}>You&rsquo;re cordially invited</span>
              </GildedRise>
              <GildedJoin card className="mt-3 w-full" />
            </header>

            <section className="mt-8">
              <div data-preview-section="card" />
              <GildedRise>
                <div>
                  {guest && <GuestGreeting guest={guest} accent={GOLD_INK} />}
                  <InviteText eventType={template.eventType} />
                </div>
              </GildedRise>
              <GcCouple invitation={inv} ink={fg} />

              {/* The date set like a printed card: the weekday, then month | the day, large | year between gold rules, then the time and the place. */}
              {inv.eventDate && (
                <>
                  <GildedRise className="mt-12 flex items-center justify-center gap-3" style={{ color: GOLD_INK }}>
                    {diamond}
                    <span lang="km" className="font-moul text-[15px] leading-[1.9]">{kmDate.weekday}</span>
                    <span lang="en" className="font-serif text-[20px] italic">{en({ weekday: "long" })}</span>
                    {diamond}
                  </GildedRise>
                  <GildedBand className="mt-3">
                    {[
                      <span key="month" className="contents">
                        <span lang="km" className="font-moul text-[15px] leading-[1.9] break-words" style={{ color: GOLD_INK }}>{kmMonth}</span>
                        <span lang="en" className="font-serif text-[clamp(14px,4.4vw,19px)]" style={{ color: GOLD_INK }}>{en({ month: "long" })}</span>
                      </span>,
                      <GildedDayReel key="day" km={kmDate.day} en={en({ day: "numeric" })} before={{ km: khmerDateParts(eve).day, en: String(Number(eve.slice(8))) }}
                        kmClassName="font-moul text-[46px] leading-[1.6]" enClassName="font-serif text-[64px] leading-[1.15] font-medium" />,
                      <span key="year" className="contents">
                        <span lang="km" className="font-moul text-[15px] leading-[1.9]" style={{ color: GOLD_INK }}>{kmYear}</span>
                        <span lang="en" className="font-serif text-[clamp(14px,4.4vw,19px)]" style={{ color: GOLD_INK }}>{en({ year: "numeric" })}</span>
                      </span>,
                    ]}
                  </GildedBand>
                  <GildedRise className="mt-4 flex flex-col items-center">
                    {inv.startTime && (
                      <>
                        <span lang="km" className="text-[16px] leading-[1.8] font-semibold">{formatTime(inv.startTime, "km")}</span>
                        <span lang="en" className="font-serif text-[20px]">{formatTime(inv.startTime, "en")}</span>
                      </>
                    )}
                    {(inv.venueNameKm || inv.venueNameEn) && (
                      <>
                        <span lang="km" className="mt-0.5 text-[14px] leading-[1.8] break-words opacity-80">{inv.venueNameKm || inv.venueNameEn}</span>
                        <span lang="en" className="mt-0.5 text-[14px] break-words opacity-80">{inv.venueNameEn || inv.venueNameKm}</span>
                      </>
                    )}
                  </GildedRise>
                </>
              )}
              <GcCalendar invitation={inv} url={url} />
              <GcCountdown invitation={inv} className="mt-10" />
            </section>

            <div data-preview-section="schedule" />
            {inv.schedule.length > 0 && (
              <section id="gc-schedule" className="mt-20 scroll-mt-10">
                <GcHeading km="កម្មវិធី" en="Schedule" />
                <GcSchedule schedule={inv.schedule} />
              </section>
            )}
          </GildedSheet>
        </div>

        <div data-preview-section="gallery" />
        {shots.length > 0 && (
          <section id="gc-gallery" className="pt-20 scroll-mt-6">
            <GcHeading km="រូបភាពអនុស្សាវរីយ៍" en="Gallery" night />
            <GilderPrints photos={shots} />
          </section>
        )}

        <div className="mt-20" style={{ color: fg }}>
          <GildedSheet corner={false}>
            <div data-preview-section="venue" />
            <section id="gc-venue" className="scroll-mt-10">
              <GcHeading km="ទីកន្លែង" en="Venue" />
              <GcVenue invitation={inv} />
            </section>

            {/* The final impression: the thanks, the names, and the initials pressed into the paper beneath them. */}
            <section className="mt-24">
              <GildedRise>
                <div>
                  <p lang="km" className="font-moul text-[19px] leading-[1.9]" style={{ color: GOLD_INK }}>សូមអរគុណ</p>
                  <p lang="en" className="font-serif text-[25px] leading-[1.4] italic" style={{ color: GOLD_INK }}>With love &amp; gratitude</p>
                  <p lang="km" className="mt-2 text-[16px] leading-[1.8] font-semibold break-words">{together(names.groomKm, names.brideKm)}</p>
                  <p lang="en" className="mt-2 font-serif text-[20px] leading-[1.5] break-words">{together(names.groomEn, names.brideEn)}</p>
                </div>
              </GildedRise>
              <div className="mt-8"><GildedSeal initials={initials} /></div>
            </section>
            <div className="mt-10"><MadeWith /></div>
          </GildedSheet>
        </div>
      </div>
    </GcViewer>
  );
}
