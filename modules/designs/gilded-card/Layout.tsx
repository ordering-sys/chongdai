import { Fragment } from "react";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import { AddToCalendar, MadeWith } from "@/modules/guest/components/islands";
import { CoupleSides, GuestGreeting, InviteText, PhotoGrid, ScheduleList, VenueDetails, coverPhoto, galleryPhotos, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import {
  GildedBand, GildedCrestDraw, GildedDividerDraw, GildedFrameDraw, GildedNames, GildedPhoto, GildedPrints,
  GildedRise, GildedSeal, GildedSection, GildedSlide,
} from "./motion";

/**
 * Gilded Card (Premium): the invitation as a printed card. Ivory paper inside a
 * double gold rule with corner flourishes, navy ink, a lotus crest, and the
 * date, time and venue in one ruled band of three columns. Its motion is its
 * own (see ./motion): the frame and crest are drawn in gold, the names settle
 * with a sheen, the band flips up, sections are laid down like cards, and a
 * gold seal is pressed at the foot.
 */
export function GildedCardLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const { bg, fg, accent } = template.theme;
  const cover = coverPhoto(inv, photos);
  const hasGallery = galleryPhotos(inv, photos).length > 0;
  const label = "text-[11px] tracking-[0.18em] uppercase";
  const initial = (s: string) => (shortName(s).charAt(0) || "").toUpperCase();

  return (
    <div className="relative overflow-hidden px-7 pt-14 pb-28 text-center" style={{ background: bg, color: fg }}>
      <GildedFrameDraw color={accent} />

      <header className="relative flex flex-col items-center">
        <GildedCrestDraw color={accent} />
        <GildedRise delay={1.1} lang="km" className="mt-2 font-moul text-[17px] leading-[1.9]">សូមគោរពអញ្ជើញ</GildedRise>
        <GildedRise delay={1.25} lang="en" className="font-serif text-xl italic" style={{ color: accent }}>
          You&rsquo;re cordially invited
        </GildedRise>
        <GildedRise delay={1.45} lang="km" className="mt-6 font-moul text-[13px] leading-[1.9]" style={{ color: accent }}>
          {eventType(template.eventType).headingKm}
        </GildedRise>
        <GildedRise delay={1.45} lang="en" className="mt-6 font-serif text-[15px] italic" style={{ color: accent }}>
          {eventType(template.eventType).headingEn}
        </GildedRise>
        <GildedNames accent={accent} delay={1.6} className="mt-1 font-serif text-[40px] leading-[1.15] font-semibold text-balance">
          {shortName(inv.groomEn)} &amp; {shortName(inv.brideEn)}
        </GildedNames>
        <GildedRise delay={2} lang="km" className="mt-1 text-lg leading-[1.8] font-semibold">
          {inv.groomKm} &amp; {inv.brideKm}
        </GildedRise>
        <GildedDividerDraw color={accent} delay={2.2} className="mt-4" />
        {cover && (
          <div className="mt-8">
            <GildedPhoto src={cover.url} accent={accent} />
          </div>
        )}
      </header>

      <div className="relative">
        <section className="mt-10">
          <div data-preview-section="card" />
          <GildedRise>
            {guest && <GuestGreeting guest={guest} accent={accent} />}
            <InviteText eventType={template.eventType} />
          </GildedRise>
          <GildedRise delay={0.1}>
            <CoupleSides invitation={inv} accent={accent} />
          </GildedRise>

          {/* Date, time and venue in one ruled band, Khmer first in each column. */}
          <GildedBand accent={accent}>
            {[
              <Fragment key="date">
                <span className={label} style={{ color: accent }}><span lang="km">ថ្ងៃ</span><span className="lang-sep"> · </span><span lang="en">Date</span></span>
                <span lang="km" className="text-[13px] leading-[1.8] font-semibold">{formatKhmerDate(inv.eventDate)}</span>
                <span lang="en" className="text-[11px] opacity-75">{formatEnglishDate(inv.eventDate)}</span>
              </Fragment>,
              <Fragment key="time">
                <span className={label} style={{ color: accent }}><span lang="km">ម៉ោង</span><span className="lang-sep"> · </span><span lang="en">Time</span></span>
                {inv.startTime ? (
                  <>
                    <span lang="km" className="text-[13px] leading-[1.8] font-semibold">{formatTime(inv.startTime, "km")}</span>
                    <span lang="en" className="text-[11px] opacity-75">{formatTime(inv.startTime, "en")}</span>
                  </>
                ) : (
                  <span className="text-[13px]">—</span>
                )}
              </Fragment>,
              <Fragment key="venue">
                <span className={label} style={{ color: accent }}><span lang="km">ទីកន្លែង</span><span className="lang-sep"> · </span><span lang="en">Venue</span></span>
                <span lang="km" className="text-[13px] leading-[1.8] font-semibold break-words">{inv.venueNameKm || inv.venueNameEn || "—"}</span>
                {inv.venueNameEn && inv.venueNameKm && <span lang="en" className="text-[11px] break-words opacity-75">{inv.venueNameEn}</span>}
              </Fragment>,
            ]}
          </GildedBand>
          <GildedRise delay={1}>
            <AddToCalendar invitation={inv} url={url} />
          </GildedRise>
        </section>

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <GildedSection className="mt-12">
            <GildedHeading km="កម្មវិធី" en="Schedule" accent={accent} />
            <GildedSlide className="text-left">
              <ScheduleList schedule={inv.schedule} />
            </GildedSlide>
          </GildedSection>
        )}

        <div data-preview-section="gallery" />
        {hasGallery && (
          <section className="mt-12 -mx-3">
            <GildedHeading km="រូបភាពអនុស្សាវរីយ៍" en="Gallery" accent={accent} />
            <GildedPrints>
              <PhotoGrid invitation={inv} photos={photos} />
            </GildedPrints>
          </section>
        )}

        <div data-preview-section="venue" />
        <GildedSection className="mt-12">
          <GildedHeading km="ទីកន្លែង" en="Venue" accent={accent} />
          <div className="overflow-hidden border bg-white text-left text-charcoal" style={{ borderColor: accent }}>
            <VenueDetails invitation={inv} />
          </div>
        </GildedSection>

        <GildedSeal accent={accent} ink={fg} initials={`${initial(inv.groomEn)}&${initial(inv.brideEn)}`} />
      </div>

      <div className="relative">
        <MadeWith />
      </div>
    </div>
  );
}

/** Section heading in the card's own ink: Khmer in Moul, English in italic serif, the divider drawn under them. */
function GildedHeading({ km, en, accent }: { km: string; en: string; accent: string }) {
  return (
    <h2 className="mb-5 flex flex-col items-center">
      <span lang="km" className="font-moul text-base leading-[1.9]">{km}</span>
      <span lang="en" className="font-serif text-[15px] italic" style={{ color: accent }}>{en}</span>
      <GildedDividerDraw color={accent} className="mt-2" />
    </h2>
  );
}
