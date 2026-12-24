import { coverPhoto, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Countdown } from "./Countdown";
import { DateWall } from "./DateWall";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { Letter } from "./Letter";
import { coupleNames } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Gift, Reply } from "./Reply";
import { Schedule } from "./Schedule";
import { Heading, Section } from "./text";
import { Venue } from "./Venue";
import "./reveal.css";
import "./theme.css";

/**
 * Silk & Stone (Premium): a contemporary courtyard of honed marble, lime plaster and one
 * length of silk, for a wedding or an engagement. Two marble walls slide apart on the
 * couple's portrait (./Hero, ./scene.css). Their seam then runs through the page: pressed
 * into the letter, cut through the date, the edge the photographs slide on (./Gallery),
 * and at the end a fine line between two names, in the same courtyard at dusk
 * (./Closing). Coming back to the top, light crosses the silk (./useFold).
 */
export function SilkAndStoneLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv);
  const hasVenue = !!(inv.venueNameKm || inv.venueNameEn || inv.venueAddressKm || inv.venueAddressEn) || hasMapPin(inv);

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. Nothing is clipped here: the gallery is wider than the column on computers. */}
      <div className="relative bg-[#FAF8F3] [container-type:inline-size]">
        <Hero names={names} date={inv.eventDate} type={type} photo={coverPhoto(inv, photos)?.url} alt={shots[0]?.alt ?? ""} />

        <div data-preview-section="card" />
        <Letter invitation={inv} type={type} guest={guest} />

        {inv.eventDate && (
          <Section labelledBy="ss-date-title" className="ss-marble pt-18 pb-12">
            <h2 id="ss-date-title" className="sr-only"><span lang="km">កាលបរិច្ឆេទ</span><span lang="en">The date</span></h2>
            <DateWall invitation={inv} url={url} />
            <div className="mt-14"><Countdown date={inv.eventDate} time={inv.startTime} /></div>
          </Section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <Section id="ss-schedule" labelledBy="ss-schedule-title" className="ss-limestone pt-18 pb-16">
            <Heading id="ss-schedule-title" km="កម្មវិធី" en="The day" className="ss-cut mb-8" />
            <Schedule schedule={inv.schedule} />
          </Section>
        )}

        <div data-preview-section="gallery" />
        <Gallery />

        <div data-preview-section="venue" />
        {hasVenue && (
          <Section id="ss-venue" labelledBy="ss-venue-title" className="ss-chalk pt-18 pb-18">
            <Venue invitation={inv} />
          </Section>
        )}

        <Section id="ss-reply" labelledBy="ss-reply-title" className="ss-limestone px-5! pt-18 pb-20">
          <Reply />
          {inv.giftQrUrl && <div className="mt-24"><Gift /></div>}
        </Section>

        <Closing names={names} />
      </div>
    </PhotographsProvider>
  );
}
