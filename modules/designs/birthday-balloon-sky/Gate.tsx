import type { ReactNode } from "react";
import { eventType } from "@/lib/event-types";
import type { Invitation, Template } from "@/lib/mock-data";
import { BasketBack, BasketFront, Canopy, Loop, Rabbit } from "./Basket";
import { Balloons, Cords, Flock } from "./Party";
import { longName } from "./text";

/**
 * The closed cover over the first view: two bunches of balloons, a clear band of cloth in the valley between them, and
 * the satin loop with its tag. `still`: a picture of it for previews, with its own sky and basket.
 */
export function Gate({
  invitation,
  template,
  greeting,
  opening,
  still,
}: {
  invitation: Invitation;
  template: Template;
  greeting?: ReactNode;
  opening?: boolean;
  still?: boolean;
}) {
  const type = eventType(template.eventType);
  return (
    <>
      {still && (
        <>
          <span aria-hidden className="bs-gate-sky" />
          <Canopy />
          <span aria-hidden className="bs-rig">
            <BasketBack />
            <Rabbit />
          </span>
        </>
      )}
      <span className="bs-rig" data-long={longName(invitation) || undefined}>
        <Balloons t={0} rising={opening} />
        {/* The cords once more, behind the cloth: the ones in front are only seen from the rail down (opening.css). */}
        <span className="bs-behind">
          <Cords t={0} rising={opening} />
        </span>
        <span className="bs-band">
          <span className="bs-band-cloth">
            <span lang="km" className="font-moul">
              {type.headingKm}
            </span>
            <span lang="en" className="font-serif">
              {type.headingEn}
            </span>
            {greeting}
          </span>
        </span>
        {opening && <Flock />}
        <BasketFront />
        <span className="bs-before">
          <Cords t={0} rising={opening} />
        </span>
        <Loop />
        <span className="bs-ask">
          <span lang="km">បើកលិខិតអញ្ជើញ</span>
          <span lang="en">Open invitation</span>
        </span>
      </span>
    </>
  );
}
