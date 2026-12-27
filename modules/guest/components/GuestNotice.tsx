/* eslint-disable @next/next/no-img-element -- static brand mark and flower cut-outs */

/** The action under a notice: one green button. */
export const noticeButton =
  "flex min-h-13 w-full cursor-pointer items-center justify-center rounded-card bg-maroon px-2 text-[15px] leading-[1.7] font-semibold whitespace-nowrap text-white no-underline transition-colors hover:bg-maroon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon";

/** Fine paper grain, laid over the card and the envelope. Also used by the site 404 (modules/landing). */
export const GRAIN =`url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .36 0 0 0 0 .26 0 0 0 0 .16 0 0 0 .5 -.14'/></filter><rect width='220' height='220' filter='url(#g)'/></svg>",
)}")`;

/** Photographs of champei (ចំប៉ី, plumeria), the flower of Khmer weddings. Source and licence: public/guest/README.md. */
const FLOWER = "/guest/champei.webp";
const FALLING_ART = [FLOWER, "/guest/champei-petal-1.webp", "/guest/champei-petal-2.webp", "/guest/champei-petal-3.webp"];

/** Champei and loose petals drifting down behind the envelope. Fixed values, so server and browser agree. */
const FALLING = Array.from({ length: 12 }, (_, i) => ({
  src: FALLING_ART[i % 4],
  left: `${(i * 37 + 3) % 96}%`,
  width: i % 4 === 0 ? 38 + (i % 3) * 9 : 18 + (i % 3) * 5,
  duration: `${15 + (i % 5) * 2.5}s`,
  delay: `${-((i * 7) % 12) * 1.9}s`,
  drift: `${(i % 2 ? 1 : -1) * (40 + (i % 4) * 22)}px`,
  turn: `${(i % 2 ? 1 : -1) * (160 + i * 18)}deg`,
}));

/** A pressed wax seal: an uneven poured edge, a sunken round stamp and the Chongdai mark. */
function WaxSeal() {
  return (
    <span className="notice-seal relative block size-[88px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <radialGradient id="wax" cx="36%" cy="28%" r="80%">
            <stop offset="0" stopColor="#3F7A4B" />
            <stop offset="0.5" stopColor="#1F4A29" />
            <stop offset="1" stopColor="#0F2815" />
          </radialGradient>
          <linearGradient id="stamp" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#14331B" />
            <stop offset="1" stopColor="#2E6239" />
          </linearGradient>
          <filter id="wax-shadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#0A1C0E" floodOpacity="0.42" />
          </filter>
        </defs>
        <path
          d="M50 5C61 3 68 9 77 14C87 19 93 27 94 38C95 47 98 54 94 64C90 75 85 84 74 89C64 94 57 97 46 95C35 94 26 92 18 84C10 76 5 68 6 56C6 46 3 38 9 28C14 18 23 13 32 9C38 6 43 6 50 5Z"
          fill="url(#wax)" filter="url(#wax-shadow)"
        />
        {/* Light on the poured rim. */}
        <path d="M17 33C22 22 32 14 46 12" fill="none" stroke="#A9CFB0" strokeOpacity="0.55" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="50" cy="50" r="32" fill="url(#stamp)" />
        <path d="M18 50A32 32 0 0 1 50 18A32 32 0 0 1 76 31" fill="none" stroke="#0A1C0E" strokeOpacity="0.7" strokeWidth="1.6" />
        <path d="M82 50A32 32 0 0 1 50 82A32 32 0 0 1 24 69" fill="none" stroke="#6FA37A" strokeOpacity="0.7" strokeWidth="1.4" />
      </svg>
      <img src="/brand/mark-gold.svg" alt="" className="absolute inset-[24%] size-[52%]" style={{ filter: "drop-shadow(0 1px 0 rgba(6,24,11,0.7))" }} />
    </span>
  );
}

/**
 * The page a guest sees instead of an invitation (not found, failed to load,
 * ended): a paper envelope opens and the message rises out of it on a card.
 * It belongs to no single design, so it suits any guest link. Both languages:
 * guests may read only one. `before` sits above the title (e.g. the couple's
 * names). Its motion (`notice-*`) is in app/globals.css.
 */
