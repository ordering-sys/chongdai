/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { VenueMap } from "@/components/ui/VenueMap";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DirectionsLink, MadeWith } from "@/modules/guest/components/islands";
import { CoupleSides, EventDate, GuestGreeting, InviteText, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Arc } from "./Arc";
import { Breeze, Plume } from "./Breeze";
import { Closing } from "./Closing";
import { Countdown, DayArc } from "./Day";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { CopperPin, PinIcon } from "./icons";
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
 * Peacock Dance (Premium, wedding and engagement), "A Morning in Pailin". Two cobalt garden doors open
 * on a real peacock with its train spread; the same fan of feathers then stands round the couple's
 * portrait. One copper line goes from it to the letter, over the date and the photographs, and becomes
 * the rule above the venue. At the end the garden of the opening again, where a peahen walks up to him.
 * The guest's own scrolling is the way through, down and back up (./film.ts).
 */
export function PeacockDanceLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = eventType(template.eventType), pin = hasMapPin(inv);
  const all = galleryPhotos(inv, photos);
  const shots = all.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, all.length) }));
  const venueKm = inv.venueNameKm || inv.venueNameEn, venueEn = inv.venueNameEn || inv.venueNameKm;
  const addressKm = inv.venueAddressKm || inv.venueAddressEn, addressEn = inv.venueAddressEn || inv.venueAddressKm;
  const initials = coupleNames(inv).en.map(first).filter(Boolean).join(" & ");

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: the parts measure this page (cqw), not the window, so they also fit the narrower previews. */}
      <div className="pd-page @container" style={themeVars(template.theme)}>
        <Hero
          photo={shots[0]?.src}
          alt={shots[0]?.alt ?? ""}
          long={longNames(inv)}
          initials={initials}
          plate={(
            <>
              <Names invitation={inv} km={19} en={30} room="34cqw" />
              {inv.eventDate && <p className="pd-plate-date"><span lang="km">{formatKhmerDate(inv.eventDate)}</span><span lang="en" className="font-serif">{formatEnglishDate(inv.eventDate)}</span></p>}
            </>
          )}
        >
          <p className="pd-heading">
            <span lang="km" className="font-moul">{type.headingKm}</span>
            <span lang="en" className="font-serif italic">{type.headingEn}</span>
          </p>
          <Names invitation={inv} as="h1" km={26} en={46} />
        </Hero>

        <div data-preview-section="card" />
        <section className="pd-letter">
          <Plume way="letter" />
          <Arc className="pd-letter-arc" />
          <div className="pd-paper">
            {guest && <GuestGreeting guest={guest} accent="#102D4E" />}
            <InviteText eventType={template.eventType} />
            <CoupleSides invitation={inv} accent="#A9532C" nameColor="#102D4E" />
          </div>
        </section>

        {inv.eventDate && (
          <section className="pd-day" aria-labelledby="pd-day">
            <Breeze />
            <DayArc />
            <img src={ART.cluster} width={460} height={495} alt="" loading="lazy" className="pd-day-flower" />
            <Label id="pd-day" km="ថ្ងៃមង្គល" en="The day" />
            <EventDate invitation={inv} url={url} />
            <Countdown date={inv.eventDate} time={inv.startTime} />
          </section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section className="pd-times" aria-labelledby="pd-schedule">
            <Plume way="times" />
            <Label id="pd-schedule" km="កម្មវិធី" en="Schedule" />
            <Programme schedule={inv.schedule} />
          </section>
        )}

        <div data-preview-section="gallery" />
        {shots.length > 0 && <Gallery />}

        <div data-preview-section="venue" />
        {(venueKm || addressKm || pin) && (
          <section className="pd-venue" aria-labelledby="pd-venue">
            <Arc className="pd-venue-arc" />
            <div className="pd-venue-words">
              <Label id="pd-venue" km="ទីកន្លែង" en="The venue" />
              <div className="pd-place">
                <CopperPin size={34} />
                <div>
                  {venueKm && <p className="pd-place-name"><span lang="km">{venueKm}</span><span lang="en" className="font-serif">{venueEn}</span></p>}
                  {addressKm && <p><span lang="km">{addressKm}</span><span lang="en">{addressEn}</span></p>}
                </div>
              </div>
              {pin && <DirectionsLink invitation={inv} icon={<PinIcon size={20} />} className="pd-btn pd-btn-full" />}
            </div>
            {pin && <div className="pd-map"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} pin={{ fill: "#A9532C", ink: template.theme.accent }} label={`ផែនទី · Map: ${venueEn}`} className="h-full" /></div>}
          </section>
        )}

        <section className="pd-know" aria-labelledby="pd-know">
          <Label id="pd-know" km="ព័ត៌មានគួរជ្រាប" en="Good to Know" />
          <Know gift={!!inv.giftQrUrl} />
        </section>

        <Closing>
          <h2 id="pd-closing">
            <span lang="km" className="font-moul">សូមអរគុណ</span>
            <span lang="en" className="font-serif italic">Thank you</span>
          </h2>
          <Names invitation={inv} km={24} en={40} />
        </Closing>
        <div className="pd-end"><MadeWith tone="dark" /></div>
      </div>
    </PhotographsProvider>
  );
}
