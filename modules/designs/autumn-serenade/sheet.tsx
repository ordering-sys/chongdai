import "./Sheet.css";
import { Dahlia, Leaf } from "./art";
import { serif } from "./fonts";
import { CloseIcon } from "./icons";

/** The guest book's cloth spine and a golden leaf kept between its pages (Sheet.css is the paper itself). The panel sits outside the page, so it is handed the design's serif here. */
export function AsSheetDecor() {
  return (
    <>
      <style>{`[data-design="autumn-serenade"]{--as-serif:${serif.family}}`}</style>
      <span aria-hidden className="as-sheet-spine" />
      <Leaf kind="gold" className="as-sheet-leaf" />
    </>
  );
}

export function AsSheetClose() {
  return <CloseIcon size={20} />;
}

/**
 * The KHQR's enclosure: a walnut frame with its brass fillet, well outside the plain
 * white square, and one small dahlia on its corner. The white card is laid over both
 * (Sheet.css), so nothing can touch the code or its quiet zone.
 */
export function AsGiftQrFrame() {
  return (
    <span aria-hidden className="as-qr-frame pointer-events-none absolute">
      <Dahlia small className="absolute -right-6 -bottom-5 w-[66px] drop-shadow-[0_4px_4px_rgba(29,14,9,0.45)] max-[359px]:-right-3 max-[359px]:w-[50px]" />
    </span>
  );
}
