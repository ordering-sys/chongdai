/* eslint-disable @next/next/no-img-element -- static design art */
import { ART, OM } from "./palette";

/**
 * The scene round the invitation's column on wide screens: the conservatory out
 * of focus behind fogged glass, so the column reads as the one clear pane.
 * Hidden on phones, so its image is never fetched there (lazy, and not displayed).
 */
export function OrchidMistBackdrop() {
  return (
    <span className="absolute inset-0 hidden overflow-hidden min-[481px]:block" style={{ background: OM.mist }}>
      <img src={ART.conservatory[360]} alt="" loading="lazy" className="absolute inset-[-4%] size-[108%] max-w-none object-cover object-[50%_42%] opacity-75 blur-[10px]" />
      <span className="absolute inset-0 bg-[#E7EEEA]/45" />
    </span>
  );
}
