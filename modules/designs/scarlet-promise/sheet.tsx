import "./Sheet.css";
import { serif } from "./fonts";
import { CloseIcon } from "./icons";

/** The card's scarlet binding and its stitches (Sheet.css is the card itself). The panel sits outside the page, so it is handed the design's serif here. */
export function SpSheetDecor() {
  return (
    <>
      <style>{`[data-design="scarlet-promise"]{--sp-serif:${serif.family}}`}</style>
      <span aria-hidden className="sp-sheet-binding" />
    </>
  );
}

export function SpSheetClose() {
  return <CloseIcon size={21} />;
}

/**
 * The gift KHQR's red silk sleeve. The host's own white card lies on it, whole (Sheet.css), so
 * no silk, brass or shadow can touch the code or its quiet zone.
 */
export function SpGiftQrFrame() {
  return <span aria-hidden className="sp-qr-sleeve" />;
}
