"use client";

import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn.js";
import { CheckIcon } from "../../lib/icons.js";
import {
  groupLabelClasses,
  itemClasses,
  popupScrollClasses,
  popupSurfaceClasses,
} from "../../lib/popup-classes.js";

export type ContextMenuProps = ComponentProps<typeof BaseContextMenu.Root>;

/**
 * A menu that opens where the pointer is, on right click or long press. Base UI supplies
 * the menu semantics, typeahead and arrow-key navigation; the items look and behave like
 * `DropdownMenu`'s.
 *
 * A context menu is a shortcut, never the only way in: touch and assistive-technology
 * users may not be able to open it, so every action in it must also be reachable from a
 * visible control — a `DropdownMenu` on the same row, a toolbar, a button.
 *
 * @example
 * <ContextMenu>
 *   <ContextMenuTrigger className="rounded-md border border-dashed p-8">
 *     Right-click a file
 *   </ContextMenuTrigger>
 *   <ContextMenuContent>
 *     <ContextMenuItem onClick={rename}>Rename</ContextMenuItem>
 *     <ContextMenuSeparator />
 *     <ContextMenuItem onClick={remove}>Delete</ContextMenuItem>
 *   </ContextMenuContent>
 * </ContextMenu>
 */
export function ContextMenu(props: ContextMenuProps) {
  return <BaseContextMenu.Root {...props} />;
}

/**
 * The area that opens the menu. Behaviour only: it renders a `div` with no styling, so
 * whatever it wraps — a card, a table row, a canvas — keeps its own look.
 */
export function ContextMenuTrigger(
  props: ComponentProps<typeof BaseContextMenu.Trigger>,
) {
  return (
    <BaseContextMenu.Trigger data-slot="context-menu-trigger" {...props} />
  );
}

export type ContextMenuContentProps = ComponentProps<
  typeof BaseContextMenu.Popup
>;

/** Bundles the portal and the positioner, which anchors to the pointer. */
export function ContextMenuContent({
  className,
  children,
  ...props
}: ContextMenuContentProps) {
  return (
    <BaseContextMenu.Portal>
      <BaseContextMenu.Positioner
        data-slot="context-menu-positioner"
        className="z-50"
      >
        <BaseContextMenu.Popup
          data-slot="context-menu-content"
          className={cn(
            popupSurfaceClasses,
            popupScrollClasses,
            "min-w-44",
            className,
          )}
          {...props}
        >
          {children}
        </BaseContextMenu.Popup>
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  );
}

export function ContextMenuItem({
  className,
  ...props
}: ComponentProps<typeof BaseContextMenu.Item>) {
  return (
    <BaseContextMenu.Item
      data-slot="context-menu-item"
      className={cn(itemClasses, className)}
      {...props}
    />
  );
}

/** An item that carries its own on/off state, such as "Show hidden files". */
export function ContextMenuCheckboxItem({
  className,
  children,
  ...props
}: ComponentProps<typeof BaseContextMenu.CheckboxItem>) {
  return (
    <BaseContextMenu.CheckboxItem
      data-slot="context-menu-checkbox-item"
      className={cn(itemClasses, "justify-between", className)}
      {...props}
    >
      {children}
      <BaseContextMenu.CheckboxItemIndicator className="text-accent">
        <CheckIcon className="size-4" />
      </BaseContextMenu.CheckboxItemIndicator>
    </BaseContextMenu.CheckboxItem>
  );
}

export function ContextMenuGroup(
  props: ComponentProps<typeof BaseContextMenu.Group>,
) {
  return <BaseContextMenu.Group data-slot="context-menu-group" {...props} />;
}

export function ContextMenuGroupLabel({
  className,
  ...props
}: ComponentProps<typeof BaseContextMenu.GroupLabel>) {
  return (
    <BaseContextMenu.GroupLabel
      data-slot="context-menu-group-label"
      className={cn(groupLabelClasses, className)}
      {...props}
    />
  );
}

export function ContextMenuSeparator({ className }: { className?: string }) {
  return (
    <div
      role="separator"
      data-slot="context-menu-separator"
      className={cn("my-1 h-px bg-border", className)}
    />
  );
}
