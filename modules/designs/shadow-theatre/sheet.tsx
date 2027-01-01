/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { Pair } from "./Bird";
import { CloseIcon } from "./icons";
import { ART } from "./palette";
import "./scene.css";
import "./rig.css";
import "./Sheet.css";

/** A flame-tree blossom at the upper corner of the reply and gift sheets, behind their words. */
export function ShadowTheatreSheetDecor() {
  return <span aria-hidden className="st-sheet-flower"><img src={ART.bloom} width={340} height={363} alt="" loading="lazy" /></span>;
}

export const ShadowTheatreCloseIcon = () => <CloseIcon size={20} />;

/** A reply that has been taken: the two birds bow to each other once on a small lit screen, and stay (Sheet.css). */
export function ShadowTheatreThanks() {
  return <span aria-hidden className="st-thanks"><span><Pair eager /></span></span>;
}
