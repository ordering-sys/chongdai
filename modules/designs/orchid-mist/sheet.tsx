/* eslint-disable @next/next/no-img-element -- static design art */
import "./Sheet.css";
import { OmCloseIcon } from "./icons";
import { ART } from "./palette";

/** An orchid spray laid over the top corner of the reply and gift sheets (Sheet.css is the page itself). */
export function OmSheetDecor() {
  return <img src={ART.cascadeSmall} alt="" aria-hidden className="pointer-events-none absolute -top-7 -left-9 w-[108px] drop-shadow-[0_7px_8px_rgba(28,53,43,0.22)]" />;
}

export function OmSheetClose() {
  return <OmCloseIcon size={19} />;
}

/**
 * The KHQR's frame: a champagne line and flowers at two opposite corners, all
 * of it outside the white card. The code and its quiet zone are never covered,
 * so it scans as the host made it.
 */
export function OmGiftQrFrame() {
  return (
    <span aria-hidden className="pointer-events-none absolute -inset-3 z-10">
      <span className="absolute inset-0 rounded-[16px] border border-[#B99D70]" />
      <img src={ART.sprigA} alt="" className="absolute top-[-21px] left-[-14px] w-[104px] rotate-[4deg]" />
      <img src={ART.bloom} alt="" className="absolute -top-7 -left-7 w-[42px] drop-shadow-[0_4px_4px_rgba(28,53,43,0.28)]" />
      <img src={ART.sprigA} alt="" className="absolute right-[-14px] bottom-[-21px] w-[104px] rotate-[184deg]" />
      <img src={ART.bud} alt="" className="absolute -right-4 -bottom-5 w-[22px] rotate-[150deg]" />
    </span>
  );
}
