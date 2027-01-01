"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/components/motion/Motion";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { ChatIcon, CloseIcon, PlayIcon, SendIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { COMPANY, isPlaceholder } from "@/lib/company";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber } from "@/lib/khmer";
import { PLANS } from "@/lib/mock-data";
import { landingContent } from "@/modules/landing/content";
import { useStartHref } from "@/modules/landing/hooks/useStartHref";
import { startGuide } from "@/modules/guide/lib/state";
import type { TourId } from "@/modules/guide/lib/tours";
import { SAMPLE_INVITE } from "@/modules/landing/lib/links";
import { usePlanPrices } from "@/modules/plans/PlanPricesProvider";
import { assistantContent, type ChatId, type TopicId } from "../content";
import { MAX_ANSWER, MAX_QUESTION, readAnswer, recentTurns, type ChatAction, type ChatTurn } from "../lib/chat";
import { matchTopic } from "../lib/match-topic";

/**
 * Our own answers are kept by topic, not as text, so they follow the language switch.
 * `raw` is what the AI wrote, buttons included; `limited` marks a ready-made answer given because the AI reached its limit.
 */
type Message =
  | { from: "bot"; topic: TopicId | null; limited?: boolean }
  | { from: "bot"; raw: string; done: boolean }
  | { from: "visitor"; topic: TopicId }
  | { from: "visitor"; text: string };

/** Ready-made answers that can also be shown on the page. */
const TOPIC_TOURS: Partial<Record<TopicId, TourId>> = { start: "create", price: "pricing", plans: "pricing", upgrade: "pricing", designs: "designs", language: "language" };
/** Time to read the answer before the chat makes way for the tour it starts. */
const TOUR_DELAY = 1600;
const SUGGESTED: TopicId[] = ["price", "start", "plans", "app", "edit", "pay", "duration", "contact"];
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

/**
 * Chat behind a round button in the bottom right corner. With `ai`, typed questions are answered by the
 * AI sales agent (/api/assistant). Suggested questions, and everything when the AI is off or fails, are
 * answered from our own copy (the FAQ and `content.ts`).
 */
