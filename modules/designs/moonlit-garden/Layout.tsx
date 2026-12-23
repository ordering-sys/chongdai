/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { coverPhoto, galleryPhotos, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { PaperCurve } from "./art";
import { Closing } from "./Closing";
import { Countdown } from "./Countdown";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { LanternPath } from "./Path";
import { ART, coupleNames } from "./palette";
import { Gift, Reply } from "./Reply";
import { DateArc, Heading, Letter, Section, Venue } from "./sections";
import { Viewer } from "./Viewer";
import "./theme.css";

/**
 * Moonlit Garden (Premium): an evening by a pond, for a wedding or an engagement.
 * One firefly waits over the water; at a tap it flies up through the wisteria, meets
 * another under the couple's names, and their portrait appears in a silver crescent
 * (./Hero, ./opening.css). From there the page goes between night and pearl paper: the
 * formal letter, the day in a silver arc, the programme along a path of lanterns, the
 * photographs over still water, the place, the reply, the gift, and the pond again
 * when it is late (./Closing).
 */
export function MoonlitGardenLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv);

  return (
    <Viewer shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. */}
      <div className="relative overflow-clip bg-[#181629] [container-type:inline-size]">
        <Hero names={names} date={inv.eventDate} type={type} photo={coverPhoto(inv, photos)?.url} alt={shots[0]?.alt ?? ""} guest={guest} />

        <div data-preview-section="card" />
        <Letter invitation={inv} type={type} guest={guest} />

        <div className="mg-night pb-16">
          {inv.eventDate && (
            <>
              <Section id="mg-date" className="pt-16">
                <Heading km="ថ្ងៃមង្គល" en="The date" dark className="mb-8" />
                <DateArc invitation={inv} url={url} />
              </Section>
              <Section className="pt-14"><Countdown date={inv.eventDate} time={inv.startTime} /></Section>
            </>
          )}
          <div data-preview-section="schedule" className="relative top-16" />
          {inv.schedule.length > 0 && (
            <section id="mg-schedule" className="relative mt-16 scroll-mt-4 px-6">
              <img src={ART.bank} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-x-0 top-0 h-[300px] w-full object-cover object-[50%_40%] [mask-image:linear-gradient(transparent,#000_30%_52%,transparent)]" />
              <div className="relative pt-[214px]">
                <Heading km="កម្មវិធី" en="The programme" dark className="mb-10" />
                <LanternPath schedule={inv.schedule} />
              </div>
            </section>
          )}
        </div>

        <div data-preview-section="gallery" />
        {shots.length > 0 && (
          <Section id="mg-gallery" className="mg-teal pt-12 pb-24">
            <Heading km="រូបភាពរបស់យើង" en="Our photographs" dark className="mb-8" />
            <Gallery shots={shots} />
          </Section>
        )}

        <div data-preview-section="venue" />
        <Section id="mg-venue" className="mg-paper mg-sheet pt-14 pb-20">
          <PaperCurve />
          <Heading km="ទីកន្លែង" en="The place" />
          <Venue invitation={inv} />
        </Section>

        <Section id="mg-reply" className="mg-night pb-20">
          <Reply />
          {inv.giftQrUrl && <div className="mt-20"><Gift /></div>}
        </Section>

        <Closing names={names} hasGallery={shots.length > 0} />
      </div>
    </Viewer>
  );
}
