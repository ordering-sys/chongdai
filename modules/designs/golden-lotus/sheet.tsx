/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { CloseIcon } from "./icons";
import { ART } from "./palette";
import "./Sheet.css";

/** Golden Lotus's reply and gift sheets: ivory paper with one leaf at its outer edge (Sheet.css). */
export function GlSheetDecor() {
  return <span aria-hidden className="gl-sheet-leaf"><img src={ART.leafSoft} width={500} height={506} alt="" loading="lazy" /></span>;
}

export const GlCloseIcon = () => <CloseIcon size={20} />;

/** Fine gold round the gift KHQR's white card, wholly outside it. */
export function GlGiftQrFrame() {
  return <span aria-hidden className="gl-qr-frame"><img src={ART.petal} width={620} height={198} alt="" /><img src={ART.petal} width={620} height={198} alt="" /></span>;
}
