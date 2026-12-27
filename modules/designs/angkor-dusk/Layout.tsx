import type { CSSProperties } from "react";
import { eventType } from "@/lib/event-types";
import { formatEnglishDate, formatKhmerDate, formatTime } from "@/lib/khmer";
import { MadeWith } from "@/modules/guest/components/islands";
import { GuestStagger, GuestStaggerItem } from "@/modules/guest/components/reveal";
import { CoupleSides, EventDate, GuestGreeting, InviteText, VenueDetails, coverPhoto, galleryPhotos, photoAlt, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { DUSK, Lily, Wat } from "./art";
import { DuskCountdown } from "./Countdown";
import { DuskAir } from "./DuskAir";
import { Gateways } from "./Gateways";
import { PinIcon } from "./icons";
import { DuskScroll } from "./motion";
import { passage } from "./passage";
import { PhotoViewer } from "./PortraitPreview";
import { AdEmerge, AdHero, AdLamp, AdPanel, AdSectionHead, LampSetting, LotusRule } from "./scenes";

/**
 * Angkor Dusk, "The Last Light at Angkor": the last minutes of daylight at Angkor Wat, played by
 * the guest's own scrolling, down and up.
 * 1. The cover: the couple's stone window rises out of the moat and two lotuses open.
 * 2. The letter in the same carved stone, with the days still to go. 3. The programme, one light going from time to time.
 * 4. The Sunlit Passage: a walk through a stone gallery, one photograph in each doorway.
 * 5. The venue. 6. The First Star: the same temple, its last light, then the stars.
 * One photograph of Angkor Wat stays behind all of it (`.ad-sky`), so dusk falls only once.
 */
export function AngkorDuskLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const cover = coverPhoto(inv, photos);
  const gallery = galleryPhotos(inv, photos).map((p, i, list) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, list.length) }));
  const type = eventType(template.eventType);
  const names = (
    <>
      <span lang="en" className="font-serif text-[26px] leading-tight italic">{shortName(inv.groomEn)} &amp; {shortName(inv.brideEn)}</span>
      <span lang="km" className="font-moul text-[18px] leading-[1.9]">{inv.groomKm} &amp; {inv.brideKm}</span>
    </>
  );

  // `overflow: clip` (scene.css), not `hidden`: a hidden box is a scroll container, which would
  // tie the scroll-linked motion to this box instead of the page.
  return (
    <div className="ad-page">
      <DuskScroll />
      <div aria-hidden className="ad-sky"><span><Wat /></span></div>
      <PhotoViewer photos={gallery}>

      <AdHero
        photo={cover && { src: cover.url, alt: photoAlt(inv, 0, gallery.length) }}
        names={names}
        words={
          <GuestStagger onMount delay={0.9} stagger={0.12} as="header" className="mx-auto flex max-w-[860px] flex-col items-center px-5 pt-[max(64px,7.5svh)]">
            <GuestStaggerItem lang="km" className="font-moul text-[15px] leading-[1.8]" style={{ color: DUSK.goldLight }}>{type.headingKm}</GuestStaggerItem>
            <GuestStaggerItem lang="en" className="font-serif text-[16px] italic" style={{ color: DUSK.goldLight }}>{type.headingEn}</GuestStaggerItem>
            <GuestStaggerItem as="h1" lang="en" className="ad-names font-serif italic">{shortName(inv.groomEn)} <span>&amp;</span> {shortName(inv.brideEn)}</GuestStaggerItem>
            <GuestStaggerItem lang="km" className="ad-names font-moul">{inv.groomKm} <span>&amp;</span> {inv.brideKm}</GuestStaggerItem>
            <GuestStaggerItem className="ad-when">
              <span lang="km">{formatKhmerDate(inv.eventDate)}</span>
              <span lang="en">{formatEnglishDate(inv.eventDate)}</span>
              {inv.venueNameKm && <span lang="km" className="block">{inv.venueNameKm}</span>}
              {inv.venueNameEn && <span lang="en" className="block">{inv.venueNameEn}</span>}
            </GuestStaggerItem>
          </GuestStagger>
        }
      />

      <div className="ad-evening">
        {/* ── The letter ── */}
        <div data-preview-section="card" />
        <AdPanel sunset className="ad-letter">
          {guest && <GuestGreeting guest={guest} accent={DUSK.goldLight} />}
          <div className="ad-invite-copy"><InviteText eventType={template.eventType} /></div>
          <div className="ad-partners"><CoupleSides invitation={inv} accent={DUSK.gold} /></div>
          <div className="pt-5"><LotusRule /></div>
          <div className="ad-date mt-4"><EventDate invitation={inv} url={url} /></div>
          {inv.eventDate && <DuskCountdown date={inv.eventDate} time={inv.startTime} />}
        </AdPanel>

        {/* ── The programme ── */}
        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && (
          <section id="ad-schedule" className="scroll-mt-6 pt-14">
            <AdSectionHead km="កម្មវិធី" en="Schedule" />
            <ol className="ad-timeline">
              {inv.schedule.map((ev, i) => (
                <li key={ev.id ?? i}>
                  <LampSetting />
                  <div className="min-w-0 wrap-anywhere">
                    <AdLamp><span lang="km">{formatTime(ev.time, "km")}</span><span lang="en" className="font-serif text-[22px]">{formatTime(ev.time, "en")}</span></AdLamp>
                    <span lang="km" className="block text-[16px] leading-[1.8]">{ev.titleKm}</span>
                    <span lang="en" className="block text-[16px] leading-relaxed">{ev.titleEn}</span>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* ── The Sunlit Passage ── */}
        <div data-preview-section="gallery" />
        {gallery.length > 0 && (
          <section id="ad-gallery" className="ad-gates" data-film={gallery.length > 1 ? "" : undefined} style={{ "--len": passage(gallery.length).screens.toFixed(3) } as CSSProperties}>
            <div className="ad-gates-pin">
              <span aria-hidden className="ad-passage"><i /></span>
              <div className="ad-gates-title"><AdSectionHead km="រូបភាពអនុស្សាវរីយ៍" en="Our moments" bloom={false} /></div>
              <Gateways photos={gallery} />
              <span aria-hidden className="ad-gates-foot"><i /></span>
            </div>
          </section>
        )}

        {/* ── The venue ── */}
        <div data-preview-section="venue" />
        <section id="ad-venue" className="scroll-mt-6 pt-14">
          <span aria-hidden className="ad-pin"><PinIcon size={44} /></span>
          <AdSectionHead km="ទីកន្លែង" en="Venue" bloom={false} />
          <AdPanel className="ad-venue-map wrap-anywhere"><VenueDetails invitation={inv} /></AdPanel>
          {inv.startTime && (
            <AdEmerge>
              <p lang="km" className="mt-6 text-[15px] leading-[1.8]" style={{ color: DUSK.goldLight }}>{formatKhmerDate(inv.eventDate)} · {formatTime(inv.startTime, "km")}</p>
              <p lang="en" className="mt-6 text-[15px]" style={{ color: DUSK.goldLight }}>{formatEnglishDate(inv.eventDate)} · {formatTime(inv.startTime, "en")}</p>
            </AdEmerge>
          )}
        </section>
      </div>

      {/* ── The First Star ── */}
      <section className="ad-close">
        <div className="ad-close-stage">
          <span aria-hidden className="ad-close-night" />
          <span aria-hidden className="ad-close-stars" />
          <span aria-hidden className="ad-first-star" />
          <DuskAir />
          <div className="ad-close-words">
            <p lang="km" className="font-moul text-[clamp(28px,7cqw,44px)] leading-[1.9]" style={{ color: DUSK.goldLight }}>សូមអរគុណ</p>
            <p lang="en" className="font-serif text-[clamp(26px,6.6cqw,44px)] leading-tight italic" style={{ color: DUSK.goldLight }}>Thank you for celebrating with us</p>
            <LotusRule />
            <p lang="km" className="mt-3 font-moul text-[clamp(17px,4.8cqw,26px)] leading-[1.9]">{inv.groomKm} &amp; {inv.brideKm}</p>
            <p lang="en" className="mt-3 font-serif text-[clamp(20px,5.4cqw,30px)]">{shortName(inv.groomEn)} &amp; {shortName(inv.brideEn)}</p>
          </div>
          <div aria-hidden className="ad-close-ponds"><Lily /><Lily /></div>
          <div className="ad-close-foot"><MadeWith tone="dark" /></div>
        </div>
      </section>
      </PhotoViewer>
      {/* Last, so that they fly over the evening too; still behind the words and the photographs. */}
      <div aria-hidden className="ad-air-hold"><span><DuskAir /></span></div>
    </div>
  );
}
