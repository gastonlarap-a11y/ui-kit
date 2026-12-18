import {
  AppShell,
  AppShellContent,
  AppShellHeader,
  AppShellMain,
  AppShellNav,
  AppShellNavGroup,
  AppShellNavItem,
  AppShellSidebar,
  AppShellSidebarHeader,
  AppShellSidebarTrigger,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  buttonVariants,
  CommandMenu,
  Kbd,
  KbdGroup,
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
  Toggle,
  ToggleGroup,
  type CommandMenuGroup,
} from "@galarap/ui";
import api from "virtual:kit-api";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { SITE } from "./content.js";
import { MESSAGES } from "./i18n/messages.js";
import {
  translate,
  useChooseLocale,
  useLocale,
  useMessages,
  useTranslate,
} from "./lib/i18n.js";
import {
  GitHubIcon,
  LogoMark,
  MoonIcon,
  PaletteIcon,
  SearchIcon,
  SunIcon,
} from "./lib/icons.js";
import { Link, useRouter } from "./lib/router.js";
import {
  BRANDS,
  currentSettings,
  DIRECTIONS,
  LOCALES,
  resolveScheme,
  SCHEMES,
  setSettings,
  useSettings,
} from "./lib/settings.js";
import { findPage, PAGES, SECTIONS } from "./registry.js";

/** One row of the appearance panel: a named group in which exactly one option is on. */
function Choice<T extends string>({
  label,
  options,
  value,
  onChange,
  render,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  render: (option: T) => ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-(length:--ui-text-xs)/(--ui-text-xs--line-height) font-medium text-fg-muted">
        {label}
      </span>
      <ToggleGroup
        aria-label={label}
        value={[value]}
        onValueChange={(next: unknown[]) => {
          // Pressing the option that is already on would leave none selected.
          const chosen = options.find((option) => option === next[0]);
          if (chosen) onChange(chosen);
        }}
      >
        {options.map((option) => (
          <Toggle
            key={option}
            value={option}
            size="sm"
            // A `Toggle` is a square for a glyph; one that holds a word is as wide as it.
            className="w-auto flex-1 gap-2 px-3"
          >
            {render(option)}
          </Toggle>
        ))}
      </ToggleGroup>
    </div>
  );
}

/**
 * Brand, scheme, direction and language. Each is written on `<html>`, so popups follow
 * too.
 */
function Preferences() {
  const settings = useSettings();
  const t = useMessages();
  const locale = useLocale();
  const chooseLocale = useChooseLocale();
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={t.frame.preferences}
          >
            <PaletteIcon />
          </Button>
        }
      />
      <PopoverContent align="end" className="flex w-72 flex-col gap-4">
        <PopoverTitle>{t.frame.preferences}</PopoverTitle>
        <Choice
          label={t.frame.language}
          options={LOCALES}
          value={locale}
          onChange={chooseLocale}
          // Each language is named in itself, and marked so it is pronounced in it.
          render={(option) => (
            <span lang={option}>{t.languages[option].name}</span>
          )}
        />
        <Choice
          label={t.frame.brand}
          options={BRANDS}
          value={settings.brand}
          onChange={(brand) => setSettings({ brand })}
          render={(brand) => (
            <>
              {/* Each dot sits in its own themed subtree, so it shows its brand's
                  accent whichever brand the page is in. */}
              <span data-theme={brand} className="flex">
                <span className="size-2.5 rounded-full bg-accent" />
              </span>
              {t.frame.brands[brand]}
            </>
          )}
        />
        <Choice
          label={t.frame.scheme}
          options={SCHEMES}
          value={settings.scheme}
          onChange={(scheme) => setSettings({ scheme })}
          render={(scheme) => t.frame.schemes[scheme]}
        />
        <Choice
          label={t.frame.direction}
          options={DIRECTIONS}
          value={settings.direction}
          onChange={(direction) => setSettings({ direction })}
          render={(direction) => t.frame.directions[direction]}
        />
      </PopoverContent>
    </Popover>
  );
}

const PAGER_LINK =
  "group flex flex-col gap-0.5 rounded-(--ui-radius-lg) border border-border bg-surface p-4 outline-none transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid";

