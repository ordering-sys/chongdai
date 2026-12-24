/* eslint-disable @next/next/no-img-element -- static design art */
import { ART, CP } from "./palette";

/** The hall carried on past both sides of the column on wide screens, dimmed. Hidden on phones, so its image is never fetched there. */
export function CrystalPalaceBackdrop() {
  return (
    <span className="absolute inset-0 hidden overflow-hidden min-[481px]:block" style={{ background: CP.slate }}>
      <img src={ART.wide} alt="" loading="lazy" className="size-full object-cover opacity-55" />
    </span>
  );
}
