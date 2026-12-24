import "./Sheet.css";
import { serif } from "./fonts";
import { CloseIcon } from "./icons";

/** The blush satin along the card's upper edge and the camellia pressed into its corner (Sheet.css is the card itself). The panel sits outside the page, so it is handed the design's serif here. */
export function PsSheetDecor() {
  return (
    <>
      <style>{`[data-design="pearl-sonata"]{--ps-serif:${serif.family}}`}</style>
      <span aria-hidden className="ps-sheet-satin" />
      <span aria-hidden className="ps-sheet-pressed" />
    </>
  );
}

export function PsSheetClose() {
  return <CloseIcon size={21} />;
}

/**
 * The gift KHQR's tray: an ivory silk rim round a plain white floor, a pearl clasp and one
 * petal on the rim, outside it. The white card with the code is laid over the floor (Sheet.css),
 * so nothing can touch the code or its quiet zone.
 */
export function PsGiftQrFrame() {
  return (
    <span aria-hidden className="ps-qr-tray">
      <span className="ps-qr-clasp" />
      <span className="ps-qr-petal" />
    </span>
  );
}
