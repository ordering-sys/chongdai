import { PAVILION_PAGE } from "@/modules/designs/pavilion/art";
import { PavilionCanvaCover } from "@/modules/designs/pavilion/Cover";
import type { Invitation } from "@/lib/mock-data";
import { GuestParallax, GuestReveal } from "@/modules/guest/components/reveal";
import { shortName } from "@/modules/guest/components/sections";
import type { LayoutProps } from "../types";
import { PavilionSections } from "./Sections";

/** Blush Pavilion layout: the Canva cover, then one framed Canva page per section. */
export function PavilionLayout(props: LayoutProps) {
  return (
    <div className="pb-28" style={{ background: PAVILION_PAGE }}>
      <PavilionCover invitation={props.invitation} />
      <PavilionSections {...props} />
    </div>
  );
}

/**
 * Blush Pavilion cover: the Canva design (artwork image with live names and
 * dates at the design's positions). Photos appear in the gallery instead.
 */
function PavilionCover({ invitation: inv }: { invitation: Invitation }) {
  return (
    <section className="relative">
      <h1 className="sr-only">
        <span lang="km">{inv.groomKm} &amp; {inv.brideKm}</span> · <span lang="en">{shortName(inv.groomEn)} &amp; {shortName(inv.brideEn)}</span>
      </h1>
      {/* As the guest scrolls on, the cover sinks at a third of the page's speed and dims under the first page. */}
      <GuestParallax range="leave" speed={33} fadeOut>
        <GuestReveal onMount variant="fadeIn" delay={0.3}>
          <PavilionCanvaCover groomEn={inv.groomEn} brideEn={inv.brideEn} eventDate={inv.eventDate} scrollHint priority />
        </GuestReveal>
      </GuestParallax>
    </section>
  );
}
