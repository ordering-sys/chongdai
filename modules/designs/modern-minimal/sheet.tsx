/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { CloseIcon } from "./icons";
import { ART } from "./palette";
import "./Sheet.css";

/** One stem's shadow at the edge of the reply and gift sheets. */
export function JasmineSheetDecor() {
  return <span aria-hidden className="jm-sheet-shade"><img src={ART.sunlight} width={700} height={900} alt="" loading="lazy" /></span>;
}

export const JasmineCloseIcon = () => <CloseIcon size={20} />;
