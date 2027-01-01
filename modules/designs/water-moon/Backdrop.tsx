/* eslint-disable @next/next/no-img-element -- static design art; hidden on phones, so the lazy image is never fetched there */
import { RIVER } from "./palette";

/** Tablets and computers: the same river by night at both sides of the invitation's column, darker, so that the column has the light. */
export function WaterMoonBackdrop() {
  return (
    <span className="absolute inset-0 hidden overflow-hidden min-[481px]:block" style={{ background: "#0e1530" }}>
      <img src={RIVER.river.wide} alt="" loading="lazy" className="absolute inset-x-0 -top-[10%] h-[115%] w-full max-w-none object-cover opacity-60" />
      <span className="absolute inset-0" style={{ background: "radial-gradient(60% 90% at 50% 45%, rgb(14 21 48 / 55%), rgb(14 21 48 / 12%))" }} />
    </span>
  );
}
