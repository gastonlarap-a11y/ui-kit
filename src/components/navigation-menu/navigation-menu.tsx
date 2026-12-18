"use client";

import { NavigationMenu as BaseNavigationMenu } from "@base-ui/react/navigation-menu";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn.js";
import { composedClassName } from "../../lib/composed-class-name.js";
import { ChevronDownIcon } from "../../lib/icons.js";

export type NavigationMenuProps = ComponentProps<
  typeof BaseNavigationMenu.Root
>;

/**
 * A site's top navigation, where some entries open a panel of links. Base UI renders a
 * `<nav>`, opens a panel on hover or click, and moves the panel between triggers instead
 * of closing one and opening another.
 *
 * The portal, positioner, popup and viewport are bundled here, after your list, so you
 * only compose the list itself. Use `NavigationMenuLink` for every destination — with
 * `active` on the current page, which sets `aria-current="page"`.
 *
 * @example
 * <NavigationMenu>
 *   <NavigationMenuList>
 *     <NavigationMenuItem>
 *       <NavigationMenuTrigger>Products</NavigationMenuTrigger>
 *       <NavigationMenuContent>
 *         <NavigationMenuLink href="/analytics">Analytics</NavigationMenuLink>
 *       </NavigationMenuContent>
 *     </NavigationMenuItem>
 *     <NavigationMenuItem>
 *       <NavigationMenuLink href="/pricing" active>Pricing</NavigationMenuLink>
 *     </NavigationMenuItem>
 *   </NavigationMenuList>
 * </NavigationMenu>
 */
export function NavigationMenu({
  className,
  children,
  ...props
}: NavigationMenuProps) {
  return (
    <BaseNavigationMenu.Root
      data-slot="navigation-menu"
      className={cn(
        "relative",
        typeof className === "string" ? className : undefined,
      )}
      {...props}
    >
      {children}
      <BaseNavigationMenu.Portal>
        <BaseNavigationMenu.Positioner
          data-slot="navigation-menu-positioner"
          sideOffset={8}
          collisionPadding={8}
          className="z-50"
        >
          <BaseNavigationMenu.Popup
            data-slot="navigation-menu-popup"
            className={cn(
              "overflow-hidden rounded-(--ui-radius-lg) border-(length:--ui-border-width) border-border bg-surface-overlay text-fg shadow-(--ui-shadow-lg) backdrop-filter-(--ui-overlay-backdrop)",
              "origin-(--transform-origin) transition-[opacity,transform] duration-(--ui-duration-fast) ease-(--ui-ease-out)",
              "data-ending-style:scale-95 data-ending-style:opacity-0",
              "data-starting-style:scale-95 data-starting-style:opacity-0",
            )}
          >
            <BaseNavigationMenu.Viewport data-slot="navigation-menu-viewport" />
          </BaseNavigationMenu.Popup>
        </BaseNavigationMenu.Positioner>
      </BaseNavigationMenu.Portal>
    </BaseNavigationMenu.Root>
  );
}

/**
 * The row of top-level entries, a `<ul>`. It sets the ink its links inherit: without it a
 * top-level link inside a `.dark` subtree took the document's light-theme text colour,
 * 1.17:1 on the dark surface.
 */
export function NavigationMenuList({
  className,
  ...props
}: ComponentProps<typeof BaseNavigationMenu.List>) {
  return (
    <BaseNavigationMenu.List
      data-slot="navigation-menu-list"
      className={cn(
        "flex items-center gap-1 text-fg",
        typeof className === "string" ? className : undefined,
      )}
      {...props}
    />
  );
}

/** One top-level entry, an `<li>`: a trigger with its content, or a lone link. */
export function NavigationMenuItem(
  props: ComponentProps<typeof BaseNavigationMenu.Item>,
) {
  return (
    <BaseNavigationMenu.Item data-slot="navigation-menu-item" {...props} />
  );
}

const entryClasses = [
  "inline-flex h-(--ui-control-height-md) items-center gap-1 rounded-(--ui-radius-md) px-(--ui-control-padding-md) text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-(--ui-font-weight-medium) text-fg select-none",
  "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) outline-none hover:bg-muted",
  "focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-solid focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring",
];

/**
 * Opens its item's content. The chevron turns while the panel is open; it points down,
 * which means the same thing in either writing direction, so it does not mirror.
 */
export function NavigationMenuTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof BaseNavigationMenu.Trigger>) {
  return (
    <BaseNavigationMenu.Trigger
      data-slot="navigation-menu-trigger"
      className={composedClassName(
        props.render,
        [entryClasses, "data-popup-open:bg-muted"],
        className,
      )}
      {...props}
    >
      {children}
      <BaseNavigationMenu.Icon
        data-slot="navigation-menu-icon"
        className="text-fg-muted transition-transform duration-(--ui-duration-fast) ease-(--ui-ease-out) data-popup-open:rotate-180"
      >
        <ChevronDownIcon className="size-3.5" />
      </BaseNavigationMenu.Icon>
    </BaseNavigationMenu.Trigger>
  );
}

/** The panel an item opens. Base UI moves it into the bundled viewport while open. */
export function NavigationMenuContent({
  className,
  ...props
}: ComponentProps<typeof BaseNavigationMenu.Content>) {
  return (
    <BaseNavigationMenu.Content
      data-slot="navigation-menu-content"
      className={cn(
        "flex w-max max-w-[calc(100vw-2rem)] flex-col gap-0.5 p-2",
        typeof className === "string" ? className : undefined,
      )}
      {...props}
    />
  );
}

/**
 * A destination, an `<a>`. Pass `active` on the current page: Base UI sets
 * `aria-current="page"`, and the link reads as selected.
 *
 * `render` is for your router's link — `render={<NextLink href="/pricing" />}` — which
 * has no styling of its own. The link keeps its layout and imposes no text colour: at the
 * top level it is the list's, inside a panel the panel's.
 */
export function NavigationMenuLink({
  className,
  ...props
}: ComponentProps<typeof BaseNavigationMenu.Link>) {
  return (
    <BaseNavigationMenu.Link
      data-slot="navigation-menu-link"
      className={cn(
        "flex flex-col gap-0.5 rounded-(--ui-radius-md) px-3 py-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height)",
        "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) outline-none hover:bg-muted",
        "focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:-outline-offset-(--ui-focus-ring-width) focus-visible:outline-ring focus-visible:outline-solid",
        "data-active:bg-muted data-active:font-(--ui-font-weight-medium)",
        typeof className === "string" ? className : undefined,
      )}
      {...props}
    />
  );
}
