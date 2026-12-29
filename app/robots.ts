import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Guest invitations (/i/…) are deliberately not listed here. They carry a `noindex` tag, which a search
 * engine can only obey if it may open the page, and Telegram and Messenger must open them for link previews.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/app/", "/api/", "/auth/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
