"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn.js";

export type RadioGroupProps = ComponentProps<typeof BaseRadioGroup>;
export type RadioProps = ComponentProps<typeof BaseRadio.Root>;

/**
 * Groups radios into one choice. The group owns the value and the `name`, and gives
 * the radios their roving focus, so arrow keys move between options the way the
 * platform expects.
 *
 * Radios only make sense inside a group — a lone radio cannot be unchecked.
 *
 * @example
 * <RadioGroup name="plan" defaultValue="pro">
 *   <label className="flex items-center gap-2">
 *     <Radio value="free" /> <span>Free</span>
 *   </label>
 *   <label className="flex items-center gap-2">
 *     <Radio value="pro" /> <span>Pro</span>
 *   </label>
 * </RadioGroup>
 */
export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return (
    <BaseRadioGroup
      data-slot="radio-group"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  );
}

/** A single option. Requires `value`, which is what the group reports when selected. */
export function Radio({ className, ...props }: RadioProps) {
  return (
    <BaseRadio.Root
      data-slot="radio"
      className={cn(
        "relative flex size-(--ui-indicator-size) shrink-0 items-center justify-center rounded-full border-(length:--ui-border-width) border-border-strong bg-surface",
        /* Same 24px pointer target as `Checkbox`, for the same reason: the visual dot is
           sized for the text beside it, the thing you can hit is not. */
        "before:absolute before:top-1/2 before:left-1/2 before:size-6 before:-translate-x-1/2 before:-translate-y-1/2",
        "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) outline-none",
        "focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
        "data-checked:border-accent data-checked:bg-accent",
        "data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity)",
        /* Only while unchecked: a checked box is drawn in the accent, and what an invalid
           field of this kind almost always means is "this has to be ticked". */
        "data-invalid:focus-visible:outline-danger data-invalid:data-unchecked:border-danger",
        className,
      )}
      {...props}
    >
      <BaseRadio.Indicator
        data-slot="radio-indicator"
        // The dot is two fifths of its circle: 8px in the default 20px.
        className="size-[calc(var(--ui-indicator-size)*0.4)] rounded-full bg-accent-fg data-unchecked:hidden"
      />
    </BaseRadio.Root>
  );
}