export function GuestNotice({ km, en, bodyKm, bodyEn, before, action }: { km: string; en: string; bodyKm: string; bodyEn: string; before?: React.ReactNode; action: React.ReactNode }) {
  return (
    <main className="guest-page relative isolate flex min-h-dvh items-center justify-center overflow-hidden bg-white px-5 py-6 text-center text-charcoal">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {FALLING.map((p, i) => (
          <img
            key={i} src={p.src} alt="" draggable={false} className="notice-falling absolute top-0 max-w-none"
            style={{ left: p.left, width: p.width, animationDuration: p.duration, animationDelay: p.delay, "--drift": p.drift, "--turn": p.turn } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="w-full max-w-[440px]">
        <div className="notice-stage relative">
          {/* The card's window ends inside the envelope, behind its front, so the card seems to come out of it. */}
          <div className="relative z-10 overflow-hidden px-5 pt-4">
            <div className="notice-card relative rounded-t-[4px] bg-[#FFFEFB] px-5 pt-10 pb-[35%] shadow-[0_1px_2px_rgba(70,45,25,0.18),0_0_18px_rgba(70,45,25,0.13)]">
              <span aria-hidden className="pointer-events-none absolute inset-0 opacity-25" style={{ backgroundImage: GRAIN }} />
              <div className="relative">
                {before}
                <h1 className="text-balance">
                  <span lang="km" className="block font-moul text-[21px] leading-[1.9] font-normal text-maroon">{km}</span>
                  <span lang="en" className="mt-1 block font-serif text-[20px] leading-snug italic">{en}</span>
                </h1>
                <div aria-hidden className="mt-4 mb-3 flex items-center justify-center gap-1.5">
                  <img src={FLOWER} alt="" className="w-[22px] -rotate-[24deg]" />
                  <img src={FLOWER} alt="" className="w-[34px] rotate-[8deg]" />
                  <img src={FLOWER} alt="" className="w-[22px] rotate-[50deg]" />
                </div>
                <p className="text-balance">
                  <span lang="km" className="block text-[15px] leading-[1.8]">{bodyKm}</span>
                  <span lang="en" className="mt-2.5 block text-[13px] leading-[1.6] text-muted">{bodyEn}</span>
                </p>
              </div>
            </div>
          </div>

          {/* No z-index, transform or opacity on this box: the back and the open flap sit behind the card, the front over it. */}
          <div aria-hidden className="pointer-events-none relative -mt-[29%] aspect-[440/220]">
            <span className="absolute inset-0 rounded-b-[6px] bg-[#CDB892] shadow-[0_2px_4px_rgba(70,45,25,0.18),0_24px_40px_-16px_rgba(70,45,25,0.4)]" />
            <span className="notice-flap absolute inset-x-0 top-0 h-[60%]" />
            <svg viewBox="0 0 440 220" className="absolute inset-0 z-20 size-full overflow-hidden rounded-b-[6px]">
              <defs>
                <linearGradient id="fold-l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#EFE3CC" /><stop offset="1" stopColor="#E3D3B5" /></linearGradient>
                <linearGradient id="fold-r" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#EBDDC3" /><stop offset="1" stopColor="#DFCEAE" /></linearGradient>
                <linearGradient id="fold-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F5EBD8" /><stop offset="1" stopColor="#EBDDC3" /></linearGradient>
                <filter id="fold-shadow" x="-10%" y="-20%" width="120%" height="140%"><feDropShadow dx="0" dy="-1.5" stdDeviation="3" floodColor="#5A3C1E" floodOpacity="0.32" /></filter>
              </defs>
              <path d="M0 0L212 121Q222 127 212 133L0 220Z" fill="url(#fold-l)" filter="url(#fold-shadow)" />
              <path d="M440 0L228 121Q218 127 228 133L440 220Z" fill="url(#fold-r)" filter="url(#fold-shadow)" />
              <path d="M0 220L204 113Q220 105 236 113L440 220Z" fill="url(#fold-b)" filter="url(#fold-shadow)" />
            </svg>
            <span className="absolute inset-0 z-20 opacity-45 mix-blend-multiply" style={{ backgroundImage: GRAIN, clipPath: "polygon(0 0, 50% 57%, 100% 0, 100% 100%, 0 100%)" }} />
            <span className="absolute top-[56%] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2"><WaxSeal /></span>
            {/* Two flowers and a petal left on the envelope. */}
            <span className="notice-flowers absolute right-[-4%] bottom-[-9%] z-40 block w-[30%]">
              <img src="/guest/champei-petal-3.webp" alt="" className="absolute -left-[26%] bottom-[8%] w-[34%] rotate-[38deg] drop-shadow-[0_3px_3px_rgba(60,40,20,0.35)]" />
              <img src={FLOWER} alt="" className="relative w-[78%] rotate-[14deg] drop-shadow-[0_5px_5px_rgba(60,40,20,0.38)]" />
              <img src={FLOWER} alt="" className="absolute -top-[22%] right-0 w-[52%] -rotate-[38deg] drop-shadow-[0_4px_4px_rgba(60,40,20,0.35)]" />
            </span>
          </div>
        </div>
        <div className="notice-action mt-6">{action}</div>
      </div>
    </main>
  );
}
