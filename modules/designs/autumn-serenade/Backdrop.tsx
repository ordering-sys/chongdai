/* eslint-disable @next/next/no-img-element -- static design art */
import { ART, AS } from "./palette";

/** The music room carried on past both sides of the column on wide screens, dimmed. Hidden on phones, so its image is never fetched there. */
export function AutumnSerenadeBackdrop() {
  return (
    <span className="absolute inset-0 hidden overflow-hidden min-[481px]:block" style={{ background: AS.walnut }}>
      <img src={ART.wide} alt="" loading="lazy" className="size-full object-cover object-bottom opacity-80" />
      <span className="absolute inset-0 bg-[#30221F]/35" />
    </span>
  );
}
