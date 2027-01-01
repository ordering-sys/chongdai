/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { Lantern } from "./Flame";
import { CloseIcon } from "./icons";
import { ART } from "./palette";
import "./scene.css";
import "./Sheet.css";

/** Tuberose at the upper corner of the reply and gift sheets, behind their words. */
export function WaterMoonSheetDecor() {
  return <span aria-hidden className="wm-sheet-flower"><img src={ART.florets} width={480} height={321} alt="" loading="lazy" /></span>;
}

export const WaterMoonCloseIcon = () => <CloseIcon size={20} />;

/** A reply that has been taken: one small lantern drifts across the sheet, once, and stays (Sheet.css). */
export function WaterMoonThanks() {
  return <span aria-hidden className="wm-thanks"><i /><span><Lantern beat={0.3} /></span></span>;
}
