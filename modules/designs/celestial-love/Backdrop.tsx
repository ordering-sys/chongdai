/* eslint-disable @next/next/no-img-element -- static design art */
import { ART, CL } from "./palette";

/** The dome carried on past both sides of the column on wide screens. Hidden on phones, so its image is never fetched there. */
export function CelestialLoveBackdrop() {
  return (
    <span className="absolute inset-0 hidden overflow-hidden min-[481px]:block" style={{ background: CL.ink }}>
      <img src={ART.wide} alt="" loading="lazy" className="size-full object-cover object-bottom opacity-70" />
    </span>
  );
}
