/* eslint-disable @next/next/no-img-element -- static design art */
import { GuestReveal } from "@/modules/guest/components/reveal";
import { MadeWith } from "@/modules/guest/components/islands";
import { PearlStrand } from "./art";
import { OceanScene } from "./Ocean";
import { OvPetals } from "./Petals";
import { ART, OV } from "./palette";
import { ShellMonogram } from "./sections";

/**
 * Chapter 12, Forever Begins: the same shore at sunset. The page has warmed
 * toward peach on the way down; here the sun sits on the horizon, petals drift
 * past, and the couple's shell monogram hangs under a strand of pearls with
 * their thank-you. Silk and a hibiscus frame the foot of the scene.
 */
export function OvClosing({ groomEn, brideEn, groomKm, brideKm }: { groomEn: string; brideEn: string; groomKm: string; brideKm: string }) {
  const last = (s: string) => s.split(" ").at(-1) || s;
  return (
    <section aria-label="សូមអរគុណ · Thank you" className="relative min-h-[min(100dvh,880px)] overflow-hidden">
      <OceanScene scene="sunset" />
      {/* The page's warm paper dissolving into the evening sky, and the sand darkening at the foot. */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-[#F6E6DA] to-transparent" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[38%] bg-linear-to-t from-[#102F3C]/55 to-transparent" />
      <OvPetals />
      <img src={ART.silk} alt="" aria-hidden className="ov-silk pointer-events-none absolute -bottom-[6%] -left-[18%] h-[62%] w-auto max-w-none opacity-70" />
      <img src={ART.hibiscusSmall} alt="" aria-hidden className="pointer-events-none absolute -right-[10%] -bottom-[4%] w-[46%] max-w-[220px] rotate-[200deg] drop-shadow-[0_14px_18px_rgba(16,47,60,0.35)]" />

      <div className="relative flex flex-col items-center px-8 pt-[16vh] text-center" style={{ color: OV.deep }}>
        <GuestReveal variant="blurUp" className="flex w-full flex-col items-center">
          <PearlStrand id="ov-closing-strand" sag={12} className="w-[62%]" />
          <ShellMonogram groomEn={groomEn} brideEn={brideEn} className="-mt-1 w-20 text-[24px]" />
        </GuestReveal>
        <GuestReveal delay={0.25} className="mt-6 flex flex-col items-center">
          <p lang="km" className="font-moul text-[22px] leading-[1.9]">សូមអរគុណ</p>
          <p lang="en" className="font-serif text-[34px] leading-tight italic">Thank you</p>
          <p lang="km" className="mt-3 max-w-[300px] text-[14.5px] leading-[1.9]">ការចូលរួម និងពរជ័យរបស់លោកអ្នក គឺជាកិត្តិយសដ៏ធំធេងសម្រាប់ពួកយើង។</p>
          <p lang="en" className="mt-3 max-w-[300px] font-serif text-[17px] leading-relaxed italic">Your presence and blessings are the most beautiful gift to us.</p>
        </GuestReveal>
        <GuestReveal delay={0.45} className="mt-7 flex flex-col items-center">
          <p lang="km" className="font-moul text-[17px] leading-[1.9]">{last(groomKm)} &amp; {last(brideKm)}</p>
          <p lang="en" className="font-serif text-[24px] italic">{last(groomEn)} &amp; {last(brideEn)}</p>
        </GuestReveal>
      </div>
      <div className="relative mt-[min(26vh,220px)] pb-[calc(84px+env(safe-area-inset-bottom))]">
        <MadeWith tone="dark" />
      </div>
    </section>
  );
}
