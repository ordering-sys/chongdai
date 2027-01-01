"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { dictionaries, type Dictionary, type Lang } from "./dictionary";

const STORAGE_KEY = "chongdai.lang";

type LanguageContextValue = {
  lang: Lang;
  t: Dictionary;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * Host-app language. Khmer is the default; the choice is kept in localStorage
 * so the root layout stays static (no cookies read on the server).
 * Guest invitations render both languages and show the picked one through `<html lang>`
 * (`.guest-one-lang` in globals.css).
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("km");

  useEffect(() => {
    // The root layout already applied the saved choice before first paint.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (document.documentElement.lang === "en") setLangState("en");
  }, []);

  const setLang = useCallback((next: Lang) => {
    document.documentElement.lang = next;
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage may be blocked in an embedded browser. Keep the current choice.
    }
  }, []);

  const value = useMemo(() => ({ lang, t: dictionaries[lang], setLang }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/**
 * Around a page whose address means English (`/en…`): English from the server on, whatever was saved.
 * Opening it also picks English for the rest of the site, and picking Khmer goes to the Khmer page (`khmerPath`).
 */
export function EnglishPage({ khmerPath = "/", children }: { khmerPath?: string; children: React.ReactNode }) {
  const { setLang } = useLanguage();
  const router = useRouter();

  useEffect(() => setLang("en"), [setLang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang: "en",
      t: dictionaries.en,
      setLang: (next) => {
        setLang(next);
        if (next === "km") router.push(khmerPath);
      },
    }),
    [setLang, router, khmerPath],
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}

/**
 * Per-page copy kept next to the page: `useContent({ km: {...}, en: {...} })`.
 * Type `km` with `satisfies` against `en` so translations can't drift.
 */
export function useContent<T>(content: Record<Lang, T>): T {
  return content[useLanguage().lang];
}

export type { Lang, Dictionary };
