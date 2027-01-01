/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { VenueMap } from "@/components/ui/VenueMap";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DirectionsLink, MadeWith } from "@/modules/guest/components/islands";
import { CoupleSides, EventDate, GuestGreeting, InviteText, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Arc, Countdown } from "./Day";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { BrassPin, PinIcon } from "./icons";
import { Know } from "./Know";
import { ART, themeVars } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { coupleNames, Label, longNames, Names } from "./text";
import "./scene.css";
import "./rig.css";
import "./motion.css";

/** The first letter of a name, for the small plate under the portrait: "D & S". */
const first = (name: string) => name.trim().match(/[\p{L}]/u)?.[0]?.toUpperCase() ?? "";

/**
 * Shadow Theatre (Premium, wedding and engagement), "When Two Shadows Meet". Two pierced doors open on a
 * woven screen with a lamp behind it, where two leather birds touch beaks and raise their wings round the
 * couple's portrait. The guest's own scrolling is the camera, down and back up (./film.ts): a branch of the
 * flame tree crosses to an ivory letter, its shadow lies over the date, a second screen shows the
 * photographs behind a moving wing, and at the end both birds sit on the same branch.
 */
export function ShadowTheatreLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = eventType(template.eventType), pin = hasMapPin(inv);
  const all = galleryPhotos(inv, photos);
  const shots = all.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, all.length) }));
  const venueKm = inv.venueNameKm || inv.venueNameEn, venueEn = inv.venueNameEn || inv.venueNameKm;
  const addressKm = inv.venueAddressKm || inv.venueAddressEn, addressEn = inv.venueAddressEn || inv.venueAddressKm;
  const initials = coupleNames(inv).en.map(first).filter(Boolean).join(" & ");

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: the parts measure this page (cqw), not the window, so they also fit the narrower previews. */}
      <div className="st-page @container" style={themeVars(template.theme)}>
        <Hero
          photo={shots[0]?.src}
          alt={shots[0]?.alt ?? ""}
          long={longNames(inv)}
          initials={initials}
          plate={(
            <>
              <Names invitation={inv} km={19} en={30} room="36cqw" />
              {inv.eventDate && <p className="st-plate-date"><span lang="km">{formatKhmerDate(inv.eventDate)}</span><span lang="en" className="font-serif">{formatEnglishDate(inv.eventDate)}</span></p>}
            </>
          )}
        >
          <p className="st-heading">
            <span lang="km" className="font-moul">{type.headingKm}</span>
            <span lang="en" className="font-serif italic">{type.headingEn}</span>
          </p>
          <Names invitation={inv} as="h1" km={26} en={46} />
        </Hero>

        <div data-preview-section="card" />
        <section className="st-letter">
          <span aria-hidden className="st-beam" />
          <span aria-hidden className="st-cast"><img src={ART.branchShade} width={732} height={334} alt="" loading="lazy" /></span>
          <img src={ART.branch} width={1200} height={519} alt="" loading="lazy" className="st-bough" />
          <div className="st-paper">
            {guest && <GuestGreeting guest={guest} accent="#8A3C12" />}
            <InviteText eventType={template.eventType} />
            <CoupleSides invitation={inv} accent="#8A3C12" nameColor="#21140E" />
          </div>
        </section>

        {inv.eventDate && (
          <section className="st-day" aria-labelledby="st-day">
            <Arc />
            <Label id="st-day" km="ថ្ងៃមង្គល" en="The day" />
            <EventDate invitation={inv} url={url} />
            <Countdown date={inv.eventDate} time={inv.startTime} />
          </section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section className="st-times" aria-labelledby="st-schedule">
            <Label id="st-schedule" km="កម្មវិធី" en="Schedule" />
            <Programme schedule={inv.schedule} />
            {shots.length > 0 && <span aria-hidden className="st-channel" />}
          </section>
        )}

        <div data-preview-section="gallery" />
        {shots.length > 0 && <Gallery />}

        <div data-preview-section="venue" />
        {(venueKm || addressKm || pin) && (
          <section className="st-venue" aria-labelledby="st-venue">
            <div className="st-venue-words">
              <Label id="st-venue" km="ទីកន្លែង" en="The venue" />
              <span aria-hidden className="st-rule" />
              <div className="st-place">
                <BrassPin size={36} />
                <div>
                  {venueKm && <p className="st-place-name"><span lang="km">{venueKm}</span><span lang="en" className="font-serif">{venueEn}</span></p>}
                  {addressKm && <p><span lang="km">{addressKm}</span><span lang="en">{addressEn}</span></p>}
                </div>
              </div>
              {pin && <DirectionsLink invitation={inv} icon={<PinIcon size={20} />} className="st-btn st-btn-full" />}
            </div>
            {pin && <div className="st-map"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} pin={{ fill: "#9A6420", ink: "#FFE3A8" }} label={`ផែនទី · Map: ${venueEn}`} className="h-full" /></div>}
          </section>
        )}

        <section className="st-know" aria-labelledby="st-know">
          <Label id="st-know" km="ព័ត៌មានគួរជ្រាប" en="Good to Know" />
          <Know gift={!!inv.giftQrUrl} />
        </section>

        <Closing>
          <h2 id="st-closing">
            <span lang="km" className="font-moul">សូមអរគុណ</span>
            <span lang="en" className="font-serif italic">Thank you</span>
          </h2>
          <Names invitation={inv} km={23} en={38} />
        </Closing>
        <div className="st-end"><MadeWith tone="dark" /></div>
      </div>
    </PhotographsProvider>
  );
}
