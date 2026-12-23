import "./Sheet.css";
import { Branch, Crescent } from "./art";
import { serif } from "./fonts";
import { CloseIcon } from "./icons";

/** One raceme hanging over the sheet's upper corner (Sheet.css is the paper itself). The panel sits outside the page, so it is handed the design's serif here. */
export function MgSheetDecor() {
  return (
    <>
      <style>{`[data-design="moonlit-garden"]{--mg-serif:${serif.style.fontFamily}}`}</style>
      <Branch className="pointer-events-none absolute -top-2.5 left-4 w-[62px] drop-shadow-[0_5px_6px_rgba(40,33,57,0.28)]" sizes="62px" />
    </>
  );
}

export function MgSheetClose() {
  return <CloseIcon size={19} />;
}

/**
 * The KHQR's frame: a plain silver square, with a small crescent and one raceme
 * outside it. Nothing touches the white card, the code or its quiet zone.
 */
export function MgGiftQrFrame() {
  return (
    <span aria-hidden className="pointer-events-none absolute -inset-3">
      <span className="absolute inset-0 border-2 border-[#A9B7CA]" />
      <Crescent className="absolute -bottom-3 -left-5 w-[52px]" sizes="52px" />
      <Branch className="absolute -top-4 -right-9 w-[46px] rotate-3" sizes="46px" />
    </span>
  );
}
