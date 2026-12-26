import { cn } from "@/lib/cn";
import { coverPhoto, galleryPhotos, hasMapPin, photoAlt } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { Closing } from "./Closing";
import { Countdown } from "./Countdown";
import { DateSeal } from "./DateSeal";
import { Handscroll } from "./Handscroll";
import { Hero } from "./Hero";
import { Letter } from "./Letter";
import { coupleNames } from "./palette";
import { PhotographsProvider } from "./Photographs";
import { Programme } from "./Programme";
import { Gift, Reply } from "./Reply";
import { Section } from "./text";
import { Thread, ThreadPaint } from "./Thread";
import { Venue } from "./Venue";
import "./theme.css";

/**
 * Scarlet Promise (Premium): a red silk scroll on a pale garden wall, for a wedding or an
 * engagement. A tied cord lets go, the scroll comes down over a round gate, and the couple are
 * in it (./Hero). One red thread then runs through everything: from the clasp to the letter,
 * down its margin, once round the day, through the programme's markers, along the river of the
 * painted handscroll where the photographs are mounted (./Handscroll), past the venue and
 * behind the reply, and it ends in a knot beneath the lantern at dusk (./Closing). All of it
 * is played by the guest's own scroll, down and back up.
 */
export function ScarletPromiseLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const type = template.eventType;
  const gallery = galleryPhotos(inv, photos);
  const shots = gallery.map((p, i) => ({ id: p.id, src: p.url, alt: photoAlt(inv, i, gallery.length) }));
  const names = coupleNames(inv), pin = hasMapPin(inv);
  const hasVenue = !!(inv.venueNameKm || inv.venueNameEn || inv.venueAddressKm || inv.venueAddressEn) || pin;

  return (
    <PhotographsProvider shots={shots}>
      {/* A size container: sections measure this column (cqw), not the window, so they also fit the narrower previews. The scenes may be wider than it (scene.css). */}
      <div className="sp-page relative bg-[#fbf4e6] [container-type:inline-size]">
        <ThreadPaint />
        <Hero names={names} date={inv.eventDate} type={type} photo={coverPhoto(inv, photos)?.url} alt={shots[0]?.alt ?? ""}>
          <div data-preview-section="card" />
          <Letter invitation={inv} type={type} guest={guest} />
        </Hero>

        {inv.eventDate && (
          <Section labelledBy="sp-date-title" ground="sp-paper" className="pt-16 pb-20">
            <Thread route="date" />
            <h2 id="sp-date-title" className="sr-only"><span lang="km">កាលបរិច្ឆេទ</span><span lang="en">The date</span></h2>
            <DateSeal invitation={inv} url={url} />
            <div className="mt-14"><Countdown date={inv.eventDate} time={inv.startTime} /></div>
          </Section>
        )}

        <div data-preview-section="schedule" />
        {inv.schedule.length > 0 && <Programme schedule={inv.schedule} />}

        <Handscroll />

        <div data-preview-section="venue" />
        {hasVenue && (
          <Section id="sp-venue" labelledBy="sp-venue-title" ground="sp-paper" className="pt-28 pb-24">
            <Thread route="venue" />
            <Venue invitation={inv} pin={pin} />
          </Section>
        )}

        <Section id="sp-reply" labelledBy="sp-reply-title" ground="sp-scarlet" className="pt-24 pb-28">
          <Thread route="reply" />
          <div className={cn("grid gap-y-14", inv.giftQrUrl && "sp-pair")}>
            <Reply />
            {inv.giftQrUrl && <Gift />}
          </div>
        </Section>

        <Closing names={names} />
      </div>
    </PhotographsProvider>
  );
}
