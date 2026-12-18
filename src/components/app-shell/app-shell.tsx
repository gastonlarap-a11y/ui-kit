"use client";

import { useRender } from "@base-ui/react/use-render";
import {
  createContext,
  useContext,
  useId,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";

import { cn } from "../../lib/cn.js";
import { ChevronDownIcon, SidebarIcon } from "../../lib/icons.js";
import {
  useAppShell,
  type AppShellInstance,
  type UseAppShellOptions,
} from "../../lib/use-app-shell.js";
import { Button } from "../button/button.js";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "../collapsible/collapsible.js";
import { Drawer, DrawerContent, DrawerTitle } from "../drawer/drawer.js";
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip/tooltip.js";

interface AppShellContextValue extends AppShellInstance {
  sidebarId: string;
}

const AppShellContext = createContext<AppShellContextValue | null>(null);

/**
 * Whether the sidebar being rendered is the collapsed rail. The drawer copy of the
 * sidebar is never collapsed, whatever the desktop one is doing.
 */
const RailContext = createContext(false);

function useAppShellContext(part: string): AppShellContextValue {
  const context = useContext(AppShellContext);
  if (!context)
    throw new Error(`<${part}> must be rendered inside <AppShell>.`);
  return context;
}

export interface AppShellProps
  extends UseAppShellOptions, HTMLAttributes<HTMLDivElement> {
  ref?: Ref<HTMLDivElement>;
}

/**
 * The frame of an application: a sidebar of navigation beside a header and the page.
 *
 * On desktop the sidebar collapses to a rail of icons, whose labels then show as
 * tooltips. Below Tailwind's `md` breakpoint it leaves the layout and opens as a drawer
 * instead. `AppShellSidebarTrigger` does whichever applies, and so does ⌘B / Ctrl+B.
 *
 * Both states can be controlled (`collapsed`, `mobileOpen`) or left to the shell
 * (`defaultCollapsed`). The behaviour lives in `useAppShell`, exported on its own.
 *
 * @example
 * <AppShell>
 *   <AppShellSidebar>
 *     <AppShellNav>
 *       <AppShellNavGroup label="Workspace">
 *         <AppShellNavItem href="/" icon={<HomeGlyph />} active>Home</AppShellNavItem>
 *       </AppShellNavGroup>
 *     </AppShellNav>
 *   </AppShellSidebar>
 *   <AppShellContent>
 *     <AppShellHeader>
 *       <AppShellSidebarTrigger />
 *     </AppShellHeader>
 *     <AppShellMain>…</AppShellMain>
 *   </AppShellContent>
 * </AppShell>
 */
export function AppShell({
  collapsed,
  defaultCollapsed,
  onCollapsedChange,
  mobileOpen,
  defaultMobileOpen,
  onMobileOpenChange,
  shortcut,
  mobileQuery,
  className,
  ...props
}: AppShellProps) {
  const shell = useAppShell({
    collapsed,
    defaultCollapsed,
    onCollapsedChange,
    mobileOpen,
    defaultMobileOpen,
    onMobileOpenChange,
    shortcut,
    mobileQuery,
  });
  const sidebarId = useId();

  return (
    <AppShellContext.Provider value={{ ...shell, sidebarId }}>
      <div
        data-slot="app-shell"
        className={cn("flex min-h-dvh bg-canvas text-fg", className)}
        {...props}
      />
    </AppShellContext.Provider>
  );
}

export interface AppShellSidebarProps extends HTMLAttributes<HTMLElement> {
  /** Accessible name of the sidebar, and the drawer's title on a phone. */
  label?: string;
  children?: ReactNode;
}

/**
 * The sidebar. On desktop an `<aside>` that sticks to the viewport and collapses to a
 * rail; on a phone the same children open in a drawer from the starting edge.
 *
 * Inside it, `group-data-collapsed/sidebar:` targets the rail — hide a product name, for
 * instance, and keep its logo.
 */
export function AppShellSidebar({
  label = "Sidebar",
  className,
  children,
  ...props
}: AppShellSidebarProps) {
  const shell = useAppShellContext("AppShellSidebar");

  return (
    <>
      <RailContext.Provider value={shell.collapsed}>
        <aside
          id={shell.sidebarId}
          data-slot="app-shell-sidebar"
          data-collapsed={shell.collapsed || undefined}
          aria-label={label}
          className={cn(
            "group/sidebar sticky top-0 hidden h-dvh w-(--ui-sidebar-width) shrink-0 flex-col gap-2 overflow-x-hidden border-e-(length:--ui-border-width) border-border bg-surface p-2 md:flex",
            "transition-[width] duration-(--ui-duration-base) ease-(--ui-ease-out) data-collapsed:w-(--ui-sidebar-width-collapsed)",
            className,
          )}
          {...props}
        >
          {children}
        </aside>
      </RailContext.Provider>

      {/* Mounted only on a phone: on desktop a second, closed copy would be inert
          markup, and `isMobile` is false on the server so the HTML never carries it. */}
      {shell.isMobile ? (
        <Drawer
          side="start"
          open={shell.mobileOpen}
          onOpenChange={shell.setMobileOpen}
        >
          <DrawerContent
            data-slot="app-shell-drawer"
            className={cn(
              "group/sidebar w-(--ui-sidebar-width) gap-2 bg-surface p-2",
              className,
            )}
          >
            <DrawerTitle className="sr-only">{label}</DrawerTitle>
            {children}
          </DrawerContent>
        </Drawer>
      ) : null}
    </>
  );
}

/** The top of the sidebar: a logo, a workspace switcher. */
export function AppShellSidebarHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      data-slot="app-shell-sidebar-header"
      className={cn(
        "flex min-h-(--ui-control-height-md) items-center gap-2 px-2",
        className,
      )}
      {...props}
    />
  );
}