/** The page before and the page after, in the order the sidebar lists them. */
function Pager({ path }: { path: string }) {
  const t = useMessages();
  const tr = useTranslate();
  const index = PAGES.findIndex((page) => page.path === path);
  if (index === -1) return null;
  const previous = PAGES[index - 1];
  const next = PAGES[index + 1];
  return (
    <nav
      aria-label={t.frame.pager}
      className="mt-6 grid gap-3 border-t border-border pt-6 sm:grid-cols-2"
    >
      {previous ? (
        <Link to={previous.path} rel="prev" className={PAGER_LINK}>
          <span className="text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-fg-muted">
            {t.frame.previous}
          </span>
          <span className="text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-semibold text-fg">
            {tr(previous.title)}
          </span>
        </Link>
      ) : null}
      {next ? (
        <Link
          to={next.path}
          rel="next"
          className={`${PAGER_LINK} items-end text-end sm:col-start-2`}
        >
          <span className="text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-fg-muted">
            {t.frame.next}
          </span>
          <span className="text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-semibold text-fg">
            {tr(next.title)}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}

/**
 * The frame every page of the site sits in, built from the kit's own organisms:
 * `AppShell` for the layout, `CommandMenu` for the search.
 */
export function Frame({ children }: { children: ReactNode }) {
  const router = useRouter();
  const settings = useSettings();
  const t = useMessages();
  const tr = useTranslate();
  const locale = useLocale();
  const chooseLocale = useChooseLocale();
  const [navOpen, setNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const main = useRef<HTMLElement>(null);
  const arrived = useRef(false);

  const page = findPage(router.path);
  const dark = resolveScheme(settings.scheme) === "dark";
  const { navigate } = router;

  useEffect(() => {
    document.title = page
      ? `${translate(page.title, locale)} · ${SITE.name}`
      : SITE.name;
    // Not on the first page: the browser put the focus where it belongs. After that a
    // new page starts at its content, as it would after a full load.
    if (arrived.current) main.current?.focus({ preventScroll: true });
    arrived.current = true;
  }, [page, router.path, locale]);

  /* Arriving on a page opens the section it is listed in: a reader who folded "Atoms"
     and then searched for Button must still see where Button is. */
  const section = page?.section;
  useEffect(() => {
    const { closedSections } = currentSettings();
    if (section && closedSections.includes(section)) {
      setSettings({
        closedSections: closedSections.filter((name) => name !== section),
      });
    }
  }, [section, router.path]);

  const commands = useMemo<CommandMenuGroup[]>(() => {
    const t = MESSAGES[locale];
    return [
      ...SECTIONS.map((section) => ({
        label: t.sections[section],
        items: PAGES.filter((entry) => entry.section === section).map(
          (entry) => ({
            id: entry.path,
            label: translate(entry.title, locale),
            // Found by its English name too: that is what the code calls it.
            keywords: [
              ...entry.keywords,
              entry.title,
              translate(entry.summary, locale),
            ],
            onSelect: () => navigate(entry.path),
          }),
        ),
      })),
      {
        label: t.frame.preferences,
        items: [
          {
            id: "scheme",
            label: dark ? t.frame.toLight : t.frame.toDark,
            keywords: ["theme", "dark", "light", "tema", "oscuro", "claro"],
            onSelect: () => setSettings({ scheme: dark ? "light" : "dark" }),
          },
          ...BRANDS.map((brand) => ({
            id: `brand-${brand}`,
            label: t.frame.useBrand(t.frame.brands[brand]),
            keywords: ["theme", "palette", "tema", "paleta", brand],
            onSelect: () => setSettings({ brand }),
          })),
          ...LOCALES.filter((other) => other !== locale).map((other) => ({
            id: `locale-${other}`,
            // Offered in the language it leads to: whoever needs it reads that one.
            label: t.languages[other].command,
            keywords: ["language", "idioma", t.languages[other].name],
            onSelect: () => chooseLocale(other),
          })),
        ],
      },
    ];
  }, [navigate, chooseLocale, dark, locale]);

  return (
    <AppShell
      // The sidebar holds sixty text links: it has no rail of icons to collapse to.
      collapsed={false}
      shortcut={false}
      mobileOpen={navOpen}
      onMobileOpenChange={setNavOpen}
    >
      <AppShellSidebar label={t.frame.documentation}>
        <AppShellSidebarHeader>
          <Link
            to="/"
            onClick={() => setNavOpen(false)}
            className="flex items-center gap-2.5 rounded-(--ui-radius-md) p-1.5 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-semibold text-fg outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
          >
            <LogoMark />
            {/* A package name is not a word of the page's language: `bdi` keeps its `@`
                in front under `dir="rtl"`. */}
            <bdi>{SITE.name}</bdi>
            <Badge variant="neutral" className="ms-auto font-mono">
              v{api.version}
            </Badge>
          </Link>
        </AppShellSidebarHeader>
        <AppShellNav label={t.frame.documentation}>
          {SECTIONS.map((name) => (
            <AppShellNavGroup
              key={name}
              label={t.sections[name]}
              collapsible
              open={!settings.closedSections.includes(name)}
              onOpenChange={(open) =>
                setSettings({
                  closedSections: open
                    ? settings.closedSections.filter((other) => other !== name)
                    : [...settings.closedSections, name],
                })
              }
            >
              {PAGES.filter((entry) => entry.section === name).map((entry) => (
                <AppShellNavItem
                  key={entry.path}
                  active={entry.path === router.path}
                  // Seventy-odd links: the small row keeps a section on one screen.
                  className="h-(--ui-control-height-sm)"
                  render={
                    <Link to={entry.path} onClick={() => setNavOpen(false)} />
                  }
                >
                  {tr(entry.title)}
                </AppShellNavItem>
              ))}
            </AppShellNavGroup>
          ))}
        </AppShellNav>
      </AppShellSidebar>

      <AppShellContent>
        <AppShellHeader>
          <AppShellSidebarTrigger
            className="md:hidden"
            label={t.frame.openNavigation}
          />
          {page ? (
            <Breadcrumb
              label={t.frame.youAreHere}
              className="hidden min-w-0 sm:block"
            >
              <BreadcrumbList>
                <BreadcrumbItem>{t.sections[page.section]}</BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{tr(page.title)}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          ) : null}
          <div className="ms-auto flex items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              className="me-1 gap-2 text-fg-muted"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon />
              {/* The word is the button's name at every width: on a phone it is only
                  hidden from the eye. A name written apart would have to repeat what
                  is on screen, keys included (SC 2.5.3). */}
              <span className="max-sm:sr-only">{t.frame.search}</span>
              <KbdGroup aria-hidden dir="ltr" className="hidden sm:inline-flex">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={dark ? t.frame.toLight : t.frame.toDark}
              onClick={() => setSettings({ scheme: dark ? "light" : "dark" })}
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </Button>
            <ToggleGroup
              aria-label={t.frame.language}
              // On a phone the header has no room for it: it is in the panel beside it.
              className="max-md:hidden"
              value={[locale]}
              onValueChange={(next: unknown[]) => {
                const chosen = LOCALES.find((option) => option === next[0]);
                if (chosen) chooseLocale(chosen);
              }}
            >
              {LOCALES.map((option) => (
                <Toggle
                  key={option}
                  value={option}
                  size="sm"
                  lang={option}
                  className="h-6 w-auto px-2"
                >
                  {/* The name starts with the letters on screen (SC 2.5.3) and goes on
                      to say the language in full. */}
                  <span className="uppercase">{option}</span>{" "}
                  <span className="sr-only">{t.languages[option].name}</span>
                </Toggle>
              ))}
            </ToggleGroup>
            <Preferences />
            <a
              href={SITE.repository}
              aria-label={t.frame.source}
              className={buttonVariants({ variant: "ghost", size: "icon-sm" })}
            >
              <GitHubIcon />
            </a>
          </div>
        </AppShellHeader>
        <AppShellMain ref={main} tabIndex={-1} className="outline-none">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 pb-16">
            {children}
            <Pager path={router.path} />
          </div>
        </AppShellMain>
      </AppShellContent>

      <CommandMenu
        groups={commands}
        open={searchOpen}
        onOpenChange={setSearchOpen}
        label={t.frame.search}
        inputLabel={t.frame.searchLabel}
        placeholder={t.frame.searchPlaceholder}
        empty={t.frame.searchEmpty}
      />
    </AppShell>
  );
}
