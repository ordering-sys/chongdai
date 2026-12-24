import "./Sheet.css";
import { serif } from "./fonts";
import { CloseIcon } from "./icons";

/** The sprig pressed into the card's upper corner (Sheet.css is the card itself). The panel sits outside the page, so it is handed the design's serif here. */
export function LcSheetDecor() {
  return (
    <>
      <style>{`[data-design="lavender-chateau"]{--lc-serif:${serif.family}}`}</style>
      <span aria-hidden className="lc-pressed-small lc-sheet-sprig" />
    </>
  );
}

export function LcSheetClose() {
  return <CloseIcon size={21} />;
}

/**
 * The gift KHQR's enclosure: a fine plum border well outside the plain white square, and
 * a stem of lavender beyond that. The white card is laid over both (Sheet.css), so nothing
 * can touch the code or its quiet zone.
 */
export function LcGiftQrFrame() {
  return (
    <span aria-hidden className="lc-qr-frame">
      <span className="lc-qr-stem" />
      <span className="lc-qr-border" />
    </span>
  );
}
