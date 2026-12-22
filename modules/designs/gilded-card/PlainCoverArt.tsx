import { CarvedDoorLeaf } from "./carving";
import { NIGHT } from "./night";
import { DoorPull } from "./tie";

/**
 * Basic's still "tap to open" cover: the two carved door leaves, closed, on navy
 * lacquer, laid out as the Premium doors are (each leaf inset 4 px, either side
 * of a fine gold seam), so the silk tie meets their ring pulls the same way. No
 * motion (the animated opening is Premium). The card hanging from the tie
 * (`GildedCoverCard`, ./cover) is the cover's content.
 */
export function GildedCoverFrame({ accent }: { accent: string }) {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(ellipse 120% 40% at 50% 0%, rgba(246,223,164,0.18), transparent 70%), linear-gradient(180deg, #121A2E, ${NIGHT} 50%, #2A3350)` }}>
      <span className="absolute inset-y-1 right-[calc(50%+1px)] left-1"><CarvedDoorLeaf side="left" accent={accent} /><DoorPull side="left" motion="still" /></span>
      <span className="absolute inset-y-1 right-1 left-[calc(50%+1px)]"><CarvedDoorLeaf side="right" accent={accent} /><DoorPull side="right" motion="still" /></span>
      <span className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2" style={{ background: accent }} />
    </span>
  );
}
