import type { Locale, Dictionary } from "./types";
import { en } from "./dictionaries/en";
import { zh } from "./dictionaries/zh";

const dictionaries = { en, zh } as const;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] as Dictionary;
}

export { en, zh, dictionaries };
