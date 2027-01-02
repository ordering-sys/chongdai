/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { CloseIcon } from "./icons";
import { Lintel } from "./Lift";
import { ART } from "./palette";
import "./scene.css";
import "./opening.css";
import "./Sheet.css";

/** One calla laid along the upper edge of the reply and gift sheets, behind their words. */
export function DecoSoireeSheetDecor() {
  return <span aria-hidden className="ds-sheet-flower"><img src={ART.callaLying} alt="" loading="lazy" /></span>;
}

export const DecoSoireeCloseIcon = () => <CloseIcon size={20} />;

/** A reply that has been taken: the lift's lamps light one after another and the needle arrives (Sheet.css). */
export function DecoSoireeThanks() {
  return <span aria-hidden className="ds-thanks"><Lintel /></span>;
}