/** The bottom of the sidebar, pushed down by the navigation: an account, a help link. */
export function AppShellSidebarFooter({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      data-slot="app-shell-sidebar-footer"
      className={cn("mt-auto flex flex-col gap-1", className)}
      {...props}
    />
  );
}

export interface AppShellNavProps extends HTMLAttributes<HTMLElement> {
  /** Accessible name of the navigation landmark. Defaults to `"Main"`. */
  label?: string;
  ref?: Ref<HTMLElement>;
}

export function AppShellNav({
  label = "Main",
  className,
  ...props
}: AppShellNavProps) {
  return (
    <nav
      data-slot="app-shell-nav"
      aria-label={label}
      className={cn(
        "flex min-h-0 flex-1 scrollbar-thin scrollbar-thumb-border-strong scrollbar-track-transparent flex-col gap-4 overflow-y-auto",
        className,
      )}
      {...props}
    />
  );
}

export interface AppShellNavGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** The group's heading. On the rail it stays for screen readers only. */
  label: string;
  /**
   * Makes the heading a button that folds the group away. For a navigation long enough
   * to scroll: a reader keeps open the two sections they work in. Folded, the items stay
   * in the document, so the browser's find-in-page still reads them and opens the group
   * on a match. The rail ignores it, because a rail has no headings to press.
   */
  collapsible?: boolean;
  /** Whether a collapsible group starts open. Defaults to `true`. */
  defaultOpen?: boolean;
  /** The controlled state of a collapsible group. */
  open?: boolean;
  /**
   * Called when the heading of a collapsible group is pressed, and when the browser's
   * find-in-page opens a folded group.
   */
  onOpenChange?: (open: boolean) => void;
  ref?: Ref<HTMLDivElement>;
}

/**
 * A labelled list of items.
 *
 * With `collapsible` its heading folds it. Keep the group that holds the current page
 * open — control `open` from your router — or the reader loses where they are.
 *
 * @example
 * <AppShellNavGroup label="Workspace" collapsible defaultOpen={false}>
 *   <AppShellNavItem href="/members">Members</AppShellNavItem>
 * </AppShellNavGroup>
 */
export function AppShellNavGroup({
  label,
  collapsible = false,
  defaultOpen = true,
  open,
  onOpenChange,
  className,
  children,
  ...props
}: AppShellNavGroupProps) {
  const labelId = useId();
  const rail = useContext(RailContext);

  if (collapsible && !rail) {
    return (
      <Collapsible
        data-slot="app-shell-nav-group"
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        className={cn("gap-1", className)}
        {...props}
      >
        <CollapsibleTrigger
          id={labelId}
          data-slot="app-shell-nav-group-label"
          className="group/nav-group-label h-(--ui-control-height-sm) w-full justify-between px-2.5 hover:bg-muted hover:text-fg focus-visible:-outline-offset-(--ui-focus-ring-width)"
        >
          <span className="truncate">{label}</span>
          <ChevronDownIcon
            aria-hidden
            className="size-(--ui-icon-size) shrink-0 text-fg-muted transition-transform duration-(--ui-duration-fast) ease-(--ui-ease-out) group-data-panel-open/nav-group-label:rotate-180"
          />
        </CollapsibleTrigger>
        {/* Folded, the links stay in the document for the browser's find-in-page, which
            opens the group on a match. Where `hidden="until-found"` is not supported
            they are simply hidden. */}
        <CollapsiblePanel hiddenUntilFound>
          {/* The rule down the side says these belong to the heading above them. */}
          <ul
            aria-labelledby={labelId}
            className="ms-4 flex flex-col gap-0.5 border-s-(length:--ui-border-width) border-border ps-1.5"
          >
            {children}
          </ul>
        </CollapsiblePanel>
      </Collapsible>
    );
  }

  return (
    <div
      data-slot="app-shell-nav-group"
      className={cn("flex flex-col gap-1", className)}
      {...props}
    >
      <p
        id={labelId}
        data-slot="app-shell-nav-group-label"
        className="truncate px-2.5 text-(length:--ui-text-xs)/(--ui-text-xs--line-height) font-(--ui-font-weight-medium) text-fg-muted group-data-collapsed/sidebar:sr-only"
      >
        {label}
      </p>
      <ul aria-labelledby={labelId} className="flex flex-col gap-0.5">
        {children}
      </ul>
    </div>
  );
}

