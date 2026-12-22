import { Fragment } from "react";
import { formatTime, khmerDateParts } from "@/lib/khmer";
import { MadeWith } from "@/modules/guest/components/islands";
import { GuestGreeting, InviteText, coverPhoto, galleryPhotos, photoAlt, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import {
  GildedBand, GildedCrestDraw, GildedDust, GildedLight, GildedParallax, GildedPetals, GildedSheen, GildedDividerDraw, GildedFrameDraw,
  GildedDayReel, GildedRise, GildedSeal,
} from "./motion";
import { GildedCamera, GildedFinale, GildedLetterbox, GildedLightLeak, GildedReveal } from "./film";
import { GcCountdown } from "./countdown";
import { GildedHero } from "./hero";
import { GcSilkBand } from "./silk";
import { GcCalendar, GcCouple, GcGallery, GcHeading, GcSchedule, GcVenue } from "./sections";
import { BLUSH, GOLD_INK, GildedNight, NIGHT } from "./night";
import { GcViewer } from "./viewer";

/**
 * Gilded Card (Premium): the invitation as a printed card. Ivory paper inside a
 * double gold rule with corner flourishes, navy ink, a lotus crest, and the
 * date set large like a printed card (month | day | year between gold rules), and
 * a live countdown. Its motion is its own (see ./motion and ./film): scrolling down from
 * the opening shot, the card rises into frame lying back in the shade and stands up into
 * the light; as it arrives its frame, rumdul and crest are drawn in, the names settle, the
 * date flips up with the day spinning like a film counter, sections are laid down like
 * cards, and a gold seal is pressed at the foot.
 */
export function GildedCardLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const { bg, fg, accent } = template.theme;
  const cover = coverPhoto(inv, photos);
  // Every photo in gallery order (the cover first), for the viewer: the photo in the opening arch opens it at the first.
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const hasGallery = gallery.length > 0;
  // The date in pieces for the date block: Khmer ("ថ្ងៃពុធ", "២៣", "ខែធ្នូ", "ឆ្នាំ២០២៦") and English.
  const kmDate = khmerDateParts(inv.eventDate);
  const [kmMonth, kmYear] = kmDate.monthYear.split(" ");
  const day = inv.eventDate ? new Date(`${inv.eventDate}T00:00:00Z`) : null;
  const en = (o: Intl.DateTimeFormatOptions) => (day ? day.toLocaleDateString("en-GB", { ...o, timeZone: "UTC" }) : "");
  const [enWeekday, enMonth, enDay, enYear] = [en({ weekday: "long" }), en({ month: "long" }), en({ day: "numeric" }), en({ year: "numeric" })];
  const initial = (s: string) => (shortName(s).charAt(0) || "").toUpperCase();

  return (
    // The ivory card floats in a navy night (Sapphire Night’s mood) with soft points of warm light drifting over it (Blush Pavilion’s softness).
    // The foot leaves room for the closing letterbox bar (GildedFinale: 7vh + 84px), so the card's last rumdul ends just above it.
    <GcViewer photos={shots}>
    <div className="relative overflow-clip px-3 pt-3 pb-[calc(7vh+100px)]" style={{ background: NIGHT }}>
      <GildedNight />
      <GildedPetals blush={BLUSH} />
      <GildedLetterbox />
      <GildedFinale />
      <GildedLightLeak />
      {/* The opening scene, like a film poster: the couple in a carved temple arch, their names, the date. */}
      <GildedHero
        names={{ groomEn: shortName(inv.groomEn), brideEn: shortName(inv.brideEn), groomKm: shortName(inv.groomKm), brideKm: shortName(inv.brideKm) }}
        date={inv.eventDate}
        eventType={template.eventType}
        photo={cover?.url}
      />
      <div aria-hidden className="relative -mx-3 mb-4"><GcSilkBand /></div>
    <GildedCamera>
    <div
      className="relative overflow-clip px-8 pt-14 pb-20 text-center"
      style={{ background: bg, color: fg, boxShadow: `0 0 0 1px ${accent}80, 0 24px 60px rgba(5,10,25,0.55), 0 0 60px ${BLUSH}38` }}
    >
      <GildedLight color={accent} />
      <GildedDust color={accent} />
      <GildedFrameDraw color={accent} />
      <GildedSheen />

      <GildedParallax className="relative">
      <header className="relative flex flex-col items-center">
        <GildedCrestDraw />
        <GildedRise delay={1} lang="km" className="mt-3 font-moul text-[14px] leading-[1.9] tracking-wide" style={{ color: GOLD_INK }}>សូមគោរពអញ្ជើញ</GildedRise>
        <GildedRise delay={1} lang="en" className="mt-3 text-[11px] tracking-[0.32em] uppercase" style={{ color: GOLD_INK }}>
          You&rsquo;re cordially invited
        </GildedRise>
        <GildedDividerDraw color={accent} delay={1.4} className="mt-4" />
      </header>
      </GildedParallax>

      <div className="relative">
        <section className="mt-8">
          <div data-preview-section="card" />
          <GildedReveal>
            {guest && <GuestGreeting guest={guest} accent={GOLD_INK} />}
            <InviteText eventType={template.eventType} />
          </GildedReveal>
          <GcCouple invitation={inv} ink={fg} />

          {/* The date set like a printed card: the weekday, then month | the day, large | year
              between gold rules, then the time and the place. Khmer in Khmer numerals. */}
          {inv.eventDate && (
            <>
              <GildedRise delay={0.9} className="mt-9 flex items-center justify-center gap-3" style={{ color: GOLD_INK }}>
                <span aria-hidden className="size-[6px] rotate-45" style={{ background: BLUSH, boxShadow: `0 0 0 1px ${accent}` }} />
                <span lang="km" className="font-moul text-[15px] leading-[1.9]">{kmDate.weekday}</span>
                <span lang="en" className="text-[12px] tracking-[0.4em] uppercase">{enWeekday}</span>
                <span aria-hidden className="size-[6px] rotate-45" style={{ background: BLUSH, boxShadow: `0 0 0 1px ${accent}` }} />
              </GildedRise>
              <GildedBand accent={accent} className="mt-3">
                {[
                  <Fragment key="month">
                    <span lang="km" className="font-moul text-[16px] leading-[1.9] break-words" style={{ color: GOLD_INK }}>{kmMonth}</span>
                    <span lang="en" className="text-[12px] tracking-[0.18em] uppercase" style={{ color: GOLD_INK }}>{enMonth}</span>
                  </Fragment>,
                  <Fragment key="day">
                    <GildedDayReel km={kmDate.day} en={enDay} kmClassName="font-moul text-[46px] leading-[1.6]" enClassName="font-serif text-[64px] leading-[1.05] font-medium" />
                  </Fragment>,
                  <Fragment key="year">
                    <span lang="km" className="font-moul text-[16px] leading-[1.9]" style={{ color: GOLD_INK }}>{kmYear}</span>
                    <span lang="en" className="text-[12px] tracking-[0.18em]" style={{ color: GOLD_INK }}>{enYear}</span>
                  </Fragment>,
                ]}
              </GildedBand>
              <GildedRise delay={1.4} className="mt-4 flex flex-col items-center">
                {inv.startTime && (
                  <>
                    <span lang="km" className="text-[16px] leading-[1.8] font-semibold">{formatTime(inv.startTime, "km")}</span>
                    <span lang="en" className="font-serif text-[19px] italic">{formatTime(inv.startTime, "en")}</span>
                  </>
                )}
                {(inv.venueNameKm || inv.venueNameEn) && (
                  <>
                    <span lang="km" className="mt-0.5 text-[13.5px] leading-[1.8] break-words opacity-75">{inv.venueNameKm || inv.venueNameEn}</span>
                    <span lang="en" className="mt-0.5 text-[13.5px] break-words opacity-75">{inv.venueNameEn || inv.venueNameKm}</span>
                  </>
                )}
              </GildedRise>
            </>
          )}
          <GildedRise delay={1.5}>
            <GcCalendar invitation={inv} url={url} />
          </GildedRise>
          {/* The countdown plays its own scene (falling plates, spinning numbers) when it comes on screen. */}
          <GcCountdown invitation={inv} className="mt-8" />
        </section>

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section id="gc-schedule" className="mt-20 scroll-mt-6">
            <GcHeading km="កម្មវិធី" en="Schedule" />
            <GcSchedule schedule={inv.schedule} />
          </section>
        )}

        <div data-preview-section="gallery" />
        {hasGallery && (
          <section id="gc-gallery" className="mt-20 -mx-2 scroll-mt-6">
            <GcHeading km="រូបភាពអនុស្សាវរីយ៍" en="Gallery" />
            <GcGallery invitation={inv} photos={photos} />
          </section>
        )}

        <div data-preview-section="venue" />
        <section id="gc-venue" className="mt-20 scroll-mt-6">
          <GcHeading km="ទីកន្លែង" en="Venue" />
          <GcVenue invitation={inv} />
        </section>

        <GildedSeal accent={accent} ink={fg} initials={`${initial(inv.groomEn)}&${initial(inv.brideEn)}`} />
      </div>

      <div className="relative">
        <MadeWith />
      </div>
    </div>
    </GildedCamera>
    </div>
    </GcViewer>
  );
}
