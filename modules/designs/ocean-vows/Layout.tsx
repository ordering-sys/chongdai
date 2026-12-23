import { coverPhoto, galleryPhotos, photoAlt, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { OvCelebrate } from "./Celebrate";
import { OvClosing } from "./Closing";
import { OvCountdown } from "./Countdown";
import { OvGallery, OvViewer } from "./Gallery";
import { OvHero } from "./Hero";
import { OceanScene } from "./Ocean";
import { OvPetals } from "./Petals";
import { OV } from "./palette";
import { Chapter, OvFamilies, OvHeading, OvInvitationCard, OvSaveTheDate, OvSchedule, OvVenue } from "./sections";

/**
 * Ocean Vows (Premium): a luxury wedding or engagement beside a tropical sea,
 * told as one continuous film from morning to sunset. The Silk Tide cover
 * (./SilkTide) dissolves into the same shore, where the couple stand in the
 * pearl arch (./Hero); then the chapters on pearl paper: the families, the
 * formal invitation, the date in a ring of pearls, a countdown over the
 * shallows, the day's programme along a winding shoreline, Memories by the Sea
 * (./Gallery), the venue, the reply and the gift, and the same shore at sunset
 * (./Closing). The page's paper warms from pearl through sea mist to peach on
 * the way down, so the light changes as the guest reads.
 */
export function OceanVowsLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const cover = coverPhoto(inv, photos);
  const names = { groomKm: shortName(inv.groomKm), brideKm: shortName(inv.brideKm), groomEn: shortName(inv.groomEn), brideEn: shortName(inv.brideEn) };

  return (
    <OvViewer shots={shots}>
      <div
        className="relative overflow-clip"
        style={{ background: `linear-gradient(180deg, ${OV.pearl} 0%, ${OV.pearl} 12%, ${OV.mist} 34%, ${OV.pearl} 52%, ${OV.shell} 72%, #F6E6DA 100%)` }}
      >
        <div className="relative">
          <OvHero names={names} date={inv.eventDate} type={type} photo={cover?.url} alt={shots[0]?.alt ?? ""} />
          <OvPetals count={4} />
        </div>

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
            <OceanScene imgClassName="object-[50%_62%]" />
            <span aria-hidden className="absolute inset-0 bg-[#FCFBF7]/72" />
            <span aria-hidden className="absolute inset-x-0 top-0 h-16 bg-linear-to-b from-[#E8F2EF] to-transparent" />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-[#EFF4F0] to-transparent" />
            <div className="relative px-6">
              <h2 id="ov-countdown-title" className="mb-7 flex flex-col items-center text-center" style={{ color: OV.deep }}>
                <span lang="km" className="font-moul text-[16px] leading-[1.9]">រាប់ថ្ងៃរង់ចាំ</span>
                <span lang="en" className="font-serif text-[22px] italic">Counting the Moments</span>
              </h2>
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
          <Chapter id="ov-gallery" className="pt-20">
            <OvHeading km="អនុស្សាវរីយ៍មាត់សមុទ្រ" en="Memories by the Sea" className="mb-10" />
            <OvGallery shots={shots} />
          </Chapter>
        )}

        <div data-preview-section="venue" />
        <Chapter id="ov-venue" className="pt-20">
          <OvHeading km="ជួបគ្នានៅទីនេះ" en="Meet Us Here" className="mb-8" />
          <OvVenue invitation={inv} />
        </Chapter>

        <Chapter id="ov-reply" className="pt-20 pb-24">
          <OvHeading km="អបអរជាមួយយើង" en="Celebrate With Us" className="mb-6" />
          <OvCelebrate hasGift={!!inv.giftQrUrl} />
        </Chapter>

        <OvClosing groomEn={inv.groomEn} brideEn={inv.brideEn} groomKm={inv.groomKm} brideKm={inv.brideKm} />
      </div>
    </OvViewer>
  );
}
