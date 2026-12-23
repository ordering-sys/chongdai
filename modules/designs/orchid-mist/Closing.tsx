/* eslint-disable @next/next/no-img-element -- static design art with its own srcset */
import { GuestReveal } from "@/modules/guest/components/reveal";
import { MadeWith } from "@/modules/guest/components/islands";
import { OmPetals } from "./Petals";
import { ART, OM, eveningSrcSet, fitWords, lastName } from "./palette";

/**
 * Chapter 12, Everlasting Bloom: the guest is back where they first stood, at
 * the same spot in the conservatory, but the day has gone round to golden hour
 * and the lights are on. The couple's thanks lie on the shaded floor of the walk.
 */
export function OmClosing({ groomEn, brideEn, groomKm, brideKm }: { groomEn: string; brideEn: string; groomKm: string; brideKm: string }) {
  const names = `${lastName(groomEn)} ${lastName(brideEn)}`;
  return (
    <section aria-label="សូមអរគុណ · Thank you" className="relative flex min-h-[max(100dvh,640px)] flex-col justify-end overflow-hidden" style={{ background: "#4A4A33" }}>
      <img
        src={ART.evening[1080]}
        srcSet={eveningSrcSet}
        sizes="(min-width: 480px) 480px, 100vw"
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover object-[50%_40%]"
      />
      {/* The page above dissolving into the evening air; the floor deepening to evergreen for the words. */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-[#F8F7F2] to-transparent" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[66%] bg-[linear-gradient(0deg,rgba(20,36,28,0.94)_12%,rgba(20,36,28,0.8)_55%,transparent)]" />
      <OmPetals count={3} />
      <img src={ART.cascadeMid} alt="" aria-hidden loading="lazy" className="om-nod pointer-events-none absolute top-[14%] left-[-24%] w-[62%] max-w-72 brightness-[0.92] sepia-[0.22] drop-shadow-[0_12px_16px_rgba(20,30,16,0.45)]" style={{ "--at": "10% 14%" } as React.CSSProperties} />

      <div className="relative px-8 pt-[46dvh] text-center" style={{ color: OM.orchid }}>
        <GuestReveal>
          <h2>
            <span lang="km" className="block font-moul text-[23px] leading-[1.9]">ស្នេហារីកស្រស់ជានិច្ច</span>
            <span lang="en" className="block font-serif text-[40px] leading-tight italic">Everlasting Bloom</span>
          </h2>
          <p lang="km" className="mx-auto mt-3 max-w-[310px] text-[15.5px] leading-[2]">សូមអរគុណយ៉ាងជ្រាលជ្រៅ ចំពោះវត្តមាន និងពរជ័យរបស់លោកអ្នក។</p>
          <p lang="en" className="mx-auto mt-3 max-w-[310px] text-[16px] leading-relaxed text-balance">Thank you, with all our hearts, for your presence and your blessings.</p>
        </GuestReveal>
        <GuestReveal delay={0.15} className="mt-6" >
          <p lang="km" className="font-moul text-[19px] leading-[1.9] wrap-anywhere" style={{ color: OM.pearl }}>{lastName(groomKm)} &amp; {lastName(brideKm)}</p>
          <p lang="en" className="font-serif wrap-anywhere" style={{ color: OM.pearl, fontSize: fitWords("28px", names) }}>{lastName(groomEn)} <span className="italic">&amp;</span> {lastName(brideEn)}</p>
        </GuestReveal>
        <div className="mt-8 pb-[calc(88px+env(safe-area-inset-bottom))]">
          <MadeWith tone="dark" />
        </div>
      </div>
    </section>
  );
}
