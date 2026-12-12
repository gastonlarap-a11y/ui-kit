"use client";

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn.js";

export type TooltipProps = ComponentProps<typeof BaseTooltip.Root>;

/**
 * A short hint shown on hover or focus. Tooltips are supplementary by definition — a
 * control must still make sense without one, because they never appear on touch.
 *
 * Never put interactive content inside: there is no way to reach it with a keyboard.
 * Use a `Popover` for that.
 *
 * @example
 * <Tooltip>
 *   <TooltipTrigger render={<Button variant="ghost">Archive</Button>} />
 *   <TooltipContent>Moves the project out of your active list</TooltipContent>
 * </Tooltip>
 */
export function Tooltip(props: TooltipProps) {
  return <BaseTooltip.Root {...props} />;
}

export function TooltipTrigger(
  props: ComponentProps<typeof BaseTooltip.Trigger>,
) {
  return <BaseTooltip.Trigger data-slot="tooltip-trigger" {...props} />;
}

type PositionerProps = ComponentProps<typeof BaseTooltip.Positioner>;

export interface TooltipContentProps extends ComponentProps<
  typeof BaseTooltip.Popup
> {
  /**
   * Which side of the trigger the tooltip opens on. Defaults to `"top"`; `"inline-end"`
   * suits a rail of icons, where a tooltip above would cover the item before it.
   */
  side?: PositionerProps["side"];
  /** Alignment against the trigger on that side. Defaults to `"center"`. */
  align?: PositionerProps["align"];
  /** Gap between the trigger and the tooltip, in pixels. Defaults to `6`. */
  sideOffset?: PositionerProps["sideOffset"];
  /**
   * Any other prop of the positioner — `collisionPadding`, `collisionAvoidance`,
   * `alignOffset`, a different `anchor`. `className` is merged with the kit's `z-50`, so a
   * product whose own layers sit higher can lift the tooltip above them.
   */
  positionerProps?: Omit<
    PositionerProps,
    "className" | "children" | "side" | "align" | "sideOffset"
  > & { className?: string };
}

/** Bundles the portal and positioner so consumers only write the text. */
export function TooltipContent({
  className,
  children,
  side,
  align,
  sideOffset = 6,
  positionerProps: { className: positionerClassName, ...positionerProps } = {},
  ...props
}: TooltipContentProps) {
  return (
    <BaseTooltip.Portal>
      <BaseTooltip.Positioner
        data-slot="tooltip-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        {...positionerProps}
        className={cn("z-50", positionerClassName)}
      >
        <BaseTooltip.Popup
          data-slot="tooltip-content"
          className={cn(
            "max-w-64 rounded-(--ui-radius-md) bg-fg px-2.5 py-1.5 text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-canvas shadow-(--ui-shadow-md)",
            "transition-[opacity,transform] duration-(--ui-duration-fast) ease-(--ui-ease-out)",
            "data-ending-style:scale-95 data-ending-style:opacity-0",
            "data-starting-style:scale-95 data-starting-style:opacity-0",
            className,
          )}
          {...props}
        >
          {children}
        </BaseTooltip.Popup>
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  );
}

/**
 * Optional. Wrap a subtree so that once one tooltip has opened, its neighbours skip the
 * delay — the behaviour you expect from a toolbar.
 */
export function TooltipProvider(
  props: ComponentProps<typeof BaseTooltip.Provider>,
) {
  return <BaseTooltip.Provider {...props} />;
}
