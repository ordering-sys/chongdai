/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { Butterfly } from "./Butterfly";
import { CloseIcon } from "./icons";
import { ART } from "./palette";
import "./scene.css";
import "./Sheet.css";

/** Sweet peas at the upper corner of the reply and gift sheets, behind their words. */
export function ButterflyWaltzSheetDecor() {
  return <span aria-hidden className="bw-sheet-flower"><img src={ART.spray} width={560} height={643} alt="" loading="lazy" /></span>;
}

export const ButterflyWaltzCloseIcon = () => <CloseIcon size={20} />;

/** A reply that has been taken: two butterflies come down side by side over the morning meadow (Sheet.css). */
export function ButterflyWaltzThanks() {
  return <span aria-hidden data-live className="bw-thanks"><span><Butterfly kind="a" mood="rest" eager /></span><span><Butterfly kind="b" mood="rest" eager /></span></span>;
}
