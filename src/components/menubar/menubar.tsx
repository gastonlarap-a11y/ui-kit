"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Menubar as BaseMenubar } from "@base-ui/react/menubar";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn.js";
import { composedClassName } from "../../lib/composed-class-name.js";

export type MenubarProps = ComponentProps<typeof BaseMenubar>;

/**
 * A row of menus, as in a desktop application: File, Edit, View. Base UI moves focus
 * between the top-level triggers with the arrow keys and keeps the row a single tab stop.
 *
 * Each menu inside is an ordinary `DropdownMenu` whose trigger is a `MenubarTrigger`, so
 * the items, groups and checkbox items are the ones you already know.
 *
 * @example
 * <Menubar>
 *   <DropdownMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <DropdownMenuContent>
 *       <DropdownMenuItem>New file</DropdownMenuItem>
 *     </DropdownMenuContent>
 *   </DropdownMenu>
 *   <DropdownMenu>
 *     <MenubarTrigger>Edit</MenubarTrigger>
 *     <DropdownMenuContent>…</DropdownMenuContent>
 *   </DropdownMenu>
 * </Menubar>
 */
export function Menubar({ className, ...props }: MenubarProps) {
  return (
    <BaseMenubar
      data-slot="menubar"
      className={cn(
        "flex w-fit items-center gap-0.5 rounded-(--ui-radius-md) border-(length:--ui-border-width) border-border bg-surface p-0.5 data-[orientation=vertical]:flex-col",
        typeof className === "string" ? className : undefined,
      )}
      {...props}
    />
  );
}

/**
 * One top-level entry of the bar. It is `Menu.Trigger` with the bar's styling, so it
 * opens the `DropdownMenu` it sits in. Its height is fixed at the `sm` control height,
 * like a `Toolbar` item: a menubar is one dense row with no second size to be.
 */
export function MenubarTrigger({
  className,
  ...props
}: ComponentProps<typeof BaseMenu.Trigger>) {
  return (
    <BaseMenu.Trigger
      data-slot="menubar-trigger"
      className={composedClassName(
        props.render,
        [
          "inline-flex h-(--ui-control-height-sm) items-center rounded-(--ui-radius-sm) px-(--ui-control-padding-sm) text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-(--ui-font-weight-medium) text-fg select-none",
          "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) outline-none",
          "hover:bg-muted data-popup-open:bg-muted",
          "focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:-outline-offset-(--ui-focus-ring-width) focus-visible:outline-ring focus-visible:outline-solid",
          "data-disabled:pointer-events-none data-disabled:opacity-(--ui-disabled-opacity)",
        ],
        className,
      )}
      {...props}
    />
  );
}
