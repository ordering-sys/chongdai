/* eslint-disable @next/next/no-img-element -- host photos come signed from Supabase Storage; ornaments are small static files */
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { AdLotus, AngkorPhoto, DUSK, WaterLotus } from "./art";
import "./Moat.css";
import { PortraitPreview } from "./PortraitPreview";

/**
 * Angkor Dusk's scenes, and its own motion: night falling over Angkor Wat as
 * the guest scrolls. The cover holds Angkor Wat on the screen while the couple
 * rises out of its moat; the gallery holds still while the guest walks through
 * temple gateways, one photo after another; real stars come out over the page;
 * blocks rise out of the water; sunlight crosses a carved Apsara; each time in
 * the schedule lights up as it reaches the middle of the screen.
 *
 * All of it is plain CSS in app/globals.css (`.ad-*`), driven by the scroll
 * itself (`animation-timeline`), so it runs off the main thread and plays the
 * same in every preview's scroller. Without scroll-driven animations, or with
 * "reduce motion", everything rests in its finished state, the gallery a column.
 */

/** A block that rises out of the water as it scrolls in: uncovered from the bottom up (`.ad-emerge`). */
export function AdEmerge({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("ad-emerge", className)}>{children}</div>;
}

/** One flower per marker, so stopping halfway through a scroll never leaves two photos superimposed. */
export function AdBloom({ size, className }: { size: number; className?: string }) {
  return (
    <span aria-hidden className={cn("ad-blossom relative block", className)} style={{ width: size, height: size * .67 }}>
      <AdLotus className="absolute bottom-0 left-0 w-full origin-bottom drop-shadow-sm" />
    </span>
  );
}

export function LotusRule({ paper = false }: { paper?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 224 26" className={cn("mx-auto w-[70%] max-w-[224px]", paper ? "mt-5 text-[#976328]" : "mt-2 text-[#e7c17e]")} fill="currentColor">
      {[1,-1].map(side => (
        <g key={side} transform={`translate(112 13) scale(${side} 1)`}>
          <path d="M18 0Q40-1.5 110 0Q40 1.5 18 0M0 9Q3-3 14-5Q10 8 0 9M0 10Q11 9 18 3Q15 11 0 10" />
          <path d="M0-11Q7-3 0 6Z" />
          <path d="M21 0Q31-10 42-4C49 1 42 6 39 2" stroke="currentColor" strokeWidth=".85" fill="none"/>
          <path d="M53 0L56-2.5L59 0L56 2.5Z"/>
        </g>
      ))}
    </svg>
  );
}

/** A section head: the lotus opens, then the Khmer title and the English rise out of the water. */
export function AdSectionHead({ km, en }: { km: string; en: string }) {
  return (
    <div className="relative mt-16 flex flex-col items-center px-5">
      <AdBloom size={76} className="mb-2" />
      <AdEmerge className="mt-1">
        <h2 className="flex flex-col items-center">
          <span lang="km" className="font-moul text-[clamp(21px,6vw,26px)] leading-[1.9]" style={{ color: DUSK.goldLight }}>{km}</span>
          <span lang="en" className="font-serif text-[29px] leading-tight italic" style={{ color: DUSK.gold }}>{en}</span>
        </h2>
      </AdEmerge>
      <LotusRule />
    </div>
  );
}

/**
 * Night falling as the guest scrolls: a photograph of a real starry sky, and a
 * deepening dusk over it. One screen tall and sticky, so however long the page
 * it costs one layer; its opacity follows the page's scroll (`.ad-nightfall`),
 * and the stars breathe slowly while the page rests (`.ad-twinkle`).
 */
export function AdNightfall() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      <span className="ad-screen sticky top-0 block overflow-clip">
        <span className="ad-dusk absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(10,6,22,0.7), rgba(16,10,30,0.35) 55%, transparent)" }} />
        <span className="ad-nightfall absolute inset-0">
          <span className="ad-twinkle absolute inset-0 brightness-[.38]" style={{ backgroundImage: `url(${DUSK.art("stars")})`, backgroundSize: "560px auto", maskImage: "linear-gradient(#000 45%, transparent 85%)", WebkitMaskImage: "linear-gradient(#000 45%, transparent 85%)" }} />
        </span>
      </span>
    </span>
  );
}

