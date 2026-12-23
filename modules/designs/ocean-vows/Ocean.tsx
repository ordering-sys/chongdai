/* eslint-disable @next/next/no-img-element -- static art with a hand-written srcset; next/image would add a wrapper the cover's crossfade can't match */
import { cn } from "@/lib/cn";
import "./ocean.css";
import { ART, srcSet } from "./palette";
import { PauseOffscreen } from "./PauseOffscreen";

/**
 * The tropical shore, as the cover and the first chapter both show it (the same
 * crop, so the opening dissolves into the page with no seam). Over the
 * photograph, three light layers move it: the shallows washing up the sand (a
 * second copy of the shore, masked to the waterline, sliding a little and
 * fading), sun glints breathing on the water near the horizon, and a slow
 * band of light crossing it. CSS only, transform and opacity, so it stays smooth on
 * low-end phones; it rests while off screen (PauseOffscreen) and all of it stops
 * for "reduce motion" (ocean.css).
 */
export function OceanScene({ scene = "ocean", className, imgClassName, eager = false }: { scene?: "ocean" | "sunset"; className?: string; imgClassName?: string; eager?: boolean }) {
  const set = ART[scene];
  const img = { srcSet: srcSet(set), sizes: "(min-width: 480px) 480px, 100vw", src: set[1080], decoding: "async" as const };
  return (
    <PauseOffscreen className={cn("ov-scene absolute inset-0 overflow-hidden", className)}>
      <img {...img} alt="" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} className={cn("absolute inset-0 size-full object-cover", imgClassName)} />
      <img {...img} alt="" loading={eager ? "eager" : "lazy"} className={cn("ov-wash absolute inset-0 size-full object-cover", imgClassName)} />
      <span className={cn("ov-glint absolute inset-x-0", scene === "sunset" ? "top-[44%] h-[16%]" : "top-[46%] h-[12%]")} />
      <span className="ov-sweep absolute inset-y-0 -left-1/2 w-1/2" />
    </PauseOffscreen>
  );
}

/**
 * Wide screens (tablets and computers): the same shore fills the window behind
 * the invitation's column under a pearl veil, so the page reads as a card held
 * up against the sea. Phones never see it.
 */
export function OceanBackdrop() {
  return (
    <span className="absolute inset-0 hidden overflow-hidden min-[481px]:block">
      {/* Hidden on phones, so the lazy image is never fetched there. */}
      <img src={ART.ocean[1440]} alt="" loading="lazy" className="absolute inset-0 size-full scale-110 object-cover blur-[6px]" />
      <span className="absolute inset-0 bg-[#FCFBF7]/45" />
    </span>
  );
}
