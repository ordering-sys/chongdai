import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Art, DUSK, Lily, Stone } from "./art";
import { Print } from "./PortraitPreview";

/** Words that come up out of the water as they scroll in, uncovered from the bottom up (`.ad-emerge`). */
export function AdEmerge({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("ad-emerge", className)}>{children}</div>;
}

/** A small lotus that opens as it scrolls in, and closes again on the way back. */
export function AdBloom({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("ad-bloom", className)}>
      <Art name="lotus-2-half" w={520} h={443} className="ad-bloom-half" />
      <Art name="lotus-3-full" w={640} h={475} className="ad-bloom-full" />
    </span>
  );
}

export function LotusRule() {
  return (
    <svg aria-hidden viewBox="0 0 224 14" className={"mx-auto mt-2 w-[70%] max-w-[224px] text-[#e7c17e]"} fill="currentColor">
      <path d="M0 7 100 6.300V7.700ZM224 7 124 6.300V7.700ZM112 2.500 116.500 7 112 11.500 107.500 7Z" />
    </svg>
  );
}

/** A section's title: a lotus opens over the Khmer and the English. */
export function AdSectionHead({ km, en, bloom = true }: { km: string; en: string; bloom?: boolean }) {
  return (
    <div className="relative flex flex-col items-center px-5">
      {bloom && <AdBloom className="mb-1 w-[84px]" />}
      <h2 className="flex flex-col items-center">
        <span lang="km" className="font-moul text-[clamp(21px,6cqw,30px)] leading-[1.9]" style={{ color: DUSK.goldLight }}>{km}</span>
        <span lang="en" className="font-serif text-[clamp(29px,4cqw,38px)] leading-tight italic" style={{ color: DUSK.goldLight }}>{en}</span>
      </h2>
      <LotusRule />
    </div>
  );
}

/**
 * The cover, held while the guest scrolls: the couple's window rises out of the moat below Angkor
 * Wat, one lotus near by and one further off come up and open at different moments, the last sun
 * goes along the window's stone, and it all stands there before the letter comes. The temple
 * itself lies behind the whole page (./Layout.tsx).
 */
export function AdHero({ words, photo, names }: { words: ReactNode; photo?: { src: string; alt: string }; names: ReactNode }) {
  const stone = <><Stone /><span aria-hidden className="ad-stone-light"><i className="ad-ray" /></span></>;
  return (
    <div className="ad-hero">
      <div className="ad-hero-stage">
        <div className="relative w-full">{words}</div>
        <div className="ad-hero-window">
          <div className="ad-hero-rise">
            {photo ? <Print src={photo.src} alt={photo.alt} priority>{stone}</Print> : <div className="ad-window"><span aria-hidden className="ad-recess" /><div className="ad-no-photo">{names}</div>{stone}</div>}
          </div>
        </div>
        <span aria-hidden className="ad-ripple" />
        <Lily className="ad-far" rise={[14, 50]} bloom={[42, 74]} />
        <Lily className="ad-near" rise={[4, 46]} bloom={[24, 60]} />
        <span aria-hidden className="ad-hero-cool" />
        <p aria-hidden className="ad-hero-hint"><span lang="km">អូសចុះ</span><span lang="en" className="font-serif italic">Scroll</span></p>
      </div>
    </div>
  );
}

/** A time of the day in a small bronze setting. The light rests on it while it is in the middle of the screen. */
export function AdLamp({ children }: { children: ReactNode }) {
  return <span className="ad-lamp text-[20px] leading-[1.7] font-semibold tabular-nums"><span>{children}</span><span aria-hidden>{children}</span></span>;
}
export function LampSetting() {
  return <span aria-hidden className="ad-setting"><Art name="clasp" w={420} h={420} /><i /></span>;
}

/**
 * A panel of evening in the same carved sandstone as the couple's window. `sunset`: the letter,
 * which opens on Angkor Wat's skyline, with the doors' bronze lotus on its lintel and two lotuses
 * that bloom on its sill.
 */
export function AdPanel({ sunset, className, children }: { sunset?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={cn("ad-panel", className)}>
      <div className="ad-panel-in">
        {sunset && <span aria-hidden className="ad-panel-sunset" />}
        {children}
        <span aria-hidden className="ad-shade" />
      </div>
      <Stone />
      {sunset && (
        <>
          <Art name="clasp" w={420} h={420} className="ad-panel-clasp" />
          <AdBloom className="ad-panel-bloom" />
          <AdBloom className="ad-panel-bloom" />
        </>
      )}
    </div>
  );
}
