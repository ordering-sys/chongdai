import { PAVILION_PAGE } from "@/modules/designs/pavilion/art";
import type { Invitation } from "@/lib/mock-data";
import { shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { PvLivingCover } from "./LivingCover";
import { PvCoverShot } from "./motion";
import { PavilionSections } from "./Sections";

/** Blush Pavilion layout: the Canva cover, then one framed Canva page per section. */
export function PavilionLayout(props: LayoutProps) {
  return (
    <div className="pv-theme pb-28" style={{ background: PAVILION_PAGE }}>
      <PavilionCover invitation={props.invitation} />
      <PavilionSections {...props} />
    </div>
  );
}

/**
 * Blush Pavilion cover: the Canva design as a living painting, with live names
 * and dates at the design's positions. Photos appear in the gallery instead.
 */
function PavilionCover({ invitation: inv }: { invitation: Invitation }) {
  return (
    <section className="relative">
      <h1 className="sr-only">
        <span lang="km">{inv.groomKm} &amp; {inv.brideKm}</span><span className="lang-sep"> · </span><span lang="en">{shortName(inv.groomEn)} &amp; {shortName(inv.brideEn)}</span>
      </h1>
      {/* An opening shot: the painting comes alive in layers (boughs, light, dust, petals), foreground
          blossoms pull into focus, then the camera moves in towards the pavilion as the guest scrolls. */}
      <PvCoverShot>
        <PvLivingCover groomEn={inv.groomEn} brideEn={inv.brideEn} groomKm={inv.groomKm} brideKm={inv.brideKm} eventDate={inv.eventDate} />
      </PvCoverShot>
    </section>
  );
}
