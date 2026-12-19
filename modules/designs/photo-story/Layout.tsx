/* eslint-disable @next/next/no-img-element -- sample photos are SVGs; real ones come from Supabase Storage */
import { eventType } from "@/lib/event-types";
import { Lotus } from "@/components/invitation/Lotus";
import { formatEnglishDate, formatKhmerDate, toKhmerNumerals } from "@/lib/khmer";
import type { Photo } from "@/lib/mock-data";
import { MadeWith } from "@/modules/guest/components/islands";
import { GuestReveal, GuestStagger, GuestStaggerItem } from "@/modules/guest/components/reveal";
import { CoupleSides, EventDate, GuestGreeting, InviteText, PhotoGrid, ScheduleList, VenueDetails, galleryPhotos, photoAlt, shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";

/** Small chapter label: Khmer number, then the Khmer and English titles. */
function ChapterLabel({ n, km, en, color }: { n: number; km: string; en: string; color: string }) {
  return (
    <div className="flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase" style={{ color }}>
      <span lang="km" className="font-semibold">{toKhmerNumerals(String(n).padStart(2, "0"))}</span>
      <span lang="en" className="font-semibold">{String(n).padStart(2, "0")}</span>
      <span aria-hidden className="h-px w-6" style={{ background: color }} />
      <span lang="km" className="tracking-normal normal-case">{km}</span>
      <span lang="en">{en}</span>
    </div>
  );
}

/**
 * A full-width photo chapter with its caption laid over a dark fade. Without a
 * photo it becomes a colour chapter in the template colours, so the story still
 * reads with 0 photos.
 */
function PhotoChapter({ photo, alt, bg, fg, accent, tall, children }: {
  photo?: Photo; alt: string; bg: string; fg: string; accent: string; tall?: boolean; children: React.ReactNode;
}) {
  return (
    <section className={tall ? "relative flex min-h-[640px] items-end overflow-hidden" : "relative flex min-h-[420px] items-end overflow-hidden"} style={{ background: bg }}>
      {photo ? (
        <GuestReveal variant="zoomOut" className="absolute inset-0">
          <img src={photo.url} alt={alt} loading={tall ? undefined : "lazy"} className="size-full object-cover" />
        </GuestReveal>
      ) : (
        <span aria-hidden className="absolute top-14 left-1/2 -translate-x-1/2 opacity-40"><Lotus size={72} color={accent} strokeWidth={1} /></span>
      )}
      <div
        className="relative w-full px-6 pt-32 pb-10"
        style={photo ? { color: "var(--color-ivory)", background: "linear-gradient(to top, rgba(20,14,12,0.88) 15%, rgba(20,14,12,0.45) 60%, transparent)" } : { color: fg }}
      >
        {children}
      </div>
    </section>
  );
}

/**
 * Photo Story: the invitation told in chapters. Full-width photos carry the big
 * moments (the couple, the date, the venue), and the details sit between them
 * on plain white, so every fact stays easy to read.
 */
export function PhotoStoryLayout({ invitation: inv, photos, template, url, guest }: LayoutProps) {
  const { bg, fg, accent } = template.theme;
  const story = galleryPhotos(inv, photos);
  const [first, second, third] = story;
  const rest = story.slice(3);
  const alt = (p: Photo | undefined) => (p ? photoAlt(inv, story.indexOf(p), story.length) : "");
  const names = `${shortName(inv.groomEn)} & ${shortName(inv.brideEn)}`;

  return (
    <div className="bg-white pb-28">
      {/* 01 · The couple */}
      <PhotoChapter photo={first} alt={alt(first)} bg={bg} fg={fg} accent={accent} tall>
        <GuestStagger onMount delay={0.55} stagger={0.14}>
          <GuestStaggerItem><ChapterLabel n={1} km="គូស្វាមីភរិយា" en="The couple" color="var(--color-gold-light)" /></GuestStaggerItem>
          <GuestStaggerItem lang="km" className="mt-4 font-moul text-[15px] leading-[1.9] text-gold-light">{eventType(template.eventType).headingKm}</GuestStaggerItem>
          <GuestStaggerItem lang="en" className="mt-4 font-serif text-[17px] text-gold-light italic">{eventType(template.eventType).headingEn}</GuestStaggerItem>
          <GuestStaggerItem lang="km" className="mt-1 text-lg leading-[1.8] font-semibold">{inv.groomKm} &amp; {inv.brideKm}</GuestStaggerItem>
          <GuestStaggerItem as="h1" lang="en" className="font-serif text-[44px] leading-[1.05] italic">{names}</GuestStaggerItem>
        </GuestStagger>
      </PhotoChapter>

      {/* The invitation itself, on white. */}
      <GuestReveal as="section" className="px-6 py-12 text-center">
        <div data-preview-section="card" />
        {guest && <GuestGreeting guest={guest} accent={accent} />}
        <InviteText eventType={template.eventType} />
        <CoupleSides invitation={inv} accent={accent} />
      </GuestReveal>

      {/* 02 · The day */}
      <PhotoChapter photo={second} alt={alt(second)} bg={bg} fg={fg} accent={accent}>
        <ChapterLabel n={2} km="ថ្ងៃមង្គល" en="The day" color="var(--color-gold-light)" />
        <div lang="km" className="mt-3 text-[22px] leading-[1.7] font-semibold">{formatKhmerDate(inv.eventDate)}</div>
        <div lang="en" className="text-sm opacity-85">{formatEnglishDate(inv.eventDate)}</div>
      </PhotoChapter>

      <GuestReveal as="section" className="px-6 pt-10 text-center">
        <EventDate invitation={inv} url={url} />
      </GuestReveal>
      <div data-preview-section="schedule" />
      {inv.schedule.length > 0 && (
        <GuestReveal as="section" className="px-6 pt-10 pb-4">
          <ScheduleList schedule={inv.schedule} />
        </GuestReveal>
      )}

      {/* 03 · The place */}
      <div data-preview-section="venue" />
      <PhotoChapter photo={third} alt={alt(third)} bg={bg} fg={fg} accent={accent}>
        <ChapterLabel n={3} km="ទីកន្លែង" en="The place" color="var(--color-gold-light)" />
        <div lang="km" className="mt-3 text-[22px] leading-[1.7] font-semibold">{inv.venueNameKm}</div>
        <div lang="en" className="text-sm opacity-85">{inv.venueNameEn}</div>
      </PhotoChapter>
      <GuestReveal className="mx-4 -mt-6 overflow-hidden rounded-[18px] bg-white shadow-lift">
        <VenueDetails invitation={inv} />
      </GuestReveal>

      {/* 04 · More moments: photos the chapters didn't use. */}
      <div data-preview-section="gallery" />
      {rest.length > 0 && (
        <section className="mt-12">
          <div className="mb-4 px-6"><ChapterLabel n={4} km="អនុស្សាវរីយ៍" en="Moments" color={accent} /></div>
          <PhotoGrid invitation={inv} photos={rest} />
        </section>
      )}

      <MadeWith />
    </div>
  );
}