export interface AppShellNavItemProps extends useRender.ComponentProps<"a"> {
  /** A 16px glyph. It is what the rail shows. */
  icon?: ReactNode;
  /** The current page: sets `aria-current="page"` and the selected look. */
  active?: boolean;
}

/**
 * A destination. It renders an `<a>` inside an `<li>`; `render` swaps in your router's
 * link, which has no styling of its own. On the rail its label becomes a tooltip on the
 * trailing side and stays in the link's accessible name.
 */
export function AppShellNavItem({
  icon,
  active = false,
  render,
  className,
  children,
  ref,
  ...props
}: AppShellNavItemProps) {
  const onRail = useContext(RailContext);

  const link = useRender({
    defaultTagName: "a",
    render,
    ref,
    props: {
      ...props,
      "data-slot": "app-shell-nav-item",
      "data-active": active || undefined,
      "aria-current": active ? "page" : undefined,
      className: cn(
        "flex h-(--ui-control-height-md) items-center gap-2.5 rounded-(--ui-radius-md) px-2.5 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted",
        "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) hover:bg-muted hover:text-fg",
        "outline-none focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:-outline-offset-(--ui-focus-ring-width) focus-visible:outline-ring focus-visible:outline-solid",
        "data-active:bg-muted data-active:font-(--ui-font-weight-medium) data-active:text-fg",
        className,
      ),
      children: (
        <>
          {icon ? (
            <span
              aria-hidden
              className="flex size-4 shrink-0 items-center justify-center [&>svg]:size-4"
            >
              {icon}
            </span>
          ) : null}
          <span className="truncate group-data-collapsed/sidebar:sr-only">
            {children}
          </span>
        </>
      ),
    },
  });

  return (
    <li data-slot="app-shell-nav-item-wrapper">
      {/* Always a Tooltip, disabled off the rail, so collapsing does not remount the
          link and drop focus from it. */}
      <Tooltip disabled={!onRail}>
        <TooltipTrigger render={link} />
        <TooltipContent side="inline-end" sideOffset={10}>
          {children}
        </TooltipContent>
      </Tooltip>
    </li>
  );
}

export interface AppShellSidebarTriggerProps {
  /** Accessible name of the button. Defaults to `"Toggle sidebar"`. */
  label?: string;
  className?: string;
}

/**
 * Collapses the sidebar on desktop and opens its drawer on a phone. `aria-expanded`
 * reports the sidebar the reader can see.
 */
export function AppShellSidebarTrigger({
  label = "Toggle sidebar",
  className,
}: AppShellSidebarTriggerProps) {
  const shell = useAppShellContext("AppShellSidebarTrigger");
  return (
    <Button
      data-slot="app-shell-sidebar-trigger"
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      aria-controls={shell.isMobile ? undefined : shell.sidebarId}
      aria-expanded={shell.isMobile ? shell.mobileOpen : !shell.collapsed}
      className={className}
      onClick={shell.toggle}
    >
      <SidebarIcon className="size-(--ui-icon-size) rtl:-scale-x-100" />
    </Button>
  );
}

/** The column beside the sidebar: header on top, the page below. */
export function AppShellContent({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      data-slot="app-shell-content"
      className={cn("flex min-w-0 flex-1 flex-col", className)}
      {...props}
    />
  );
}

/**
 * The bar across the top of the page, a `<header>`, so the page's banner landmark. It
 * sticks while the page scrolls and blurs what passes under it.
 */
export function AppShellHeader({
  className,
  ...props
}: HTMLAttributes<HTMLElement> & { ref?: Ref<HTMLElement> }) {
  return (
    <header
      data-slot="app-shell-header"
      className={cn(
        "sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b-(length:--ui-border-width) border-border bg-canvas/(--ui-bar-opacity) px-4 backdrop-filter-(--ui-bar-backdrop)",
        className,
      )}
      {...props}
    />
  );
}

/** The page itself, the document's `<main>`. */
export function AppShellMain({
  className,
  ...props
}: HTMLAttributes<HTMLElement> & { ref?: Ref<HTMLElement> }) {
  return (
    <main
      data-slot="app-shell-main"
      className={cn("flex flex-1 flex-col gap-6 p-4 md:p-6", className)}
      {...props}
    />
  );
}
