/* eslint-disable @next/next/no-img-element -- sample photos are SVGs; real ones come from Supabase Storage */
import { eventType } from "@/lib/event-types";
import { Lotus } from "@/components/invitation/Lotus";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { GuestReveal, GuestStagger, GuestStaggerItem } from "@/modules/guest/components/reveal";
import { coverPhoto, shortName } from "@/modules/guest/components/sections";
import { ClassicSections } from "./Sections";
import type { LayoutProps } from "../types";

/** Classic layout: a full-height cover (photo or template colour) with the names, then the shared sections. */
export function ClassicLayout(props: LayoutProps) {
  return (
    <div className="pb-28">
      <ClassicCover {...props} />
      <ClassicSections {...props} />
    </div>
  );
}

function ClassicCover({ invitation: inv, photos, template }: LayoutProps) {
  const { bg, fg, accent } = template.theme;
  const cover = coverPhoto(inv, photos);
  return (
    <section className="relative flex min-h-[580px] items-end overflow-hidden" style={{ background: bg }}>
      {/* min-h, not h: at large text sizes the names grow the cover instead of being clipped. */}
      {cover && (
        <GuestReveal onMount variant="zoomOut" className="absolute inset-0">
          <img src={cover.url} alt="" className="size-full object-cover" />
        </GuestReveal>
      )}
      {/* Thin frame in the template accent, inset from the edges. */}
      <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[18px] border opacity-70" style={{ borderColor: cover ? "var(--color-gold-light)" : accent }} />

      {/* Names rise in as the doors finish opening. */}
      <GuestStagger
        onMount
        delay={0.55}
        stagger={0.14}
        className="relative w-full px-6 pt-28 pb-12 text-center"
        style={{
          color: cover ? "var(--color-ivory)" : fg,
          background: cover ? "linear-gradient(to top, rgba(40,10,14,0.9) 10%, rgba(40,10,14,0.55) 60%, rgba(40,10,14,0))" : undefined,
        }}
      >
        <GuestStaggerItem className="flex justify-center">
          <Lotus size={30} color={cover ? "var(--color-gold-light)" : accent} strokeWidth={1.3} />
        </GuestStaggerItem>
        <GuestStaggerItem lang="km" className="mt-1 font-moul text-[15px] leading-[1.9]" style={{ color: cover ? "var(--color-gold-light)" : accent }}>
          {eventType(template.eventType).headingKm}
        </GuestStaggerItem>
        <GuestStaggerItem lang="en" className="mt-1 font-serif text-[17px] italic" style={{ color: cover ? "var(--color-gold-light)" : accent }}>
          {eventType(template.eventType).headingEn}
        </GuestStaggerItem>
        <GuestStaggerItem lang="km" className="mt-2 text-lg leading-[1.8] font-semibold">
          {inv.groomKm} &amp; {inv.brideKm}
        </GuestStaggerItem>
        <GuestStaggerItem as="h1" lang="en" className="font-serif text-[38px] leading-[1.15] italic">
          {shortName(inv.groomEn)} &amp; {shortName(inv.brideEn)}
        </GuestStaggerItem>
        <GuestStaggerItem>
          <div aria-hidden className="mx-auto my-3.5 h-px w-16" style={{ background: cover ? "var(--color-gold-light)" : accent }} />
          <div lang="km" className="text-sm leading-[1.8]">{formatKhmerDate(inv.eventDate)}</div>
          <div lang="en" className="text-xs opacity-80">{formatEnglishDate(inv.eventDate)}</div>
        </GuestStaggerItem>
      </GuestStagger>

      {/* Scroll cue */}
      <span aria-hidden className="absolute bottom-9 left-1/2 flex -translate-x-1/2" style={{ color: cover ? "var(--color-gold-light)" : accent }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
    </section>
  );
}
