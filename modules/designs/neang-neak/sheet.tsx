import "./Sheet.css";
import { serif } from "./fonts";
import { CloseIcon } from "./icons";

/** The gold cloth along the sheet's upper edge (Sheet.css is the letter itself). The panel sits outside the page, so it is handed the design's serif here. */
export function NnSheetDecor() {
  return (
    <>
      <style>{`[data-design="neang-neak"]{--nn-serif:${serif.family}}`}</style>
      <span aria-hidden className="nn-sheet-cloth" />
    </>
  );
}

export function NnSheetClose() {
  return <CloseIcon size={21} />;
}

/**
 * The gift KHQR's lacquer box. It lies wholly outside the white card (Sheet.css), so no gold and
 * no shadow can touch the code or its quiet zone.
 */
export function NnGiftQrFrame() {
  return <span aria-hidden className="nn-qr-frame" />;
}
