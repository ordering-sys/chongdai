/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { CloseIcon } from "./icons";
import { ART } from "./palette";
import "./scene.css";
import "./Sheet.css";

/** A sprig of lily of the valley at the upper corner of the reply and gift sheets, behind their words. */
export function LoveExpressSheetDecor() {
  return <span aria-hidden className="lx-sheet-flower"><img src={ART.lily} width={300} height={560} alt="" loading="lazy" /></span>;
}

export const LoveExpressCloseIcon = () => <CloseIcon size={20} />;

/** A reply that has been taken: the slip is punched, a real hole with the petrol leather behind it (Sheet.css). */
export function LoveExpressThanks() {
  return <span aria-hidden className="lx-thanks"><span><img src={ART.pressed} width={300} height={420} alt="" /></span><i /></span>;
}
