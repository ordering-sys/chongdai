/* eslint-disable @next/next/no-img-element -- static design art */
import { ART, SS } from "./palette";

/** The courtyard's wall and floor carried on past both sides of the column, sized from the first screen's own measures (scene.css) so that they run on from it. Hidden on phones, so its image is never fetched there. */
export function SilkAndStoneBackdrop() {
  return (
    <span className="ss-geo-doors absolute inset-0 hidden overflow-hidden min-[481px]:block" style={{ background: SS.limestone }}>
      <img src={ART.wide} alt="" loading="lazy" className="ss-beyond" />
    </span>
  );
}
