/* eslint-disable @next/next/no-img-element -- static design art with its own srcset */
import { GuestReveal } from "@/modules/guest/components/reveal";
import { MadeWith } from "@/modules/guest/components/islands";
import { GoldRule, Medallion } from "./art";
import { KhPetals } from "./Petals";
import { ART, KH, initials, lastName, sunsetSrcSet } from "./palette";

/**
 * Chapter 12, Golden Blessings: the day ends over the rice fields. A lone sugar
 * palm stands in the last light, golden shower hangs at the edge of the frame,
 * and the couple's seal rises above the palm like the evening sun. Their
 * thank-you sits on the still water below, where the palm's reflection lies.
 */
export function KhClosing({ groomEn, brideEn, groomKm, brideKm }: { groomEn: string; brideEn: string; groomKm: string; brideKm: string }) {
  return (
    <section aria-label="សូមអរគុណ · Thank you" className="relative flex min-h-[min(100dvh,900px)] flex-col overflow-hidden" style={{ background: "#6F5A3E" }}>
      <img
        src={ART.sunset[1080]}
        srcSet={sunsetSrcSet}
        sizes="(min-width: 480px) 480px, 100vw"
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover object-[48%_50%]"
      />
      <img src={ART.spraySmall} alt="" aria-hidden className="kh-sway pointer-events-none absolute -top-2 right-[-16%] w-[50%] max-w-60 drop-shadow-[0_12px_16px_rgba(40,20,6,0.35)]" />
      {/* The parchment page above dissolving into the evening sky; the water deepening to forest green at the foot. */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-[#F7EEDB] to-transparent" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[52%] bg-linear-to-t from-[#102E27]/85 via-[#102E27]/45 to-transparent" />
      <KhPetals count={4} />

      <GuestReveal variant="blurUp" className="relative flex justify-center pt-[9vh]">
        <Medallion size={84} monogram={initials(groomEn, brideEn)} />
      </GuestReveal>

      <div className="relative mt-auto flex flex-col items-center px-8 pt-[38vh] text-center" style={{ color: KH.parchment }}>
        <GuestReveal className="flex flex-col items-center [text-shadow:0_2px_10px_rgba(6,20,16,0.6)]">
          <p lang="km" className="font-moul text-[22px] leading-[1.9]" style={{ color: KH.softGold }}>សូមអរគុណ</p>
          <p lang="en" className="font-serif text-[34px] leading-tight italic" style={{ color: KH.softGold }}>Thank you</p>
          <GoldRule className="mt-3 w-28" color={KH.champagne} />
          <p lang="km" className="mt-3 max-w-[300px] text-[14.5px] leading-[1.9]">សូមអរគុណយ៉ាងជ្រាលជ្រៅ ចំពោះវត្តមាន និងពរជ័យរបស់លោកអ្នក។</p>
          <p lang="en" className="mt-3 max-w-[300px] font-serif text-[17px] leading-relaxed italic">With heartfelt thanks for your presence and your blessings.</p>
        </GuestReveal>
        <GuestReveal delay={0.25} className="mt-6 flex flex-col items-center [text-shadow:0_2px_10px_rgba(6,20,16,0.6)]">
          <p lang="km" className="font-moul text-[17px] leading-[1.9]">{lastName(groomKm)} &amp; {lastName(brideKm)}</p>
          <p lang="en" className="font-serif text-[24px] italic">{lastName(groomEn)} &amp; {lastName(brideEn)}</p>
        </GuestReveal>
        <div className="mt-10 w-full pb-[calc(84px+env(safe-area-inset-bottom))]">
          <MadeWith tone="dark" />
        </div>
      </div>
    </section>
  );
}
