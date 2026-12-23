/* eslint-disable @next/next/no-img-element -- static design art */
import "./Sheet.css";
import { PlCloseIcon } from "./icons";
import { ART } from "./palette";

/** The post-paid corner of the reply card and the gift enclosure: a hydrangea floret where the stamp would go (Sheet.css is the card itself). */
export function PlSheetDecor() {
  return <img src={ART.floret} alt="" aria-hidden className="pointer-events-none absolute top-3 left-4 w-[50px] -rotate-12 drop-shadow-[0_4px_4px_rgba(32,54,76,0.26)]" />;
}

export function PlSheetClose() {
  return <PlCloseIcon size={18} />;
}

/**
 * The KHQR's frame: the letter's blue line and one floret at a corner, all of it
 * outside the white card. The code and its quiet zone are never covered.
 */
export function PlGiftQrFrame() {
  return (
    <span aria-hidden className="pointer-events-none absolute -inset-3 z-10">
      <span className="absolute inset-0 border border-[#426587]" />
      <span className="absolute -inset-1 border border-[#426587]/35" />
      <img src={ART.floret} alt="" className="absolute -right-9 bottom-3 w-[42px] rotate-[20deg] drop-shadow-[0_4px_4px_rgba(32,54,76,0.28)]" />
    </span>
  );
}