/**
 * The two lotuses on the cover's moat, one each side of the couple. Each rises out of the water
 * and opens into the full flower at its own moment of the scroll,
 * like a time-lapse: `rise` and `bloom` are its stretches of the cover's hold
 * (`--ad-hero`), in percent. Fixed values, so server and browser agree.
 */
const HERO_LOTUSES = [
  { pos: "left-[3%] bottom-[max(13%,86px)] w-[min(19%,96px)]", rise: [6, 40], bloom: [10, 62], bob: "0s" },
  { pos: "right-[3%] bottom-[max(13%,86px)] w-[min(19%,96px)] -scale-x-100", rise: [14, 48], bloom: [19, 71], bob: "-2.5s" },
] as const;

const span = ([from, to]: readonly [number, number]) => `contain ${from}% contain ${to}%`;

/** One lotus on the cover: rises from the water, then opens (`.ad-hl`), and bobs while the page rests. */
function HeroLotus({ pos, rise, bloom, bob }: (typeof HERO_LOTUSES)[number]) {
  return (
    <span className={cn("ad-hl absolute block", pos)} style={{ "--ad-rise": span(rise), "--ad-bloom": span(bloom) } as CSSProperties}>
      <WaterLotus delay={bob} bloom />
    </span>
  );
}

/**
 * The cover: Angkor Wat at dusk filling the screen, held there while the guest
 * scrolls (`.ad-hero`, sticky), played like a film: the couple's photo rises
 * out of the moat below the temple (`.ad-hero-rise`), two lotuses come up from the
 * water beside them and open, the view draws closer to the temple, night
 * falls and the stars come out (`.ad-hero-night`). `words` go over the sky,
 * `couple` is the arched photo.
 */
