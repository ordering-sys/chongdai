/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { MadeWith } from "@/modules/guest/components/islands";
import { serif } from "./fonts";
import { ART, fitWord, type Names } from "./palette";
import { BackToPhotograph } from "./Photographs";
import { Lit } from "./Reveal";
import { Both, KmWords, Seam } from "./text";

/**
 * "The Empty Courtyard": the first screen again at dusk, the walls still open and the
 * view through the arch where the portrait was. The seam ends here, as a fine line
 * between the two names. Nothing closes, and nothing on the page is out of reach.
 */
export function Closing({ names }: { names: Names }) {
  const long = Math.max(names.groomKm.length, names.brideKm.length) > 13 || Math.max(names.groomEn.length, names.brideEn.length) > 11;
  const name = (km: string, en: string) => (
    <span className="block min-w-0 wrap-anywhere">
      <span lang="km" className="block font-moul leading-[1.9]" style={{ fontSize: fitWord("clamp(20px, 6.4cqw, 27px)", km, long ? "100cqw - 64px" : "50cqw - 48px", 16, 0.55) }}><KmWords className="font-moul">{km}</KmWords></span>
      <span lang="en" className={cn(serif.className, "block leading-[1.35]")} style={{ fontSize: fitWord("clamp(25px, 8cqw, 34px)", en, long ? "100cqw - 64px" : "50cqw - 48px", 19, 0.58) }}>{en}</span>
    </span>
  );
  return (
    <section aria-label="សូមអរគុណ · Thank you" className="ss-geo ss-dusk relative isolate overflow-hidden">
      <img src={ART.dusk.src} srcSet={ART.dusk.srcSet} sizes="(min-width: 480px) 520px, 110vw" width={1080} height={1920} alt="" aria-hidden loading="lazy" decoding="async" className="absolute top-0 left-1/2 -z-1 h-auto w-[var(--sw)] max-w-none -translate-x-1/2 [mask-image:linear-gradient(#000_80%,transparent)]" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 -z-1 h-[58%] bg-linear-to-b from-transparent to-[rgb(38_34_36/52%)]" />

      <div className="px-7 pt-[calc(var(--u)*1300)] pb-[calc(var(--step)+34px)] text-center">
        <Lit>
          <h2 className="ss-settle">
            <span lang="km" className="block font-moul text-[24px] leading-[1.95]">សូមអរគុណ</span>
            <span lang="en" className={cn(serif.className, "block text-[clamp(36px,10.6cqw,46px)] leading-[1.2]")}>Thank you</span>
          </h2>
          <p className="ss-settle mx-auto mt-2 max-w-[320px] text-[16.5px] text-balance"><Both km="សម្រាប់វត្តមាន និងពរជ័យរបស់លោកអ្នក។" en="For your company, and for every kind wish." /></p>

          {/* The seam between the two names; under each other, long names are divided by a level line. */}
          <div className={cn("relative mt-9 grid items-center", long ? "gap-y-3" : "grid-cols-2 gap-x-10")}>
            <p className={cn("ss-settle", !long && "text-right")}>{name(names.groomKm, names.groomEn)}</p>
            {long ? <span aria-hidden className="mx-auto h-px w-28 bg-[#D8B08A]/80" /> : <Seam dark className="inset-y-0 left-1/2 -translate-x-1/2" />}
            <p className={cn("ss-settle", !long && "text-left")}>{name(names.brideKm, names.brideEn)}</p>
          </div>
        </Lit>
        <BackToPhotograph className="ss-btn ss-btn-dusk mx-auto mt-10 w-fit" />
        <div className="mt-6"><MadeWith tone="dark" /></div>
      </div>
      <span aria-hidden className="ss-step brightness-[0.52]" />
      <span aria-hidden className="ss-track brightness-[0.72]" />
    </section>
  );
}
