"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getDictionary } from "@/i18n";
import {
  defaultLocale,
  LOCALE_COOKIE_KEY,
  LOCALE_STORAGE_KEY,
  type Dictionary,
  type Locale,
} from "@/i18n/types";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

const cookiePath = process.env.NEXT_PUBLIC_BASE_PATH || "/";

function writeLocaleCookie(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE_KEY}=${locale};path=${cookiePath};max-age=31536000;sameSite=lax`;
}

function applyDocumentLocale(locale: Locale, title: string) {
  document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  document.title = title;
}

export function LocaleProvider({
  children,
  initialLocale = defaultLocale,
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    localStorage.setItem(LOCALE_STORAGE_KEY, next);
    writeLocaleCookie(next);
  }, []);

  const t = useMemo(() => getDictionary(locale), [locale]);

  useEffect(() => {
    applyDocumentLocale(locale, t.meta.title);
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  }, [locale, t.meta.title]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
