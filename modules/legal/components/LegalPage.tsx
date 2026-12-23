"use client";

import Link from "next/link";
import { Reveal } from "@/components/motion/Motion";
import { Header } from "@/components/ui/Header";
import { cn } from "@/lib/cn";
import { COMPANY, LEGAL_UPDATED } from "@/lib/company";
import { useContent, useLanguage, type Lang } from "@/lib/i18n";
import { formatDayMonth, toKhmerNumerals } from "@/lib/khmer";
import { legalUi } from "@/modules/legal/content";

/** A photo used under an open licence: what it shows here, then its own title, author and licence. */
export type PhotoCredit = { use: string; title: string; href: string; author: string; licence: string; licenceHref: string };

/** A paragraph, a bullet list, photo credits, or a paragraph ending in a link. */
export type LegalBlock = string | { list: string[] } | { credits: PhotoCredit[] } | { text: string; link: { label: string; href: string } };

export type LegalDoc = {
  title: string;
  intro: string;
  sections: { heading: string; body: LegalBlock[] }[];
};

type Kind = "privacy" | "terms";

const OTHER: Record<Kind, { href: string; kind: Kind }> = {
  privacy: { href: "/terms", kind: "terms" },
  terms: { href: "/privacy", kind: "privacy" },
};

function formatUpdated(date: string, lang: Lang) {
  const year = date.slice(0, 4);
  return `${formatDayMonth(date, lang)} ${lang === "km" ? `ឆ្នាំ${toKhmerNumerals(year)}` : year}`;
}

function OutLink({ href, newTab, children }: { href: string; newTab: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-maroon underline">
      {children}
      <span aria-hidden> ↗</span>
      <span className="sr-only"> {newTab}</span>
    </a>
  );
}

function Block({ block, newTab }: { block: LegalBlock; newTab: string }) {
  if (typeof block === "string") return <p>{block}</p>;
  if ("list" in block) {
    return (
      <ul className="list-disc space-y-1.5 pl-5 marker:text-gold">
        {block.list.map((item) => <li key={item}>{item}</li>)}
      </ul>
    );
  }
  if ("credits" in block) {
    return (
      <ul className="list-disc space-y-3 pl-5 wrap-anywhere marker:text-gold">
        {block.credits.map((c) => (
          <li key={c.href}>
            {c.use}
            <br />
            <OutLink href={c.href} newTab={newTab}><span lang="mul">{c.title}</span></OutLink>, <span lang="mul">{c.author}</span>,{" "}
            <OutLink href={c.licenceHref} newTab={newTab}>{c.licence}</OutLink>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      {block.text} <OutLink href={block.link.href} newTab={newTab}>{block.link.label}</OutLink>
    </p>
  );
}

/** Privacy Policy and Terms of Service: plain host-app styling, no ornaments. */
export function LegalPage({ kind, content }: { kind: Kind; content: Record<Lang, LegalDoc> }) {
  const { lang } = useLanguage();
  const doc = useContent(content);
  const ui = useContent(legalUi);
  const other = OTHER[kind];
  // Both titles stay visible so a reader of either language knows what the page is.
  const otherLang: Lang = lang === "km" ? "en" : "km";
  const altTitle = content[otherLang].title;

  return (
    <>
      <Header />
      <main lang={lang} className="mx-auto w-full max-w-2xl px-5 pt-8 pb-14 text-[15px] leading-[1.75] lg:pt-12">
        <Reveal onMount>
        <h1 className={cn("text-maroon", lang === "km" ? "font-moul text-[22px] leading-[1.8] font-normal" : "font-serif text-[30px] leading-[1.3] font-bold")}>
          {doc.title}
        </h1>
        <p lang={otherLang} className="mt-1 text-sm text-muted">{altTitle} · {ui.langHint}</p>
        <p className="mt-3 text-[13px] text-muted">
          {ui.updated} {formatUpdated(LEGAL_UPDATED, lang)}
        </p>

        <p className="mt-6">{doc.intro}</p>
        </Reveal>

        {/* Anchors are numbered, not named, so a link works in both languages (e.g. /privacy#section-5). */}
        <nav aria-labelledby="legal-contents" className="mt-6 rounded-card bg-ivory px-4 py-3">
          <h2 id="legal-contents" className="text-sm font-bold">{ui.contents}</h2>
          <ol className="mt-1 text-sm">
            {doc.sections.map((section, i) => (
              <li key={section.heading}>
                <a href={`#section-${i + 1}`} className="flex min-h-11 items-center text-maroon underline-offset-2 hover:underline">
                  {lang === "km" ? toKhmerNumerals(i + 1) : i + 1}. {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {doc.sections.map((section, i) => (
          <section key={section.heading} id={`section-${i + 1}`} className="mt-8 scroll-mt-20">
            <h2 className="mb-2 text-[17px] font-bold text-charcoal">
              {lang === "km" ? toKhmerNumerals(i + 1) : i + 1}. {section.heading}
            </h2>
            <div className="space-y-3">
              {section.body.map((block, j) => <Block key={j} block={block} newTab={ui.newTab} />)}
            </div>
          </section>
        ))}

        <section className="mt-10 border-t border-line pt-6">
          <h2 className="mb-1 text-[17px] font-bold">{ui.contactTitle}</h2>
          <p className="text-muted">{ui.contactBody[kind]}</p>
          <p className="mt-2">
            <a href={`mailto:${COMPANY.email}`} className="inline-flex min-h-11 items-center font-semibold text-maroon underline">
              {COMPANY.email}
            </a>
          </p>
          <p className="text-[13px] text-muted">
            {COMPANY.name} · {lang === "km" ? COMPANY.cityKm : COMPANY.cityEn}
          </p>
        </section>

        <nav className="mt-8 flex flex-wrap gap-x-6 text-sm font-semibold">
          <Link href={other.href} className="flex min-h-11 items-center text-maroon underline">
            {ui.read[other.kind]}
          </Link>
          <Link href="/" className="flex min-h-11 items-center text-maroon underline">
            {ui.home}
          </Link>
        </nav>
      </main>
    </>
  );
}
