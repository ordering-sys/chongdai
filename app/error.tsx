"use client";

import { ErrorScreen } from "@/modules/landing/components/ErrorScreen";

export default function Error(props: { error: unknown; retry: () => void }) {
  return <ErrorScreen {...props} />;
}
