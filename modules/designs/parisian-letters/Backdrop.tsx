/* eslint-disable @next/next/no-img-element -- static design art */
import { ART, PL } from "./palette";

/**
 * The scene round the invitation's column on wide screens: the rest of the
 * writing desk, in the same window light. Hidden on phones, so its image is never
 * fetched there (lazy, and not displayed).
 */
export function ParisianLettersBackdrop() {
  return (
    <span className="absolute inset-0 hidden overflow-hidden min-[481px]:block" style={{ background: PL.linen }}>
      <img src={ART.deskWide} alt="" loading="lazy" className="size-full object-cover" />
    </span>
  );
}
