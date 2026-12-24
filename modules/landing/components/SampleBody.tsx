import { PLANS, sampleInvitation, samplePhotos, type Template } from "@/lib/mock-data";
import { InvitationBody } from "@/modules/guest/components/InvitationBody";

/**
 * The sample couple's whole invitation in any template, with as many sample
 * photos as the template's plan allows (3 on Basic, 6 on Premium).
 */
export function SampleBody({ template }: { template: Template }) {
  const invitation = { ...sampleInvitation, templateId: template.id };
  const photos = samplePhotos.slice(0, PLANS[template.tier].maxPhotos);

  return (
    <div inert>
      <InvitationBody invitation={invitation} photos={photos} template={template} url="/i/dara-sophea" />
    </div>
  );
}
