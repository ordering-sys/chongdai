"use client";

import { useEffect, useRef, useState } from "react";
import { LaptopIcon, SmartphoneIcon, TabletIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";
import { useContent, useLanguage } from "@/lib/i18n";
import type { Invitation, Photo } from "@/lib/mock-data";
import { PREVIEW_READY, type PreviewMessage, type PreviewTarget } from "./preview-message";
import "./DevicePreview.css";

export type Device = "phone" | "tablet" | "computer";

const content = {
  en: { label: "Preview on", phone: "Phone", tablet: "Tablet", computer: "Computer" },
  km: { label: "មើលជាមុននៅលើ", phone: "ទូរសព្ទ", tablet: "ថេប្លេត", computer: "កុំព្យូទ័រ" },
};
const DEVICES = [["phone", SmartphoneIcon], ["tablet", TabletIcon], ["computer", LaptopIcon]] as const;

/** Real screen sizes (CSS px) and the size of the drawn device around them; see DevicePreview.css. */
const SIZES = {
  tablet: { screen: [820, 1180], device: [880, 1240] },
  computer: { screen: [1440, 900], device: [1720, 990] },
} as const;

/** Phone, tablet or computer. Only the chosen one shows its name. */
export function DeviceSwitch({ device, onChange, className }: { device: Device; onChange: (device: Device) => void; className?: string }) {
  const c = useContent(content);
  return (
    <div role="group" aria-label={c.label} className={cn("flex items-center rounded-full p-1", className)}>
      {DEVICES.map(([id, Icon]) => {
        const on = id === device;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={on}
            aria-label={c[id]}
            title={c[id]}
            onClick={() => onChange(id)}
            className={cn(
              "flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full text-[13px] leading-[1.6] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
              on ? "bg-maroon px-4 text-white" : "text-charcoal hover:bg-sand",
            )}
          >
            <Icon size={18} />
            {on && c[id]}
          </button>
        );
      })}
    </div>
  );
}

type Props = { device: Exclude<Device, "phone">; invitation: Invitation; photos: Photo[]; url: string; target: PreviewTarget; label: string; className?: string };

/**
 * A tablet or laptop with the guest page inside at the device's real screen size, scaled down to fit
 * the box. The page is framed (`/preview`) because the designs change with the width of the window.
 */
export function DevicePreview({ device, invitation, photos, url, target, label, className }: Props) {
  const { lang } = useLanguage();
  const frame = useRef<HTMLIFrameElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [scale, setScale] = useState(0);
  const { screen, device: [w, h] } = SIZES[device];

  useEffect(() => {
    const el = slot.current;
    if (!el) return;
    const observer = new ResizeObserver(([{ contentRect: r }]) => setScale(Math.min(r.width / w, r.height / h, 1)));
    observer.observe(el);
    return () => observer.disconnect();
  }, [w, h]);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin === window.location.origin && e.source === frame.current?.contentWindow && e.data === PREVIEW_READY) setReady(true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const message: PreviewMessage = { type: "chongdai:preview", invitation, photos, url, lang, target };
    frame.current?.contentWindow?.postMessage(message, window.location.origin);
  }, [ready, invitation, photos, url, lang, target]);

  return (
    <div ref={slot} className={cn("light-surface flex justify-center", className)}>
      <div style={{ width: w * scale, height: h * scale }}>
        <div className={`device device-${device}`} style={{ width: w, height: h, transform: `scale(${scale})` }}>
          <div className="device-screen" style={{ width: screen[0], height: screen[1] }}>
            <iframe ref={frame} src="/preview" title={label} tabIndex={-1} />
          </div>
        </div>
      </div>
    </div>
  );
}
