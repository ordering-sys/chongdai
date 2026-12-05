"use client";

import { fontVariables } from "./fonts";
import { ErrorScreen } from "@/modules/landing/components/ErrorScreen";
import "./globals.css";

/** Replaces the root layout when it fails, so it brings its own html, body, fonts and styles. */
export default function GlobalError(props: { error: unknown; retry: () => void }) {
  return (
    <html lang="km" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-charcoal">
        <ErrorScreen {...props} />
      </body>
    </html>
  );
}
