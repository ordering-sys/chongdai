/* eslint-disable @next/next/no-img-element -- static design art */
import { ART, MG } from "./palette";

/**
 * The garden round the invitation's column on wide screens: the same far bank and
 * pond, dimmed. Hidden on phones, so its image is never fetched there.
 */
export function MoonlitGardenBackdrop() {
  return (
    <span className="absolute inset-0 hidden overflow-hidden min-[481px]:block" style={{ background: MG.midnight }}>
      <img src={ART.garden} alt="" loading="lazy" className="size-full object-cover object-[50%_60%] opacity-70" />
    </span>
  );
}
