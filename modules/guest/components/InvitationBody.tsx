import { InvitationLayout } from "@/modules/designs/layouts";
import type { LayoutProps } from "@/modules/designs/types";

/**
 * The guest invitation page: renders the template's design (`modules/designs/<id>/Layout.tsx`);
 * every design gets the same props.
 */
export function InvitationBody(props: LayoutProps) {
  return <InvitationLayout {...props} />;
}
