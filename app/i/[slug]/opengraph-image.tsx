import { LINK_PREVIEW_SIZE, linkPreviewImage } from "@/modules/guest/server/link-preview";
import { publishedSlugs } from "@/modules/guest/server/published";

export const alt = "Chongdai invitation";
export const size = LINK_PREVIEW_SIZE;
export const contentType = "image/jpeg";

export function generateStaticParams() {
  return publishedSlugs();
}

/** The link preview picture for Telegram, WhatsApp and Messenger. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return linkPreviewImage((await params).slug);
}
