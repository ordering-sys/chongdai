import { VenueMap } from "@/components/ui/VenueMap";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DirectionsLink, MadeWith } from "@/modules/guest/components/islands";
import { CoupleSides, EventDate, GuestGreeting, InviteText, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Countdown, Tendril } from "./Day";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { LeafPin, PinIcon } from "./icons";
import { Know } from "./Know";
import { Letter } from "./Letter";
import { themeVars } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { Sky } from "./Sky";
import { Label, longNames, Names } from "./text";
import "./scene.css";
import "./motion.css";

/**
 * Butterfly Waltz (Premium, wedding and engagement), "A Meadow Opens". Two painted paper doors open on the same
 * meadow come to life. The page is one day there: a fresh morning with the portrait in a wreath of
 * butterflies and the sealed letter, a bright midday with the programme and the Butterfly Wing Album, and a golden
 * afternoon for the venue and the farewell. The guest's own scrolling turns the light (./Sky.tsx) and moves every
 * scene, down and back up (./film.ts). Words always stand on paper, and every wing stays behind it.
 */
export function ButterflyWaltzLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = eventType(template.eventType), pin = hasMapPin(inv);
  const all = galleryPhotos(inv, photos);
  const shots = all.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, all.length) }));
  const venueKm = inv.venueNameKm || inv.venueNameEn, venueEn = inv.venueNameEn || inv.venueNameKm;
  const addressKm = inv.venueAddressKm || inv.venueAddressEn, addressEn = inv.venueAddressEn || inv.venueAddressKm;

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: the parts measure this page (cqw), not the window, so they also fit the narrower previews. */}
      <div className="bw-page @container" style={themeVars(template.theme)}>
        <Sky />
        <Hero
          photo={shots[0]?.src}
          alt={shots[0]?.alt ?? ""}
          long={longNames(inv)}
          plate={(
            <>
              <Names invitation={inv} km={19} en={30} room="40cqw" />
              {inv.eventDate && <p className="bw-plate-date"><span lang="km">{formatKhmerDate(inv.eventDate)}</span><span lang="en" className="font-serif">{formatEnglishDate(inv.eventDate)}</span></p>}
            </>
          )}
        >
          <p className="bw-heading">
            <span lang="km" className="font-moul">{type.headingKm}</span>
            <span lang="en" className="font-serif italic">{type.headingEn}</span>
          </p>
          {/* Without a photograph the names stand inside the wreath: here they are only said. */}
          <Names invitation={inv} as="h1" room="100cqw - 96px" km={25} en={44} className={shots.length ? undefined : "sr-only"} />
        </Hero>

        <div data-preview-section="card" />
        <section className="bw-letter">
          <Letter>
            {guest && <GuestGreeting guest={guest} accent={template.theme.accent} />}
            <InviteText eventType={template.eventType} />
            <CoupleSides invitation={inv} accent={template.theme.accent} nameColor={template.theme.fg} />
          </Letter>
        </section>

        {inv.eventDate && (
          <section className="bw-day" aria-labelledby="bw-day">
            <div className="bw-sheet">
              <Tendril />
              <Label id="bw-day" km="ថ្ងៃមង្គល" en="The day" />
              <EventDate invitation={inv} url={url} />
              <Countdown date={inv.eventDate} time={inv.startTime} />
            </div>
          </section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section className="bw-times" aria-labelledby="bw-schedule">
            <div className="bw-sheet">
              <Label id="bw-schedule" km="កម្មវិធី" en="Schedule" />
              <Programme schedule={inv.schedule} />
            </div>
          </section>
        )}

        <div data-preview-section="gallery" />
        {shots.length > 0 && <Gallery />}

        <div data-preview-section="venue" />
        {(venueKm || addressKm || pin) && (
          <section className="bw-venue" aria-labelledby="bw-venue">
            <div className="bw-sheet bw-venue-words">
              <Label id="bw-venue" km="ទីកន្លែង" en="The venue" />
              <div className="bw-place">
                <LeafPin size={38} />
                <div>
                  {venueKm && <p className="bw-place-name"><span lang="km">{venueKm}</span><span lang="en" className="font-serif">{venueEn}</span></p>}
                  {addressKm && <p><span lang="km">{addressKm}</span><span lang="en">{addressEn}</span></p>}
                </div>
              </div>
              {pin && <DirectionsLink invitation={inv} icon={<PinIcon size={20} />} className="bw-btn bw-btn-full" />}
            </div>
            {pin && <div className="bw-map"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} pin={{ fill: "#23665F", ink: "#FFF8E3" }} label={`ផែនទី · Map: ${venueEn}`} className="h-full" /></div>}
          </section>
        )}

        <section className="bw-know" aria-labelledby="bw-know">
          <Label id="bw-know" km="ព័ត៌មានគួរជ្រាប" en="Good to Know" />
          <Know gift={!!inv.giftQrUrl} />
        </section>

        <Closing>
          <h2 id="bw-closing">
            <span lang="km" className="font-moul">សូមអរគុណ</span>
            <span lang="en" className="font-serif italic">Thank you</span>
          </h2>
          <Names invitation={inv} room="100cqw - 72px" km={23} en={38} />
        </Closing>
        <div className="bw-end"><MadeWith /></div>
      </div>
    </PhotographsProvider>
  );
}
