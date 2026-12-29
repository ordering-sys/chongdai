/* eslint-disable @next/next/no-img-element -- static design art, sized by CSS */
import { CloseIcon } from "./icons";
import { ART } from "./palette";
import "./Sheet.css";

/** The shadow of ivy at the edge of the reply and gift sheets. */
export function JadeSheetDecor() {
  return <span aria-hidden className="jg-sheet-shade"><img src={ART.shade} width={460} height={966} alt="" loading="lazy" /></span>;
}

export const JadeCloseIcon = () => <CloseIcon size={20} />;
