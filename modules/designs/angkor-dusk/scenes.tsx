/* eslint-disable @next/next/no-img-element -- host photos come signed from Supabase Storage; ornaments are small static files */
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ARCH_PATH, AdLotus, AngkorPhoto, DUSK } from "./art";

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

/** A lotus bud that opens into the full flower as it scrolls into view. */
export function AdBloom({ size, className }: { size: number; className?: string }) {
  return (
    <span aria-hidden className={cn("ad-bloom relative block", className)} style={{ width: size, height: size * 0.82 }}>
      <AdLotus bud className="ad-bloom-bud absolute bottom-0 left-1/2 w-[46%] -translate-x-1/2" />
      <AdLotus className="ad-bloom-open absolute bottom-0 left-0 w-full" />
    </span>
  );
}

/** A section head: the lotus opens, then the Khmer title and the English rise out of the water. */
export function AdSectionHead({ km, en }: { km: string; en: string }) {
  return (
    <div className="relative mt-24 flex flex-col items-center px-8">
      <AdBloom size={92} />
      <AdEmerge className="mt-1">
        <h2 className="flex flex-col items-center">
          <span lang="km" className="font-moul text-[27px] leading-[1.9]" style={{ color: DUSK.goldLight }}>{km}</span>
          <span lang="en" className="-mt-1 font-serif text-[15px] tracking-[0.04em] italic" style={{ color: DUSK.gold }}>{en}</span>
        </h2>
      </AdEmerge>
      <div aria-hidden className="mt-4 flex w-full max-w-[240px] items-center gap-2">
        <span className="h-px grow" style={{ background: `linear-gradient(270deg, ${DUSK.gold}, transparent)` }} />
        <AdLotus bud className="w-3.5" />
        <span className="h-px grow" style={{ background: `linear-gradient(90deg, ${DUSK.gold}, transparent)` }} />
      </div>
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
          <span className="ad-twinkle absolute inset-0" style={{ backgroundImage: `url(${DUSK.art("stars")})`, backgroundSize: "560px auto", maskImage: "linear-gradient(#000 45%, transparent 85%)", WebkitMaskImage: "linear-gradient(#000 45%, transparent 85%)" }} />
        </span>
      </span>
    </span>
  );
}

/**
 * The two lotuses on the cover's moat, one each side of the couple. Each rises out of the water
 * as a closed bud and opens into the full flower at its own moment of the scroll,
 * like a time-lapse: `rise` and `bloom` are its stretches of the cover's hold
 * (`--ad-hero`), in percent. Fixed values, so server and browser agree.
 */
const HERO_LOTUSES = [
  { pos: "-left-[3%] bottom-[10%] w-[min(30%,170px)]", rise: [6, 40], bloom: [22, 58], bob: "0s" },
  { pos: "-right-[3%] bottom-[10%] w-[min(30%,170px)]", rise: [14, 48], bloom: [30, 66], bob: "-2.5s" },
] as const;

const span = ([from, to]: readonly [number, number]) => `contain ${from}% contain ${to}%`;

