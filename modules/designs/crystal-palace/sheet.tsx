/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import "./Sheet.css";
import { serif } from "./fonts";
import { CloseIcon } from "./icons";
import { ART } from "./palette";

/** The place card's pressed gardenia, in the sheet's top margin (Sheet.css is the paper itself). The panel sits outside the page, so it is handed the design's serif here. */
export function CpSheetDecor() {
  return (
    <>
      <style>{`[data-design="crystal-palace"]{--cp-serif:${serif.family}}`}</style>
      <img src={ART.pressed} alt="" aria-hidden loading="lazy" decoding="async" className="pointer-events-none absolute top-1 left-2 w-[92px] -rotate-6" />
    </>
  );
}

export function CpSheetClose() {
  return <CloseIcon size={19} />;
}

/**
 * The KHQR's enclosure: a narrow silver frame with its corners cut, well outside the
 * plain white square, and one gardenia on its corner. The white card is laid over both (Sheet.css), so
 * nothing can touch the code or its quiet zone.
 */
export function CpGiftQrFrame() {
  return (
    <span aria-hidden className="pointer-events-none absolute -inset-4">
      <span className="cp-plate absolute inset-0 [--cut:16px] [--edge:linear-gradient(135deg,#F4F8FB,#8FA1B3_30%,#DCE8F2_55%,#8FA1B3)] [--fill:#FFFFFF] [--w:3px]" />
      <img src={ART.bloom} alt="" loading="lazy" decoding="async" className="absolute -right-9 -bottom-3 w-[52px] max-[359px]:-right-5 max-[359px]:w-9 drop-shadow-[0_4px_4px_rgba(23,35,55,0.3)]" />
    </span>
  );
}
