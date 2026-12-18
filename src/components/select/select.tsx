"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cn } from "../../lib/cn.js";
import { CheckIcon, ChevronDownIcon } from "../../lib/icons.js";
import { itemClasses, popupClasses } from "../../lib/popup-classes.js";

export type SelectProps = ComponentProps<typeof BaseSelect.Root>;

/**
 * Choose one option from a list. Base UI supplies the listbox semantics, typeahead,
 * keyboard navigation and popup positioning.
 *
 * Uncontrolled by default; pass `value` with `onValueChange` to drive it, and `name`
 * to submit it with a form.
 *
 * The trigger shows the raw value, so `value="pro"` displays as `pro`. Pass `items`
 * mapping values to labels whenever the stored value is an id or a code rather than
 * something readable.
 *
 * @example
 * <Select name="plan" defaultValue="pro">
 *   <SelectTrigger placeholder="Choose a plan" />
 *   <SelectContent>
 *     <SelectItem value="free">Free</SelectItem>
 *     <SelectItem value="pro">Pro</SelectItem>
 *   </SelectContent>
 * </Select>
 */
export function Select(props: SelectProps) {
  return <BaseSelect.Root {...props} />;
}

export const selectTriggerVariants = tv({
  base: [
    "flex w-full items-center justify-between gap-(--ui-control-gap) rounded-(--ui-radius-md) border-(length:--ui-border-width) border-border-strong bg-surface text-fg shadow-(--ui-control-shadow)",
    "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) outline-none",
    "focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
    "data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity)",
    "data-invalid:border-danger",
  ],
  variants: {
    /** The same 32/36/44px as `Input`, so the two line up in a form row. */
    size: {
      sm: "h-(--ui-control-height-sm) px-(--ui-control-padding-sm) text-(length:--ui-text-sm)/(--ui-text-sm--line-height)",
      md: "h-(--ui-control-height-md) px-(--ui-control-padding-md) text-(length:--ui-text-sm)/(--ui-text-sm--line-height)",
      lg: "h-(--ui-control-height-lg) px-(--ui-control-padding-lg) text-(length:--ui-text-base)/(--ui-text-base--line-height)",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export interface SelectTriggerProps
  extends
    ComponentProps<typeof BaseSelect.Trigger>,
    VariantProps<typeof selectTriggerVariants> {
  /**
   * Control height, one `--ui-control-height-*` property per step: the steps `Button`
   * and `Input` use, so a select lines up beside them.
   */
  size?: VariantProps<typeof selectTriggerVariants>["size"];
  /** Shown while nothing is selected. */
  placeholder?: string;
}

export function SelectTrigger({
  className,
  size,
  placeholder,
  ...props
}: SelectTriggerProps) {
  return (
    <BaseSelect.Trigger
      data-slot="select-trigger"
      className={(state) =>
        selectTriggerVariants({
          size,
          className:
            typeof className === "function" ? className(state) : className,
        })
      }
      {...props}
    >
      {/* Base UI renders the label itself and flags the empty state, so there is no
          need to stringify the value by hand — which would print "[object Object]"
          for the object shapes the `items` prop accepts. */}
      <BaseSelect.Value
        data-slot="select-value"
        className="truncate data-placeholder:text-muted-fg"
        placeholder={placeholder}
      />
      <BaseSelect.Icon
        data-slot="select-icon"
        className="shrink-0 text-fg-muted transition-transform duration-(--ui-duration-fast) ease-(--ui-ease-out) data-popup-open:rotate-180"
      >
        <ChevronDownIcon className="size-(--ui-icon-size)" />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
}

type PositionerProps = ComponentProps<typeof BaseSelect.Positioner>;

export interface SelectContentProps extends ComponentProps<
  typeof BaseSelect.Popup
> {
  /**
   * Whether the list opens over the trigger, with the selected item on the trigger's
   * text, as a native macOS select does. Defaults to `true`. Pass `false` to open it
   * beside the trigger, on `side`, as a dropdown. Base UI only aligns for mouse input,
   * and falls back to `side` on touch or when there is not enough room.
   */
  alignItemWithTrigger?: PositionerProps["alignItemWithTrigger"];
  /**
   * Which side of the trigger the list opens on when it is not aligned with it.
   * Defaults to `"bottom"`, and flips to the opposite side when there is no room.
   */
  side?: PositionerProps["side"];
  /** Alignment against the trigger on that side. Defaults to `"center"`. */
  align?: PositionerProps["align"];
  /** Gap between the trigger and the list, in pixels. Defaults to `4`. */
  sideOffset?: PositionerProps["sideOffset"];
}

/** Bundles the portal, positioner and list so consumers only compose the items. */
export function SelectContent({
  className,
  children,
  alignItemWithTrigger,
  side,
  align,
  sideOffset = 4,
  ...props
}: SelectContentProps) {
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner
        data-slot="select-positioner"
        alignItemWithTrigger={alignItemWithTrigger}
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50 outline-none"
      >
        <BaseSelect.Popup
          data-slot="select-content"
          className={cn(popupClasses, className)}
          {...props}
        >
          <BaseSelect.List data-slot="select-list">{children}</BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

export type SelectItemProps = ComponentProps<typeof BaseSelect.Item>;

export function SelectItem({ className, children, ...props }: SelectItemProps) {
  return (
    <BaseSelect.Item
      data-slot="select-item"
      /* `justify-between` on top of the shared item classes: a select item puts its
         check on the trailing edge, where a menu item's icon leads. */
      className={cn(itemClasses, "justify-between", className)}
      {...props}
    >
      <BaseSelect.ItemText data-slot="select-item-text">
        {children}
      </BaseSelect.ItemText>
      <BaseSelect.ItemIndicator
        data-slot="select-item-indicator"
        className="text-accent"
      >
        <CheckIcon className="size-(--ui-icon-size)" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
}

export function SelectGroup(props: ComponentProps<typeof BaseSelect.Group>) {
  return <BaseSelect.Group data-slot="select-group" {...props} />;
}

export function SelectGroupLabel({
  className,
  ...props
}: ComponentProps<typeof BaseSelect.GroupLabel>) {
  return (
    <BaseSelect.GroupLabel
      data-slot="select-group-label"
      className={cn(
        "px-(--ui-item-padding-x) py-(--ui-item-padding-y) text-(length:--ui-text-xs)/(--ui-text-xs--line-height) font-(--ui-font-weight-medium) text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}
