import { coverPhoto, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Fan } from "./Fan";
import { Hero } from "./Hero";
import { Know } from "./Know";
import { Letter } from "./Letter";
import { coupleNames } from "./palette";
import { Petals } from "./Petal";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { Heading } from "./text";
import { TheDay } from "./TheDay";
import { Thread } from "./Thread";
import { Venue } from "./Venue";
import "./scene.css";
import "./theme.css";

/**
 * Golden Lotus (Premium): the first light of a morning, told as one film the guest scrolls
 * (./film.ts), down and up. A yellow lotus opens at the foot of the couple's arch (./Hero); the
 * arch's rim becomes the letter's top rule; one gold line leads past the day and the programme
 * and becomes the ribs of a fan with the photographs in front of it (./Fan); and a bead of dew
 * runs down the leaf from the opening (./Closing).
 */
export function GoldenLotusLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType, gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv), pin = hasMapPin(inv), cover = coverPhoto(inv, photos);
  const hasVenue = !!(inv.venueNameKm || inv.venueNameEn || inv.venueAddressKm || inv.venueAddressEn) || pin;

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. The scenes may be wider than it (scene.css). */}
      <div className="gl-page @container relative min-h-full">
        <Hero names={names} type={type} date={inv.eventDate} venueKm={inv.venueNameKm || inv.venueNameEn} venueEn={inv.venueNameEn || inv.venueNameKm} photo={cover?.url} alt={cover ? photoAlt(inv, Math.max(0, gallery.indexOf(cover)), gallery.length) : ""} />
        <div data-preview-section="card" />
        <Letter invitation={inv} type={type} guest={guest} />

        {inv.eventDate && (
          <>
            <Thread />
            <Petals />
            <section aria-labelledby="gl-date-title" className="gl-part pt-3!">
              <h2 id="gl-date-title" className="sr-only"><span lang="km">កាលបរិច្ឆេទ</span><span lang="en">The date</span></h2>
              <TheDay invitation={inv} url={url} />
            </section>
          </>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <>
            <Thread />
            <Petals from="right" />
            <section id="gl-schedule" aria-labelledby="gl-schedule-title" className="gl-part scroll-mt-10 pt-4!">
              <Heading id="gl-schedule-title" km="កម្មវិធី" en="Schedule" />
              <Programme schedule={inv.schedule} />
            </section>
          </>
        )}
        {shots.length > 0 && <Thread />}

        <Fan />

        <div data-preview-section="venue" />
        {hasVenue && (
          <section id="gl-venue" aria-labelledby="gl-venue-title" className="gl-part gl-place scroll-mt-4">
            <span aria-hidden className="gl-venue-rule" />
            <Venue invitation={inv} pin={pin} />
          </section>
        )}
        <Thread />
        <Petals />
        <Know gift={!!inv.giftQrUrl} />
        <Closing names={names} />
      </div>
    </PhotographsProvider>
  );
}
