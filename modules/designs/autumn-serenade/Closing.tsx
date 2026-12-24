/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { cn } from "@/lib/cn";
import { MadeWith } from "@/modules/guest/components/islands";
import { KmName, Leaf, Staff } from "./art";
import { serif } from "./fonts";
import { BookIcon } from "./icons";
import { ART, fitWords, type Names } from "./palette";
import { AutumnReveal } from "./Reveal";

/**
 * "The Last Leaf": the same room once the music has ended, at blue hour with one lamp
 * on. The staff's five lines draw together into one under the thanks, and the last
 * leaf comes down on the last page. The thanks are there all along.
 */
export function Closing({ names, hasGallery }: { names: Names; hasGallery: boolean }) {
  return (
    <section aria-label="សូមអរគុណ · Thank you" className="as-closing relative isolate flex min-h-[max(100cqh,740px)] flex-col overflow-hidden text-center">
      <span aria-hidden className="absolute inset-x-0 top-0 -z-1 h-[calc(100%-90px)]">
        <img src={ART.evening.src} srcSet={ART.evening.srcSet} sizes="(min-width: 480px) 560px, 126vw" alt="" loading="lazy" decoding="async" className="size-full object-cover object-bottom" />
        <span className="absolute inset-0 bg-[linear-gradient(rgb(19_27_40/78%),rgb(19_27_40/52%)_46%,rgb(19_27_40/0%)_66%,rgb(12_15_22/20%)_84%,#0c0f16)]" />
      </span>

      <AutumnReveal className="px-7 pt-[clamp(72px,12cqh,120px)]">
        <h2 className="as-lift">
          <span lang="km" className="block font-moul text-[27px] leading-[1.9]">សូមអរគុណ</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(50px,15cqw,66px)] leading-[1.04]")}>Thank you</span>
        </h2>
        <span className="as-bloom mx-auto mt-3 block w-[68%] text-[#DCBB7D]"><Staff taper className="h-[22px] w-full" /></span>
        <div className="as-lift">
          <p lang="km" className="mx-auto mt-4 max-w-[320px] text-[17px] leading-[1.95] text-balance">សូមអរគុណចំពោះវត្តមាន និងពរជ័យរបស់លោកអ្នក។</p>
          <p lang="en" className="mx-auto mt-4 max-w-[300px] text-[17px] leading-[1.6] text-balance">For your company, and for every kind wish.</p>
          <p className="mt-6">
            <span lang="km" className="block font-moul text-[clamp(21px,6.8cqw,28px)] leading-[1.9] text-balance wrap-anywhere"><KmName className="font-moul">{names.groomKm}</KmName> <span className="inline-block font-moul"><span className={cn(serif.className, "italic opacity-75")}>&amp;</span> {names.brideKm}</span></span>
            <span lang="en" className={cn(serif.className, "block leading-[1.15] text-balance wrap-anywhere")} style={{ fontSize: fitWords("clamp(34px, 10.4cqw, 46px)", `${names.groomEn} ${names.brideEn}`, "100cqw - 64px", 24) }}>{names.groomEn} <span className="inline-block"><span className="italic opacity-75">&amp;</span> {names.brideEn}</span></span>
          </p>
        </div>
      </AutumnReveal>

      <AutumnReveal className="mt-auto pt-14">
        <div aria-hidden className="as-last-page as-paper">
          <span className="absolute inset-x-[8%] top-[13%] block space-y-[9%]">{[0, 1, 2].map((i) => <Staff key={i} gap={5} className="opacity-55" />)}</span>
          <span className="as-fall absolute right-[6%] bottom-[-14%] z-1 block"><Leaf kind="copper" large className="rotate-[24deg] [--w:92px]" /></span>
        </div>
      </AutumnReveal>
      <div className="px-7 pt-12 pb-[calc(88px+env(safe-area-inset-bottom))]">
        {hasGallery && (
          <a href="#as-gallery" className="as-btn as-btn-wood mx-auto w-fit">
            <BookIcon size={22} />
            <span lang="km" className="leading-[1.7]">មើលរូបភាពម្ដងទៀត</span>
            <span lang="en">See the photographs again</span>
          </a>
        )}
        <MadeWith tone="dark" />
      </div>
    </section>
  );
}
