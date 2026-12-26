import "./Sheet.css";
import { serif } from "./fonts";
import { CloseIcon } from "./icons";

/** The strip of bamboo the sheet hangs from (Sheet.css is the paper itself). The panel sits outside the page, so it is handed the design's serif here. */
export function KkSheetDecor() {
  return (
    <>
      <style>{`[data-design="khmer-kite"]{--kk-serif:${serif.family}}`}</style>
      <span aria-hidden className="kk-sheet-rod" />
    </>
  );
}

export function KkSheetClose() {
  return <CloseIcon size={21} />;
}

/**
 * The gift KHQR's frame of woven bamboo. It lies wholly outside the white card (Sheet.css), so
 * nothing of it can touch the code or its quiet zone.
 */
export function KkGiftQrFrame() {
  return <span aria-hidden className="kk-qr-frame" />;
}
