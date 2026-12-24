/* eslint-disable @next/next/no-img-element -- static brand mark and flower cut-outs */

import { cn } from "@/lib/cn";
import { GRAIN } from "@/modules/guest/components/GuestNotice";

/** The champei (ចំប៉ី, plumeria) photographs of the guest notice and the 404: the error pages' own flower. Source: public/guest/README.md. */
const FLOWER = "/guest/champei.webp";
const PETAL = "/guest/champei-petal-1.webp";
const PETAL_SIDE = "/guest/champei-petal-3.webp";

/**
 * Error screen artwork: the landing hero's envelope (EnvelopeMock, LostEnvelope),
 * still sealed. It lands, its flap tugs once against the seal and holds; while
 * "Try again" runs (`trying`) it keeps tugging. Plain CSS (`err-*` in
 * app/globals.css), so it also plays on the global error page, which has none of
 * the app's providers; "reduce motion" sees the finished picture. Decorative only.
 */
export function SealedEnvelope({ trying = false }: { trying?: boolean }) {
  return (
    <div aria-hidden className={cn("relative h-[198px] w-[276px] sm:h-[224px] sm:w-[313px] lg:h-[271px] lg:w-[377px] xl:h-[330px] xl:w-[460px]", trying && "err-trying")}>
      {/* Artwork drawn at 460 × 330 (the envelope is 460 × 300) and scaled to the box. */}
      <div className="absolute top-0 left-0 h-[330px] w-[460px] origin-top-left scale-[0.6] sm:scale-[0.68] lg:scale-[0.82] xl:scale-100">
        <div className="err-envelope size-full">
          <div className="nf-float relative size-full">
            {/* Soft shadow on the "floor" under the envelope. */}
            <div className="absolute inset-x-[60px] bottom-[12px] h-[26px] rounded-[50%] bg-maroon-dark/20 blur-md" />

            <div className="absolute inset-x-0 top-0 h-[300px]">
              {/* Inside of the envelope: shows only in the gap when the flap lifts. */}
              <div className="absolute inset-0 rounded-md bg-maroon-dark" />

              {/* Front pocket, with the hero envelope's gold frame and flourish. */}
              <svg width="460" height="300" viewBox="0 0 460 300" className="absolute top-0 left-0">
                <path d="M0 0 L230 128 L460 0 L460 294 Q460 300 454 300 L6 300 Q0 300 0 294 Z" fill="var(--color-maroon)" />
                <path d="M0 300 L196 150 M460 300 L264 150" stroke="var(--color-maroon-dark)" strokeWidth="1.5" opacity="0.6" />
                <path d="M16 22 L16 284 L444 284 L444 22" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" opacity="0.9" />
                <path d="M150 262 Q170 248 190 262 Q210 276 230 262 Q250 248 270 262 Q290 276 310 262" fill="none" stroke="var(--color-gold)" strokeWidth="1.4" />
                <circle cx="230" cy="262" r="3" fill="var(--color-gold)" />
              </svg>
              <span className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply" style={{ backgroundImage: GRAIN, clipPath: "polygon(0 0, 50% 42.7%, 100% 0, 100% 100%, 0 100%)" }} />

              {/* Closed flap: lifts a little off the pocket and drops back. */}
              <svg width="460" height="156" viewBox="0 0 460 156" className="err-flap absolute top-0 left-0 origin-top drop-shadow-[0_4px_6px_rgba(43,43,43,0.25)]">
                <path d="M0 6 Q0 0 6 0 L454 0 Q460 0 460 6 L230 156 Z" fill="var(--color-maroon)" />
                <polyline points="22,10 230,142 438,10" fill="none" stroke="var(--color-gold)" strokeWidth="1.5" />
              </svg>

              {/* Gold seal with the logo mark: holds the flap shut, so it wobbles as the flap pulls. */}
              <div className="err-seal absolute top-[100px] left-[194px] flex size-[72px] items-center justify-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_30%,#F0D58E_0%,var(--color-gold)_45%,var(--color-gold-deep)_100%)] shadow-[0_6px_14px_rgba(43,43,43,0.3),inset_0_0_0_3px_rgba(255,255,255,0.18)]">
                <div className="relative size-[54px] overflow-hidden rounded-full shadow-[inset_0_0_0_1px_rgba(90,20,30,0.45),0_1px_2px_rgba(255,255,255,0.35)]">
                  <img src="/brand/app-icon-maroon.svg" alt="" width={54} height={54} className="size-full" />
                </div>
              </div>

              {/* Two champei and loose petals resting on the envelope (they land once, `notice-flowers`). */}
              <span className="notice-flowers absolute right-[-34px] bottom-[-30px] block w-[150px]">
                <img src={PETAL_SIDE} alt="" draggable={false} className="absolute bottom-[10%] -left-[22%] w-[30%] rotate-[38deg] drop-shadow-[0_3px_3px_rgba(60,40,20,0.35)]" />
                <img src={FLOWER} alt="" draggable={false} className="relative w-[78%] rotate-[14deg] drop-shadow-[0_6px_6px_rgba(60,40,20,0.38)]" />
                <img src={FLOWER} alt="" draggable={false} className="absolute -top-[24%] right-0 w-[50%] -rotate-[38deg] drop-shadow-[0_4px_4px_rgba(60,40,20,0.35)]" />
              </span>
              <img
                src={PETAL} alt="" draggable={false}
                className="notice-flowers absolute bottom-[26px] left-[38px] w-[30px] -rotate-[24deg] drop-shadow-[0_2px_3px_rgba(60,40,20,0.3)]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
