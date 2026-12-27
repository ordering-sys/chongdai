import type { Metadata } from "next";
import { PreviewPage } from "@/modules/guest/components/PreviewPage";

export const metadata: Metadata = { title: "Preview", robots: { index: false, follow: false } };

/** Shown only inside the editor's tablet and computer frames (`DevicePreview`), which send it the draft. */
export default function Page() {
  return <PreviewPage />;
}
