import type { ThumbSpec } from "../types";
import { PALM_FIBRES, PALM_PAPER, ScrollRoller } from "./art";

/** Palm-Leaf Scroll: palm-leaf paper with a roller at the top and bottom. */
export const palmScrollThumb: ThumbSpec = {
  frameStyle: { background: `${PALM_FIBRES}, ${PALM_PAPER}` },
  Decoration: ({ accent }) => (
    <>
      <ScrollRoller small color={accent} className="absolute inset-x-0 -top-0.5" />
      <ScrollRoller small color={accent} className="absolute inset-x-0 -bottom-0.5" />
    </>
  ),
};
