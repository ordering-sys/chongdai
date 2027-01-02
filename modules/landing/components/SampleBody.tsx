"use client";

import { Suspense } from "react";
import { Lotus } from "@/components/invitation/Lotus";
import { PLANS, sampleInvitation, samplePhotos, type Template } from "@/lib/mock-data";
import { GuestInvitation } from "@/modules/designs/guest-design";
import { WithGuestDesign } from "@/modules/designs/guest-designs";

/**
 * The sample couple's whole invitation in any template, with as many sample
 * photos as the template's plan allows (3 on Basic, 6 on Premium). Its design is downloaded when it is shown.
 */
export function SampleBody({ template }: { template: Template }) {
  const invitation = { ...sampleInvitation, templateId: template.id };
  const photos = samplePhotos.slice(0, PLANS[template.tier].maxPhotos);

  return (
    <div inert>
      <Suspense fallback={<div className="flex h-[70dvh] items-center justify-center motion-safe:animate-pulse"><Lotus size={44} color={template.theme.accent} strokeWidth={1.2} /></div>}>
        <WithGuestDesign id={template.theme.layout}>
          <GuestInvitation invitation={invitation} photos={photos} template={template} url="/i/dara-sophea" />
        </WithGuestDesign>
      </Suspense>
    </div>
  );
}