export function AdHero({ words, couple }: { words: ReactNode; couple?: ReactNode }) {
  return (
    <div className="ad-hero relative">
      <div className="ad-hero-stage sticky top-0 flex flex-col items-center overflow-clip">
        <div aria-hidden className="ad-hero-photo pointer-events-none absolute inset-0">
          <AngkorPhoto priority className="absolute inset-0 size-full" />
          {/* Share the photo's crop and scroll zoom so only the reflected towers move. */}
          <span className="ad-moat absolute inset-0">
            <AngkorPhoto className="ad-current absolute inset-0 size-full" />
            <svg className="absolute inset-x-0 top-[67%] h-[21%] w-full" viewBox="0 0 400 120" preserveAspectRatio="none" fill="#ffdfa6">
              <path d="M14 31q14-1.6 26 0q-12 1-26 0M48 35h9l-5 1ZM68 62q10-2 23 0q-10 1-23 0M314 21q14-1 23 0q-10 1-23 0M322 25h9l-6 1ZM361 77q16-2 31 0q-17 1-31 0"/>
              <path d="M9 45q8-1 17 0q-9 1-17 0M56 72q20-2 35 0q-15 1-35 0M82 76h10l-5 1ZM289 50q12-1.5 26 0q-13 1-26 0M350 36q10-1 22 0q-10 1-22 0M340 40h12l-7 1Z"/>
            </svg>
          </span>
        </div>
        {/* Dark over the sky behind the words, and the foot of the screen melting into the page. */}
        <span aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(180deg, rgba(20,12,40,0.8) 0%, rgba(30,20,60,0.4) 26%, transparent 40%, transparent 84%, ${DUSK.night} 100%)` }} />
        <span aria-hidden className="ad-hero-night absolute inset-0">
          <span className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,5,20,0.75), rgba(10,6,24,0.45) 40%, rgba(10,6,24,0.2) 65%, transparent)" }} />
          <span className="ad-twinkle absolute inset-x-0 top-0 h-[45%] brightness-50" style={{ backgroundImage: `url(${DUSK.art("stars")})`, backgroundSize: "560px auto", maskImage: "linear-gradient(#000 60%, transparent)", WebkitMaskImage: "linear-gradient(#000 60%, transparent)" }} />
        </span>
        <div className="relative w-full">{words}</div>
        {/* The couple, sized by the screen's height so the temple always shows above them. */}
        {couple && <div className="ad-hero-couple ad-hero-rise relative mt-auto">{couple}</div>}
        <span aria-hidden className="pointer-events-none absolute inset-0">
          <span className="ad-firefly ad-bank-light left-[9%] top-[65%]" />
          <span className="ad-firefly ad-bank-light right-[17%] top-[70%]" />
          {HERO_LOTUSES.map((l, i) => <HeroLotus key={i} {...l} />)}
        </span>
        <p aria-hidden className="ad-hero-hint absolute inset-x-0 bottom-[max(13%,84px)] text-[12px]" style={{ color: DUSK.goldLight }}>
          <span lang="km" className="leading-[1.8]">អូសចុះ</span><span className="lang-sep"> · </span><span lang="en" className="font-serif italic">Scroll</span>
        </p>
      </div>
    </div>
  );
}

/**
 * The gallery as a walk through Angkor's gateways: the section holds still and,
 * as the guest scrolls, the photo in front comes towards them and passes
 * (`ad-photo-through`) while the next one behind steps forward (`ad-photo-arrive`).
 * A gold line along the foot shows how far they have walked. Without scroll-driven
 * animations, or with "reduce motion", the photos stand in a column.
 */
export function AdGateways({ photos }: { photos: { id: string; src: string; alt: string }[] }) {
  const n = photos.length;
  const seg = 100 / Math.max(1, n - 1);
  const range = (t: number) => `contain ${(t * seg + seg * 0.12).toFixed(2)}% contain ${(t * seg + seg * 0.88).toFixed(2)}%`;
  return (
    <div className={n > 1 ? "ad-gates" : "ad-single"} style={{ "--ad-n": n } as CSSProperties}>
      <div className={n > 1 ? "ad-gates-pin" : undefined}>
        <ul className={n > 1 ? "ad-gates-stack" : "mx-auto mt-6 w-[78%]"}>
          {photos.map((p, i) => {
            const names = [i > 0 && "ad-photo-arrive", i < n - 1 && "ad-photo-through"].filter(Boolean);
            const ranges = [i > 0 && range(i - 1), i < n - 1 && range(i)].filter(Boolean);
            return (
              <li
                key={p.id}
                className={n > 1 ? "ad-gate" : undefined}
                style={{ zIndex: n - i, "--ad-names": names.join(", ") || "none", "--ad-ranges": ranges.join(", ") || "normal" } as CSSProperties}
              >
                <figure className="ad-portrait relative mx-auto my-5 w-fit max-w-full p-2">
                  <PortraitPreview index={i} src={p.src} alt={p.alt} imageClass="ad-full-photo ring-[#e9c68d]/65" />
                  <span aria-hidden className="ad-portrait-lotus">
                    <svg viewBox="0 0 200 34" fill="none" stroke="currentColor">
                      {[-1, 1].map(side => (
                        <g key={side} transform={`translate(100 1) scale(${side} 1)`}>
                          <path d="M0 24C46 24 45 0 98 0M25 20Q49 20 64 10" />
                          <path d="M29 18Q42 6 53 8Q43 17 29 18M63 10l5-3 5 1-5 3Z" fill="currentColor" stroke="none" />
                        </g>
                      ))}
                    </svg>
                    <AdLotus className="absolute bottom-[23%] left-1/2 w-[22%] -translate-x-1/2" />
                  </span>
                </figure>
              </li>
            );
          })}
        </ul>
        {n > 1 && <span aria-hidden className="ad-gates-bar block h-px w-24 origin-left" style={{ background: DUSK.goldLight }} />}
      </div>
    </div>
  );
}

/** A photo in the temple-window arch, with a gold double edge. */
export function AdArch({ src, alt, className, priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={cn("ad-temple-frame", className)}>
      <svg aria-hidden viewBox="0 0 200 40" className="absolute bottom-full left-0 w-full overflow-visible">
        <path d="M0 40Q66 38 82 19L90 19L100 1L110 19L118 19Q134 38 200 40Z" fill="#301b36" stroke="#edca85"/>
        <path d="M27 40Q70 37 84 23H91L100 9L109 23H116Q130 37 173 40" fill="none" stroke="#b58753"/>
        <path d="M100 36Q90 27 100 17Q110 27 100 36M97 36Q87 35 84 27Q94 27 97 36M103 36Q113 35 116 27Q106 27 103 36" fill="#f4cf8c"/>
      </svg>
      <PortraitPreview src={src} alt={alt} priority={priority} />
    </div>
  );
}

/**
 * Two dancing Apsaras carved in sandstone (a real Khmer relief, ./README.md),
 * set into the top of the card like a temple lintel. As it scrolls in, the stone
 * comes out of shadow and a band of low sunlight crosses it (`.ad-rake`).
 */
export function AdApsaraLintel({ className }: { className?: string }) {
  const edge = "radial-gradient(120% 140% at 50% 30%, #000 55%, transparent 78%)";
  return (
    <div aria-hidden className={cn("ad-lintel relative overflow-hidden", className)} style={{ maskImage: edge, WebkitMaskImage: edge }}>
      <img
        src={DUSK.art("apsara-800")}
        srcSet={`${DUSK.art("apsara-800")} 800w, ${DUSK.art("apsara-1600")} 1600w`}
        sizes="(max-width: 640px) 90vw, 420px"
        alt=""
        loading="lazy"
        className="block aspect-[1600/439] w-full object-cover sepia-[0.25]"
      />
      <span className="ad-shade absolute inset-0 bg-[#1E1430]" />
      <span className="ad-rake absolute inset-y-0 left-0 w-1/2" style={{ background: "linear-gradient(100deg, transparent, rgba(255,214,150,0.55) 50%, transparent)" }} />
    </div>
  );
}

/**
 * A time in the schedule that lights up as it reaches the middle of the screen:
 * dim, with a glowing gold copy over it that fades in (`.ad-lamp`, opacity only).
 */
export function AdLamp({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("relative block", className)}>
      <span className="block" style={{ color: "#dfccd8" }}>{children}</span>
      <span aria-hidden className="ad-lamp absolute inset-0 block [text-shadow:0_1px_4px_rgba(30,10,30,0.45)]" style={{ color: DUSK.goldLight }}>{children}</span>
    </span>
  );
}

/** The ivory card: a gold double frame, the Apsara lintel on top, a lotus beneath the stone carving. */
export function AdCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative pt-5", className)}>
      <div className="relative rounded-[18px] p-[2px] shadow-[0_28px_60px_-22px_rgba(8,3,14,0.9)]" style={{ background: `linear-gradient(145deg, ${DUSK.goldLight}, ${DUSK.gold} 35%, #9A7A3A 60%, ${DUSK.goldLight})` }}>
        <div className="relative overflow-hidden rounded-[16px] text-center text-charcoal" style={{ background: "linear-gradient(180deg, #FBF5EA, #F3E8D4)" }}>
          <AdApsaraLintel />
          <div className="relative mx-auto -mt-6 w-fit rounded-full bg-[#fbf5ea] p-1 ring-1 ring-[#be9353]">
            <AdBloom size={44} />
          </div>
          <span aria-hidden className="pointer-events-none absolute inset-2 rounded-[12px] border" style={{ borderColor: `${DUSK.gold}88` }} />
          <div className="relative px-6 pt-3 pb-14 wrap-anywhere [--color-maroon:#55233f] [--color-ink-soft:#52404a] [--color-muted:#705747]">{children}</div>
          <LotusCorners />
        </div>
      </div>

    </div>
  );
}

/** Mirrored gold vines and blossoms, kept outside photos and controls. */
export function LotusCorners() {
  return ["left-1", "right-1 -scale-x-100"].map(side => (
    <span key={side} aria-hidden className={`pointer-events-none absolute bottom-1 w-[29%] max-w-24 ${side}`}>
      <svg viewBox="0 0 100 60" className="w-full fill-none stroke-[#a36a2b]">
        <path d="M5 0V36Q5 55 24 55H100M9 7C21 32 4 37 25 46C43 54 48 33 58 41C65 49 51 52 54 45"/>
        <path fill="#dab06a" strokeWidth=".65" d="M10 30Q10 16 25 12Q23 26 10 30M35 52Q56 48 73 35Q71 51 35 52M58 52Q72 44 89 48Q80 54 58 52"/>
      </svg>
      <span className="absolute bottom-0 left-0 -rotate-12">
        <AdBloom size={38} />
      </span>
    </span>
  ));
}
