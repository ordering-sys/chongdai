/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { CloseIcon } from "./icons";
import { ART } from "./palette";
import "./scene.css";
import "./Sheet.css";

/** Plumbago at the upper corner of the reply and gift sheets, behind their words. */
export function PeacockDanceSheetDecor() {
  return <span aria-hidden className="pd-sheet-flower"><img src={ART.cluster} width={460} height={495} alt="" loading="lazy" /></span>;
}

export const PeacockDanceCloseIcon = () => <CloseIcon size={20} />;

/** A reply that has been taken: five small feathers open once (Sheet.css). */
export function PeacockDanceThanks() {
  return <span aria-hidden className="pd-thanks">{[-2, 2, -1, 1, 0].map((i) => <i key={i} data-at={i}><img src={ART.feather} width={330} height={780} alt="" /></i>)}</span>;
}
