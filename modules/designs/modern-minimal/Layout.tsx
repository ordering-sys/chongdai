/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { VenueMap } from "@/components/ui/VenueMap";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DirectionsLink, MadeWith } from "@/modules/guest/components/islands";
import { CoupleSides, EventDate, GuestGreeting, InviteText, coverPhoto, galleryPhotos, hasMapPin, photoAlt, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Hero } from "./Hero";
import { LeafPinIcon } from "./icons";
import { Know } from "./Know";
import { Month } from "./Month";
import { Names } from "./Names";
import { ART, dayParts, themeVars } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { Scene } from "./Scene";
import { BigDay, Label } from "./text";
import { Windows } from "./Windows";
import "./scene.css";

/** One part of the letter: its label and rule, then the words. `flower`: a jasmine at its head; `className`: a ground of its own. */
function Part({ id, km, en, flower, className, children }: { id: string; km: string; en: string; flower?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <Scene className={cn("jm-part", className)} aria-labelledby={id}>
      {flower}
      <Label id={id} km={km} en={en} />
      <div data-glide className="jm-part-words">{children}</div>
    </Scene>
  );
}

/**
 * Jasmine (Basic), "A Morning in White": white paper beside a sunlit window. The day of the month
 * is a huge numeral with the names under it and the portrait off-centre. The parts take turns: the
 * invitation is centred on a pale green ground under a jasmine sprig, the day and the photographs
 * lie on white, the venue stands on deep green, and a cluster of blossoms closes the page. The
 * sunlight and the flowers follow the guest's scrolling, down and up (./film.ts).
 */
export function ModernMinimalLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = eventType(template.eventType), parts = dayParts(inv.eventDate), pin = hasMapPin(inv);
  const cover = coverPhoto(inv, photos), gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const nameKm = `${inv.groomKm || inv.groomEn} & ${inv.brideKm || inv.brideEn}`;
  const nameEn = `${shortName(inv.groomEn) || inv.groomKm} & ${shortName(inv.brideEn) || inv.brideKm}`;
  const venueKm = inv.venueNameKm || inv.venueNameEn, venueEn = inv.venueNameEn || inv.venueNameKm;
  const addressKm = inv.venueAddressKm || inv.venueAddressEn, addressEn = inv.venueAddressEn || inv.venueAddressKm;
  // The first two photographs of the gallery carry the couple's names and the day in their margins.
  const captions: ReactNode[] = [
    <Fragment key="names"><span lang="km" className="block leading-[1.8]">{nameKm}</span><span lang="en" className="block font-serif leading-[1.5] italic">{nameEn}</span></Fragment>,
    inv.eventDate && <Fragment key="day"><span lang="km" className="block leading-[1.8]">{formatKhmerDate(inv.eventDate)}</span><span lang="en" className="block font-serif leading-[1.5] italic">{formatEnglishDate(inv.eventDate)}</span></Fragment>,
  ];

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: the parts measure this column (cqw), not the window, so they also fit the narrower previews. */}
      <div className="jm-page @container" style={themeVars(template.theme)}>
        <div className="jm-sheet">
          <Hero photo={cover?.url} alt={cover ? photoAlt(inv, 0, gallery.length) : ""}>
            <div className="jm-heading">
              <p>
                <span lang="km" className="block text-[17px] leading-[1.8] font-semibold">{type.headingKm}</span>
                <span lang="en" className="block font-serif text-[21px] leading-[1.4] italic">{type.headingEn}</span>
              </p>
            </div>
            {parts && <BigDay parts={parts} />}
            <Names invitation={inv} as="h1" />
          </Hero>

          <div data-preview-section="card" />
          <Part id="jm-letter" km="សូមគោរពអញ្ជើញ" en="Invitation" className="jm-letter" flower={<img src={ART.sprig} width={1100} height={757} alt="" loading="lazy" data-move="0,-40" className="jm-letter-sprig" />}>
            <div className="jm-invite">
            {guest && <GuestGreeting guest={guest} accent={template.theme.accent} />}
            <InviteText eventType={template.eventType} />
            <CoupleSides invitation={inv} accent={template.theme.accent} nameColor={template.theme.accent} />
            </div>
          </Part>

          {inv.eventDate && <Part id="jm-when" km="ពេលវេលា" en="When"><div className="jm-when"><EventDate invitation={inv} url={url} /></div><Month date={inv.eventDate} /></Part>}

          <div data-preview-section="schedule" />
          {inv.schedule.length > 0 && <Part id="jm-schedule" km="កម្មវិធី" en="Schedule"><Programme schedule={inv.schedule} /></Part>}

          <div data-preview-section="gallery" />
          {shots.length > 0 && (
            <section aria-labelledby="jm-gallery" className="jm-gallery">
              <Scene as="div" className="jm-part jm-part-head"><Label id="jm-gallery" km="រូបភាព" en="Gallery" /></Scene>
              <Windows from={shots.length > 1 ? 1 : 0} captions={captions} />
            </section>
          )}

          <div data-preview-section="venue" />
          {(venueKm || addressKm || pin) && (
            <Part id="jm-venue" km="ទីកន្លែង" en="Venue" className="jm-place" flower={<img src={ART.bloomLeft} width={440} height={946} alt="" loading="lazy" data-move="0,-50" className="jm-place-bloom" />}>
              <div className="flex gap-3 wrap-anywhere">
                <LeafPinIcon size={30} className="mt-1" />
                <div className="min-w-0">
                  {venueKm && <p><span lang="km" className="block text-[19px] leading-[1.8] font-semibold">{venueKm}</span><span lang="en" className="block font-serif text-[23px] leading-[1.35]">{venueEn}</span></p>}
                  {addressKm && <p className="mt-1 text-[15.5px]"><span lang="km" className="block leading-[1.9]">{addressKm}</span><span lang="en" className="block leading-[1.65]">{addressEn}</span></p>}
                </div>
              </div>
              {pin && (
                <>
                  <DirectionsLink invitation={inv} icon={<LeafPinIcon size={20} />} className="jm-btn jm-btn-full mt-5" />
                  <div className="jm-map"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} pin={{ fill: template.theme.accent, ink: "#FFFFFF" }} label={`ផែនទី · Map: ${venueEn}`} className="h-64" /></div>
                </>
              )}
            </Part>
          )}

          <Part id="jm-know" km="ព័ត៌មានគួរជ្រាប" en="Good to Know"><Know gift={!!inv.giftQrUrl} /></Part>

          <Closing km={nameKm} en={nameEn} />
          <MadeWith />
        </div>
      </div>
    </PhotographsProvider>
  );
}
