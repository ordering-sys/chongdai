"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { getTemplate, templates } from "@/lib/mock-data";
import { getDesign } from "@/modules/designs/registry";
import { PREVIEW_READY, type PreviewMessage } from "@/modules/designs/shared/preview-message";
import { GuestColumn } from "./GuestColumn";
import { InvitationBody } from "./InvitationBody";

/**
 * The invitation as guests see it on the size of screen this page is framed at. It holds no data of
 * its own: the editor sends the draft (same origin only) and sends it again after every change.
 */
export function PreviewPage() {
  const { lang, setLang } = useLanguage();
  const [data, setData] = useState<PreviewMessage | null>(null);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== window.parent || e.data?.type !== "chongdai:preview") return;
      setData(e.data as PreviewMessage);
    };
    window.addEventListener("message", onMessage);
    if (window.parent !== window) window.parent.postMessage(PREVIEW_READY, window.location.origin);
    // The editor behind the frame must not scroll when this page reaches its end.
    document.documentElement.style.overscrollBehavior = "contain";
    document.documentElement.style.scrollbarWidth = "none";
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (data && data.lang !== lang) setLang(data.lang);
  }, [data, lang, setLang]);

  // Go to the part being edited: at once the first time, then with a glide.
  const target = data?.target;
  const templateId = data?.invitation.templateId;
  const arrived = useRef(false);
  useEffect(() => {
    if (target === undefined) return;
    const id = requestAnimationFrame(() => {
      const el = target && target !== "end" ? document.querySelector(`[data-preview-section="${target}"]`) : null;
      const top = target === "end" ? document.documentElement.scrollHeight : el ? el.getBoundingClientRect().top + window.scrollY - 40 : 0;
      const still = !arrived.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      arrived.current = true;
      window.scrollTo({ top, behavior: still ? "instant" : "smooth" });
    });
    return () => cancelAnimationFrame(id);
  }, [target, templateId]);

  if (!data) return <div className="guest-page min-h-dvh" />;
  const template = getTemplate(data.invitation.templateId) ?? templates[0];
  return (
    <GuestColumn template={template} chrome={getDesign(template.theme.layout).chrome}>
      {/* A picture of the page: its buttons and links can't be used. */}
      <div inert>
        <InvitationBody invitation={data.invitation} photos={data.photos} template={template} url={data.url} />
      </div>
    </GuestColumn>
  );
}
