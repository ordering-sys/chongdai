/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { VenueMap } from "@/components/ui/VenueMap";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import { AddToCalendar, DirectionsLink, MadeWith } from "@/modules/guest/components/islands";
import { CoupleSides, GuestGreeting, InviteText, coverPhoto, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Concertina } from "./Concertina";
import { Hero } from "./Hero";
import { CalendarIcon, LeafPinIcon } from "./icons";
import { Know } from "./Know";
import { ART, dayOf, themeVars } from "./palette";
import { Part } from "./Part";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { Label, LeafRule, LeafStroke, Names, Roller } from "./text";
import "./scene.css";

/**
 * Classic Ivory (Basic), "A Letter Bound in Maroon": one long letter on ivory paper between two
 * wooden rollers. A maroon thread binds its head, runs down the margin and in and out of the paper
 * between the parts, holds a folded strip of photographs (./Concertina.tsx) and makes one last
 * stitch beside the couple's thanks. The guest's own scrolling draws it, down and back up (./film.ts).
 */
export function ClassicIvoryLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = eventType(template.eventType), pin = hasMapPin(inv), accent = template.theme.accent;
  const cover = coverPhoto(inv, photos), gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const day = inv.eventDate ? dayOf(inv.eventDate) : null;
  const venueKm = inv.venueNameKm || inv.venueNameEn, venueEn = inv.venueNameEn || inv.venueNameKm;
  const addressKm = inv.venueAddressKm || inv.venueAddressEn, addressEn = inv.venueAddressEn || inv.venueAddressKm;

  return (
    <PhotographsProvider shots={shots}>
      <div className="ci-page" style={themeVars(template.theme)}>
        {/* The letter is a size container: its parts measure it (cqw), not the window, so they also fit the narrower previews. */}
        <div className="ci-letter">
          <Roller className="ci-roller-top" />
          <article className="ci-sheet">
            <Hero
              photo={cover?.url} alt={shots[0]?.alt ?? ""}
              heading={<><span lang="km" className="font-moul">{type.headingKm}</span><span lang="en" className="font-serif italic">{type.headingEn}</span></>}
            >
              <Names invitation={inv} as="h1" />
              {!cover && inv.eventDate && <p className="ci-hero-day"><span lang="km">{formatKhmerDate(inv.eventDate)}</span><span lang="en">{formatEnglishDate(inv.eventDate)}</span></p>}
            </Hero>

            <div data-preview-section="card" />
            <Part className="ci-invite">
              <LeafRule />
              <div data-rise>
                {guest && <GuestGreeting guest={guest} accent={accent} />}
                <InviteText eventType={template.eventType} />
                <CoupleSides invitation={inv} accent={accent} nameColor={accent} />
              </div>
            </Part>

            {day && (
              <Part aria-labelledby="ci-when" className="ci-when">
                <LeafRule />
                <img src={ART.bud} width={300} height={146} alt="" loading="lazy" className="ci-bud" />
                <Label id="ci-when" km="ពេលវេលា" en="When" />
                <div data-rise>
                  {/* The large numeral only repeats the date written under it. */}
                  <p aria-hidden className="ci-day"><LeafStroke /><span lang="km">{day.km}</span><span lang="en" className="font-serif">{day.en}</span><LeafStroke flip /></p>
                  <p className="ci-date">
                    <span lang="km">{formatKhmerDate(inv.eventDate)}</span>
                    {inv.startTime && <span lang="km">{formatTime(inv.startTime, "km")}</span>}
                    <span lang="en" className="font-serif">{formatEnglishDate(inv.eventDate)}</span>
                    {inv.startTime && <span lang="en">{formatTime(inv.startTime, "en")}</span>}
                  </p>
                  <AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={22} />} className="ci-btn" />
                </div>
              </Part>
            )}

            <div data-preview-section="schedule" />
            {inv.schedule.length > 0 && (
              <Part aria-labelledby="ci-schedule">
                <LeafRule />
                <Label id="ci-schedule" km="កម្មវិធី" en="Schedule" />
                <Programme schedule={inv.schedule} />
              </Part>
            )}

            <div data-preview-section="gallery" />
            {shots.length > 0 && (
              <Part aria-labelledby="ci-gallery" className="ci-gallery">
                <LeafRule />
                <Label id="ci-gallery" km="រូបភាពអនុស្សាវរីយ៍" en="Gallery" />
                <Concertina />
              </Part>
            )}

            <div data-preview-section="venue" />
            {(venueKm || addressKm || pin) && (
              <Part aria-labelledby="ci-venue" className="ci-venue">
                <LeafRule />
                <Label id="ci-venue" km="ទីកន្លែង" en="Venue" />
                <div data-rise>
                  <LeafPinIcon size={34} className="ci-pin" />
                  {venueKm && <p className="ci-place"><span lang="km">{venueKm}</span><span lang="en" className="font-serif">{venueEn}</span></p>}
                  {addressKm && <p className="ci-address"><span lang="km">{addressKm}</span><span lang="en">{addressEn}</span></p>}
                  {pin && (
                    <>
                      <DirectionsLink invitation={inv} icon={<LeafPinIcon size={20} />} className="ci-btn ci-btn-full" />
                      <div className="ci-map"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} pin={{ fill: accent, ink: template.theme.ctaFg }} label={`ផែនទី · Map: ${venueEn}`} className="h-60" /></div>
                    </>
                  )}
                </div>
              </Part>
            )}

            <Part aria-labelledby="ci-know">
              <LeafRule />
              <Label id="ci-know" km="ព័ត៌មានគួរជ្រាប" en="Good to Know" />
              <Know gift={!!inv.giftQrUrl} />
            </Part>

            <Closing>
              <LeafRule />
              <h2 id="ci-closing"><span lang="km" className="font-moul">សូមអរគុណ</span><span lang="en" className="font-serif italic">Thank you</span></h2>
              <Names invitation={inv} as="p" km="var(--end-km)" en="var(--end-en)" room="min(100cqw, 640px) - 98px" />
            </Closing>
          </article>
          <Roller className="ci-roller-end" />
        </div>
        <MadeWith />
      </div>
    </PhotographsProvider>
  );
}
