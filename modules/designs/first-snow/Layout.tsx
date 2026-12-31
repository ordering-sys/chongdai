/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { VenueMap } from "@/components/ui/VenueMap";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DirectionsLink, MadeWith } from "@/modules/guest/components/islands";
import { CoupleSides, EventDate, GuestGreeting, InviteText, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Gallery } from "./Gallery";
import { Globe } from "./Globe";
import { Hero } from "./Hero";
import { PinePinIcon } from "./icons";
import { Know } from "./Know";
import { ART, themeVars } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { coupleNames, Label, longNames, Names } from "./text";
import "./scene.css";

/** The first letter of a name, for the mark in the snow: "D & S". */
const first = (name: string) => name.trim().match(/[\p{L}]/u)?.[0]?.toUpperCase() ?? "";

/**
 * First Snow (Premium, wedding and engagement), "A Light in the Pines". Through two frosted doors to
 * the couple in the cabin's window, a letter on a wool blanket, the day beside a snow globe, the
 * programme along a line of red wool, the photographs behind panes that thaw as the guest comes near
 * and freeze over again on the way back, and at blue hour one window still alight among the trees.
 * The guest's own scrolling is the way through, down and back up (./film.ts).
 */
export function FirstSnowLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = eventType(template.eventType), pin = hasMapPin(inv);
  const all = galleryPhotos(inv, photos);
  const shots = all.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, all.length) }));
  const venueKm = inv.venueNameKm || inv.venueNameEn, venueEn = inv.venueNameEn || inv.venueNameKm;
  const addressKm = inv.venueAddressKm || inv.venueAddressEn, addressEn = inv.venueAddressEn || inv.venueAddressKm;
  const initials = coupleNames(inv).en.map(first).filter(Boolean).join(" & ");

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: the parts measure this page (cqw), not the window, so they also fit the narrower previews. */}
      <div className="fs-page @container" style={themeVars(template.theme)}>
        <Hero
          photo={shots[0]?.src}
          alt={shots[0]?.alt ?? ""}
          long={longNames(inv)}
          curtain={(
            <>
              <Names invitation={inv} km={24} en={38} room="56cqw" />
              {inv.eventDate && <p className="fs-curtain-date"><span lang="km">{formatKhmerDate(inv.eventDate)}</span><span lang="en" className="font-serif">{formatEnglishDate(inv.eventDate)}</span></p>}
            </>
          )}
        >
          <p className="fs-heading">
            <span lang="km" className="font-moul">{type.headingKm}</span>
            <span lang="en" className="font-serif italic">{type.headingEn}</span>
          </p>
          <Names invitation={inv} as="h1" km={26} en={46} />
        </Hero>

        <div data-preview-section="card" />
        <section className="fs-letter">
          <div className="fs-paper">
            <span aria-hidden className="fs-hem" />
            {guest && <GuestGreeting guest={guest} accent="#153B32" />}
            <InviteText eventType={template.eventType} />
            <CoupleSides invitation={inv} accent="#972C3C" nameColor="#153B32" />
          </div>
          <img src={ART.bloom} width={620} height={547} alt="" loading="lazy" className="fs-letter-bloom" />
        </section>

        {inv.eventDate && (
          <section className="fs-day" aria-labelledby="fs-day">
            <div className="fs-day-words">
              <Label id="fs-day" km="ថ្ងៃមង្គល" en="The day" />
              <EventDate invitation={inv} url={url} />
              <img src={ART.bud} width={200} height={659} alt="" loading="lazy" className="fs-day-bud" />
            </div>
            <Globe date={inv.eventDate} time={inv.startTime} />
          </section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section className="fs-times" aria-labelledby="fs-schedule">
            <Label id="fs-schedule" km="កម្មវិធី" en="Schedule" />
            <Programme schedule={inv.schedule} />
          </section>
        )}

        <div data-preview-section="gallery" />
        {shots.length > 0 && (
          <section className="fs-wall" aria-labelledby="fs-gallery">
            <Label id="fs-gallery" km="អនុស្សាវរីយ៍" en="Moments" />
            <Gallery />
          </section>
        )}

        <div data-preview-section="venue" />
        {(venueKm || addressKm || pin) && (
          <section className="fs-venue" aria-labelledby="fs-venue">
            <div className="fs-venue-words">
              <Label id="fs-venue" km="ទីកន្លែង" en="The venue" />
              <div className="fs-place">
                <PinePinIcon size={30} />
                <div>
                  {venueKm && <p className="fs-place-name"><span lang="km">{venueKm}</span><span lang="en" className="font-serif">{venueEn}</span></p>}
                  {addressKm && <p><span lang="km">{addressKm}</span><span lang="en">{addressEn}</span></p>}
                </div>
              </div>
              {pin && <DirectionsLink invitation={inv} icon={<PinePinIcon size={20} />} className="fs-btn fs-btn-full" />}
            </div>
            {pin && <div className="fs-map"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} pin={{ fill: template.theme.fg, ink: "#F3C877" }} label={`ផែនទី · Map: ${venueEn}`} className="h-full" /></div>}
          </section>
        )}

        <section className="fs-know" aria-labelledby="fs-know">
          <Label id="fs-know" km="ព័ត៌មានគួរជ្រាប" en="Good to Know" />
          <Know gift={!!inv.giftQrUrl} />
        </section>

        <Closing initials={initials}>
          <h2 id="fs-closing">
            <span lang="km" className="font-moul">សូមអរគុណ</span>
            <span lang="en" className="font-serif italic">Thank you</span>
          </h2>
          <Names invitation={inv} km={24} en={40} />
        </Closing>
        <div className="fs-end"><MadeWith tone="dark" /></div>
      </div>
    </PhotographsProvider>
  );
}
