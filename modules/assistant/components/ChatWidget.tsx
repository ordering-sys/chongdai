"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/components/motion/Motion";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ChatIcon, CloseIcon, SendIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { COMPANY } from "@/lib/company";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber } from "@/lib/khmer";
import { PLANS } from "@/lib/mock-data";
import { landingContent } from "@/modules/landing/content";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";
import { assistantContent, type ChatId, type TopicId } from "../content";
import { matchTopic } from "../lib/match-topic";

/** Answers are kept by topic, not as text, so the conversation follows the language switch. */
type Message = { from: "bot"; topic: TopicId | null } | { from: "visitor"; topic: TopicId } | { from: "visitor"; text: string };

const SUGGESTED: TopicId[] = ["price", "start", "plans", "app", "edit", "pay", "duration", "contact"];
const MAX_LENGTH = 200;
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

/**
 * Help chat behind a round button in the bottom right corner. It answers from our own copy
 * (the FAQ and `content.ts`), so nothing a visitor types leaves the page.
 */
export function ChatWidget() {
  const c = useContent(assistantContent);
  const faq = useContent(landingContent).faq.items;
  const { lang } = useLanguage();
  const plan = usePlanPrices();
  const start = useStartHref();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  // The button floats and pulses only until the chat has been opened once.
  const [seen, setSeen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    // With a mouse, start typing at once. On touch, don't throw the keyboard over the suggestions.
    (window.matchMedia("(pointer: fine)").matches ? input.current : panel.current)?.focus({ preventScroll: true });
  }, [open]);

  // Bring the newest question to the top of the log, with its answer under it.
  useEffect(() => {
    const asked = log.current?.querySelectorAll<HTMLElement>("[data-asked]");
    const last = asked?.[asked.length - 1];
    if (last) log.current?.scrollTo({ top: last.offsetTop - 12, behavior: reduce ? "auto" : "smooth" });
  }, [messages, reduce]);

  const n = (value: number | null) => (value === null ? "" : formatNumber(value, lang));
  const values: Record<string, string> = {
    basic: plan.priceOf("basic", lang).both,
    premium: plan.priceOf("premium", lang).both,
    basicPhotos: n(PLANS.basic.maxPhotos),
    premiumPhotos: n(PLANS.premium.maxPhotos),
    basicRsvps: n(PLANS.basic.maxRsvps),
    email: COMPANY.email,
  };
  const entry = (id: TopicId) => faq.find((item) => item.id === id) ?? c.answers[id as ChatId];
  const answer = (id: TopicId) => entry(id).a.replace(/\{(\w+)\}/g, (all, key: string) => values[key] ?? all);

  const mail = { href: `mailto:${COMPANY.email}`, label: c.email };
  const links: Partial<Record<TopicId, { href: string; label: string }>> = {
    price: { href: "#pricing", label: c.links.pricing },
    plans: { href: "#pricing", label: c.links.pricing },
    upgrade: { href: "#pricing", label: c.links.pricing },
    designs: { href: "#templates", label: c.links.templates },
    start: { href: start, label: c.links.create },
    refund: { href: "/terms", label: c.links.terms },
    contact: mail,
  };

  const ask = (topic: TopicId) => setMessages((m) => [...m, { from: "visitor", topic }, { from: "bot", topic }]);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: "visitor", text }, { from: "bot", topic: matchTopic(text) }]);
    setDraft("");
  };

  const asked = new Set(messages.map((m) => ("topic" in m ? m.topic : null)));
  const left = SUGGESTED.filter((id) => !asked.has(id)).slice(0, 4);
  const bubble = "w-fit max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[15px] leading-[1.75] break-words";

  return (
    <div className="print:hidden">
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            id="chat-panel"
            role="dialog"
            aria-label={c.title}
            tabIndex={-1}
            onKeyDown={(e) => {
              if (e.key === "Escape") close();
            }}
            initial={reduce ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: 8, transition: { duration: 0.12 } }}
            transition={{ duration: 0.2, ease: EASE }}
            className="fixed right-3 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] left-3 z-20 flex h-[540px] max-h-[calc(100dvh-12rem)] origin-bottom-right flex-col overflow-hidden rounded-[22px] bg-raised text-body shadow-lift outline-hidden sm:left-auto sm:w-[384px] lg:right-6 lg:bottom-[6.25rem]"
          >
            <div className="flex shrink-0 items-center gap-3 bg-band py-2.5 pr-2.5 pl-4 text-white">
              <div className="min-w-0 flex-1">
                <p className="truncate leading-[1.7] font-semibold">{c.title}</p>
                <p className="truncate text-[13px] leading-[1.6] text-white/80">{c.sub}</p>
              </div>
              <button type="button" onClick={close} aria-label={c.close} className={cn("flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl hover:bg-white/10", focusRing)}>
                <CloseIcon size={20} />
              </button>
            </div>

            <div ref={log} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-3.5 py-4">
              <div role="log" aria-label={c.log} className="flex flex-col gap-2.5">
                <p className={cn(bubble, "rounded-bl-md bg-sand-light")}>{c.hello}</p>
                {messages.map((m, i) => {
                  if (m.from === "visitor")
                    return (
                      <p key={i} data-asked className={cn(bubble, "ml-auto rounded-br-md bg-maroon text-white")}>
                        <span className="sr-only">{c.you}: </span>
                        {"text" in m ? m.text : entry(m.topic).q}
                      </p>
                    );
                  const link = m.topic ? links[m.topic] : mail;
                  const look = cn("mt-1 flex min-h-11 w-fit items-center font-semibold text-heading underline decoration-gold underline-offset-4", focusRing);
                  return (
                    <div key={i} className={cn(bubble, "rounded-bl-md bg-sand-light")}>
                      <p>{m.topic ? answer(m.topic) : c.unknown}</p>
                      {link &&
                        (link.href.startsWith("/") ? (
                          <Link href={link.href} className={look}>{link.label}</Link>
                        ) : (
                          <a
                            href={link.href}
                            // On phones the chat covers the section it links to.
                            onClick={() => link.href.startsWith("#") && !window.matchMedia("(min-width: 640px)").matches && setOpen(false)}
                            className={look}
                          >
                            {link.label}
                          </a>
                        ))}
                    </div>
                  );
                })}
              </div>
              {left.length > 0 && (
                <ul aria-label={c.suggestions} className="mt-4 flex flex-col items-start gap-2">
                  {left.map((id) => (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => ask(id)}
                        className={cn("min-h-11 cursor-pointer rounded-2xl border border-line-strong px-3.5 py-2 text-left text-sm leading-[1.7] font-medium text-heading transition-colors hover:bg-sand-light", focusRing)}
                      >
                        {entry(id).q}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <form onSubmit={submit} className="flex shrink-0 items-center gap-2 border-t border-line p-2.5">
              {/* 16 px text: iPhones zoom the page in on anything smaller. */}
              <input
                ref={input}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                maxLength={MAX_LENGTH}
                aria-label={c.placeholder}
                placeholder={c.placeholder}
                autoComplete="off"
                enterKeyHint="send"
                className="min-h-12 min-w-0 flex-1 rounded-card border border-line-strong bg-transparent px-3.5 text-base leading-[1.7] placeholder:text-muted focus-visible:outline-2 focus-visible:outline-gold"
              />
              <button type="submit" disabled={!draft.trim()} aria-label={c.send} className={cn("flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-card bg-maroon text-white transition-colors hover:bg-maroon-dark disabled:cursor-not-allowed disabled:opacity-50", focusRing)}>
                <SendIcon size={20} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={toggle}
        type="button"
        onClick={() => {
          setSeen(true);
          if (open) close();
          else setOpen(true);
        }}
        aria-label={open ? c.close : c.open}
        aria-expanded={open}
        aria-controls={open ? "chat-panel" : undefined}
        className={cn(
          "chat-pop group fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-20 size-14 cursor-pointer rounded-full lg:right-6 lg:bottom-6 lg:size-[60px]",
          focusRing,
        )}
      >
        {!seen && <span aria-hidden className="chat-ring absolute inset-0 rounded-full bg-gold opacity-0" />}
        <span className={cn("absolute inset-0", !seen && "chat-float")}>
          <span className="relative flex size-full items-center justify-center rounded-full bg-maroon text-white shadow-lift ring-2 ring-white/70 transition-[background-color,scale] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-maroon-dark group-active:scale-90 motion-safe:group-hover:scale-105 motion-safe:group-active:scale-90">
            {/* The bubble turns into a cross. */}
            <ChatIcon size={26} className={cn("absolute transition-[opacity,rotate,scale] duration-200 motion-reduce:transition-none", open && "scale-50 rotate-90 opacity-0")} />
            <CloseIcon size={24} className={cn("absolute transition-[opacity,rotate,scale] duration-200 motion-reduce:transition-none", !open && "scale-50 -rotate-90 opacity-0")} />
          </span>
        </span>
      </button>
    </div>
  );
}
