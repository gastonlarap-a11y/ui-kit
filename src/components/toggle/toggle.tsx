"use client";

import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const toggleVariants = tv({
  base: [
    "inline-flex shrink-0 items-center justify-center rounded-(--ui-radius-md) font-(--ui-font-weight-medium) text-fg",
    "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) outline-none",
    "hover:bg-muted",
    "focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
    "data-pressed:bg-accent data-pressed:text-accent-fg",
    "data-disabled:pointer-events-none data-disabled:opacity-(--ui-disabled-opacity)",
  ],
  variants: {
    /** Square, and the same 32/36/44px as every other control at that size. */
    size: {
      sm: "size-(--ui-control-height-sm) text-(length:--ui-text-sm)/(--ui-text-sm--line-height)",
      md: "size-(--ui-control-height-md) text-(length:--ui-text-sm)/(--ui-text-sm--line-height)",
      lg: "size-(--ui-control-height-lg) text-(length:--ui-text-base)/(--ui-text-base--line-height)",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export interface ToggleProps
  extends
    ComponentProps<typeof BaseToggle>,
    VariantProps<typeof toggleVariants> {
  /**
   * A square of the control height, one `--ui-control-height-*` property per step: the
   * same steps as `Button`, so a toggle sits in a toolbar row without a height override.
   */
  size?: VariantProps<typeof toggleVariants>["size"];
}

/**
 * A button that stays pressed. Base UI exposes the state as `aria-pressed`, which is what
 * separates it from a `Checkbox`: this is an action you keep switched on, not a value you
 * submit with a form.
 *
 * It has no visible label of its own when it holds only an icon — give it an `aria-label`
 * or the control is nameless.
 *
 * @example
 * <Toggle aria-label="Bold" defaultPressed>
 *   <BoldIcon />
 * </Toggle>
 */
export function Toggle({ className, size, ...props }: ToggleProps) {
  return (
    <BaseToggle
      data-slot="toggle"
      /* Base UI lets `className` be a function of the toggle's state; resolving it here
         keeps that API instead of silently downgrading it to a plain string. */
      className={(state) =>
        toggleVariants({
          size,
          className:
            typeof className === "function" ? className(state) : className,
        })
      }
      {...props}
    />
  );
}
