/* eslint-disable @next/next/no-img-element -- static design art */
import { SILK } from "./art";
import { ART } from "./palette";

/**
 * The scene round the invitation's column on wide screens: emerald silk in the
 * morning light, carved teak at the edges and golden shower hanging softly out
 * of focus from the top corners, so the column reads as a doorway into the
 * courtyard. Hidden on phones, so its images are never fetched there.
 */
export function KhmerHeritageBackdrop() {
  return (
    <span className="absolute inset-0 hidden overflow-hidden min-[481px]:block" style={SILK}>
      <span className="absolute inset-0" style={{ background: "radial-gradient(60% 50% at 15% 0%, rgba(255,226,170,0.28), transparent 70%), radial-gradient(70% 60% at 50% 100%, rgba(16,46,39,0.6), transparent 70%)" }} />
      <span className="absolute inset-y-0 left-0 w-[6vw] max-w-16 opacity-80" style={{ backgroundImage: `linear-gradient(90deg, rgba(10,4,2,0.5), rgba(255,214,160,0.1) 60%, rgba(10,4,2,0.4)), url(${ART.teak})`, backgroundSize: "auto, cover" }} />
      <span className="absolute inset-y-0 right-0 w-[6vw] max-w-16 opacity-80" style={{ backgroundImage: `linear-gradient(270deg, rgba(10,4,2,0.5), rgba(255,214,160,0.1) 60%, rgba(10,4,2,0.4)), url(${ART.teak})`, backgroundSize: "auto, cover" }} />
      <img src={ART.spray} alt="" loading="lazy" className="absolute -top-[4%] left-[-3vw] w-[min(24vw,380px)] -scale-x-100 opacity-80 blur-[3px]" />
      <img src={ART.spray} alt="" loading="lazy" className="absolute -top-[4%] right-[-3vw] w-[min(24vw,380px)] opacity-80 blur-[3px]" />
    </span>
  );
}
