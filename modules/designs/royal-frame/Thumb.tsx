import type { ThumbSpec } from "../types";

/** Royal Frame: a second ruled border inside the first. */
export const royalFrameThumb: ThumbSpec = {
  Decoration: ({ accent }) => (
    <span aria-hidden className="pointer-events-none absolute inset-[3px] rounded-[4px] border opacity-70" style={{ borderColor: accent }} />
  ),
};
