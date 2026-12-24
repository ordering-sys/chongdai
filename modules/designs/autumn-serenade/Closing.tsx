import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { MadeWith } from "@/modules/guest/components/islands";
import { KmName } from "./art";
import { Dusk } from "./Dusk";
import { serif } from "./fonts";
import { BookIcon } from "./icons";
import { fitWords, type Names } from "./palette";

/** The thanks, in the music room at blue hour (./Dusk), and under it the way back to the photographs. */
export function Closing({ names, hasGallery }: { names: Names; hasGallery: boolean }) {
  return (
    <>
      <Dusk
        words={(
          <>
            <p lang="km" className="as-lift mx-auto mt-3 max-w-[340px] text-[17px] leading-[1.95] text-balance" style={{ "--i": 1 } as CSSProperties}>សូមអរគុណចំពោះវត្តមាន និងពរជ័យរបស់លោកអ្នក។</p>
            <p lang="en" className="as-lift mx-auto mt-3 max-w-[320px] text-[17px] leading-[1.6] text-balance" style={{ "--i": 1 } as CSSProperties}>For your company, and for every kind wish.</p>
            <p className="as-lift as-thanks-names" style={{ "--i": 2 } as CSSProperties}>
              <span lang="km" className="block font-moul text-[clamp(21px,6.8cqw,30px)] leading-[1.9] text-balance wrap-anywhere"><KmName className="font-moul">{names.groomKm}</KmName> <span className="inline-block font-moul"><span className={cn(serif.className, "italic opacity-75")}>&amp;</span> {names.brideKm}</span></span>
              <span lang="en" className={cn(serif.className, "block leading-[1.15] text-balance wrap-anywhere")} style={{ fontSize: fitWords("clamp(34px, 10.4cqw, 48px)", `${names.groomEn} ${names.brideEn}`, "100cqw - 64px", 24) }}>{names.groomEn} <span className="inline-block"><span className="italic opacity-75">&amp;</span> {names.brideEn}</span></span>
            </p>
          </>
        )}
      >
        <h2 className="as-lift">
          <span lang="km" className="block font-moul text-[clamp(26px,calc(var(--ph)*0.036),38px)] leading-[1.9]">សូមអរគុណ</span>
          <span lang="en" className={cn(serif.className, "block text-[clamp(46px,calc(var(--ph)*0.076),84px)] leading-[1.04]")}>Thank you</span>
        </h2>
      </Dusk>
      <div className="as-ground as-night-ground px-7 pt-8 pb-[calc(88px+env(safe-area-inset-bottom))] text-center">
        {hasGallery && (
          <a href="#as-gallery" className="as-btn as-btn-wood mx-auto w-fit">
            <BookIcon size={22} />
            <span lang="km" className="leading-[1.7]">មើលរូបភាពម្ដងទៀត</span>
            <span lang="en">See the photographs again</span>
          </a>
        )}
        <MadeWith tone="dark" />
      </div>
    </>
  );
}
