"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { EVENT_TYPE_IDS, eventForm, eventType, type EventType } from "@/lib/event-types";
import { useContent, useLanguage } from "@/lib/i18n";
import { sampleInvitation } from "@/lib/mock-data";
import { GUEST_TITLES, inviteMessage } from "@/modules/guest/lib/greeting";
import { LandingHeading } from "@/modules/landing/components/LandingHeading";
import { inviteSentence, marketingContent } from "@/modules/marketing/content";
import { localPath, PAGE_PATHS } from "@/modules/marketing/lib/paths";
import { WRAP } from "./parts";
import { SitePage } from "./SitePage";

const TITLES = ["he", "lok_chumteav", "mr", "mrs", "miss", "teacher_m", "teacher_f"] as const;
/** This guide is about couples (both families, two names); a birthday is worded differently. */
const COUPLE_EVENTS = EVENT_TYPE_IDS.filter((id) => eventForm(id) === "couple");
const SECTIONS = ["sentence", "titles", "parents", "program", "message", "check"] as const;

const CELL = "border-b border-line px-3 py-3 text-left align-top leading-[1.8] first:pl-0";
const HEAD = "border-b border-line-strong px-3 py-3 text-left text-[13px] font-semibold text-muted first:pl-0";

/** The guide to an invitation's words. Its Khmer comes from the invitations themselves, so the two never differ. */
export function WordingPage() {
  const c = useContent(marketingContent).wording;
  const { lang } = useLanguage();
  const [event, setEvent] = useState<EventType>("wedding");
  const [copied, setCopied] = useState(false);
  const sentence = inviteSentence(event);
  const { parents, schedule } = sampleInvitation;
  const [messageKm, messageEn] = inviteMessage(
    { title: "mr", nameKm: sampleInvitation.groomKm, nameEn: sampleInvitation.groomEn, companion: "family" },
    { km: "ដារ៉ា និង សុភា", en: "Dara & Sophea" }, "wedding", "",
  ).split("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${sentence.km}\n${sentence.en}`);
      setCopied(true);
    } catch {
      // Copying is blocked in some in-app browsers; the text can still be selected.
    }
  };

  return (
    <SitePage path={PAGE_PATHS.wording}>
      <article className={cn(WRAP, "pt-10 pb-16 lg:pt-16 lg:pb-24")}>
        <LandingHeading as="h1" size="hero" className="max-w-[860px] text-heading">{c.title}</LandingHeading>
        <p className="mt-5 max-w-[760px] text-lg leading-[1.75] text-ink-soft">{c.lead}</p>

        <div className="mt-10 flex flex-col gap-x-20 gap-y-10 lg:mt-14 lg:flex-row lg:items-start">
          <nav aria-labelledby="on-this-page" className="shrink-0 lg:sticky lg:top-28 lg:w-[240px]">
            <p id="on-this-page" className="mb-1 text-sm font-semibold text-gold-deep">{c.onPage}</p>
            <ul>
              {SECTIONS.map((id) => (
                <li key={id}><a href={`#${id}`} className="flex min-h-11 items-center text-[15px] leading-[1.6] text-heading no-underline hover:text-gold-deep hover:underline lg:min-h-10">{c[id].title}</a></li>
              ))}
            </ul>
          </nav>

          <div className="flex max-w-[760px] min-w-0 grow flex-col gap-14 leading-[1.8]">
            <Section id="sentence" title={c.sentence.title} body={c.sentence.body}>
              <div className="mt-5 rounded-card bg-hero p-5 lg:p-7">
                <div role="group" className="flex flex-wrap gap-2.5">
                  {COUPLE_EVENTS.map((e) => (
                    <button
                      key={e}
                      type="button"
                      aria-pressed={e === event}
                      onClick={() => { setEvent(e); setCopied(false); }}
                      className={cn(
                        "min-h-11 cursor-pointer rounded-card border-[1.5px] px-5 text-sm leading-[1.6] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                        e === event ? "border-heading bg-heading text-page" : "border-line-strong text-heading hover:bg-sand-light",
                      )}
                    >
                      {eventType(e)[lang]}
                    </button>
                  ))}
                </div>
                <p lang="km" className="mt-5 text-lg leading-[2] text-heading">{sentence.km}</p>
                <p lang="en" className="mt-3 text-ink-soft">{sentence.en}</p>
                <Button onClick={copy} className="mt-5 leading-[1.7]"><span aria-live="polite">{copied ? c.copied : c.copy}</span></Button>
              </div>
            </Section>

            <Section id="titles" title={c.titles.title} body={c.titles.body}>
              <p className="mt-3">
                <span lang="km" className="font-semibold text-heading">លោក សុខ ដារ៉ា និងក្រុមគ្រួសារ</span>
                <br />
                <span lang="en" className="text-muted">Mr. Sok Dara and family</span>
              </p>
              <table className="mt-4 w-full border-collapse">
                <thead><tr><th scope="col" className={HEAD}>{c.titles.km}</th><th scope="col" className={HEAD}>{c.titles.en}</th><th scope="col" className={HEAD}>{c.titles.use}</th></tr></thead>
                <tbody>
                  {TITLES.map((id) => (
                    <tr key={id}>
                      <th scope="row" lang="km" className={cn(CELL, "font-semibold whitespace-nowrap text-heading")}>{GUEST_TITLES[id].km}</th>
                      <td lang="en" className={CELL}>{GUEST_TITLES[id].en}</td>
                      <td className={CELL}>{c.uses[id]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Section>

            <Section id="parents" title={c.parents.title} body={c.parents.body}>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                {(["groom", "bride"] as const).map((side) => (
                  <div key={side}>
                    <h3 className="text-[15px] font-semibold text-gold-deep">{c.parents[side]}</h3>
                    <p lang="km" className="mt-1 text-lg leading-[1.9] text-heading">{parents[side].fatherKm}<br />{parents[side].motherKm}</p>
                    <p lang="en" className="mt-1 text-muted">{parents[side].fatherEn}<br />{parents[side].motherEn}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="program" title={c.program.title} body={c.program.body}>
              <table className="mt-4 w-full border-collapse">
                <thead><tr><th scope="col" className={HEAD}>{c.titles.km}</th><th scope="col" className={HEAD}>{c.titles.en}</th></tr></thead>
                <tbody>
                  {schedule.map((s) => (
                    <tr key={s.titleEn}>
                      <th scope="row" lang="km" className={cn(CELL, "font-semibold text-heading")}>{s.titleKm}</th>
                      <td lang="en" className={CELL}>{s.titleEn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Section>

            <Section id="message" title={c.message.title} body={c.message.body}>
              <div className="mt-5 max-w-[560px] rounded-[4px_18px_18px_18px] bg-sand px-5 py-4">
                <p lang="km" className="leading-[1.95]">{messageKm}</p>
                <p lang="en" className="mt-2">{messageEn}</p>
              </div>
              <p className="mt-4 text-ink-soft">{c.message.note}</p>
            </Section>

            <Section id="check" title={c.check.title}>
              <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-gold">
                {c.check.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Section>

            <section className="rounded-card bg-band px-6 py-8 text-white lg:px-8">
              <Heading>{c.cta.title}</Heading>
              <p className="mt-2 text-white/85">{c.cta.body}</p>
              <ButtonLink href={localPath(lang, PAGE_PATHS.templates)} variant="gold" className="mt-5 leading-[1.7]">{c.cta.button}</ButtonLink>
            </section>
          </div>
        </div>
      </article>
    </SitePage>
  );
}

/** Smaller than the landing page's section titles: this page is for reading. */
function Heading({ className, children }: { className?: string; children: React.ReactNode }) {
  const { lang } = useLanguage();
  return (
    <h2 className={cn("font-bold text-balance", lang === "km" ? "font-khmer-serif text-[23px] leading-[1.7] lg:text-[28px]" : "font-serif text-[28px] leading-[1.2] lg:text-[34px]", className)}>
      {children}
    </h2>
  );
}

function Section({ id, title, body, children }: { id: string; title: string; body?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <Heading className="text-heading">{title}</Heading>
      {body && <p className="mt-3">{body}</p>}
      {children}
    </section>
  );
}
