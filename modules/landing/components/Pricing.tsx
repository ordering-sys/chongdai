"use client";

import { Reveal } from "@/components/motion/Motion";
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
  const cell = "border-b px-1.5 py-3 text-center lg:px-3 lg:py-[17px]";
  const label = "border-b border-line py-3 pr-2 text-left font-medium lg:py-[17px]";

  return (
    <section id="pricing" className="mx-auto max-w-[1140px] scroll-mt-6 lg:scroll-mt-0 px-5 pt-20 lg:pt-[140px]">
      <Reveal>
        <div className="pb-8 text-center lg:pb-14">
          <LandingHeading className="text-heading">{c.title}</LandingHeading>
          <p className="mt-4 leading-[1.75] text-ink-soft lg:text-lg">{c.sub}</p>
        </div>
        <table className="w-full table-fixed border-separate border-spacing-0 text-[15px] leading-[1.7] lg:text-[17px]">
          <thead>
            <tr>
              <th scope="col" className={cn(label, "w-[38%] align-bottom lg:w-2/5")}>{c.compare.heading}</th>
              <th scope="col" className={cn(cell, "border-line pt-7 align-bottom font-normal lg:pt-9 lg:pb-7")}>
                <PlanHead name={t.tier.basic} note={c.basicTagline} price={basic} noteClass="text-muted" priceClass="text-heading" />
              </th>
              <th scope="col" className={cn(cell, "rounded-t-[80px] border-gold-light/25 bg-band pt-12 text-ivory align-bottom font-normal lg:rounded-t-[160px] lg:pt-20 lg:pb-7")}>
                <PlanHead name={t.tier.premium} note={c.popular} price={premium} noteClass="text-gold-light" priceClass="text-gold-light" />
              </th>
            </tr>
          </thead>
          <tbody>
            {c.compare.rows.map((row, i) => (
              <tr key={row.label}>
                <th scope="row" className={label}>{row.label}</th>
                <td className={cn(cell, "border-line")}>
                  {row.basic ?? <><span aria-hidden className="text-muted">–</span><span className="sr-only">{c.compare.no}</span></>}
                </td>
                <td className={cn(cell, "bg-band font-semibold text-ivory", i === c.compare.rows.length - 1 ? "rounded-b-3xl border-transparent" : "border-gold-light/25")}>
                  {row.premium ?? <><CheckIcon size={21} className="inline text-gold-light" /><span className="sr-only">{c.compare.yes}</span></>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-col gap-3 py-7 lg:flex-row-reverse lg:py-9">
          <ButtonLink href={start} variant="gold" className="min-h-[52px] px-6">{c.startPremium}</ButtonLink>
          <ButtonLink href={start} variant="outline" className="min-h-[52px] px-6">{c.startBasic}</ButtonLink>
        </div>
      </Reveal>

      <Reveal className="mt-6 grid rounded-3xl bg-sand-light lg:mt-10 lg:grid-cols-[1.3fr_1fr]">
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
        <div className="mx-6 flex flex-col items-start border-t border-line-strong py-9 lg:mx-0 lg:my-13 lg:border-t-0 lg:border-l lg:px-13 lg:py-0">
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
      </Reveal>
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
