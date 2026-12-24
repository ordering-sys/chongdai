"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { MadeWith } from "@/modules/guest/components/islands";
import { Estate } from "./Estate";
import { evening } from "./evening";
import { serif } from "./fonts";
import { type Names } from "./palette";
import { BackToWindows } from "./Photographs";
import { Sunlit } from "./Reveal";
import { Both } from "./text";
import { Couple } from "./Window";

/**
 * "A Light in the Window": the house in its garden once more. As the guest scrolls the
 * camera steps back, the day goes, and one lamp comes on upstairs, in the window it all
 * began in (./evening.ts). The names and the thanks then rise over the dark rows. For less
 * motion it is evening from the start.
 */
export function Closing({ names }: { names: Names }) {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const whole = track.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    whole.dataset.film = "";
    const stop = evening(whole, scene);
    return () => { stop(); delete whole.dataset.film; };
  }, [reduced]);

  return (
    <section ref={track} aria-label="សូមអរគុណ · Thank you" className="lc-geo lc-scene lc-behind lc-closing">
      <div ref={stage} className="lc-stage"><Estate dusk /></div>
      <div aria-hidden className="lc-run" />
      <div className="lc-thanks">
        <Sunlit>
          <p className="lc-settle">
            <Couple names={names} size="clamp(21px, 6.6cqw, 28px)" sizeEn="clamp(27px, 8.4cqw, 36px)" room="100cqw - 60px" />
          </p>
          <h2 className="lc-settle mt-5" style={{ "--i": 1 } as CSSProperties}>
            <span lang="km" className="block text-[21px] leading-[1.9] font-semibold">សូមអរគុណ</span>
            <span lang="en" className={cn(serif.className, "block text-[25px] leading-[1.35]")}>Thank you</span>
          </h2>
          <p className="lc-settle mx-auto mt-1 max-w-[320px] text-[16.5px] text-balance" style={{ "--i": 2 } as CSSProperties}><Both km="សម្រាប់វត្តមាន និងពរជ័យរបស់លោកអ្នក។" en="For your company, and for every kind wish." /></p>
        </Sunlit>
        <BackToWindows className="lc-btn lc-btn-dusk mx-auto mt-9 w-fit" />
        <div className="mt-6"><MadeWith tone="dark" /></div>
      </div>
    </section>
  );
}
