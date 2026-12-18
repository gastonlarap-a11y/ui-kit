import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";

import { LOCALES, type Locale } from "./settings.js";

/**
 * The site's router: a flat list of paths over the History API. The routes are a list,
 * not a tree, and nothing loads data, which is all a routing library would add.
 *
 * A path is written without the deployment base, without the language and without a
 * trailing slash (`/components/button`). `href` turns it into what the address bar
 * shows.
 *
 * The language is part of the address, so each one has a URL a search engine can
 * index and a link can name: `/es/components/button` is the Spanish of
 * `/components/button`. English, the language the code is written in, has no prefix.
 */

const UNPREFIXED: Locale = "en";

/** `/es/guides/theming` is `/guides/theming` in Spanish; an address with no prefix is English. */
export function splitLocale(path: string): { locale: Locale; path: string } {
  const [, first, ...rest] = path.split("/");
  const locale = LOCALES.find(
    (option) => option !== UNPREFIXED && option === first,
  );
  return locale
    ? { locale, path: `/${rest.join("/")}` }
    : { locale: UNPREFIXED, path };
}

/** The opposite of `splitLocale`: a site path as it is addressed in `locale`. */
export function withLocale(path: string, locale: Locale): string {
  if (locale === UNPREFIXED) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export interface RouterValue {
  path: string;
  hash: string;
  /** The language the address names. */
  locale: Locale;
  /** Goes to `to` in the language being read. */
  navigate: (to: string) => void;
  /** The same page in another language. It replaces the address: it is not a new stop. */
  setLocale: (locale: Locale) => void;
  /** The address of `to`, in the language being read unless another is named. */
  href: (to: string, locale?: Locale) => string;
  /** Whether `href` gives a URL a frame can load. False in a story, which has no URL. */
  addressable: boolean;
}

const RouterContext = createContext<RouterValue | null>(null);

export function useRouter(): RouterValue {
  const router = useContext(RouterContext);
  if (!router)
    throw new Error("useRouter needs a BrowserRouter or MemoryRouter");
  return router;
}

function split(to: string): { path: string; hash: string } {
  const at = to.indexOf("#");
  const path = (at === -1 ? to : to.slice(0, at)).replace(/\/+$/, "") || "/";
  return { path, hash: at === -1 ? "" : to.slice(at + 1) };
}

/**
 * Jumps to the anchor, or to the top when the destination names none. At once: a new
 * page starts at its top, it does not travel there.
 */
export function scrollToTarget(hash: string): void {
  const target = hash ? document.getElementById(hash) : null;
  if (target) target.scrollIntoView({ behavior: "instant" });
  else window.scrollTo({ top: 0, behavior: "instant" });
}

function address(): string {
  return window.location.pathname + window.location.hash;
}

/**
 * Where a reader who prefers `preferred` belongs when they arrive at `pathname`, or
 * `null` when they are already there.
 *
 * Only an address that names no language moves. `/es/…` is Spanish for whoever opens
 * it, which is what lets a link, and a search engine, mean one language; a crawler has
 * no preference, so it reads every address as it is written.
 */
export function preferredAddress(
  pathname: string,
  base: string,
  preferred: Locale,
): string | null {
  const prefix = base.replace(/\/+$/, "");
  const inside = pathname.startsWith(prefix)
    ? pathname.slice(prefix.length)
    : pathname;
  const { locale, path } = splitLocale(split(inside || "/").path);
  if (locale !== UNPREFIXED || preferred === UNPREFIXED) return null;
  return `${prefix}${withLocale(path, preferred)}/`;
}

/** `base` is where the site is served from: Vite's `import.meta.env.BASE_URL`. */
export function BrowserRouter({
  base,
  children,
}: {
  base: string;
  children: ReactNode;
}) {
  const prefix = base.replace(/\/+$/, "");
  /* In state, not in an external store: React only animates an update it can hold
     back, a Transition, and a store's updates are never one. */
  const [current, setCurrent] = useState(address);
  /* Counts the navigations made from here, so the page is scrolled once per arrival
     and never for Back and Forward, where the browser restores its own position. */
  const [arrivals, setArrivals] = useState(0);
  const first = useRef(true);

  useEffect(() => {
    const onPop = () => setCurrent(address());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const [pathname = "/", hash = ""] = current.split("#");
  const inside = pathname.startsWith(prefix)
    ? pathname.slice(prefix.length)
    : pathname;
  const { locale, path } = splitLocale(split(inside || "/").path);

  const href = (to: string, inLocale: Locale = locale) => {
    const target = split(to);
    const localized = withLocale(target.path, inLocale);
    // A directory URL: GitHub Pages serves `button/index.html` there directly, and
    // answers the slashless form with a redirect.
    return `${prefix}${localized === "/" ? "/" : `${localized}/`}${target.hash ? `#${target.hash}` : ""}`;
  };

  /* Built on every render, and this renders only when the address changes: there is
     nothing above it that draws again. */
  const value: RouterValue = {
    path,
    hash,
    locale,
    href,
    addressable: true,
    navigate(to) {
      window.history.pushState(null, "", href(to));
      // A Transition: `<ViewTransition>` fades the old page into the new one.
      startTransition(() => {
        setCurrent(address());
        setArrivals((count) => count + 1);
      });
    },
    setLocale(next) {
      const here = hash ? `${path}#${hash}` : path;
      window.history.replaceState(null, "", href(here, next));
      startTransition(() => setCurrent(address()));
    },
  };

  /* Once React has drawn the destination, so the anchor exists, and before the browser
     paints it, so the new page is never seen at the old page's scroll position. */
  useLayoutEffect(() => {
    if (first.current) first.current = false;
    else scrollToTarget(window.location.hash.slice(1));
  }, [arrivals]);

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

/** The same router with the location held in state, for a story or a test. */
export function MemoryRouter({
  initial = "/",
  children,
}: {
  initial?: string;
  children: ReactNode;
}) {
  const [location, setLocation] = useState(() => {
    const { path, hash } = split(initial);
    return { ...splitLocale(path), hash };
  });
  const value = useMemo<RouterValue>(
    () => ({
      ...location,
      href: (to, inLocale = location.locale) => `#${withLocale(to, inLocale)}`,
      addressable: false,
      navigate: (to) =>
        setLocation((before) => ({ ...split(to), locale: before.locale })),
      setLocale: (locale) => setLocation((before) => ({ ...before, locale })),
    }),
    [location],
  );
  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export interface LinkProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> {
  /** A site path, optionally with an anchor: `/guides/theming#scoped`. */
  to: string;
  ref?: Ref<HTMLAnchorElement>;
}

/**
 * An in-site link. It is a real `<a href>`, so opening it in a new tab, copying its
 * address and reading it with a screen reader all work; only a plain click is taken over.
 * It has no styling: pass it to a kit component's `render`, or give it classes.
 */
export function Link({ to, onClick, ...props }: LinkProps) {
  const router = useRouter();
  return (
    <a
      {...props}
      href={router.href(to)}
      onClick={(event) => {
        onClick?.(event);
        const plain =
          event.button === 0 &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          !event.altKey;
        if (event.defaultPrevented || !plain || props.target) return;
        event.preventDefault();
        router.navigate(to);
      }}
    />
  );
}
