import "./Sheet.css";
import { serif } from "./fonts";
import { CloseIcon } from "./icons";

/** The krama check along the sheet's upper edge (Sheet.css is the card itself). The panel sits outside the page, so it is handed the design's serif here. */
export function GhSheetDecor() {
  return (
    <>
      <style>{`[data-design="golden-harvest"]{--gh-serif:${serif.family}}`}</style>
      <span aria-hidden className="gh-krama gh-sheet-krama" />
    </>
  );
}

export function GhSheetClose() {
  return <CloseIcon size={21} />;
}

/**
 * The gift KHQR's woven frame. It lies wholly outside the white card (Sheet.css), so no strip
 * and no shadow can touch the code or its quiet zone.
 */
export function GhGiftQrFrame() {
  return <span aria-hidden className="gh-qr-frame" />;
}
