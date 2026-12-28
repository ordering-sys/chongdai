"use client";

import { BottomSheet } from "@/components/ui/BottomSheet";
import { ButtonLink } from "@/components/ui/Button";
import { FacebookBrandIcon, MailIcon, TelegramIcon } from "@/components/ui/Icons";
import { COMPANY, isPlaceholder } from "@/lib/company";
import { useContent } from "@/lib/i18n";
import { dashboardContent } from "@/modules/dashboard/content";

const CHANNELS = [
  { label: "Telegram", href: COMPANY.telegram, Icon: TelegramIcon },
  { label: "Facebook", href: COMPANY.facebook, Icon: FacebookBrandIcon },
].filter((channel) => !isPlaceholder(channel.href));

/** Contact the Chongdai admin on Telegram or Facebook, whichever links are set. Email is offered only while neither is. */
export function ContactAdmin({ open, onClose }: { open: boolean; onClose: () => void }) {
  const c = useContent(dashboardContent).contact;
  return (
    <BottomSheet open={open} onClose={onClose} title={c.title} closeLabel={c.close} dialogOnDesktop>
      <p className="text-sm leading-[1.7] text-muted">{CHANNELS.length > 0 ? c.body : c.bodyEmail}</p>
      <div className="mt-5 grid auto-cols-fr gap-2.5 sm:grid-flow-col">
        {CHANNELS.map(({ label, href, Icon }) => (
          <ButtonLink key={label} href={href} target="_blank" rel="noopener noreferrer" variant="secondary" fullWidth lang="en" className="min-h-14">
            <Icon size={26} />
            {label}
          </ButtonLink>
        ))}
        {CHANNELS.length === 0 && (
          <ButtonLink href={`mailto:${COMPANY.email}`} fullWidth>
            <MailIcon size={18} />
            {c.email}
          </ButtonLink>
        )}
      </div>
    </BottomSheet>
  );
}
