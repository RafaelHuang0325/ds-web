import type { en } from "./dictionaries/en";

export type Locale = "en" | "zh";

export const locales: Locale[] = ["en", "zh"];
export const defaultLocale: Locale = "zh";
export const LOCALE_STORAGE_KEY = "meridian-locale";
export const LOCALE_COOKIE_KEY = "meridian-locale";

export type Dictionary = typeof en;
