"use client";

import { Popover as BasePopover } from "@base-ui/react/popover";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn.js";

export type PopoverProps = ComponentProps<typeof BasePopover.Root>;

/**
 * Floating panel anchored to a trigger, for content you can interact with — a form, a
 * set of links, a colour picker.
 *
 * Unlike a `Dialog` it does not trap focus or block the page, so use it when the rest
 * of the interface should stay reachable. For a plain hint, use a `Tooltip`.
 *
 * @example
 * <Popover>
 *   <PopoverTrigger render={<Button variant="outline">Share</Button>} />
 *   <PopoverContent>
 *     <PopoverTitle>Share this project</PopoverTitle>
 *     <PopoverDescription>Anyone with the link can view it.</PopoverDescription>
 *   </PopoverContent>
 * </Popover>
 */
export function Popover(props: PopoverProps) {
  return <BasePopover.Root {...props} />;
}

export function PopoverTrigger(
  props: ComponentProps<typeof BasePopover.Trigger>,
) {
  return <BasePopover.Trigger data-slot="popover-trigger" {...props} />;
}

export function PopoverClose(props: ComponentProps<typeof BasePopover.Close>) {
  return <BasePopover.Close data-slot="popover-close" {...props} />;
}

type PositionerProps = ComponentProps<typeof BasePopover.Positioner>;

export interface PopoverContentProps extends ComponentProps<
  typeof BasePopover.Popup
> {
  /** Which side of the trigger the panel opens on. Defaults to `"bottom"`. */
  side?: PositionerProps["side"];
  /**
   * Alignment against the trigger on that side. Defaults to `"center"`; `"end"` suits a
   * trigger at the end of a header, where a centred panel would not fit.
   */
  align?: PositionerProps["align"];
  /** Gap between the trigger and the panel, in pixels. Defaults to `6`. */
  sideOffset?: PositionerProps["sideOffset"];
  /**
   * Any other prop of the positioner — `collisionPadding`, `alignOffset`, a different
   * `anchor`. `className` is merged with the kit's `z-50`, so a product whose own layers
   * sit higher can lift the panel above them.
   */
  positionerProps?: Omit<
    PositionerProps,
    "className" | "children" | "side" | "align" | "sideOffset"
  > & { className?: string };
}

/** Bundles the portal and positioner so consumers only write the panel's content. */
export function PopoverContent({
  className,
  children,
  side,
  align,
  sideOffset = 6,
  positionerProps: { className: positionerClassName, ...positionerProps } = {},
  ...props
}: PopoverContentProps) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner
        data-slot="popover-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        {...positionerProps}
        className={cn("z-50", positionerClassName)}
      >
        <BasePopover.Popup
          data-slot="popover-content"
          className={cn(
            "flex w-72 flex-col gap-2 rounded-(--ui-radius-lg) border-(length:--ui-border-width) border-border bg-surface-overlay p-(--ui-popover-padding) text-fg shadow-(--ui-shadow-lg) backdrop-filter-(--ui-overlay-backdrop)",
            "transition-[opacity,transform] duration-(--ui-duration-fast) ease-(--ui-ease-out)",
            "data-ending-style:scale-95 data-ending-style:opacity-0",
            "data-starting-style:scale-95 data-starting-style:opacity-0",
            className,
          )}
          {...props}
        >
          {children}
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}

export function PopoverTitle({
  className,
  ...props
}: ComponentProps<typeof BasePopover.Title>) {
  return (
    <BasePopover.Title
      data-slot="popover-title"
      className={cn(
        "text-(length:--ui-text-sm) leading-none font-(--ui-font-weight-semibold)",
        className,
      )}
      {...props}
    />
  );
}

export function PopoverDescription({
  className,
  ...props
}: ComponentProps<typeof BasePopover.Description>) {
  return (
    <BasePopover.Description
      data-slot="popover-description"
      className={cn(
        "text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}
