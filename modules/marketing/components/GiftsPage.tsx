"use client";

import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber } from "@/lib/khmer";
import { LandingHeading } from "@/modules/landing/components/LandingHeading";
import { landingContent } from "@/modules/landing/content";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { marketingContent } from "@/modules/marketing/content";
import { PAGE_PATHS } from "@/modules/marketing/lib/paths";
import { OpenFaq, WRAP } from "./parts";
import { SitePage } from "./SitePage";

export function GiftsPage() {
  const c = useContent(marketingContent).gifts;
  const create = useContent(landingContent).create;
  const { lang } = useLanguage();
  const start = useStartHref();

  return (
    <SitePage path={PAGE_PATHS.gifts}>
      <section className="mt-3 bg-hero">
        <div className={cn(WRAP, "flex flex-col gap-x-16 pt-12 lg:flex-row lg:items-center lg:justify-between lg:pt-16")}>
          <div className="max-w-[620px] pb-12 lg:pb-16">
            {lang === "en" && <p lang="km" className="mb-2 font-khmer-serif text-2xl leading-[1.8] font-bold text-gold-deep">ចំណងដៃតាម KHQR</p>}
            <LandingHeading as="h1" size="hero" className="text-heading">{c.title}</LandingHeading>
            <p className="mt-5 max-w-[520px] text-[17px] leading-[1.75] text-ink-soft">{c.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href={start} className="leading-[1.7]">{create}</ButtonLink>
              <a href="#ledger" className="flex min-h-12 items-center rounded-card border-[1.5px] border-heading px-5 text-[15px] leading-[1.7] font-semibold text-heading no-underline transition-colors hover:bg-heading/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">{c.seeLedger}</a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[380px] shrink-0 overflow-hidden rounded-t-[190px] bg-hero-door px-16 pt-24 pb-9 text-center text-white lg:mx-0">
            <span aria-hidden className="door-line !bottom-0 !border-b-0" />
            <Image src="/sample/khqr.svg" alt={c.qrAlt} width={290} height={400} unoptimized className="relative mx-auto h-auto w-full max-w-[250px]" />
            <p className="relative mt-4 text-[15px] leading-[1.7]">{c.thanks}</p>
          </div>
        </div>
      </section>

      <section className={cn(WRAP, "py-16 lg:py-24")}>
        <LandingHeading className="text-heading">{c.how}</LandingHeading>
        <ol className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-3">
          {c.steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-gold pt-4">
              <h3 className="text-lg leading-[1.7] font-semibold">{formatNumber(i + 1, lang)}. {s.title}</h3>
              <p className="mt-1 leading-[1.75] text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-[640px] leading-[1.75] text-ink-soft">{c.optional}</p>
      </section>

      <section id="ledger" className="scroll-mt-24 bg-sand-light">
        <div className={cn(WRAP, "flex flex-col gap-x-16 gap-y-10 py-16 lg:flex-row lg:items-center lg:py-24")}>
          <div className="lg:w-[42%] lg:shrink-0">
            <LandingHeading className="text-heading">{c.ledger}</LandingHeading>
            <p className="mt-4 leading-[1.75] text-ink-soft">{c.ledgerBody}</p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 leading-[1.7] marker:text-gold">
              {c.ledgerItems.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="mt-4 font-semibold">{c.ledgerPrivate}</p>
          </div>
          <div className="min-w-0 grow">
            <div className="overflow-x-auto rounded-card bg-raised shadow-card">
              <table className="w-full min-w-[500px] border-collapse text-[15px] leading-[1.7]">
                <thead>
                  <tr>{c.cols.map((col, i) => <th key={col} scope="col" className={cn("border-b border-line-strong px-4 py-3 text-[13px] font-semibold text-muted", i === 3 ? "text-right" : "text-left")}>{col}</th>)}</tr>
                </thead>
                <tbody>
                  {c.rows.map(([name, side, gift, amount]) => (
                    <tr key={name} className="border-b border-line last:border-0">
                      <th scope="row" className="px-4 py-3 text-left font-semibold">{name}</th>
                      <td className="px-4 py-3">{side}</td>
                      <td className="px-4 py-3">{gift}</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap tabular-nums">{amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-muted">{c.example}</p>
          </div>
        </div>
      </section>

      <OpenFaq title={c.faqTitle} items={c.faq} />
    </SitePage>
  );
}
