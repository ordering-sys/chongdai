import "./Sheet.css";
import { serif } from "./fonts";
import { CloseIcon } from "./icons";

/** The anthurium pressed into the card's upper part (Sheet.css is the card itself). The panel sits outside the page, so it is handed the design's serif here. */
export function SsSheetDecor() {
  return (
    <>
      <style>{`[data-design="silk-and-stone"]{--ss-serif:${serif.family}}`}</style>
      <span aria-hidden className="ss-impression ss-sheet-bloom" />
    </>
  );
}

export function SsSheetClose() {
  return <CloseIcon size={21} />;
}

/**
 * The gift KHQR's enclosure: a mount of pale marble well outside the plain white square,
 * and a strip of the silk hanging past the mount's edge. The white card is laid over
 * both (Sheet.css), so nothing can touch the code or its quiet zone.
 */
export function SsGiftQrFrame() {
  return (
    <span aria-hidden className="ss-qr-frame">
      <span className="ss-strip" />
      <span className="ss-qr-mount ss-marble" />
    </span>
  );
}