export function ChatWidget({ ai }: { ai: boolean }) {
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
  const [busy, setBusy] = useState(false);
  const request = useRef<AbortController>(null);
  const tourTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);

  const questions = messages.filter((m) => m.from === "visitor").length;

  /** The chat closes, or it would cover what the tour points at. The conversation is still there afterwards. */
  const show = (tour: TourId) => {
    clearTimeout(tourTimer.current);
    setOpen(false);
    startGuide(tour);
  };

  const close = () => {
    clearTimeout(tourTimer.current);
    setOpen(false);
    toggle.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    // With a mouse, start typing at once. On touch, don't throw the keyboard over the suggestions.
    (window.matchMedia("(pointer: fine)").matches ? input.current : panel.current)?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => () => {
    request.current?.abort();
    clearTimeout(tourTimer.current);
  }, []);

  // Bring the newest question to the top of the log, with its answer under it.
  useEffect(() => {
    const asked = log.current?.querySelectorAll<HTMLElement>("[data-asked]");
    const last = asked?.[asked.length - 1];
    if (last) log.current?.scrollTo({ top: last.offsetTop - 12, behavior: reduce ? "auto" : "smooth" });
  }, [questions, reduce]);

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
  const setLast = (last: Message) => setMessages((m) => [...m.slice(0, -1), last]);

  /** The conversation as the AI sees it, our own answers included. */
  const history = (): ChatTurn[] =>
    messages.map((m) =>
      m.from === "visitor"
        ? { role: "user", content: "text" in m ? m.text : entry(m.topic).q }
        : { role: "assistant", content: ("raw" in m ? m.raw : m.topic ? answer(m.topic) : c.unknown).slice(0, MAX_ANSWER) },
    );

  const askAi = async (text: string) => {
    const turns = recentTurns([...history(), { role: "user", content: text }]);
    const abort = new AbortController();
    request.current = abort;
    setBusy(true);
    setMessages((m) => [...m, { from: "visitor", text }, { from: "bot", raw: "", done: false }]);
    let raw = "";
    let limited = false;
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: turns }),
        signal: abort.signal,
      });
      limited = res.status === 429;
      if (!res.ok || !res.body) throw new Error("no answer");
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        raw += value;
        setLast({ from: "bot", raw, done: false });
      }
      const { text: said, tour } = readAnswer(raw);
      if (!said && !tour) throw new Error("no answer");
      setLast({ from: "bot", raw, done: true });
      if (tour) tourTimer.current = setTimeout(() => show(tour), TOUR_DELAY);
    } catch {
      // Half an answer may be wrong or cut off mid-price: replace it with our own.
      if (!abort.signal.aborted) setLast({ from: "bot", topic: matchTopic(text), limited });
    } finally {
      if (!abort.signal.aborted) setBusy(false);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || busy) return;
    clearTimeout(tourTimer.current);
    setDraft("");
    if (ai) void askAi(text);
    else setMessages((m) => [...m, { from: "visitor", text }, { from: "bot", topic: matchTopic(text) }]);
  };

  const team = isPlaceholder(COMPANY.telegram) ? mail.href : COMPANY.telegram;
  const actions: Record<ChatAction, string> = { create: start, templates: "#templates", pricing: "#pricing", sample: SAMPLE_INVITE, contact: team };
  const linkTo = (href: string, label: string, look: string) =>
    href.startsWith("/") ? (
      <Link key={href} href={href} className={look}>{label}</Link>
    ) : (
      <a
        key={href}
        href={href}
        {...(href.startsWith("https:") && { target: "_blank", rel: "noopener noreferrer" })}
        // On phones the chat covers the section it links to.
        onClick={() => href.startsWith("#") && !window.matchMedia("(min-width: 640px)").matches && setOpen(false)}
        className={look}
      >
        {label}
      </a>
    );

  const chip = cn("flex min-h-11 items-center rounded-xl border border-line-strong bg-raised px-3.5 text-sm leading-[1.7] font-semibold text-heading transition-colors hover:border-gold", focusRing);
  const showButton = (tour: TourId, label: string) => (
    <button type="button" onClick={() => show(tour)} className={cn(chip, "cursor-pointer gap-2")}>
      <PlayIcon size={14} className="shrink-0 text-gold-deep" />
      {label}
    </button>
  );

  const asked = new Set(messages.map((m) => ("topic" in m ? m.topic : null)));
  // With the AI, suggestions step aside once the talk is under way, unless it just failed.
  const newest = messages[messages.length - 1];
  const readyMade = newest !== undefined && "topic" in newest;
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
            aria-label={ai ? c.ai.title : c.title}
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
                <p className="truncate leading-[1.7] font-semibold">{ai ? c.ai.title : c.title}</p>
                <p className="truncate text-[13px] leading-[1.6] text-white/80">{ai ? c.ai.sub : c.sub}</p>
              </div>
              <button type="button" onClick={close} aria-label={c.close} className={cn("flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl hover:bg-white/10", focusRing)}>
                <CloseIcon size={20} />
              </button>
            </div>

            <div ref={log} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-3.5 py-4">
              <div role="log" aria-label={c.log} className="flex flex-col gap-2.5">
                <p className={cn(bubble, "rounded-bl-md bg-sand-light")}>{ai ? c.ai.hello : c.hello}</p>
                {messages.map((m, i) => {
                  if (m.from === "visitor")
                    return (
                      <p key={i} data-asked className={cn(bubble, "ml-auto rounded-br-md bg-maroon text-white")}>
                        <span className="sr-only">{c.you}: </span>
                        {"text" in m ? m.text : entry(m.topic).q}
                      </p>
                    );
                  if ("raw" in m) {
                    const reply = readAnswer(m.raw);
                    return (
                      <div key={i} aria-busy={!m.done} className={cn(bubble, "rounded-bl-md bg-sand-light")}>
                        {reply.text || reply.tour ? (
                          <p className="whitespace-pre-line">{reply.text || c.tour.starting}</p>
                        ) : (
                          <p className="flex h-[26px] items-center gap-1.5">
                            <span className="sr-only">{c.ai.typing}</span>
                            {[0, 150, 300].map((delay) => (
                              <span key={delay} aria-hidden style={{ animationDelay: `${delay}ms` }} className="size-2 rounded-full bg-muted motion-safe:animate-pulse" />
                            ))}
                          </p>
                        )}
                        {m.done && (reply.tour || reply.actions.length > 0) && (
                          <div className="mt-2 mb-1 flex flex-wrap gap-2">
                            {reply.tour && showButton(reply.tour, c.tour.show)}
                            {reply.actions.map((a) =>
                              linkTo(actions[a], c.ai.actions[a], chip),
                            )}
                          </div>
                        )}
                      </div>
                    );
                  }
                  const tour = m.topic ? TOPIC_TOURS[m.topic] : undefined;
                  const link = m.limited ? { href: team, label: c.ai.actions.contact } : m.topic ? links[m.topic] : mail;
                  const look = cn("mt-1 flex min-h-11 w-fit items-center font-semibold text-heading underline decoration-gold underline-offset-4", focusRing);
                  return (
                    <div key={i} className={cn(bubble, "rounded-bl-md bg-sand-light")}>
                      {m.limited && <p className="mb-2 text-sm leading-[1.7] text-muted">{c.ai.limit}</p>}
                      <p>{m.topic ? answer(m.topic) : c.unknown}</p>
                      {link && linkTo(link.href, link.label, look)}
                      {tour && <div className="mt-1 mb-1">{showButton(tour, c.tour.show)}</div>}
                    </div>
                  );
                })}
              </div>
              {left.length > 0 && !busy && (!ai || questions < 2 || readyMade) && (
                <ul aria-label={c.suggestions} className="mt-4 flex flex-col items-start gap-2">
                  <li>{showButton("create", c.tour.create)}</li>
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
                maxLength={MAX_QUESTION}
                aria-label={ai ? c.ai.placeholder : c.placeholder}
                placeholder={ai ? c.ai.placeholder : c.placeholder}
                autoComplete="off"
                enterKeyHint="send"
                className="min-h-12 min-w-0 flex-1 rounded-card border border-line-strong bg-transparent px-3.5 text-base leading-[1.7] placeholder:text-muted focus-visible:outline-2 focus-visible:outline-gold"
              />
              <button type="submit" disabled={busy || !draft.trim()} aria-label={c.send} className={cn("flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-card bg-maroon text-white transition-colors hover:bg-maroon-dark disabled:cursor-not-allowed disabled:opacity-50", focusRing)}>
                <SendIcon size={20} />
              </button>
            </form>
            {ai && <p className="shrink-0 px-3.5 pb-2 text-center text-xs leading-[1.7] text-muted">{c.ai.note}</p>}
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
