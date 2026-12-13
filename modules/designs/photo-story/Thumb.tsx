import type { ThumbSpec } from "../types";

/** Photo Story: a dark fade from the bottom, as over a full-width photo. */
export const photoStoryThumb: ThumbSpec = {
  Decoration: () => (
    <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 rounded-b-md bg-linear-to-t from-black/35 to-transparent" />
  ),
};
