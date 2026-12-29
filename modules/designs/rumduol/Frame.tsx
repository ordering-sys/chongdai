import type { ReactNode } from "react";
import { Rod } from "./text";

/** "The Woven Border": a print on a slim paper mat inside a palm-leaf surround. A blind's rail lies along its top, and a knot ties each lower corner. The photograph keeps its own shape and colours. */
export const Frame = ({ children }: { children: ReactNode }) => (
  <span className="rd-frame">
    <span aria-hidden className="rd-gleam"><i /></span>
    <span className="rd-mat">{children}</span>
    <Rod rail />
    <i aria-hidden data-at="bl" /><i aria-hidden data-at="br" />
  </span>
);
