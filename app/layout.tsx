import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { fontVariables } from "./fonts";
import { LanguageProvider } from "@/lib/i18n";
import { RouteProgress } from "@/components/ui/RouteProgress";
import { SiteGuard } from "@/components/ui/SiteGuard";
import { ToastProvider } from "@/components/ui/Toast";
import { MotionProvider } from "@/components/motion/Motion";
import { Guide } from "@/modules/guide/components/Guide";
import { PlanPricesProvider } from "@/modules/plans/PlanPricesProvider";
import { getPlanPrices } from "@/modules/plans/server";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  // Absolute base for canonical and Open Graph URLs.
  metadataBase: new URL(SITE_URL),
  applicationName: "Chongdai",
  // Proves to Google Search Console that the site is ours.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
  title: {
    default: "ចងដៃ Chongdai: Digital wedding invitations",
    template: "%s · Chongdai",
  },
  description:
    "Create a Khmer and English wedding or engagement invitation, share one link, and collect RSVPs. Pay once by KHQR.",
};

export const viewport: Viewport = {
  themeColor: "#1A3F22",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const prices = await getPlanPrices();
  return (
    <html lang="km" suppressHydrationWarning className={`${fontVariables} h-full antialiased`}>
      <head>
        {/* Guest text is selected by html[lang]. Set it before the body can paint. */}
        <script>{`try {
          if (/^\\/en(\\/|$)/.test(location.pathname) || localStorage.getItem("chongdai.lang") === "en") document.documentElement.lang = "en";
          if (localStorage.getItem("chongdai.theme") === "dark") document.documentElement.dataset.theme = "dark";
        } catch {}`}</script>
      </head>
      <body className="flex min-h-full flex-col bg-page text-body">
        {/* Off in development, where we need the inspector ourselves. */}
        <SiteGuard enabled={process.env.NODE_ENV === "production"} />
        <Suspense><RouteProgress /></Suspense>
        <LanguageProvider>
          <MotionProvider>
            <ToastProvider>
              <PlanPricesProvider prices={prices}>{children}</PlanPricesProvider>
              {/* Tours started from the chat; they go on from page to page. */}
              <Suspense><Guide /></Suspense>
            </ToastProvider>
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
