"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/Motion";
import { Button } from "@/components/ui/Button";
import { DisplayControls } from "@/components/ui/DisplayControls";
import { LockIcon, MailIcon, NavCalendarIcon } from "@/components/ui/Icons";
import { useToast } from "@/components/ui/Toast";
import { inputClass } from "@/components/ui/field";
import { cn } from "@/lib/cn";
import { useContent, useLanguage, type Lang } from "@/lib/i18n";
import { monthName, toKhmerNumerals } from "@/lib/khmer";
import { updateName, type Session } from "@/lib/store";
import { dashboardContent } from "@/modules/dashboard/content";
import { ContactAdmin } from "./ContactAdmin";
import { HostShell } from "./HostShell";

/** Same limit as `profiles.name` in the database. */
const MAX_NAME = 100;

/** "December 2026" / "ធ្នូ ២០២៦". */
const monthYear = (date: Date, lang: Lang) =>
  `${monthName(date.getMonth(), lang)} ${lang === "km" ? toKhmerNumerals(date.getFullYear()) : date.getFullYear()}`;

/** The host's own account: their name (editable), how they sign in, and a way to reach the admin. */
export function Profile({ session }: { session: Session }) {
  const c = useContent(dashboardContent);
  const p = c.profile;
  const { lang } = useLanguage();
  const { showToast } = useToast();
  const [name, setName] = useState(session.name ?? "");
  const [busy, setBusy] = useState(false);
  const [contact, setContact] = useState(false);
  const trimmed = name.trim();
  const changed = trimmed !== (session.name ?? "");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!trimmed || !changed || busy) return;
    setBusy(true);
    const ok = await updateName(trimmed).catch(() => false);
    setBusy(false);
    if (ok) setName(trimmed);
    showToast(ok ? p.saved : p.saveFailed);
  }

  const card = "rounded-3xl bg-white p-5 shadow-card lg:p-7";
  const facts = [
    { label: p.signIn, value: session.provider === "google" ? "Google" : p.emailCode, lang: session.provider === "google" ? "en" : lang, Icon: LockIcon },
    session.createdAt && { label: p.since, value: monthYear(new Date(session.createdAt), lang), lang, Icon: NavCalendarIcon },
  ].filter((f) => !!f);

  return (
    <HostShell session={session} active="profile" vivid title={p.title}>
      <main className="mx-auto max-w-[1200px] px-4 pt-3 pb-10 lg:px-6 lg:pt-6">
        <Reveal onMount className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-[24px] leading-[1.6] font-bold lg:text-[30px]">{p.title}</h1>
            <p className="text-[13px] leading-[1.6] text-muted lg:text-[15px]">{p.sub}</p>
          </div>
          <DisplayControls className="hidden lg:flex" />
        </Reveal>

        <div className="mt-5 flex flex-col gap-3.5 lg:mt-8 lg:gap-5">
          <section aria-label={p.title} className={card}>
            <div className="flex items-center gap-4 lg:gap-6">
              <span aria-hidden className="flex size-18 shrink-0 items-center justify-center rounded-full bg-gold text-3xl font-bold text-charcoal ring-6 ring-gold/25 lg:size-22 lg:text-4xl">
                {(session.name || session.email || "?").charAt(0).toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="text-xl leading-[1.6] font-bold break-words lg:text-2xl">{session.name || p.noName}</p>
                {session.email && <p lang="en" className="text-sm leading-[1.6] break-all text-muted lg:text-[15px]">{session.email}</p>}
              </div>
            </div>
            <dl className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {facts.map(({ label, value, lang: valueLang, Icon }) => (
                <div key={label} className="glass-tile flex min-h-17 items-center gap-3.5 rounded-2xl px-4 py-2.5">
                  <Icon size={21} className="shrink-0 text-gold-deep" />
                  <div className="min-w-0">
                    <dt className="text-xs leading-[1.6] text-muted">{label}</dt>
                    <dd lang={valueLang} className="text-[15px] leading-[1.6] font-semibold">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </section>

          <div className="grid gap-3.5 md:grid-cols-2 lg:gap-5">
            <form onSubmit={save} className={cn(card, "flex flex-col")}>
              <label htmlFor="profile-name" className="text-lg leading-[1.6] font-bold">{p.name}</label>
              <p id="profile-name-hint" className="mt-1 mb-5 text-sm leading-[1.7] text-muted">{p.nameHint}</p>
              <div className="mt-auto flex flex-col gap-2.5 xl:flex-row">
                <input
                  id="profile-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={MAX_NAME}
                  autoComplete="name"
                  aria-describedby="profile-name-hint"
                  placeholder={p.namePh}
                  className={cn(inputClass, "glass-field min-h-12 px-3.5 text-base")}
                />
                <Button type="submit" disabled={!trimmed || !changed || busy} className="shrink-0">{busy ? p.saving : p.save}</Button>
              </div>
            </form>

            <section aria-labelledby="contact-heading" className={cn(card, "flex flex-col")}>
              <h2 id="contact-heading" className="text-lg leading-[1.6] font-bold">{c.contact.cardTitle}</h2>
              <p className="mt-1 mb-5 text-sm leading-[1.7] text-muted">{c.contact.cardBody}</p>
              <Button variant="secondary" onClick={() => setContact(true)} className="mt-auto xl:self-start">
                <MailIcon size={18} />
                {c.contact.title}
              </Button>
            </section>
          </div>
        </div>
      </main>
      <ContactAdmin open={contact} onClose={() => setContact(false)} session={session} />
    </HostShell>
  );
}
