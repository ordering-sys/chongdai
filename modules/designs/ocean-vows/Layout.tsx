import { coverPhoto, galleryPhotos, hasMapPin, photoAlt, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { TideLine } from "./art";
import { OvCelebrate } from "./Celebrate";
import { OvClosing } from "./Closing";
import { OvCountdown } from "./Countdown";
import { OvGallery, OvViewer } from "./Gallery";
import { OvHero } from "./Hero";
import { OceanScene } from "./Ocean";
import { OvPetals } from "./Petals";
import { OV } from "./palette";
import { Drift, Rise } from "./Rise";
import { Chapter, PAPER, OvFamilies, OvHeading, OvInvitationCard, OvSaveTheDate, OvSchedule, OvVenue } from "./sections";
import { SeaToPaper } from "./Tide";

/**
 * Ocean Vows (Premium): a luxury wedding or engagement beside a tropical sea,
 * told as one continuous film from morning to sunset. The Silk Tide cover
 * (./SilkTide) dissolves into the same shore, where the couple stand in the
 * pearl arch (./Hero); then the chapters on pearl paper: the families, the
 * formal invitation, the date in a ring of pearls, a countdown over the
 * shallows, the day's programme along a winding shoreline, Memories by the Sea
 * (./Gallery), the venue, Good to Know (the reply and the gift), and the same shore at sunset
 * (./Closing). All of it is moved by the guest's own scrolling, both ways (./film). The page's paper warms from pearl through sea mist to peach on
 * the way down, so the light changes as the guest reads.
 */
export function OceanVowsLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const hasVenue = hasMapPin(inv) || !!(inv.venueNameKm || inv.venueNameEn || inv.venueAddressKm || inv.venueAddressEn);
  const cover = coverPhoto(inv, photos);
  const names = { groomKm: shortName(inv.groomKm), brideKm: shortName(inv.brideKm), groomEn: shortName(inv.groomEn), brideEn: shortName(inv.brideEn) };

  return (
    <OvViewer shots={shots}>
      <div
        className="ov-page relative overflow-clip"
      >
        <div className="relative">
          <OvHero names={names} date={inv.eventDate} type={type} photo={cover?.url} alt={shots[0]?.alt ?? ""} />
          <OvPetals count={4} />
        </div>
        <SeaToPaper />

        <div data-preview-section="card" />
        <Chapter id="ov-families" className="pt-16">
          <OvHeading km="ជាមួយក្រុមគ្រួសារ" en="With Our Families" className="mb-7" />
          <OvFamilies invitation={inv} />
        </Chapter>

        <Chapter id="ov-invitation" className="pt-16">
          <OvInvitationCard invitation={inv} type={type} guest={guest} />
        </Chapter>

        {inv.eventDate && (
          <Chapter id="ov-date" className="pt-20">
            <OvHeading km="សូមរក្សាទុកថ្ងៃនេះ" en="Save the Date" className="mb-8" />
            <OvSaveTheDate invitation={inv} url={url} />
          </Chapter>
        )}

        {/* Counting the moments, over the clear shallows of the same shore. */}
        {inv.eventDate && (
          <section aria-labelledby="ov-countdown-title" className="relative mt-20 overflow-hidden py-14">
            <Drift className="ov-shallows" by={7}><OceanScene imgClassName="object-[50%_90%]" /><span className="absolute inset-0 bg-[#FCFBF7]/45" /></Drift>
            <div className="relative px-6">
              <Rise hold="mb-7"><h2 id="ov-countdown-title" className="flex flex-col items-center text-center" style={{ color: OV.deep }}>
                <span lang="km" className="font-moul text-[16px] leading-[1.9]">រាប់ថ្ងៃរង់ចាំ</span>
                <span lang="en" className="font-serif text-[22px] italic">Counting the Moments</span>
              </h2></Rise>
              <OvCountdown date={inv.eventDate} time={inv.startTime} />
            </div>
          </section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <Chapter id="ov-schedule" className="pt-20">
            <OvHeading km="កម្មវិធីអបអរ" en="Our Celebration" className="mb-9" />
            <OvSchedule schedule={inv.schedule} />
          </Chapter>
        )}

        <div data-preview-section="gallery" />
        {shots.length > 0 && (
          <>
            <OvGallery shots={shots} heading={<OvHeading km="អនុស្សាវរីយ៍មាត់សមុទ្រ" en="Memories by the Sea" className="ov-reel-title" />} />
            {/* The last line of foam, which leads on to the place itself. */}
            <Rise draw className="ov-last-line"><TideLine className="absolute inset-0 size-full" /></Rise>
          </>
        )}

        <div data-preview-section="venue" />
        {hasVenue && (
          <Chapter id="ov-venue" className="pt-14">
            <OvHeading km="ជួបគ្នានៅទីនេះ" en="Meet Us Here" className="mb-8" />
            <OvVenue invitation={inv} />
          </Chapter>
        )}

        <Chapter id="ov-know" className="pt-20 pb-6">
          <OvHeading km="ព័ត៌មានគួរជ្រាប" en="Good to Know" className="mb-7" />
          <Rise from="lay" className="shadow-[0_22px_46px_-24px_rgba(18,63,75,0.45),0_0_0_1px_rgba(184,160,120,0.35)]" style={PAPER}><OvCelebrate hasGift={!!inv.giftQrUrl} /></Rise>
        </Chapter>

        <OvClosing groomEn={inv.groomEn} brideEn={inv.brideEn} groomKm={inv.groomKm} brideKm={inv.brideKm} />
      </div>
    </OvViewer>
  );
}
