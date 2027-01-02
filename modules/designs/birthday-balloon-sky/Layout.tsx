import { VenueMap } from "@/components/ui/VenueMap";
import { eventType } from "@/lib/event-types";
import { birthdayLines } from "@/modules/event-forms/birthday/wording";
import { DirectionsLink, MadeWith } from "@/modules/guest/components/islands";
import { galleryPhotos, GuestGreeting, hasMapPin, InviteText, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Day } from "./Day";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { WayIcon } from "./icons";
import { Know } from "./Know";
import { Landing } from "./Landing";
import { INK, themeVars } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { celebrant, Label, longName, Name } from "./text";
import { World } from "./World";
import "./scene.css";

/**
 * Balloon Sky (Premium, birthdays), a ride in a hot-air balloon's basket. Two bunches of party balloons rise on their
 * cords and uncover the celebrant's name; the near rail goes down and the portrait comes up between the ropes. The date
 * stands in open air over the field, the programme on the canvas wall, the photographs hang from a turning mobile, and
 * the basket lands beside the birthday quilt it saw from the sky. The guest's own scrolling moves all of it, both ways.
 */
export function BalloonSkyLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = eventType(template.eventType),
    pin = hasMapPin(inv),
    lines = birthdayLines(inv),
    name = celebrant(inv);
  const all = galleryPhotos(inv, photos);
  const shots = all.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, all.length) }));
  const venueKm = inv.venueNameKm || inv.venueNameEn,
    venueEn = inv.venueNameEn || inv.venueNameKm;
  const addressKm = inv.venueAddressKm || inv.venueAddressEn,
    addressEn = inv.venueAddressEn || inv.venueAddressKm;

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: the parts measure this page (cqw), not the window, so they also fit the narrower previews. */}
      <div className="bs-page @container" style={themeVars(template.theme)}>
        <World />
        <Hero
          photo={shots[0]?.src}
          alt={shots[0]?.alt ?? ""}
          long={longName(inv)}
          heading={
            <p className="bs-heading">
              <span lang="km" className="font-moul">
                {type.headingKm}
              </span>
              <span lang="en" className="font-serif">
                {type.headingEn}
              </span>
            </p>
          }
        >
          <Name invitation={inv} as="h1" room="74cqw" />
        </Hero>

        <div data-preview-section="card" />
        <section className="bs-letter">
          <div className="bs-cloth">
            {guest && <GuestGreeting guest={guest} accent={INK} />}
            <InviteText eventType={template.eventType} />
            {lines.relation && (
              <p className="bs-line">
                <span lang="km">{lines.relation.km}</span>
                <span lang="en">{lines.relation.en}</span>
              </p>
            )}
            {name.km && (
              <p className="bs-letter-name">
                <Name invitation={inv} room="100cqw - 104px" km={27} en={36} />
              </p>
            )}
            {lines.age && (
              <p className="bs-line">
                <span lang="km">{lines.age.km}</span>
                <span lang="en">{lines.age.en}</span>
              </p>
            )}
            {lines.hosts && (
              <p className="bs-line bs-hosts">
                <span lang="km">{lines.hosts.km}</span>
                <span lang="en">{lines.hosts.en}</span>
              </p>
            )}
          </div>
        </section>

        {inv.eventDate && <Day invitation={inv} url={url} />}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section className="bs-inside" aria-labelledby="bs-schedule">
            <div className="bs-pocket">
              <Label id="bs-schedule" km="កម្មវិធី" en="The programme" />
              <Programme schedule={inv.schedule} />
            </div>
          </section>
        )}

        <div data-preview-section="gallery" />
        {shots.length > 0 && <Gallery />}

        {/* Nothing but the way down (World.tsx): clouds go by and the field comes up. */}
        <div aria-hidden className="bs-descent" />

        <div data-preview-section="venue" />
        {(venueKm || addressKm || pin) && (
          <section className="bs-venue" aria-labelledby="bs-venue">
            <div className="bs-sign">
              <Label id="bs-venue" km="ទីកន្លែង" en="The venue" />
              {venueKm && (
                <p className="bs-place-name">
                  <span lang="km">{venueKm}</span>
                  <span lang="en" className="font-serif">
                    {venueEn}
                  </span>
                </p>
              )}
              {addressKm && (
                <p className="bs-address">
                  <span lang="km">{addressKm}</span>
                  <span lang="en">{addressEn}</span>
                </p>
              )}
              {pin && (
                <div className="bs-map">
                  <VenueMap
                    lat={inv.lat}
                    lng={inv.lng}
                    zoom={15}
                    pin={{ fill: "#D2557D", ink: "#FFF9EC" }}
                    label={`ផែនទី · Map: ${venueEn}`}
                    className="h-full"
                  />
                </div>
              )}
              {pin && <DirectionsLink invitation={inv} icon={<WayIcon size={20} />} className="bs-btn bs-btn-full" />}
            </div>
          </section>
        )}

        <section className="bs-know" aria-labelledby="bs-know">
          <Label id="bs-know" km="ព័ត៌មានគួរជ្រាប" en="Good to Know" />
          <Know gift={!!inv.giftQrUrl} />
        </section>

        <Landing end={<MadeWith />}>
          <h2 id="bs-landing">
            <span lang="km" className="font-moul">
              អរគុណដែលបានចូលរួមអបអរសាទរជាមួយយើងខ្ញុំ
            </span>
            <span lang="en" className="font-serif">
              Thank you for celebrating with us
            </span>
          </h2>
        </Landing>
      </div>
    </PhotographsProvider>
  );
}
