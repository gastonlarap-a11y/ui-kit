"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn.js";

export type TabsProps = ComponentProps<typeof BaseTabs.Root>;

/**
 * Switches between panels of related content. Arrow keys move between tabs and only
 * the active tab is a tab stop, which is what the pattern requires.
 *
 * Tabs are for alternative views of the same thing. If the sections should be readable
 * at once, or linkable separately, use headings or an `Accordion` instead.
 *
 * Arrow keys move focus and Enter or Space selects. Pass `activateOnFocus` to `TabsList`
 * when the panels are cheap to render and you want selection to follow focus.
 *
 * @example
 * <Tabs defaultValue="overview">
 *   <TabsList>
 *     <TabsTab value="overview">Overview</TabsTab>
 *     <TabsTab value="usage">Usage</TabsTab>
 *   </TabsList>
 *   <TabsPanel value="overview">…</TabsPanel>
 *   <TabsPanel value="usage">…</TabsPanel>
 * </Tabs>
 *
 * // A segmented control: two or three short views of the same thing.
 * <TabsList variant="segmented">…</TabsList>
 */
export function Tabs({ className, ...props }: TabsProps) {
  return (
    <BaseTabs.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    />
  );
}

export interface TabsListProps extends ComponentProps<typeof BaseTabs.List> {
  /**
   * How the list is drawn. `underline` is a row over a rule, with the selected tab
   * underlined in the accent: for the sections of a page. `segmented` is a box as tall
   * as an `md` control, with the selected tab filled: for two or three short choices
   * that sit in a row of controls. The tabs follow the list; they take no prop.
   */
  variant?: "underline" | "segmented";
}

/**
 * The row of tabs.
 *
 * @example
 * <TabsList variant="segmented">
 *   <TabsTab value="list">List</TabsTab>
 *   <TabsTab value="board">Board</TabsTab>
 * </TabsList>
 */
export function TabsList({
  className,
  variant = "underline",
  ...props
}: TabsListProps) {
  return (
    <BaseTabs.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(
        // A group, so a tab can ask which list it is in.
        "group/tabs-list relative flex gap-1 border-border",
        variant === "segmented"
          ? "h-(--ui-control-height-md) w-fit items-stretch self-start rounded-(--ui-radius-md) border-(length:--ui-border-width) bg-surface p-(--ui-popup-padding)"
          : "items-center border-b-(length:--ui-border-width)",
        className,
      )}
      {...props}
    />
  );
}

export function TabsTab({
  className,
  ...props
}: ComponentProps<typeof BaseTabs.Tab>) {
  return (
    <BaseTabs.Tab
      data-slot="tabs-tab"
      className={cn(
        "-mb-px cursor-default border-b-(length:--ui-border-width-thick) border-transparent px-3 py-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-(--ui-font-weight-medium) text-fg-muted",
        "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) outline-none hover:text-fg",
        "focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
        // Base UI marks the selected tab with `data-active`; there is no `data-selected`
        // on `Tabs.Tab`. Styling the wrong attribute left the selected tab with no
        // visible state at all — `aria-selected` was the only thing that changed.
        "data-active:border-accent data-active:text-fg",
        // In a segmented list the selected tab is a fill, not an underline: the same
        // accent fill a pressed `Toggle` wears, which is what clears 3:1 against the
        // box (SC 1.4.11). A raised neutral pill would sit at about 1.1:1.
        "group-data-[variant=segmented]/tabs-list:mb-0 group-data-[variant=segmented]/tabs-list:h-full group-data-[variant=segmented]/tabs-list:rounded-(--ui-radius-sm) group-data-[variant=segmented]/tabs-list:border-b-0 group-data-[variant=segmented]/tabs-list:py-0",
        "group-data-[variant=segmented]/tabs-list:not-data-active:hover:bg-muted group-data-[variant=segmented]/tabs-list:data-active:bg-accent group-data-[variant=segmented]/tabs-list:data-active:text-accent-fg",
        "data-disabled:pointer-events-none data-disabled:opacity-(--ui-disabled-opacity)",
        className,
      )}
      {...props}
    />
  );
}

export function TabsPanel({
  className,
  ...props
}: ComponentProps<typeof BaseTabs.Panel>) {
  return (
    <BaseTabs.Panel
      data-slot="tabs-panel"
      className={cn(
        "text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg outline-none",
        className,
      )}
      {...props}
    />
  );
}
