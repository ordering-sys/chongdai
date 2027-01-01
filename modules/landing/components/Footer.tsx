"use client";

import Link from "next/link";
import { LogoImage } from "@/components/ui/Header";
import { ArrowUpIcon, FacebookIcon, MailIcon, PhoneIcon, PinIcon, SendIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { COMPANY, isPlaceholder } from "@/lib/company";
import { useContent, useLanguage, type Lang } from "@/lib/i18n";
import { landingContent } from "@/modules/landing/content";
import { marketingContent } from "@/modules/marketing/content";
import { localPath, PAGE_PATHS } from "@/modules/marketing/lib/paths";

/**
 * The footer of the home page and the other public pages. `paths`: this page's address in each language.
 * `home`: the home page's address when this is another page, for the links to its sections.
 */
export function Footer({ paths, home = "" }: { paths: Record<Lang, string>; home?: string }) {
  const c = useContent(landingContent);
  const { lang, setLang } = useLanguage();
  const m = useContent(marketingContent);
  const explore = [
    [PAGE_PATHS.templates, m.nav.pages.templates.title],
    [PAGE_PATHS.engagement, m.nav.pages.engagement.title],
    [PAGE_PATHS.gifts, m.nav.pages.gifts.title],
    [PAGE_PATHS.wording, m.nav.pages.wording.title],
  ] as const;
  const product = [
    [`${home}#templates`, c.nav.templates],
    [`${home}#how`, c.nav.how],
    [`${home}#pricing`, c.nav.pricing],
    [`${home}#faq`, c.nav.faq],
  ] as const;
  // "Follow us" stays hidden until a link is set in lib/company.ts.
  const socials = [
    { href: COMPANY.telegram, label: "Telegram", Icon: SendIcon },
    { href: COMPANY.facebook, label: "Facebook", Icon: FacebookIcon },
  ].filter((s) => !isPlaceholder(s.href));
  const link = "flex min-h-11 items-center text-body no-underline transition-colors hover:text-gold-deep active:text-gold-deep lg:min-h-9";
  const heading = "mb-2 text-[13px] font-semibold text-gold-deep";

  return (
    <footer className="glass-light glass-light-end text-sm text-body">
      <div className="mx-auto max-w-[1240px] px-3 pb-3 lg:px-5 lg:pb-6">
        <div className="glass-pane glass-pane-flat rounded-[28px] px-5 pt-8 pb-3 lg:px-12 lg:pt-12 lg:pb-5">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.5fr_0.9fr_1.2fr_1fr_1.3fr] lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div role="img" aria-label="ចងដៃ Chongdai">
              <LogoImage className="-ml-1.5 h-auto w-[180px] lg:w-[210px]" />
            </div>
            <p className="mt-2 max-w-[300px]">{c.hero.badge}</p>
            {socials.length > 0 && (
            <>
            <p className="mt-5 mb-2.5 text-xs font-semibold text-gold-deep">{c.footer.follow}</p>
            <div className="flex gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  className="flex size-11 items-center justify-center rounded-full bg-raised text-heading ring-1 ring-line-strong transition-colors hover:bg-gold hover:text-wine"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            </>
            )}
          </div>

          {/* Product links */}
          <nav aria-label={c.footer.product}>
            <p className={heading}>{c.footer.product}</p>
            <ul>
              {product.map(([href, label]) => (
                <li key={href}><a href={href} className={link}>{label}</a></li>
              ))}
            </ul>
          </nav>

          {/* The other public pages: plain links, so search engines find them from the home page. */}
          <nav aria-label={m.footer.title}>
            <p className={heading}>{m.footer.title}</p>
            <ul>
              {explore.map(([path, label]) => (
                <li key={path}><Link href={localPath(lang, path)} className={link}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          {/* Legal links */}
          <nav aria-label={c.legal.label}>
            <p className={heading}>{c.legal.label}</p>
            <ul>
              <li><Link href="/privacy" className={link}>{c.legal.privacy}</Link></li>
              <li><Link href="/terms" className={link}>{c.legal.terms}</Link></li>
            </ul>
          </nav>

          {/* Contact (company details live in lib/company.ts) */}
          <div className="col-span-2 lg:col-span-1">
            <p className={heading}>{c.footer.contact}</p>
            <ul className="flex flex-col">
              {/* Placeholders in lib/company.ts stay hidden until real details are filled in. */}
              {!isPlaceholder(COMPANY.email) && (
                <li>
                  <a href={`mailto:${COMPANY.email}`} lang="en" className={cn(link, "gap-2.5")}>
                    <MailIcon size={16} className="shrink-0 text-gold-ink" />
                    {COMPANY.email}
                  </a>
                </li>
              )}
              {!isPlaceholder(COMPANY.phone) && (
                <li>
                  <a href={`tel:${COMPANY.phone}`} lang="en" className={cn(link, "gap-2.5")}>
                    <PhoneIcon size={16} className="shrink-0 text-gold-ink" />
                    {COMPANY.phone}
                  </a>
                </li>
              )}
              <li className="flex min-h-11 items-center gap-2.5 lg:min-h-9">
                <PinIcon size={16} className="shrink-0 text-gold-ink" />
                {lang === "km" ? COMPANY.cityKm : COMPANY.cityEn}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-3 border-t border-heading/15 pt-4 text-[13px] text-ink-soft lg:mt-8 lg:flex-row lg:items-center lg:justify-between">
          <div lang="en">© 2026 Chongdai{isPlaceholder(COMPANY.name) ? "" : ` · ${COMPANY.name}`}</div>
          {/* Room for the help chat button, which sits over this corner until the page is wider than the footer. */}
          <div className="flex items-center justify-between gap-5 pr-16 min-[1400px]:pr-0">
            <span>{c.footer.made}</span>
            {/* A real link, so search engines find the other language too. */}
            {lang === "km" ? (
              <Link href={paths.en} lang="en" hrefLang="en" className="flex min-h-11 items-center text-body underline underline-offset-4">English</Link>
            ) : (
              <Link href={paths.km} lang="km" hrefLang="km" onClick={() => setLang("km")} className="flex min-h-11 items-center text-body underline underline-offset-4">ខ្មែរ</Link>
            )}
            <a href="#top" className="flex min-h-11 items-center gap-1.5 font-semibold text-gold-deep no-underline transition-colors hover:text-heading">
              {c.footer.top}
              <ArrowUpIcon size={14} />
            </a>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
}
