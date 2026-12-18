import {
  createContext,
  createElement,
  lazy,
  useCallback,
  useContext,
  type ReactNode,
} from "react";

import { TEXT_ES } from "../i18n/es.js";
import { MESSAGES, type Messages } from "../i18n/messages.js";
import { useRouter } from "./router.js";
import { setSettings, type Locale } from "./settings.js";

/**
 * The site in two languages, with no library: there are two of them and one reader at
 * a time, so a dictionary and a hook are the whole mechanism. Which one is read is
 * part of the address (see `router.tsx`).
 *
 * Three kinds of text, each kept where a missing translation is caught:
 *
 * - **The interface** (`i18n/messages.ts`) is an object per language with the same
 *   shape, so a key missing from one is a type error.
 * - **The lists** — page titles and summaries, example titles — stay written once, in
 *   English, where they are (`content.ts`, `examples/manifest.ts`, the package's JSDoc),
 *   and `i18n/es.ts` maps each sentence to its Spanish. `Site/Consistency` fails on a
 *   sentence with no entry and on an entry no sentence uses.
 * - **A guide's prose** sits in the guide itself, as `{ en, es }` side by side.
 * - **The API reference** is read from the package's types and JSDoc, which stay
 *   English because they ship in the `.d.ts` files. `i18n/api.es.ts` maps each
 *   description to its Spanish and is downloaded only when the site is read in Spanish.
 *   `Site/Consistency` fails on a description with no entry, on an entry nothing uses
 *   and on one whose code is not the code of its English.
 *
 * What stays English on purpose is what is code: the names of components and props,
 * types, default values, the examples and the templates — what is copied is what ran.
 */

/** A value written in every language the site speaks. */
export type Localized<T = string> = Readonly<Record<Locale, T>>;

/** The language being read: the one the address names. */
export function useLocale(): Locale {
  return useRouter().locale;
}

/**
 * Changes the language: kept as the reader's preference, and the address moves to the
 * same page in it.
 */
export function useChooseLocale(): (locale: Locale) => void {
  const { setLocale } = useRouter();
  return useCallback(
    (locale) => {
      setSettings({ locale });
      setLocale(locale);
    },
    [setLocale],
  );
}

/** The interface's own words, in the reader's language. */
export function useMessages(): Messages {
  return MESSAGES[useLocale()];
}

/** A sentence of the lists in `locale`; one with no entry is shown as written. */
export function translate(text: string, locale: Locale): string {
  return locale === "es" ? (TEXT_ES[text] ?? text) : text;
}

/** `translate`, bound to the reader's language. */
export function useTranslate(): (text: string) => string {
  const locale = useLocale();
  return (text) => translate(text, locale);
}

/** How `i18n/api.es.ts` keys a description: its text, however the comment is wrapped. */
export function apiKey(description: string): string {
  return description.replace(/\s+/g, " ").trim();
}

const ApiSpanish = createContext<Readonly<Record<string, string>> | null>(null);

/* The dictionary arrives as a lazy component, so a page suspends on it the way it does
   on a guide or an example, under the same `Suspense` and the same error boundary. */
const SpanishReference = lazy(async () => {
  const { API_ES } = await import("../i18n/api.es.js");
  return {
    default: ({ children }: { children: ReactNode }) =>
      createElement(ApiSpanish, { value: API_ES }, children),
  };
});

/**
 * Wraps a page of the API reference. Read in Spanish, the Spanish of its descriptions
 * is downloaded before the page is drawn; in English there is nothing to wait for.
 */
export function ApiReference({ children }: { children: ReactNode }) {
  return useLocale() === "es"
    ? createElement(SpanishReference, null, children)
    : children;
}

/**
 * A description of the API reference in the reader's language, below `ApiReference`. A
 * description with no entry is shown as written, and `Site/Consistency` is what keeps
 * that from shipping.
 */
export function useApiTranslate(): (description: string) => string {
  const spanish = useContext(ApiSpanish);
  return (description) => spanish?.[apiKey(description)] ?? description;
}

/** Picks the reader's language out of a value written in both. */
export function useCopy<T>(copy: Localized<T>): T {
  return copy[useLocale()];
}
