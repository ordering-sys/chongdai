/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { CloseIcon } from "./icons";
import { ART } from "./palette";
import "./Sheet.css";

/** Royal Maroon's reply and gift sheets: an ivory insert with one orchid at its outer corner (Sheet.css). */
export function RfSheetDecor() {
  return <span aria-hidden className="rf-sheet-flower"><img src={ART.bloomSmall} width={150} height={145} alt="" loading="lazy" /></span>;
}

export const RfCloseIcon = () => <CloseIcon size={20} />;

/** A brass frame round the gift KHQR's white card, wholly outside it: nothing touches the code or its margin. */
export function RfGiftQrFrame() {
  return <span aria-hidden className="rf-qr-frame" />;
}
