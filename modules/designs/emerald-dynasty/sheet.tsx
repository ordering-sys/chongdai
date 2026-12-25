import "./Sheet.css";
import { serif } from "./fonts";
import { CloseIcon } from "./icons";

/** The gold inlay along the card's upper edge and the magnolia pressed into its corner (Sheet.css is the card itself). The panel sits outside the page, so it is handed the design's serif here. */
export function EdSheetDecor() {
  return (
    <>
      <style>{`[data-design="emerald-dynasty"]{--ed-serif:${serif.family}}`}</style>
      <span aria-hidden className="ed-sheet-inlay" />
      <span aria-hidden className="ed-sheet-pressed" />
    </>
  );
}

export function EdSheetClose() {
  return <CloseIcon size={21} />;
}

/**
 * The gift KHQR's carved jade frame. It has an opening the size of the white card, which is
 * laid over it (Sheet.css), so no stone, gold or shadow can touch the code or its quiet zone.
 */
export function EdGiftQrFrame() {
  return <span aria-hidden className="ed-qr-frame" />;
}
