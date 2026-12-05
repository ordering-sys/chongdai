import { InvitationLayout, layoutIdFor, type LayoutProps } from "./layouts";

/**
 * The guest invitation page. Picks the template's layout (see `layouts/`) and
 * renders it; every layout gets the same props.
 */
export function InvitationBody(props: LayoutProps) {
  return <InvitationLayout layout={layoutIdFor(props.template)} {...props} />;
}
