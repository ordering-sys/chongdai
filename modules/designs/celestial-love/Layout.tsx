import { coverPhoto, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Countdown } from "./Countdown";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { coupleNames } from "./palette";
import { Gift, Reply } from "./Reply";
import { Schedule } from "./Schedule";
import { DateDial, Heading, Letter, Section, Venue } from "./sections";
import { Viewer } from "./Viewer";
import "./reveal.css";
import "./theme.css";

/**
 * Celestial Love (Premium): a private observatory at dusk and the star atlas kept in it,
 * for a wedding or an engagement. Two stars wait on crossing orbits; at a tap they pass
 * each other and the orbits settle round the couple (./Hero, ./opening.css). The page
 * then goes from the sky to paper and back: a leaf of the atlas, the day on a brass
 * dial, the ceremonies as a path of stars, the photographs as a chart a bright
 * star travels by itself (./Gallery), the venue, the reply, the gift, and the terrace before dawn with
 * the same two stars (./Closing). Coming back to the top, a comet passes (./useComet).
 */
export function CelestialLoveLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv);
  const hasVenue = !!(inv.venueNameKm || inv.venueNameEn || inv.venueAddressKm || inv.venueAddressEn) || hasMapPin(inv);

  return (
    <Viewer shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. Nothing is clipped here: the chart is wider than the column on computers. */}
      <div className="relative bg-[#10152D] [container-type:inline-size]">
        <Hero names={names} date={inv.eventDate} type={type} photo={coverPhoto(inv, photos)?.url} alt={shots[0]?.alt ?? ""} guest={guest} />

        <div data-preview-section="card" />
        <Letter invitation={inv} type={type} guest={guest} />

        {inv.eventDate && (
          <section aria-labelledby="cl-date-title" className="cl-bright relative px-7 pt-14 pb-18">
            <Heading id="cl-date-title" km="ថ្ងៃមង្គល" en="The date" className="mb-7 text-center" />
            <DateDial invitation={inv} url={url} />
            <div className="mt-13"><Countdown date={inv.eventDate} time={inv.startTime} /></div>
          </section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <Section id="cl-schedule" labelledBy="cl-schedule-title" className="cl-night pt-16 pb-18">
            <Heading id="cl-schedule-title" km="កម្មវិធី" en="The day" className="mb-9" />
            <Schedule schedule={inv.schedule} />
          </Section>
        )}

        <div data-preview-section="gallery" />
        <Gallery shots={shots} />

        <div data-preview-section="venue" />
        {hasVenue && (
          <Section id="cl-venue" labelledBy="cl-venue-title" className="cl-bright pt-16 pb-18">
            <Venue invitation={inv} />
          </Section>
        )}

        <Section id="cl-reply" className="cl-night px-5! pt-16 pb-20">
          <Reply />
          {inv.giftQrUrl && <div className="mt-16"><Gift /></div>}
        </Section>

        <Closing names={names} hasGallery={shots.length > 0} />
      </div>
    </Viewer>
  );
}
