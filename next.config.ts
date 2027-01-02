import type { NextConfig } from "next";

/** Other sites can't show ours in a frame (clickjacking and copies). Our own `/preview` frame still works. */
const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

/**
 * Bots that get a page made fresh for them instead of the cached one. This is Next's own list without the chat apps
 * (Telegram's bot calls itself "like TwitterBot"): they give up on a slow page and then show a bare link.
 * The cached pages already have the link preview tags in their <head>.
 */
const htmlLimitedBots =
  /[\w-]+-Google|Google-[\w-]+|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|Yeti|googleweblight/i;

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  htmlLimitedBots,
  // Read from disk by modules/guest/server/link-preview.tsx, so they must be deployed with it.
  outputFileTracingIncludes: { "/i/**": ["./assets/fonts/*", "./assets/link-previews/*"] },
  partialPrefetching: true,
  // Never ship readable source code to the browser.
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
