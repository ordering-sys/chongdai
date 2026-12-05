import { Balustrade, BlossomCanopy, MonogramCrest, PAVILION_PAGE, PAVILION_SKY, PavilionLineArt, Pillar } from "@/components/invitation/PavilionArt";
import type { Invitation } from "@/lib/mock-data";
import { formatEnglishDate, formatKhmerDate } from "@/lib/khmer";
import { GuestReveal, GuestStagger, GuestStaggerItem } from "../../reveal";
import { shortName } from "../../sections";
import { ClassicSections } from "../classic/ClassicSections";
import type { LayoutProps } from "../types";

/** Blush Pavilion layout: its own illustrated cover on a blush page, then the shared sections. */
export function PavilionLayout(props: LayoutProps) {
  return (
    <div className="pb-28" style={{ background: PAVILION_PAGE }}>
      <PavilionCover invitation={props.invitation} />
      <ClassicSections {...props} />
    </div>
  );
}

/**
 * Blush Pavilion cover: "save the date" under a blossom canopy, between ivory
 * pillars, with the couple's gold crest and a garden pavilion. Photos appear in
 * the gallery instead of behind the names.
 */
function PavilionCover({ invitation: inv }: { invitation: Invitation }) {
  const initial = (s: string) => (s.split(" ").at(-1) || s).charAt(0).toUpperCase();
  return (
    <section className="relative h-[800px] overflow-hidden" style={{ background: PAVILION_SKY }}>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span className="absolute top-[330px] -left-16 h-[90px] w-[260px] rounded-full bg-white/55 blur-[18px]" />
        <span className="absolute top-[390px] -right-12 h-[80px] w-[240px] rounded-full bg-white/50 blur-[16px]" />
        <span className="absolute top-[210px] left-1/4 h-[70px] w-[220px] rounded-full bg-[#FFF0E8]/60 blur-[20px]" />
      </div>
      <GuestReveal onMount variant="fadeUp" delay={0.6} className="absolute bottom-[30px] left-1/2 w-[300px] -translate-x-1/2">
        <PavilionLineArt className="w-full" />
      </GuestReveal>
      <Balustrade className="absolute inset-x-0 bottom-0 h-16" />
      <Pillar side="left" className="absolute top-[150px] bottom-0 left-0 w-[54px]" />
      <Pillar side="right" className="absolute top-[150px] right-0 bottom-0 w-[54px]" />
      <BlossomCanopy className="absolute inset-x-0 top-0 h-[180px] w-full" />

      <GuestStagger onMount delay={0.55} stagger={0.14} className="relative flex flex-col items-center px-16 pt-24 text-center">
        <h1 className="sr-only">
          <span lang="km">{inv.groomKm} &amp; {inv.brideKm}</span> · <span lang="en">{shortName(inv.groomEn)} &amp; {shortName(inv.brideEn)}</span>
        </h1>
        <GuestStaggerItem lang="km" className="font-moul text-2xl leading-[1.75] text-gold-deep">
          សូមរក្សាទុក<br />កាលបរិច្ឆេទ
        </GuestStaggerItem>
        <GuestStaggerItem lang="en" className="font-serif text-[15px] text-maroon italic">Save the Date</GuestStaggerItem>
        <GuestStaggerItem variant="popIn" className="mt-3.5">
          <MonogramCrest first={initial(inv.groomEn)} second={initial(inv.brideEn)} />
        </GuestStaggerItem>
        <GuestStaggerItem className="mt-3.5">
          <div lang="km" className="text-[19px] leading-[1.7] font-semibold text-maroon">{formatKhmerDate(inv.eventDate)}</div>
          <div lang="en" className="text-[13px] text-[#6B4A3E]">{formatEnglishDate(inv.eventDate)}</div>
        </GuestStaggerItem>
      </GuestStagger>
    </section>
  );
}
