"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, popIn } from "@/components/motion/Motion";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { CheckIcon, CloseIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { oneName } from "@/lib/event-names";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber } from "@/lib/khmer";
import { addRsvp } from "@/lib/store";
import { defaultPartySize } from "@/modules/guest/lib/greeting";
import { guestContent } from "@/modules/guest/content";
import type { Invitation } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";
import { sheetTheme, type SheetLook } from "./sheet-theme";

const PETALS = Array.from({ length: 12 }, (_, i) => ({
  left: `${(i * 83) % 100}%`,
  duration: `${2.4 + ((i * 7) % 10) / 6}s`,
  delay: `${((i * 5) % 12) / 8}s`,
  color: i % 3 === 0 ? "var(--color-gold)" : i % 3 === 1 ? "var(--color-rose-soft)" : "var(--color-gold-light)",
}));

/** localStorage can throw (private mode, blocked storage); treat that as "not set". */
function readFlag(key: string): boolean {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

type RsvpProps = { invitation: Invitation; demo: boolean; rsvpsOpen: boolean; guest?: InvitedGuest; onGift?: () => void; navy?: boolean };

/** The RSVP sheet the bottom bar opens. */
export function RsvpSheet({ open, onClose, look, ...props }: RsvpProps & { open: boolean; onClose: () => void; look?: SheetLook }) {
  const c = useContent(guestContent);
  return (
    <RsvpForm {...props} Thanks={look?.Thanks} active={open} onClose={onClose}>
      {(title, body, close) => (
        <BottomSheet open={open} onClose={close} dialogOnDesktop tone={props.navy ? "navy" : "light"}
          design={look?.design} decor={look?.Decor && <look.Decor />} closeIcon={look?.CloseIcon && <look.CloseIcon />}
          title={title} label={c.thanksLabel} closeLabel={c.close}
          className={cn("sheet-scroll", props.navy && "[&_button[type=submit]]:rounded-full [&_button[type=submit]]:bg-linear-to-br [&_button[type=submit]]:from-[#ffe7ae] [&_button[type=submit]]:to-[#d3a24e] [&_textarea]:h-[76px] [&_textarea]:text-base [&_input]:text-base")}
        >
          {body}
        </BottomSheet>
      )}
    </RsvpForm>
  );
}

/**
 * The RSVP form, its thank-you screen and its closed notice. `children` places them:
 * in a sheet (above) or straight in a design's page (`inline`, no back buttons).
 * `Thanks`: the design's own picture on the thank-you screen, in place of the flower and its petals.
 */
export function RsvpForm({
  active = true, onClose, invitation: inv, demo, rsvpsOpen, guest, onGift, navy = false, inline = false, idPrefix = "rsvp", Thanks, children,
}: RsvpProps & {
  active?: boolean; onClose: () => void; inline?: boolean; idPrefix?: string; Thanks?: React.ComponentType;
  children: (title: string | undefined, body: React.ReactNode, close: () => void) => React.ReactNode;
}) {
  const c = useContent(guestContent);
  const t = sheetTheme(navy);
  const { lang } = useLanguage();
  // A personal link pre-fills the guest's own name (they can still change it).
  const [name, setName] = useState(guest?.nameKm ?? "");
  const [attending, setAttending] = useState(true);
  const [party, setParty] = useState(guest ? defaultPartySize(guest) : 2);
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState(false);
  const [sentName, setSentName] = useState<string | null>(null);
  const nameOk = name.trim().length > 0;

  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<false | "network" | "busy">(false);
  // The page says whether RSVPs are open; a refused insert (limit hit since the page was cached) closes them too.
  const [closed, setClosed] = useState(!rsvpsOpen);
  // Remembered on this phone only, to stop accidental double replies. Not a security measure.
  // Read only while the sheet is open, which never happens during server rendering.
  const repliedKey = `chongdai:rsvp:${inv.id}`;
  const repliedBefore = active && !demo && readFlag(repliedKey);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!nameOk) {
      document.getElementById(`${idPrefix}-name`)?.focus();
      return;
    }
    if (sending) return;
    setSending(true);
    setSendError(false);
    try {
      // The sample shows the thank-you screen without saving anything.
      if (!demo) {
        await addRsvp({
          invitationId: inv.id,
          guestName: name.trim(),
          attending,
          partySize: attending ? party : 1,
          message: message.trim() || null,
          invitedGuestId: guest?.id ?? null,
        });
        try {
          localStorage.setItem(repliedKey, "1");
        } catch {}
      }
      setSentName(name.trim());
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      if (msg.includes("rsvp_limit_reached")) setClosed(true);
      else setSendError(msg.includes("rsvp_rate_limited") ? "busy" : "network");
    } finally {
      setSending(false);
    }
  }

  function close() {
    onClose();
    // Reset after the sheet animates away so the next guest on this phone starts fresh.
    if (sentName) setTimeout(() => {
      setSentName(null);
      setName("");
      setMessage("");
      setTouched(false);
    }, 300);
  }

  const body = (
    <>
      {sentName ? (
        <div className="relative flex min-h-[420px] flex-col items-center justify-center gap-2 overflow-hidden text-center" role="status">
          {!Thanks && PETALS.map((p, i) => (
            <svg
              key={i}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              aria-hidden
              className="absolute top-0 motion-safe:animate-petal motion-reduce:hidden"
              style={{ left: p.left, animationDuration: p.duration, animationDelay: p.delay }}
            >
              <path d="M12 2c3 4 3 8 0 12-3-4-3-8 0-12z" fill={p.color} />
            </svg>
          ))}
          {Thanks ? <Thanks /> : <motion.div variants={popIn} initial="hidden" animate="show" className={cn("flex size-[84px] items-center justify-center rounded-full", t.thanksBadge)}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
              <path d="M12 3c2 3 2 6 0 9-2-3-2-6 0-9z" />
              <path d="M12 12c3-2 6-2 8 0-3 2-6 2-8 0z" />
              <path d="M12 12c-3-2-6-2-8 0 3 2 6 2 8 0z" />
            </svg>
          </motion.div>}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4, ease: EASE }} lang="km" className={cn("font-moul text-xl leading-[1.9]", t.thanksKm)}>សូមអរគុណ</motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.4, ease: EASE }} lang="en" className="font-serif text-xl italic">Thank you, {sentName}!</motion.div>
          <p className={cn("max-w-[280px] text-sm", t.muted)}>{attending ? c.thanksYes : c.thanksNo}</p>
          {inline ? null : navy ? (
            <>
              <button type="button" className={cn("mt-2.5 min-h-12 min-w-[200px] cursor-pointer rounded-card px-5 text-[15px] font-semibold", t.quiet)} onClick={close}>{c.backInv}</button>
              {onGift && <Button variant="gold" className="min-w-[200px]" onClick={onGift}>{c.sendGift}</Button>}
            </>
          ) : (
            <>
              <Button variant="secondary" className="mt-2.5 min-w-[200px]" onClick={close}>{c.backInv}</Button>
              {onGift && <Button variant="gold" className="min-w-[200px]" onClick={onGift}>{c.sendGift}</Button>}
            </>
          )}
        </div>
      ) : closed ? (
        <div role="status" className="flex flex-col gap-3 pb-2">
          <p className={cn("text-sm leading-[1.7]", t.body)}>{oneName(inv) ? c.rsvpClosedOne : c.rsvpClosed}</p>
          {inline ? null : navy ? (
            <button type="button" className={cn("min-h-12 w-full cursor-pointer rounded-card px-5 text-[15px] font-semibold", t.quiet)} onClick={close}>{c.backInv}</button>
          ) : (
            <Button variant="secondary" fullWidth onClick={close}>{c.backInv}</Button>
          )}
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col gap-3">
          {repliedBefore && <p className={cn("rounded-card px-3 py-2 text-[13px] leading-[1.7]", t.notice)}>{c.alreadyReplied}</p>}
          <div>
            <label htmlFor={`${idPrefix}-name`} className={cn("text-[13px] font-semibold", t.label)}>{c.name}</label>
            <input
              id={`${idPrefix}-name`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder={c.namePh}
              autoComplete="name"
              maxLength={80}
              required
              aria-invalid={touched && !nameOk}
              aria-describedby={touched && !nameOk ? `${idPrefix}-name-err` : undefined}
              className={cn(t.input, "min-h-[50px] px-3 text-[15px]")}
            />
            {touched && !nameOk && <p id={`${idPrefix}-name-err`} className={cn("mt-1 text-[13px]", t.error)}>{c.nameRequired}</p>}
          </div>

          <div role="group" aria-label={c.rsvpTitle} className="flex gap-2.5">
            {([true, false] as const).map((yes) => {
              const on = attending === yes;
              return (
                <motion.button
                  key={String(yes)}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setAttending(yes)}
                  whileTap={{ scale: 0.96 }}
                  className={cn(
                    "flex min-h-16 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-card border-2 text-[15px] font-bold transition-colors",
                    on ? (yes ? t.yesOn : t.noOn) : t.choiceOff,
                  )}
                >
                  <motion.span animate={on ? { scale: [1, 1.25, 1] } : { scale: 1 }} transition={{ duration: 0.35 }}>
                    {yes ? <CheckIcon size={22} /> : <CloseIcon size={22} />}
                  </motion.span>
                  {yes ? c.yes : c.no}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence initial={false}>
            {attending && (
              <motion.div
                key="party"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <span id={`${idPrefix}-party`} className={cn("text-sm font-semibold", t.body)}>{c.people}</span>
                  <div className="flex items-center gap-3" role="group" aria-labelledby={`${idPrefix}-party`}>
                    <motion.button whileTap={{ scale: 0.9 }} type="button" onClick={() => setParty((n) => Math.max(1, n - 1))} aria-disabled={party <= 1} aria-label={c.fewer} className={cn("size-12 cursor-pointer rounded-card border-[1.5px] text-[22px] aria-disabled:opacity-40", t.stepper)}>−</motion.button>
                    <output aria-live="polite" className="min-w-7 overflow-hidden text-center text-xl font-bold">
                      <motion.span key={party} className="inline-block" initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 500, damping: 30 }}>
                        {formatNumber(party, lang)}
                      </motion.span>
                    </output>
                    <motion.button whileTap={{ scale: 0.9 }} type="button" onClick={() => setParty((n) => Math.min(10, n + 1))} aria-disabled={party >= 10} aria-label={c.more} className={cn("size-12 cursor-pointer rounded-card border-[1.5px] text-[22px] aria-disabled:opacity-40", t.stepper)}>+</motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label htmlFor={`${idPrefix}-msg`} className={cn("text-[13px] font-semibold", t.label)}>{c.msg}</label>
            <textarea
              id={`${idPrefix}-msg`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={oneName(inv) ? c.msgPhOne : c.msgPh}
              rows={3}
              maxLength={500}
              className={cn(t.input, "min-h-[72px] resize-none px-3 py-2.5 text-[15px]")}
            />
          </div>
          {sendError && (
            <p role="alert" className={cn("rounded-card px-3 py-2 text-[13px]", t.alert)}>
              {sendError === "busy" ? c.rsvpBusy : c.sendFailed}
            </p>
          )}
          <Button type="submit" variant={navy ? "gold" : "primary"} fullWidth disabled={sending} className="min-h-[52px]">{sending ? c.sending : c.send}</Button>
        </form>
      )}
    </>
  );
  return <>{children(sentName ? undefined : closed ? c.rsvpClosedTitle : c.rsvpTitle, body, close)}</>;
}
