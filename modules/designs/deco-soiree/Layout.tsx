/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { VenueMap } from "@/components/ui/VenueMap";
import { eventType, type EventType } from "@/lib/event-types";
import { DirectionsLink, MadeWith } from "@/modules/guest/components/islands";
import { CoupleSides, EventDate, GuestGreeting, InviteText, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Ascent } from "./Ascent";
import { Closing } from "./Closing";
import { Countdown } from "./Day";
import { Evening } from "./Evening";
import { FloorDate } from "./FloorDate";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { StepArrowIcon } from "./icons";
import { Know } from "./Know";
import { ART, INK, themeVars } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { Label, longNames, Names } from "./text";
import "./scene.css";
import "./motion.css";

/** Events whose portrait has two callas standing beside it. A wedding keeps the arch bare. */
const STEMS: Partial<Record<EventType, boolean>> = { engagement: true };

/**
 * Deco Soirée (Premium, weddings and engagements), "One evening at the grand ballroom". A lift of brushed gold opens on
 * the couple's portrait in a stepped arch; the invitation is an ivory folio; then the view goes up through the open
 * middle of a crystal chandelier, looks down on the dancers, and they part to show the day in the floor (./Ascent.tsx).
 * The photographs are changed over between two lanterns, and the evening ends on the roof over the city's lights.
 * The guest's own scrolling winds all of it, down and back up. Words stand on ivory paper or plain lacquer.
 */
export function DecoSoireeLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = eventType(template.eventType), pin = hasMapPin(inv), long = longNames(inv);
  const all = galleryPhotos(inv, photos);
  const shots = all.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, all.length) }));
  const venueKm = inv.venueNameKm || inv.venueNameEn, venueEn = inv.venueNameEn || inv.venueNameKm;
  const addressKm = inv.venueAddressKm || inv.venueAddressEn, addressEn = inv.venueAddressEn || inv.venueAddressKm;

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: the parts measure this page (cqw), not the window, so they also fit the narrower previews. */}
      <div className="ds-page @container" style={themeVars(template.theme)}>
        <Hero
          photo={shots[0]?.src}
          alt={shots[0]?.alt ?? ""}
          long={long}
          stems={STEMS[template.eventType]}
          heading={<p className="ds-heading"><span lang="km" className="font-moul">{type.headingKm}</span><span lang="en" className="font-serif">{type.headingEn}</span></p>}
        >
          <Names invitation={inv} as="h1" room="100cqw - 64px" km={29} en={47} />
        </Hero>

        <div data-preview-section="card" />
        <Evening side="near">
          <section className="ds-letter">
            <div className="ds-folio ds-paper">
              {guest && <GuestGreeting guest={guest} accent={INK} />}
              <InviteText eventType={template.eventType} />
              <CoupleSides invitation={inv} accent="#7A5A22" nameColor={INK} />
            </div>
          </section>
        </Evening>

        {inv.eventDate && (
          <>
            <Ascent><FloorDate date={inv.eventDate} /></Ascent>
            <section className="ds-day" aria-labelledby="ds-day">
              <Label id="ds-day" km="ថ្ងៃមង្គល" en="The day" />
              <EventDate invitation={inv} url={url} />
              <Countdown date={inv.eventDate} time={inv.startTime} />
            </section>
          </>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section className="ds-times" aria-labelledby="ds-schedule">
            <div className="ds-menu ds-paper">
              <Label id="ds-schedule" km="កម្មវិធី" en="The programme" />
              <Programme schedule={inv.schedule} />
            </div>
          </section>
        )}

        <div data-preview-section="gallery" />
        {shots.length > 0 && (
          <>
            {/* A still object on its shelf, before the photographs: nothing to press. */}
            <div aria-hidden className="ds-shelf"><img src={ART.camera} alt="" loading="lazy" /><i /></div>
            <Gallery />
          </>
        )}

        <Evening side="far">
          <div data-preview-section="venue" />
          {(venueKm || addressKm || pin) && (
            <section className="ds-venue" aria-labelledby="ds-venue">
              <div className="ds-directory">
                <Label id="ds-venue" km="ទីកន្លែង" en="The venue" />
                {venueKm && <p className="ds-place-name"><StepArrowIcon size={28} /><span><span lang="km">{venueKm}</span><span lang="en" className="font-serif">{venueEn}</span></span></p>}
                {addressKm && <p className="ds-address"><span lang="km">{addressKm}</span><span lang="en">{addressEn}</span></p>}
                {pin && <div className="ds-map"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} pin={{ fill: "#1C1B1D", ink: "#FFF7E7" }} label={`ផែនទី · Map: ${venueEn}`} className="h-full" /></div>}
                {pin && <DirectionsLink invitation={inv} icon={<StepArrowIcon size={20} />} className="ds-btn ds-btn-light" />}
              </div>
            </section>
          )}

          <section className="ds-know" aria-labelledby="ds-know">
            <Label id="ds-know" km="ព័ត៌មានគួរជ្រាប" en="Good to Know" />
            <Know gift={!!inv.giftQrUrl} />
          </section>
        </Evening>

        <Closing long={long} end={<MadeWith />}>
          <h2 id="ds-closing">
            <span lang="km" className="font-moul">សូមអរគុណ</span>
            <span lang="en" className="font-serif">Thank you</span>
          </h2>
          <Names invitation={inv} room="100cqw - 120px" km={19} en={31} />
        </Closing>
      </div>
    </PhotographsProvider>
  );
}
