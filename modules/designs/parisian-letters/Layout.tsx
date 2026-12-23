/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { coverPhoto, galleryPhotos, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { PlClosing } from "./Closing";
import { PlCountdown } from "./Countdown";
import { PlAlbum } from "./Gallery";
import { PlHero } from "./Hero";
import { PlLetter } from "./Letter";
import { PlGift, PlReply } from "./Reply";
import { PlViewer } from "./Viewer";
import { ART, coupleNames } from "./palette";
import { Chapter, PlDate, PlFamilies, PlHeading, PlItinerary, PlVenue, anyParents } from "./sections";

/**
 * Parisian Letters (Premium): one love letter, for a wedding or an engagement.
 * A sealed envelope opens on a desk by a Paris window and the couple's portrait
 * slides out of it (./Hero, ./opening.css). The rest of the invitation is written
 * on the sheet beneath: families, the letter, the date struck over the couple's
 * stamp, the days left, the itinerary, a postcard album, the address, the return
 * envelope, the gift enclosure, and the signatures after dark (./Closing). One
 * line of French-blue ink runs through all of it: round the first photo, beside
 * the hours, and under the names at the end.
 */
export function ParisianLettersLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv);

  return (
    <PlViewer shots={shots}>
      {/* A size container: the chapters measure this column (cqw), not the window, so they also fit the narrower previews. */}
      <div className="pl-laid relative overflow-clip [container-type:inline-size]">
        <PlHero names={names} date={inv.eventDate} type={type} photo={coverPhoto(inv, photos)?.url} alt={shots[0]?.alt ?? ""} guest={guest} />

        <div data-preview-section="card" />
        {anyParents(inv) && (
          <Chapter id="pl-families" className="pt-12">
            <PlHeading km="ជាមួយក្រុមគ្រួសារយើងខ្ញុំ" en="With Our Families" className="mb-7" />
            <PlFamilies invitation={inv} />
          </Chapter>
        )}

        <Chapter id="pl-letter" className="pt-20">
          <PlHeading km="សំបុត្រជូនលោកអ្នក" en="A Letter to You" className="mb-7" />
          <PlLetter invitation={inv} type={type} guest={guest} />
        </Chapter>

        {inv.eventDate && (
          <Chapter id="pl-date" className="pt-20">
            <PlHeading km="ថ្ងៃមង្គលរបស់យើង" en="Save Our Date" className="mb-5" />
            <PlDate invitation={inv} names={names} type={type} url={url} />
          </Chapter>
        )}

        {/* The days left, over the roofs in the morning mist. */}
        {inv.eventDate && (
          <section aria-labelledby="pl-countdown-title" className="relative mt-16 overflow-hidden px-6 pt-16 pb-14">
            <img src={ART.roofs[720]} srcSet={`${ART.roofs[720]} 720w, ${ART.roofs[1080]} 1080w`} sizes="(min-width: 480px) 480px, 100vw" alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover object-[50%_72%]" />
            <span aria-hidden className="absolute inset-x-0 top-0 h-[46%] bg-linear-to-b from-[#FBF8F1] from-20% to-transparent" />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#FBF8F1] to-transparent" />
            <PlHeading id="pl-countdown-title" km="រាប់ថ្ងៃរង់ចាំ" en="Counting the Days" className="relative mb-52" />
            <div className="relative -mx-2"><PlCountdown date={inv.eventDate} time={inv.startTime} /></div>
          </section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <Chapter id="pl-schedule" className="pt-14">
            <PlHeading km="កម្មវិធីប្រចាំថ្ងៃ" en="Our Itinerary" className="mb-8" />
            <PlItinerary schedule={inv.schedule} />
          </Chapter>
        )}

        <div data-preview-section="gallery" />
        {shots.length > 0 && (
          <Chapter id="pl-gallery" className="pt-24">
            <PlHeading km="អាល់ប៊ុមកាតប៉ុស្តាល់" en="The Postcard Album" side="right" className="mb-8" />
            <PlAlbum shots={shots} names={names} date={inv.eventDate} type={type} />
          </Chapter>
        )}

        <div data-preview-section="venue" />
        <Chapter id="pl-venue" className="pt-24">
          <PlHeading km="អាសយដ្ឋាន" en="The Address" className="mb-7" />
          <PlVenue invitation={inv} names={names} />
        </Chapter>

        <Chapter id="pl-reply" className="pt-24">
          <PlHeading km="ចម្លើយរបស់លោកអ្នក" en="Your Reply" side="center" className="mb-9" />
          <PlReply names={names} />
        </Chapter>

        {inv.giftQrUrl && (
          <Chapter id="pl-gift" className="pt-24">
            <PlHeading km="ចំណងដៃក្នុងសំបុត្រ" en="A Gift Enclosure" className="mb-12" />
            <PlGift />
          </Chapter>
        )}

        <div className="h-24" />
        <PlClosing names={names} />
      </div>
    </PlViewer>
  );
}
