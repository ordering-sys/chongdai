"use client";

import { ButtonLink } from "@/components/ui/Button";
import { CheckIcon, MailIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { COMPANY, isPlaceholder } from "@/lib/company";
import { useContent, useLanguage } from "@/lib/i18n";
import { landingContent } from "@/modules/landing/content";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";
import { LandingHeading } from "./LandingHeading";

/** Basic and Premium row by row, then what both share, then the Custom plan. */
export function Pricing() {
  const start = useStartHref();
  const c = useContent(landingContent).pricing;
  const { lang, t } = useLanguage();
  const plan = usePlanPrices();
  const basic = plan.priceOf("basic", lang);
  const premium = plan.priceOf("premium", lang);
  const contactHref = `mailto:${COMPANY.email}?subject=${encodeURIComponent("Custom invitation")}`;
  const cell = "px-1.5 py-3 text-center lg:px-3 lg:py-[17px]";
  // Drawn as a background so the line stops short of the door's gold frame.
  const premiumLine = "border-b border-transparent bg-linear-to-r from-gold-light/30 to-gold-light/30 bg-[length:calc(100%-36px)_1px] bg-bottom bg-no-repeat lg:bg-[length:calc(100%-64px)_1px]";
  const label = "border-b border-heading/12 py-3 pr-2 text-left font-medium lg:py-[17px]";

  return (
    <section id="pricing" className="glass-light glass-light-page scroll-mt-6 px-3 pt-20 sm:px-5 lg:scroll-mt-0 lg:pt-[140px]">
      <div className="mx-auto max-w-[1140px]">
      <div data-reveal="" className="[--in-rise:32px]">
        <div data-guide="pricing" className="glass-pane glass-pane-flat relative rounded-[28px] px-3 pt-8 pb-5 lg:p-10">
          {/* On wide screens the title fills the table's empty corner. */}
          <div className="px-2 pb-7 max-lg:text-center lg:absolute lg:top-16 lg:left-10 lg:w-[36%] lg:p-0">
            <LandingHeading className="text-heading">{c.title}</LandingHeading>
            <p className="mt-3 leading-[1.75] text-ink-soft lg:text-lg">{c.sub}</p>
          </div>
          <div className="relative isolate pb-4 lg:pb-0">
            {/* The Premium door stands behind the last column. */}
            <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-[31%] rounded-t-[80px] rounded-b-3xl bg-band shadow-[0_24px_48px_-20px_rgba(4,14,7,0.55)] lg:w-[30%] lg:rounded-t-[160px]">
              <span className="absolute inset-1.5 rounded-t-[74px] rounded-b-[18px] border border-gold/55 lg:inset-2.5 lg:rounded-t-[150px] lg:rounded-b-[14px]" />
            </div>
            <table className="w-full table-fixed border-separate border-spacing-0 text-[15px] leading-[1.7] lg:text-[17px]">
              <thead>
                <tr>
                  <th scope="col" className={cn(label, "w-[38%] align-bottom text-sm text-muted lg:w-2/5 lg:text-[15px]")}>{c.compare.heading}</th>
                  <th scope="col" className={cn(cell, "border-b border-heading/12 pt-7 align-bottom font-normal lg:pt-9 lg:pb-7")}>
                    <PlanHead name={t.tier.basic} note={c.basicTagline} price={basic} noteClass="text-muted" priceClass="text-heading" />
                  </th>
                  <th scope="col" className={cn(cell, premiumLine, "pt-14 align-bottom font-normal text-ivory night:text-footer lg:pt-20 lg:pb-7")}>
                    <PlanHead name={t.tier.premium} note={c.popular} price={premium} noteClass="text-gold-light" priceClass="text-gold-light" />
                  </th>
                </tr>
              </thead>
              <tbody>
                {c.compare.rows.map((row) => (
                  <tr key={row.label} className="group">
                    <th scope="row" className={cn(label, "group-last:border-transparent")}>{row.label}</th>
                    <td className={cn(cell, "border-b border-heading/12 group-last:border-transparent")}>
                      {row.basic ?? <><span aria-hidden className="text-muted">–</span><span className="sr-only">{c.compare.no}</span></>}
                    </td>
                    <td className={cn(cell, premiumLine, "font-semibold text-ivory group-last:bg-none night:text-footer")}>
                      {row.premium ?? <><CheckIcon size={21} className="inline text-gold-light" /><span className="sr-only">{c.compare.yes}</span></>}
                    </td>
                  </tr>
                ))}
              </tbody>
              {/* Each plan's button stands under its own column; phones get them full width below. */}
              <tfoot className="hidden lg:table-footer-group">
                <tr>
                  <td />
                  <td className="px-5 pt-3 pb-8"><ButtonLink href={start} variant="outline" fullWidth className="min-h-[52px]">{c.startBasic}</ButtonLink></td>
                  <td className="px-8 pt-3 pb-8"><ButtonLink href={start} variant="gold" fullWidth className="min-h-[52px]">{c.startPremium}</ButtonLink></td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="mt-6 flex flex-col gap-3 lg:hidden">
            <ButtonLink href={start} variant="gold" className="min-h-[52px] px-6">{c.startPremium}</ButtonLink>
            <ButtonLink href={start} variant="outline" className="min-h-[52px] px-6">{c.startBasic}</ButtonLink>
          </div>
        </div>
      </div>

      <div data-reveal="" className="glass-pane glass-pane-flat mt-5 grid rounded-[28px] lg:mt-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="px-6 py-9 lg:px-13 lg:py-13">
          <h3 className="mb-3 text-[19px] leading-[1.7] font-semibold">{c.compare.both}</h3>
          <ul className="grid gap-x-5 gap-y-2.5 leading-[1.7] sm:grid-cols-2">
            {c.shared.map((item) => (
              <li key={item} className="flex gap-2.5">
                <CheckIcon size={18} className="mt-1 shrink-0 text-gold-ink" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-6 flex flex-col items-start border-t border-heading/15 py-9 lg:mx-0 lg:my-13 lg:border-t-0 lg:border-l lg:px-13 lg:py-0">
          <h3 className="text-[19px] leading-[1.7] font-semibold">
            {c.custom.name} · <span className="text-gold-deep">{c.custom.price}</span>
          </h3>
          <p className="mt-2 leading-[1.75] text-ink-soft">{c.custom.summary}</p>
          <p className="mt-1 mb-4 text-[15px] leading-[1.7] font-semibold">{c.custom.priceNote}</p>
          {!isPlaceholder(COMPANY.email) && (
            <ButtonLink href={contactHref} variant="outline" className="mt-auto px-6">
              <MailIcon size={16} />
              {c.custom.cta}
            </ButtonLink>
          )}
        </div>
      </div>
      </div>
    </section>
  );
}

function PlanHead({ name, note, price, noteClass, priceClass }: {
  name: string; note: string; price: { usd: string; riel: string }; noteClass: string; priceClass: string;
}) {
  return (
    <>
      <span className="block text-base font-semibold lg:text-lg">{name}</span>
      <span className={cn("block text-[13px] lg:text-sm", noteClass)}>{note}</span>
      <span className={cn("my-1.5 block font-serif text-[36px] lining-nums leading-[1.15] font-bold lg:text-[68px]", priceClass)}>{price.usd}</span>
      <span className="block text-[13px] whitespace-nowrap lg:text-sm">{price.riel}</span>
    </>
  );
}
