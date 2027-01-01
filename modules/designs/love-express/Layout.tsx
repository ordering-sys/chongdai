/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { VenueMap } from "@/components/ui/VenueMap";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DirectionsLink, MadeWith } from "@/modules/guest/components/islands";
import { CoupleSides, EventDate, GuestGreeting, InviteText, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Countdown } from "./Day";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { PinIcon, RailsIcon } from "./icons";
import { Journey } from "./Journey";
import { Know } from "./Know";
import { ART, themeVars } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { Label, longNames, Names } from "./text";
import "./scene.css";
import "./motion.css";

/**
 * Love Express (Premium, weddings only), "Two seats by the window". The conductor punches the couple's ticket, the
 * carriage doors slide open and the land begins to go by. The page is one journey from morning to night behind
 * one mahogany window (./Journey.tsx): rain that clears over the rice fields, out through the glass to see the whole
 * train cross a steel bridge, in again to the photographs in their window seats, and at sunset the pavilion of the
 * wedding, where the train leaves the guests under the stars. The guest's own scrolling winds all of it, down and
 * back up. Words always stand on ticket stock, enamel or leather, never on the view itself.
 */
export function LoveExpressLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = eventType(template.eventType), pin = hasMapPin(inv);
  const all = galleryPhotos(inv, photos);
  const shots = all.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, all.length) }));
  const venueKm = inv.venueNameKm || inv.venueNameEn, venueEn = inv.venueNameEn || inv.venueNameKm;
  const addressKm = inv.venueAddressKm || inv.venueAddressEn, addressEn = inv.venueAddressEn || inv.venueAddressKm;

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: the parts measure this page (cqw), not the window, so they also fit the narrower previews. */}
      <div className="lx-page @container" style={themeVars(template.theme)}>
        <Journey />
        <Hero
          photo={shots[0]?.src}
          alt={shots[0]?.alt ?? ""}
          long={longNames(inv)}
          heading={<p className="lx-heading"><span lang="km" className="font-moul">{type.headingKm}</span><span lang="en" className="font-serif">{type.headingEn}</span></p>}
          stub={inv.eventDate && (
            <p className="lx-stub">
              <span className="lx-stub-slip"><span className="lx-stub-stock"><span lang="km">{formatKhmerDate(inv.eventDate)}</span><span lang="en" className="font-serif">{formatEnglishDate(inv.eventDate)}</span></span></span>
              <i aria-hidden />
            </p>
          )}
        >
          <Names invitation={inv} as="h1" room="100cqw - 112px" km={22} en={36} />
        </Hero>

        <div data-ride="fields">
          <div data-preview-section="card" />
          <section className="lx-letter">
            <div className="lx-table">
              <div className="lx-ticket lx-paper">
                {guest && <GuestGreeting guest={guest} accent={template.theme.fg} />}
                <InviteText eventType={template.eventType} />
                <CoupleSides invitation={inv} accent={template.theme.accent} nameColor={template.theme.fg} />
              </div>
              <span aria-hidden className="lx-rings"><img src={ART.rings} width={420} height={300} alt="" loading="lazy" /><span className="lx-table-ticket"><RailsIcon size={26} /></span></span>
            </div>
          </section>

          {inv.eventDate && (
            <section className="lx-day" aria-labelledby="lx-day">
              <div className="lx-date">
                <div className="lx-date-stock">
                  <Label id="lx-day" km="ថ្ងៃមង្គល" en="The day" />
                  <EventDate invitation={inv} url={url} />
                </div>
              </div>
              <Countdown date={inv.eventDate} time={inv.startTime} />
            </section>
          )}

          <div data-preview-section="schedule" />
          {inv.schedule.length > 0 && (
            <section className="lx-times" aria-labelledby="lx-schedule">
              <div className="lx-board">
                <Label id="lx-schedule" km="កម្មវិធី" en="Schedule" />
                <Programme schedule={inv.schedule} />
              </div>
            </section>
          )}
        </div>

        {/* Out through the window: the whole train, over the bridge, and in again. Only to be looked at. */}
        <div aria-hidden data-ride="bridge" className="lx-bridge" />

        <div data-preview-section="gallery" />
        {shots.length > 0 && <Gallery />}

        <div data-ride="dusk" data-early={shots.length ? "" : undefined}>
          <div data-preview-section="venue" />
          {(venueKm || addressKm || pin) && (
            <section className="lx-venue" aria-labelledby="lx-venue">
              <div className="lx-sign">
                <Label id="lx-venue" km="ទីកន្លែង" en="The venue" />
                {venueKm && <p className="lx-place-name"><span lang="km">{venueKm}</span><span lang="en" className="font-serif">{venueEn}</span></p>}
              </div>
              {(addressKm || pin) && (
                <div className="lx-ticket lx-address">
                  {addressKm && <p><span lang="km">{addressKm}</span><span lang="en">{addressEn}</span></p>}
                  {pin && <div className="lx-map"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} pin={{ fill: "#103F49", ink: "#FFF3D8" }} label={`ផែនទី · Map: ${venueEn}`} className="h-full" /></div>}
                  {pin && <DirectionsLink invitation={inv} icon={<PinIcon size={20} />} className="lx-btn lx-btn-full" />}
                </div>
              )}
            </section>
          )}

          <section className="lx-know" aria-labelledby="lx-know">
            <Label id="lx-know" km="ព័ត៌មានគួរជ្រាប" en="Good to Know" />
            <Know gift={!!inv.giftQrUrl} />
          </section>
        </div>

        <Closing long={longNames(inv)} end={<MadeWith />}>
          <h2 id="lx-closing">
            <span lang="km" className="font-moul">សូមអរគុណ</span>
            <span lang="en" className="font-serif">Thank you</span>
          </h2>
          <Names invitation={inv} room={longNames(inv) ? "100cqw - 136px" : "100cqw - 200px"} km={17} en={27} />
        </Closing>
      </div>
    </PhotographsProvider>
  );
}
