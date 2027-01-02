import { sampleInvitation } from "@/lib/mock-data";
import { LINK_PREVIEW_SIZE, linkPreviewImage } from "@/modules/guest/server/link-preview";
import { SAMPLE_GUEST_CODE } from "@/modules/guest/server/published";

export const alt = "Chongdai invitation";
export const size = LINK_PREVIEW_SIZE;
export const contentType = "image/jpeg";

export function generateStaticParams() {
  return [{ slug: sampleInvitation.slug, code: SAMPLE_GUEST_CODE }];
}

/** The link preview picture of a personal link: the invitation's, with the guest's name on it. */
export default async function Image({ params }: { params: Promise<{ slug: string; code: string }> }) {
  const { slug, code } = await params;
  return linkPreviewImage(slug, code);
}
