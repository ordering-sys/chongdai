"use client";

import { useLanguage } from "@/lib/i18n";
import { Footer } from "@/modules/landing/components/Footer";
import { SiteHeader } from "@/modules/landing/components/SiteHeader";
import { useAnchorScroll } from "@/modules/landing/hooks/useAnchorScroll";
import { localPath } from "@/modules/marketing/lib/paths";

/** Navbar and footer around every public page beside the home page. `path`: the page's Khmer address. */
export function SitePage({ path, children }: { path: string; children: React.ReactNode }) {
  const { lang } = useLanguage();
  const onClick = useAnchorScroll();
  const home = localPath(lang, "/");
  return (
    <div id="top" onClick={onClick} className="bg-page text-body [&_:is(a,button)]:touch-manipulation">
      <SiteHeader path={path} home={home} />
      <main lang={lang}>{children}</main>
      <Footer paths={{ km: path, en: localPath("en", path) }} home={home} />
    </div>
  );
}
