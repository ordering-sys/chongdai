import "./Sheet.css";
import { Cosmos } from "./art";
import { serif } from "./fonts";
import { CloseIcon } from "./icons";

/** The line of stars pressed in the sheet's corner (Sheet.css is the paper itself). The panel sits outside the page, so it is handed the design's serif here. */
export function ClSheetDecor() {
  return (
    <>
      <style>{`[data-design="celestial-love"]{--cl-serif:${serif.family}}`}</style>
      <span aria-hidden className="cl-emboss cl-sheet-emboss" />
    </>
  );
}

export function ClSheetClose() {
  return <CloseIcon size={20} />;
}

/**
 * The KHQR's enclosure: a dark blue mount well outside the plain white square, one brass
 * orbit on it and one cosmos on its corner. The white card is laid over all three
 * (Sheet.css), so nothing can touch the code or its quiet zone.
 */
export function ClGiftQrFrame() {
  return (
    <span aria-hidden className="cl-qr-frame pointer-events-none absolute">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full"><ellipse cx="50" cy="50" rx="53" ry="45" transform="rotate(-38 50 50)" stroke="#D6B77C" strokeWidth="1.4" vectorEffect="non-scaling-stroke" /></svg>
      <Cosmos small className="absolute -right-6 -bottom-5 w-[64px] drop-shadow-[0_4px_4px_rgba(8,10,26,0.45)] max-[359px]:-right-3 max-[359px]:w-[50px]" />
    </span>
  );
}
