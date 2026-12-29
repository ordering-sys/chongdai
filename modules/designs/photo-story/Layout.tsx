/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { VenueMap } from "@/components/ui/VenueMap";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { DirectionsLink, MadeWith } from "@/modules/guest/components/islands";
import { CoupleSides, EventDate, GuestGreeting, InviteText, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Chapter } from "./Chapter";
import { Closing } from "./Closing";
import { Flight } from "./Flier";
import { Hero } from "./Hero";
import { LeafPinIcon } from "./icons";
import { Know } from "./Know";
import { ART, themeVars } from "./palette";
import { Path } from "./Path";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { Scene } from "./Scene";
import { ChapterLabel, Label, Names } from "./text";
import "./scene.css";

const ACROSS: [number, number][] = [[-14, 30], [8, 6], [40, 2], [80, 8], [98, 40], [92, 90], [112, 128]];

/**
 * Jade Garden (Premium, engagement), "A Walk Through the Jade Garden". The story keeps its chapters:
 * the first photograph is the couple (01), the second the day (02), the third the place (03), and
 * any others lie along a garden path (04). Between them the words stand on ivory paper. The guest's
 * own scrolling is the walk, down and back up (./film.ts). One column at every screen size.
 */
export function PhotoStoryLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = eventType(template.eventType), pin = hasMapPin(inv);
  const story = galleryPhotos(inv, photos);
  const shots = story.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, story.length) }));
  const venueKm = inv.venueNameKm || inv.venueNameEn, venueEn = inv.venueNameEn || inv.venueNameKm;
  const addressKm = inv.venueAddressKm || inv.venueAddressEn, addressEn = inv.venueAddressEn || inv.venueAddressKm;

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: the parts measure this column (cqw), not the window, so they also fit the narrower previews. */}
      <div className="jg-page @container" style={themeVars(template.theme)}>
        <div className="jg-sheet">
          <Hero photo={shots[0]?.src} alt={shots[0]?.alt ?? ""}>
            <ChapterLabel n={1} km="កូនកំលោះ និងកូនក្រមុំ" en="The couple" />
            <p className="jg-heading">
              <span lang="km" className="font-moul text-[17px] leading-[1.9]">{type.headingKm}</span>
              <span lang="en" className="font-serif text-[21px] leading-[1.4] italic">{type.headingEn}</span>
            </p>
            <Names invitation={inv} as="h1" stack km={42} en={64} className="jg-foil" />
          </Hero>

          <div data-preview-section="card" />
          <Scene air className="jg-letter">
            <Flight kind="emerald" path={ACROSS} size={66} />
            <img src={ART.shade} width={460} height={966} alt="" loading="lazy" data-move="26,90,5" className="jg-letter-shade" />
            <div className="jg-paper" data-rise>
              {guest && <GuestGreeting guest={guest} accent="#315547" />}
              <InviteText eventType={template.eventType} />
              <CoupleSides invitation={inv} accent="#8a6a22" nameColor="#315547" />
            </div>
          </Scene>

          <Chapter photo={shots[1]?.src} alt={shots[1]?.alt ?? ""} index={1} side="left" flower labelledby="jg-day">
            <ChapterLabel id="jg-day" n={2} km="ថ្ងៃមង្គល" en="The day" />
            {/* Only the day and month here; the whole date, the time and the calendar follow below. */}
            {inv.eventDate && (
              <p className="jg-scene-fact">
                <span lang="km" className="font-moul">{formatKhmerDate(inv.eventDate).split(" ").slice(1, 3).join(" ")}</span>
                <span lang="en" className="font-serif">{formatEnglishDate(inv.eventDate).replace(/^\w+,? | \d{4}$/g, "")}</span>
              </p>
            )}
          </Chapter>
          {inv.eventDate && <Scene className="jg-part jg-when"><div data-rise><EventDate invitation={inv} url={url} /></div></Scene>}

          <div data-preview-section="schedule" />
          {inv.schedule.length > 0 && (
            <Scene className="jg-part" aria-labelledby="jg-schedule">
              <div data-rise><Label id="jg-schedule" km="កម្មវិធី" en="Schedule" /></div>
              <Programme schedule={inv.schedule} />
            </Scene>
          )}
          {(inv.eventDate || inv.schedule.length > 0) && <div className="jg-gap" />}

          <div data-preview-section="venue" />
          <Chapter photo={shots[2]?.src} alt={shots[2]?.alt ?? ""} index={2} side="right" labelledby="jg-venue">
            <ChapterLabel id="jg-venue" n={3} km="ទីកន្លែង" en="The place" />
            {venueKm && (
              <p className="jg-scene-fact wrap-anywhere">
                <span lang="km" className="font-semibold">{venueKm}</span>
                <span lang="en" className="font-serif">{venueEn}</span>
              </p>
            )}
          </Chapter>
          {(addressKm || pin) && (
            <Scene className="jg-part jg-venue">
              <div data-rise>
                {addressKm && (
                  <div className="flex gap-3 wrap-anywhere">
                    <LeafPinIcon size={28} className="mt-1 text-[var(--jg-jade)]" />
                    <p className="min-w-0 text-[16px]"><span lang="km" className="block leading-[1.9]">{addressKm}</span><span lang="en" className="block leading-[1.65]">{addressEn}</span></p>
                  </div>
                )}
                {pin && (
                  <>
                    <DirectionsLink invitation={inv} icon={<LeafPinIcon size={20} />} className="jg-btn jg-btn-full mt-5" />
                    <div className="jg-map"><VenueMap lat={inv.lat} lng={inv.lng} zoom={15} pin={{ fill: template.theme.bg, ink: template.theme.accent }} label={`ផែនទី · Map: ${venueEn}`} className="h-60" /></div>
                  </>
                )}
              </div>
            </Scene>
          )}

          <div data-preview-section="gallery" />
          {shots.length > 3 && <Path from={3}><ChapterLabel id="jg-gallery" n={4} km="អនុស្សាវរីយ៍" en="Moments" /></Path>}

          <Scene className="jg-know" aria-labelledby="jg-know">
            <div className="jg-paper" data-rise>
              <Label id="jg-know" km="ព័ត៌មានគួរជ្រាប" en="Good to Know" />
              <Know gift={!!inv.giftQrUrl} />
            </div>
          </Scene>

          <Closing>
            <h2 id="jg-closing">
              <span lang="km" className="font-moul text-[24px] leading-[1.9]">សូមអរគុណ</span>
              <span lang="en" className="font-serif text-[40px] leading-[1.25] italic">Thank you</span>
            </h2>
            <Names invitation={inv} stack km={27} en={40} />
          </Closing>
          <MadeWith />
        </div>
      </div>
    </PhotographsProvider>
  );
}
