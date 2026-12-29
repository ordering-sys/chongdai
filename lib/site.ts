/**
 * The site's public address, without a trailing slash. Search engines get it in canonical links and the
 * sitemap, so a wrong value hides the site: if NEXT_PUBLIC_SITE_URL is missing on Vercel, use its production domain.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/+$/, "");
