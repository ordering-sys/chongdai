/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { VenueMap } from "@/components/ui/VenueMap";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DirectionsLink, MadeWith } from "@/modules/guest/components/islands";
import { CoupleSides, EventDate, GuestGreeting, InviteText, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Countdown, Crescent } from "./Day";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { MoonPin, PinIcon } from "./icons";
import { Know } from "./Know";
import { ART, themeVars } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { coupleNames, Label, longNames, Names } from "./text";
import "./scene.css";
import "./motion.css";

/** The first letter of a name, for the small plate under the portrait: "D & S". */
const first = (name: string) => name.trim().match(/[\p{L}]/u)?.[0]?.toUpperCase() ?? "";

/**
 * Water Moon (Premium, wedding and engagement), "A River of Candlelight". Two dark pavilion doors open on a
 * wide river under the moon, where a lantern of folded banana leaves carries the couple's portrait. The
 * guest's own scrolling is the way downriver and back (./film.ts): the vein of a leaf close by becomes the
 * line over an ivory letter, a silver crescent holds the date, small ferries carry the photographs, and at
 * the end, from higher up, two lanterns go downstream side by side.
 */
export function WaterMoonLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = eventType(template.eventType), pin = hasMapPin(inv);
  const all = galleryPhotos(inv, photos);
  const shots = all.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, all.length) }));
  const venueKm = inv.venueNameKm || inv.venueNameEn, venueEn = inv.venueNameEn || inv.venueNameKm;
  const addressKm = inv.venueAddressKm || inv.venueAddressEn, addressEn = inv.venueAddressEn || inv.venueAddressKm;
  const initials = coupleNames(inv).en.map(first).filter(Boolean).join(" & ");

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: the parts measure this page (cqw), not the window, so they also fit the narrower previews. */}
      <div className="wm-page @container" style={themeVars(template.theme)}>
        <Hero
          photo={shots[0]?.src}
          alt={shots[0]?.alt ?? ""}
          long={longNames(inv)}
          initials={initials}
          plate={(
            <>
              <Names invitation={inv} km={19} en={30} room="34cqw" />
              {inv.eventDate && <p className="wm-plate-date"><span lang="km">{formatKhmerDate(inv.eventDate)}</span><span lang="en" className="font-serif">{formatEnglishDate(inv.eventDate)}</span></p>}
            </>
          )}
        >
          <p className="wm-heading">
            <span lang="km" className="font-moul">{type.headingKm}</span>
            <span lang="en" className="font-serif italic">{type.headingEn}</span>
          </p>
          <Names invitation={inv} as="h1" km={26} en={46} />
        </Hero>

        <div data-preview-section="card" />
        <section className="wm-letter">
          <img src={ART.band} width={1400} height={300} alt="" loading="lazy" className="wm-band" />
          <div className="wm-paper">
            {guest && <GuestGreeting guest={guest} accent="#275948" />}
            <InviteText eventType={template.eventType} />
            <CoupleSides invitation={inv} accent="#8A5410" nameColor="#14203F" />
          </div>
        </section>

        {inv.eventDate && (
          <section className="wm-day" aria-labelledby="wm-day">
            <Crescent />
            <Label id="wm-day" km="ថ្ងៃមង្គល" en="The day" />
            <EventDate invitation={inv} url={url} />
            <Countdown date={inv.eventDate} time={inv.startTime} />
          </section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section className="wm-times" aria-labelledby="wm-schedule">
            <Label id="wm-schedule" km="កម្មវិធី" en="Schedule" />
            <Programme schedule={inv.schedule} />
            {shots.length > 0 && <span aria-hidden className="wm-channel" />}
          </section>
        )}

        <div data-preview-section="gallery" />
        {shots.length > 0 && <Gallery />}

        <div data-preview-section="venue" />
        {(venueKm || addressKm || pin) && (
          <section className="wm-venue" aria-labelledby="wm-venue">
            <div className="wm-venue-words">
              <Label id="wm-venue" km="ទីកន្លែង" en="The venue" />
              <span aria-hidden className="wm-wake" />
              <div className="wm-place">
                <MoonPin size={36} />
                <div>
                  {venueKm && <p className="wm-place-name"><span lang="km">{venueKm}</span><span lang="en" className="font-serif">{venueEn}</span></p>}
                  {addressKm && <p><span lang="km">{addressKm}</span><span lang="en">{addressEn}</span></p>}
                </div>
              </div>
              {pin && <DirectionsLink invitation={inv} icon={<PinIcon size={20} />} className="wm-btn wm-btn-full" />}
            </div>
            {pin && <div className="wm-map"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} pin={{ fill: template.theme.bg, ink: "#DCE6EF" }} label={`ផែនទី · Map: ${venueEn}`} className="h-full" /></div>}
          </section>
        )}

        <section className="wm-know" aria-labelledby="wm-know">
          <Label id="wm-know" km="ព័ត៌មានគួរជ្រាប" en="Good to Know" />
          <Know gift={!!inv.giftQrUrl} />
        </section>

        <Closing>
          <h2 id="wm-closing">
            <span lang="km" className="font-moul">សូមអរគុណ</span>
            <span lang="en" className="font-serif italic">Thank you</span>
          </h2>
          <Names invitation={inv} km={23} en={38} />
        </Closing>
        <div className="wm-end"><MadeWith tone="dark" /></div>
      </div>
    </PhotographsProvider>
  );
}
