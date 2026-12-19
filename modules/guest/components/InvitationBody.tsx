import { InvitationLayout } from "@/modules/designs/layouts";
import type { LayoutProps } from "@/modules/designs/types";

/**
 * The guest invitation page: renders the template's design (`modules/designs/<id>/Layout.tsx`);
 * every design gets the same props. `guest-one-lang` shows it in one language, the one picked
 * with the KH/EN toggle (also in the host app's previews); `contents` keeps it out of the layout.
 */
export function InvitationBody(props: LayoutProps) {
  return (
    <div className="guest-one-lang contents">
      <InvitationLayout {...props} />
    </div>
  );
}
