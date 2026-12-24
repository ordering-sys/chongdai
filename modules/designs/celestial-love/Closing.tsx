/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { MadeWith } from "@/modules/guest/components/islands";
import { KmName, PairGlows, PairStar } from "./art";
import { serif } from "./fonts";
import { ChartIcon } from "./icons";
import { ART, fitWords, type Names } from "./palette";
import { StarReveal } from "./Reveal";

/**
 * "The Last Two Stars": the observatory's terrace before dawn. The two stars of the
 * opening rest under the thanks, above the couple's names, and the arc between them
 * comes down into a line. The words are there all along.
 */
export function Closing({ names, hasGallery }: { names: Names; hasGallery: boolean }) {
  return (
    <section aria-label="សូមអរគុណ · Thank you" className="cl-closing relative isolate flex min-h-[max(100cqh,760px)] flex-col overflow-hidden text-center">
      <span aria-hidden className="absolute inset-0 -z-1">
        <img src={ART.terrace.src} srcSet={ART.terrace.srcSet} sizes="(min-width: 480px) 540px, 116vw" alt="" loading="lazy" decoding="async" className="size-full object-cover object-bottom" />
        <span className="absolute inset-0 bg-[linear-gradient(#10152D,rgb(16_21_45/0%)_22%_76%,rgb(16_21_45/82%)_93%)]" />
      </span>

      <StarReveal className="px-7 pt-[clamp(76px,13cqh,120px)]">
        <h2 className="cl-lift">
          <span lang="km" className="block font-moul text-[27px] leading-[1.9]">សូមអរគុណ</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(44px,13cqw,56px)] leading-[1.1] font-light")}>Thank you</span>
        </h2>
        <svg aria-hidden viewBox="0 0 300 60" className="mx-auto mt-1 block w-[min(76%,300px)] overflow-visible">
          <PairGlows />
          <path d="M34 40Q150 -26 266 40" fill="none" stroke="#D6B77C" strokeWidth="1.3" vectorEffect="non-scaling-stroke" className="cl-settle [transform-box:fill-box]" />
          <g transform="translate(24 40)"><PairStar r={13} /></g>
          <g transform="translate(276 40)"><PairStar second r={12} /></g>
        </svg>
        <div className="cl-lift">
          <p className="mt-2">
            <span lang="km" className="block font-moul text-[clamp(21px,6.8cqw,28px)] leading-[1.9] text-balance wrap-anywhere"><KmName className="font-moul">{names.groomKm}</KmName> <span className="inline-block font-moul"><span className={cn(serif.className, "text-[#D6B77C] italic")}>&amp;</span> {names.brideKm}</span></span>
            <span lang="en" className={cn(serif.className, "block leading-[1.2] font-light text-balance wrap-anywhere")} style={{ fontSize: fitWords("clamp(31px, 9.4cqw, 41px)", `${names.groomEn} ${names.brideEn}`, "100cqw - 64px", 23) }}>{names.groomEn} <span className="inline-block"><span className="text-[#D6B77C] italic">&amp;</span> {names.brideEn}</span></span>
          </p>
          <p lang="km" className="mx-auto mt-4 max-w-[320px] text-[17px] leading-[1.95] text-balance">សូមអរគុណចំពោះវត្តមាន និងពរជ័យរបស់លោកអ្នក។</p>
          <p lang="en" className="mx-auto mt-4 max-w-[300px] text-[17px] leading-[1.6] text-balance">For your company, and for every kind wish.</p>
        </div>
        {hasGallery && (
          <a href="#cl-gallery" className="cl-btn cl-btn-night mx-auto mt-7 w-fit">
            <ChartIcon size={22} />
            <span lang="km" className="leading-[1.7]">មើលរូបភាពម្ដងទៀត</span>
            <span lang="en">See the photographs again</span>
          </a>
        )}
      </StarReveal>

      <div className="relative mt-auto px-7 pt-56 pb-[calc(84px+env(safe-area-inset-bottom))]">
        <StarReveal className="absolute right-[4%] bottom-[124px]">
          <img src={ART.cosmosStem} alt="" aria-hidden width={360} height={350} loading="lazy" decoding="async" className="cl-bloom w-[min(29cqw,132px)] rotate-[-8deg] brightness-[0.86] drop-shadow-[0_8px_10px_rgba(6,8,22,0.6)]" />
        </StarReveal>
        <MadeWith tone="dark" />
      </div>
    </section>
  );
}