/** One lotus on the cover: rises from the water, then opens (`.ad-hl`), and bobs while the page rests. */
function HeroLotus({ pos, rise, bloom, bob }: (typeof HERO_LOTUSES)[number]) {
  return (
    <span className={cn("ad-hl absolute block", pos)} style={{ "--ad-rise": span(rise), "--ad-bloom": span(bloom) } as CSSProperties}>
      <span className="ad-float block" style={{ animationDelay: bob }}>
        <span className="relative block aspect-[100/82]">
          <AdLotus bud className="ad-hl-bud absolute bottom-0 left-1/2 w-[46%] -translate-x-1/2" />
          <AdLotus className="ad-hl-open absolute bottom-0 left-0 w-full" />
        </span>
      </span>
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
      <div className="ad-screen ad-hero-stage sticky top-0 overflow-clip">
        <AngkorPhoto priority sizes="(max-width: 640px) 100vw, 480px" className="ad-hero-photo absolute inset-0 size-full object-[50%_50%]" />
        {/* Dark over the sky behind the words, and the foot of the screen melting into the page. */}
        <span aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(180deg, rgba(20,12,40,0.8) 0%, rgba(30,20,60,0.4) 26%, transparent 40%, transparent 84%, ${DUSK.night} 100%)` }} />
        <span aria-hidden className="ad-hero-night absolute inset-0">
          <span className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,5,20,0.75), rgba(10,6,24,0.45) 40%, rgba(10,6,24,0.2) 65%, transparent)" }} />
          <span className="ad-twinkle absolute inset-x-0 top-0 h-[45%]" style={{ backgroundImage: `url(${DUSK.art("stars")})`, backgroundSize: "560px auto", maskImage: "linear-gradient(#000 60%, transparent)", WebkitMaskImage: "linear-gradient(#000 60%, transparent)" }} />
        </span>
        <div className="absolute inset-x-0 top-0">{words}</div>
        {/* The couple, sized by the screen's height so the temple always shows above them. */}
        {couple && <div className="ad-hero-couple ad-hero-rise absolute bottom-[15%] left-1/2 -translate-x-1/2">{couple}</div>}
        <span aria-hidden className="absolute inset-0">
          {HERO_LOTUSES.map((l, i) => <HeroLotus key={i} {...l} />)}
        </span>
        <p aria-hidden className="ad-hero-hint absolute inset-x-0 bottom-[13%] text-[12px]" style={{ color: DUSK.goldLight }}>
          <span lang="km" className="leading-[1.8]">អូសចុះ</span><span className="lang-sep"> · </span><span lang="en" className="font-serif italic">Scroll</span>
        </p>
      </div>
    </div>
  );
}

/**
 * The gallery as a walk through Angkor's gateways: the section holds still and,
 * as the guest scrolls, the photo in front comes towards them and passes
 * (`ad-gate-through`) while the next one behind steps forward (`ad-gate-arrive`).
 * A gold line along the foot shows how far they have walked. Without scroll-driven
 * animations, or with "reduce motion", the photos stand in a column.
 */
export function AdGateways({ photos }: { photos: { id: string; src: string; alt: string }[] }) {
  const n = photos.length;
  const seg = 100 / Math.max(1, n - 1);
  const range = (t: number) => `contain ${(t * seg + seg * 0.12).toFixed(2)}% contain ${(t * seg + seg * 0.88).toFixed(2)}%`;
  return (
    <div className="ad-gates" style={{ "--ad-n": n } as CSSProperties}>
      <div className="ad-gates-pin">
        <ul className="ad-gates-stack">
          {photos.map((p, i) => {
            const names = [i > 0 && "ad-gate-arrive", i < n - 1 && "ad-gate-through"].filter(Boolean);
            const ranges = [i > 0 && range(i - 1), i < n - 1 && range(i)].filter(Boolean);
            return (
              <li
                key={p.id}
                className="ad-gate"
                style={{ zIndex: n - i, "--ad-names": names.join(", ") || "none", "--ad-ranges": ranges.join(", ") || "normal" } as CSSProperties}
              >
                <AdArch src={p.src} alt={p.alt} />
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
    <div className={cn("relative aspect-[100/130]", className)}>
      <svg aria-hidden viewBox="-6 -6 112 142" className="absolute -inset-[6%] size-[112%] overflow-visible">
        <path d={ARCH_EDGE} transform="translate(-4 -4) scale(1.08 1.03)" fill="none" stroke={DUSK.gold} strokeOpacity={0.6} strokeWidth={0.8} />
      </svg>
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ maskImage: archMask, maskSize: "100% 100%", WebkitMaskImage: archMask, WebkitMaskSize: "100% 100%" }}
      >
        <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} className="size-full object-cover" />
      </div>
      <svg aria-hidden viewBox="0 0 100 130" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <path d={ARCH_EDGE} fill="none" stroke={DUSK.gold} strokeWidth={1.6} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

/** The arch as a mask image, so it scales with the box (a clip-path path would not). */
const archMask = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 130' preserveAspectRatio='none'><path d='${ARCH_PATH}' fill='#000'/></svg>`)}")`;

/** The arch's outline without its foot, so the gold edges stand open at the bottom like a gateway. */
const ARCH_EDGE = ARCH_PATH.replace(" Z", "");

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
      <span className="block" style={{ color: "#8E7A96" }}>{children}</span>
      <span aria-hidden className="ad-lamp absolute inset-0 block [text-shadow:0_0_16px_rgba(240,216,154,0.55)]" style={{ color: DUSK.goldLight }}>{children}</span>
    </span>
  );
}

/** The ivory card: a gold double frame, the Apsara lintel on top, a lotus on each top corner. */
export function AdCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative pt-5", className)}>
      <div className="relative rounded-[18px] p-[2px] shadow-[0_28px_60px_-22px_rgba(8,3,14,0.9)]" style={{ background: `linear-gradient(145deg, ${DUSK.goldLight}, ${DUSK.gold} 35%, #9A7A3A 60%, ${DUSK.goldLight})` }}>
        <div className="relative overflow-hidden rounded-[16px] text-center text-charcoal" style={{ background: "linear-gradient(180deg, #FBF5EA, #F3E8D4)" }}>
          <AdApsaraLintel />
          <span aria-hidden className="pointer-events-none absolute inset-2 rounded-[12px] border" style={{ borderColor: `${DUSK.gold}88` }} />
          <div className="relative px-6 pt-6 pb-8">{children}</div>
        </div>
      </div>
      <AdLotus bud className="absolute top-0 left-2 w-9 -rotate-12" />
      <AdLotus bud className="absolute top-0 right-2 w-9 rotate-12" />
    </div>
  );
}
