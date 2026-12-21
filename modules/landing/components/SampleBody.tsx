import { sampleInvitation, samplePhotos, type Template } from "@/lib/mock-data";
import { InvitationBody } from "@/modules/guest/components/InvitationBody";

export function SampleBody({ template }: { template: Template }) {
  const sapphire = template.theme.layout === "sapphire-night";
  const invitation = { ...sampleInvitation, templateId: template.id };

  return (
    <div inert>
      <InvitationBody invitation={invitation} photos={sapphire ? samplePhotos : []} template={template} url="/i/dara-sophea" />
    </div>
  );
}
