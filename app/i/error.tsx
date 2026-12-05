"use client";

import { InvitationError } from "@/modules/guest/components/InvitationError";

export default function Error(props: { error: unknown; retry: () => void }) {
  return <InvitationError {...props} />;
}
