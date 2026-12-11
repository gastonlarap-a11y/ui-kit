"use client";

import { useCallback, useSyncExternalStore } from "react";

import { useControllableState } from "./use-controllable-state.js";
import { useShortcut } from "./use-shortcut.js";

export interface UseAppShellOptions {
  /** Controlled: whether the desktop sidebar is collapsed to its rail of icons. */
  collapsed?: boolean;
  /** Uncontrolled starting value of `collapsed`. Defaults to `false`. */
  defaultCollapsed?: boolean;
  /**
   * Called whenever `collapsed` changes. Persisting it — a cookie, `localStorage`, the
   * user's profile — is the application's call; the shell keeps nothing between visits.
   */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Controlled: whether the mobile sidebar drawer is open. */
  mobileOpen?: boolean;
  /** Uncontrolled starting value of `mobileOpen`. Defaults to `false`. */
  defaultMobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
  /**
   * The letter that, with ⌘ on macOS or Ctrl elsewhere, toggles the sidebar. Defaults to
   * `"b"`; `false` registers no shortcut. It is ignored while the reader is typing in a
   * field, where ⌘B means bold.
   */
  shortcut?: string | false;
  /**
   * Below this query the sidebar becomes a drawer. Defaults to `"(width < 48rem)"`,
   * Tailwind's `md` breakpoint, which is also where the shell's own CSS hides the
   * desktop sidebar. Change both together if your `md` is elsewhere.
   */
  mobileQuery?: string;
}

export interface AppShellInstance {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  /** Whether `mobileQuery` matches. Always `false` on the server and the first render. */
  isMobile: boolean;
  /** What the sidebar button does: opens the drawer on a phone, collapses on desktop. */
  toggle: () => void;
}

const DEFAULT_MOBILE_QUERY = "(width < 48rem)";

/**
 * The behaviour of `AppShell`, with no markup: the collapsed and drawer states, the
 * phone/desktop switch, and the keyboard shortcut. Use it directly to build a shell of
 * your own and keep the same behaviour.
 *
 * @example
 * const shell = useAppShell({ defaultCollapsed: true });
 * <button onClick={shell.toggle} aria-expanded={!shell.collapsed}>Sidebar</button>
 */
export function useAppShell({
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  mobileOpen: mobileOpenProp,
  defaultMobileOpen = false,
  onMobileOpenChange,
  shortcut = "b",
  mobileQuery = DEFAULT_MOBILE_QUERY,
}: UseAppShellOptions = {}): AppShellInstance {
  const [collapsed, setCollapsed] = useControllableState({
    value: collapsedProp,
    defaultValue: defaultCollapsed,
    onChange: onCollapsedChange,
  });
  const [mobileOpen, setMobileOpen] = useControllableState({
    value: mobileOpenProp,
    defaultValue: defaultMobileOpen,
    onChange: onMobileOpenChange,
  });
  const isMobile = useMediaQuery(mobileQuery);

  const toggle = useCallback(() => {
    if (isMobile) setMobileOpen(!mobileOpen);
    else setCollapsed(!collapsed);
  }, [isMobile, mobileOpen, collapsed, setMobileOpen, setCollapsed]);

  useShortcut(shortcut, toggle, { ignoreWhileTyping: true });

  return {
    collapsed,
    setCollapsed,
    mobileOpen,
    setMobileOpen,
    isMobile,
    toggle,
  };
}

/**
 * `matchMedia` as React state. The server snapshot is `false`, so the first client
 * render agrees with the server's HTML and the switch happens after hydration.
 */
function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
