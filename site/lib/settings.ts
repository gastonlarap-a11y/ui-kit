import { useSyncExternalStore } from "react";

/**
 * What the reader chose for the whole site: brand, colour scheme, direction and
 * language.
 *
 * Brand, scheme and direction are written on `<html>`, not on a wrapper, so portalled
 * popups follow them too (they render into `<body>`), and all of it is kept in
 * `localStorage`, so a template opened in its own frame or tab shows the same choice
 * and follows it while both are open.
 *
 * The language is the odd one: what is read is decided by the address (`/es/…`, see
 * `router.tsx`), and what is kept here is the reader's preference, which only decides
 * where an address that names no language leads.
 */

export const BRANDS = ["blue", "green", "purple"] as const;
export const SCHEMES = ["light", "dark", "system"] as const;
export const DIRECTIONS = ["ltr", "rtl"] as const;
export const LOCALES = ["en", "es"] as const;

export type Brand = (typeof BRANDS)[number];
export type Scheme = (typeof SCHEMES)[number];
export type Direction = (typeof DIRECTIONS)[number];
export type Locale = (typeof LOCALES)[number];

export interface Settings {
  brand: Brand;
  scheme: Scheme;
  direction: Direction;
  /** The language the reader prefers. The address has the last word on what is read. */
  locale: Locale;
  /** The sections of the sidebar the reader folded away, by name. */
  closedSections: readonly string[];
}

/* The inline script in `index.html` reads the same key before the first paint. */
const KEY = "galarap-ui-docs";
const DEFAULTS: Settings = {
  brand: "blue",
  scheme: "system",
  direction: "ltr",
  locale: "en",
  closedSections: [],
};
const DARK_QUERY = "(prefers-color-scheme: dark)";

function oneOf<T extends string>(
  options: readonly T[],
  value: unknown,
  fallback: T,
): T {
  return options.find((option) => option === value) ?? fallback;
}

/**
 * The first of the reader's languages the site is written in. A browser lists them in
 * order of preference, so `["ca", "es", "en"]` reads in Spanish, not in English.
 */
export function pickLocale(languages: readonly string[]): Locale {
  for (const tag of languages) {
    const [language] = tag.toLowerCase().split("-");
    const locale = LOCALES.find((option) => option === language);
    if (locale) return locale;
  }
  return DEFAULTS.locale;
}

/** Until the reader chooses, their preference is what their browser says. */
function browserLocale(): Locale {
  return pickLocale(navigator.languages ?? [navigator.language]);
}

function read(): Settings {
  let stored: Partial<Record<keyof Settings, unknown>> = {};
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) stored = JSON.parse(raw) as typeof stored;
  } catch {
    // Storage is blocked or holds something that is not ours: the defaults are a
    // complete answer, and the choice simply is not remembered.
  }
  return {
    brand: oneOf(BRANDS, stored.brand, DEFAULTS.brand),
    scheme: oneOf(SCHEMES, stored.scheme, DEFAULTS.scheme),
    direction: oneOf(DIRECTIONS, stored.direction, DEFAULTS.direction),
    locale: oneOf(LOCALES, stored.locale, browserLocale()),
    closedSections: Array.isArray(stored.closedSections)
      ? stored.closedSections.filter((name) => typeof name === "string")
      : DEFAULTS.closedSections,
  };
}

let current: Settings | undefined;
const listeners = new Set<() => void>();

function snapshot(): Settings {
  current ??= read();
  return current;
}

/** The scheme the document is drawn in once `system` is resolved. */
export function resolveScheme(scheme: Scheme): "light" | "dark" {
  if (scheme !== "system") return scheme;
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

/**
 * `dark` is the kit's class. `system` is the site's own: `site.css` gives it
 * `color-scheme: light dark`, and the kit's colours follow the system from there with
 * no script watching for the change. Neither class is the light scheme.
 */
export function applySettings(settings: Settings = snapshot()): void {
  const root = document.documentElement;
  root.setAttribute("data-theme", settings.brand);
  root.setAttribute("dir", settings.direction);
  root.classList.toggle("dark", settings.scheme === "dark");
  root.classList.toggle("system", settings.scheme === "system");
}

function publish(next: Settings): void {
  current = next;
  applySettings(next);
  for (const listener of listeners) listener();
}

export function setSettings(patch: Partial<Settings>): void {
  const next = { ...snapshot(), ...patch };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Same as in `read`: without storage the choice lasts for this page only.
  }
  publish(next);
}

/**
 * Back to the defaults, in the light scheme and in English whatever the browser
 * speaks. The site's stories start from here.
 */
export function resetSettings(): void {
  setSettings({ ...DEFAULTS, scheme: "light" });
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (listeners.size > 1) return () => listeners.delete(listener);

  // Another frame or tab of the site changed the choice.
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY) publish(read());
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** The settings as they are now, for code that acts on them without rendering them. */
export function currentSettings(): Settings {
  return snapshot();
}

export function useSettings(): Settings {
  return useSyncExternalStore(subscribe, snapshot);
}
