"use client";
/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */

import { useEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { cn } from "@/lib/cn";
import { MadeWith } from "@/modules/guest/components/islands";
import { Couple } from "./Case";
import { dusk } from "./dusk";
import { serif } from "./fonts";
import { Locket } from "./Locket";
import { ART, type Names } from "./palette";
import { BackToLocket, usePhotographs } from "./Photographs";
import { Settle } from "./Settle";
import { Both } from "./text";

/**
 * "The Final Pearl": the dressing table once more. As the guest scrolls, the day goes and a
 * lamp is lit beside one pearl (./dusk.ts). The names and the thanks stand over the satin, and
 * under them the locket, small, with the very two photographs this guest put in it; one light
 * comes to rest on its clasp. For less motion it is evening from the start.
 */
export function Closing({ names, initials }: { names: Names; initials: string[] }) {
  const { shots, pair } = usePhotographs();
  const reel = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const whole = reel.current, scene = stage.current;
    if (!whole || !scene || reduced) return;
    whole.dataset.film = "";
    const stop = dusk(whole, scene);
    return () => { stop(); delete whole.dataset.film; };
  }, [reduced]);
  const shown = pair.filter((i) => i !== null);

  return (
    <section ref={reel} id="ps-closing" aria-label="សូមអរគុណ · Thank you" className="ps-geo ps-reel ps-closing">
      <div ref={stage} aria-hidden className="ps-stage">
        <span className="ps-evening"><i className="ps-day" /><i className="ps-sunset" /><i className="ps-night" /><img src={ART.petalA} width={300} height={290} alt="" loading="lazy" decoding="async" className="ps-last-petal" /></span>
      </div>
      <div aria-hidden className="ps-run" />
      <div className="ps-thanks">
        <Settle>
          <p className="ps-rise">
            <Couple names={names} size="clamp(22px, 7cqw, 30px)" sizeEn="clamp(34px, 10.6cqw, 46px)" room="100cqw - 60px" />
          </p>
          <h2 className="ps-rise mt-3" style={{ "--i": 1 } as CSSProperties}>
            <span lang="km" className="block text-[21px] leading-[1.9] font-semibold">សូមអរគុណ</span>
            <span lang="en" className={cn(serif.className, "block text-[27px] leading-[1.3]")}>Thank you</span>
          </h2>
          <p className="ps-rise mx-auto mt-1 max-w-[320px] text-[16.5px] text-balance" style={{ "--i": 2 } as CSSProperties}><Both km="សម្រាប់វត្តមាន និងពរជ័យរបស់លោកអ្នក។" en="For your company, and for every kind wish." /></p>
        </Settle>
        {shots.length > 0 && (
          <Settle className="mt-6">
            <div className="ps-keepsake ps-rise" role="group" aria-label="បន្តោងរូបភាព · Photo locket">
              <Locket initials={initials} small />
              <p className="sr-only">
                <span lang="km">រូបភាពក្នុងបន្តោង៖ {shown.map((i) => shots[i].alt.split(" · ")[0]).join("; ")}</span>
                <span lang="en">In your locket: {shown.map((i) => `photo ${i + 1}`).join(" and ")}</span>
              </p>
            </div>
          </Settle>
        )}
        <div className="ps-thanks-end">
          <BackToLocket className="ps-btn ps-btn-dusk mx-auto w-fit" />
          <div className="mt-3"><MadeWith tone="dark" /></div>
        </div>
      </div>
    </section>
  );
}
