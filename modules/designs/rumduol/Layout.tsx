/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { VenueMap } from "@/components/ui/VenueMap";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import { AddToCalendar, DirectionsLink, MadeWith } from "@/modules/guest/components/islands";
import { CoupleSides, GuestGreeting, InviteText, coverPhoto, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Blinds } from "./Blinds";
import { Closing } from "./Closing";
import { Hero } from "./Hero";
import { CalendarIcon, PinIcon } from "./icons";
import { Know } from "./Know";
import { ART, themeVars } from "./palette";
import { Part } from "./Part";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { Label, Names, Rod, Rule } from "./text";
import "./scene.css";

/**
 * Rumduol (Basic), "An Afternoon on the Veranda": one long letter on honey-coloured palm paper,
 * bound with woven palm leaf and lying on a wooden veranda. The photographs wait behind bamboo
 * blinds (./Blinds.tsx). The guest's own scrolling moves the blinds and the light, down and back
 * up (./film.ts).
 */
export function RumduolLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = eventType(template.eventType), pin = hasMapPin(inv), accent = template.theme.accent;
  const cover = coverPhoto(inv, photos), gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const venueKm = inv.venueNameKm || inv.venueNameEn, venueEn = inv.venueNameEn || inv.venueNameKm;
  const addressKm = inv.venueAddressKm || inv.venueAddressEn, addressEn = inv.venueAddressEn || inv.venueAddressKm;

  return (
    <PhotographsProvider shots={shots}>
      <div className="rd-page" style={themeVars(template.theme)}>
        {/* The letter is a size container: its parts measure it (cqw), not the window, so they also fit the narrower previews. */}
        <div className="rd-letter">
          <Rod className="rd-roller-top" />
          <article className="rd-sheet">
            {/* The woven edges. The light in them stays where the sun falls while the paper goes by (position: sticky). */}
            <span aria-hidden className="rd-margins"><i><b /></i><i><b /></i></span>
            <Hero
              photo={cover?.url} alt={shots[0]?.alt ?? ""}
              heading={<><span lang="km" className="font-moul">{type.headingKm}</span><span lang="en" className="font-serif italic">{type.headingEn}</span></>}
            >
              <Names invitation={inv} as="h1" />
              {!cover && inv.eventDate && <p className="rd-hero-day"><span lang="km">{formatKhmerDate(inv.eventDate)}</span><span lang="en">{formatEnglishDate(inv.eventDate)}</span></p>}
            </Hero>

            <div data-preview-section="card" />
            <Part className="rd-invite">
              <Rule />
              <div data-rise>
                {guest && <GuestGreeting guest={guest} accent={accent} />}
                <InviteText eventType={template.eventType} />
                <CoupleSides invitation={inv} accent={accent} nameColor={accent} />
              </div>
            </Part>

            {inv.eventDate && (
              <Part className="rd-when">
                <div data-rise className="relative">
                  <img src={ART.strip} width={900} height={50} alt="" loading="lazy" className="rd-strip" />
                  <p className="rd-date">
                    <span lang="km">{formatKhmerDate(inv.eventDate)}</span>
                    {inv.startTime && <span lang="km">{formatTime(inv.startTime, "km")}</span>}
                    <span lang="en" className="font-serif">{formatEnglishDate(inv.eventDate)}</span>
                    {inv.startTime && <span lang="en">{formatTime(inv.startTime, "en")}</span>}
                  </p>
                  <img src={ART.strip} width={900} height={50} alt="" loading="lazy" className="rd-strip rd-strip-low" />
                  <img src={ART.bloomSmall} width={104} height={99} alt="" loading="lazy" className="rd-day-bloom" />
                  <AddToCalendar invitation={inv} url={url} icon={<CalendarIcon size={22} />} className="rd-btn" />
                </div>
              </Part>
            )}

            <div data-preview-section="schedule" />
            {inv.schedule.length > 0 && (
              <Part aria-labelledby="rd-schedule">
                <Rule />
                <Label id="rd-schedule" km="កម្មវិធី" en="Schedule" />
                <Programme schedule={inv.schedule} />
              </Part>
            )}

            <div data-preview-section="gallery" />
            {shots.length > 0 && (
              <Part aria-labelledby="rd-gallery" className="rd-gallery">
                <Rule />
                <Label id="rd-gallery" km="រូបភាពអនុស្សាវរីយ៍" en="Gallery" />
                <Blinds />
              </Part>
            )}

            <div data-preview-section="venue" />
            {(venueKm || addressKm || pin) && (
              <Part aria-labelledby="rd-venue" className="rd-venue">
                <Rule wood />
                <Label id="rd-venue" km="ទីកន្លែង" en="Venue" />
                <div data-rise>
                  <PinIcon size={36} className="rd-pin" />
                  {venueKm && <p className="rd-place"><span lang="km">{venueKm}</span><span lang="en" className="font-serif">{venueEn}</span></p>}
                  {addressKm && <p className="rd-address"><span lang="km">{addressKm}</span><span lang="en">{addressEn}</span></p>}
                  {pin && (
                    <>
                      <DirectionsLink invitation={inv} icon={<PinIcon size={20} />} className="rd-btn rd-btn-full" />
                      <div className="rd-map"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} pin={{ fill: accent, ink: template.theme.ctaFg }} label={`ផែនទី · Map: ${venueEn}`} className="h-60" /></div>
                    </>
                  )}
                </div>
              </Part>
            )}

            <Part aria-labelledby="rd-know">
              <Rule />
              <Label id="rd-know" km="ព័ត៌មានគួរជ្រាប" en="Good to Know" />
              <Know gift={!!inv.giftQrUrl} />
            </Part>

            <Closing>
              <h2 id="rd-closing"><span lang="km" className="font-moul">សូមអរគុណ</span><span lang="en" className="font-serif italic">Thank you</span></h2>
              <Names invitation={inv} as="p" km="var(--end-km)" en="var(--end-en)" room="min(100cqw, 640px) - 98px" />
            </Closing>
          </article>
          <Rod className="rd-roller-end" />
        </div>
        <MadeWith tone="dark" />
      </div>
    </PhotographsProvider>
  );
}
