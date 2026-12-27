"use client";

import { useState } from "react";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { ButtonLink } from "@/components/ui/Button";
import { CopyIcon, MailIcon, PhoneIcon } from "@/components/ui/Icons";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { COMPANY, isPlaceholder } from "@/lib/company";
import { useContent } from "@/lib/i18n";
import type { Session } from "@/lib/store";
import { dashboardContent } from "@/modules/dashboard/content";

const TOPICS = ["invitation", "payment", "account", "other"] as const;
type Topic = (typeof TOPICS)[number];

type Props = {
  open: boolean;
  onClose: () => void;
  session: Session;
  /** Link name of the invitation being managed, so the admin knows which one it is about. */
  slug?: string;
};

/**
 * Contact the Chongdai admin by email: pick a topic, then write in the host's own email app or Gmail.
 * The message is written there, not here: long Khmer text does not fit in a mailto link on Windows.
 */
export function ContactAdmin({ open, onClose, session, slug }: Props) {
  const all = useContent(dashboardContent);
  const c = all.contact;
  const [topic, setTopic] = useState<Topic>("invitation");
  const { showToast } = useToast();

  const subject = `Chongdai: ${c.topics[topic]}`;
  const about = [session.email && `${c.account}: ${session.email}`, slug && `${c.invitation}: ${slug}`].filter(Boolean);
  const body = `\n\n---\n${about.join("\n")}`;
  const query = (fields: Record<string, string>) =>
    Object.entries(fields).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
  const mailto = `mailto:${COMPANY.email}?${query({ subject, body })}`;
  const gmail = `https://mail.google.com/mail/?${query({ view: "cm", fs: "1", to: COMPANY.email, su: subject, body })}`;

  async function copy() {
    const ok = await navigator.clipboard.writeText(COMPANY.email).then(() => true, () => false);
    showToast(ok ? c.copied : c.copyFailed);
  }

  return (
    <BottomSheet open={open} onClose={onClose} title={c.title} closeLabel={c.close} dialogOnDesktop>
      <p className="text-sm leading-[1.7] text-muted">{c.body}</p>

      <fieldset className="mt-4">
        <legend className="text-sm leading-[1.6] font-semibold">{c.topic}</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {TOPICS.map((id) => (
            <label
              key={id}
              className={cn(
                "flex min-h-12 cursor-pointer items-center justify-center rounded-card border-[1.5px] px-3 py-2 text-center text-sm leading-[1.6] font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold",
                topic === id ? "border-maroon bg-sand-light text-maroon" : "border-line-strong text-charcoal hover:bg-sand-light",
              )}
            >
              <input type="radio" name="contact-topic" value={id} checked={topic === id} onChange={() => setTopic(id)} className="sr-only" />
              {c.topics[id]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
        <ButtonLink href={mailto} fullWidth>
          <MailIcon size={18} />
          {c.emailApp}
        </ButtonLink>
        <ButtonLink href={gmail} target="_blank" rel="noopener noreferrer" variant="secondary" fullWidth>
          {c.gmail}
        </ButtonLink>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-card bg-sand-light py-1.5 pr-1.5 pl-4">
        <p lang="en" className="min-w-0 truncate text-sm leading-[1.6] font-medium select-all">{COMPANY.email}</p>
        <button
          type="button"
          onClick={copy}
          className="flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-xl px-3 text-sm leading-[1.6] font-semibold text-maroon hover:bg-sand focus-visible:outline-2 focus-visible:outline-gold"
        >
          <CopyIcon size={17} />
          {c.copy}
        </button>
      </div>
      {!isPlaceholder(COMPANY.phone) && (
        <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} lang="en" className="mt-2 flex min-h-11 items-center gap-2 px-4 text-sm font-medium text-maroon">
          <PhoneIcon size={17} />
          {COMPANY.phone}
        </a>
      )}
    </BottomSheet>
  );
}
