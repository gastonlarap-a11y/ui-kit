"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type { ComponentProps, ReactNode } from "react";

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

export interface RadioCardProps extends Omit<
  RadioProps,
  "children" | "className"
> {
  /**
   * What the option says. One line, or a name over a sentence that explains it: the
   * card stacks what it is given beside the radio.
   */
  children?: ReactNode;
  /** Classes for the card, which is the `<label>` around the radio. */
  className?: string;
}

/**
 * An option drawn as a card: a bordered `<label>` with its `Radio` inside, so the whole
 * card is the target and the text names the radio. For a choice between a few things
 * that each deserve a sentence — a plan, a theme, where the data lives.
 *
 * It goes in a `RadioGroup` like any `Radio`, and takes the same props. The card of the
 * selected option wears the accent on its border; lay the cards out with the group's
 * `className`.
 *
 * @example
 * <RadioGroup name="theme" defaultValue="system" className="grid gap-3 sm:grid-cols-3">
 *   <RadioCard value="light">Light</RadioCard>
 *   <RadioCard value="dark">Dark</RadioCard>
 *   <RadioCard value="system">
 *     <span>System</span>
 *     <span className="text-fg-muted">Follows your device.</span>
 *   </RadioCard>
 * </RadioGroup>
 */
export function RadioCard({ className, children, ...props }: RadioCardProps) {
  return (
    <label
      data-slot="radio-card"
      className={cn(
        // A group, so what the card holds can ask whether its radio is disabled.
        "group/radio-card flex items-start gap-3 rounded-(--ui-radius-md) border-(length:--ui-border-width) border-border-strong bg-surface p-(--ui-popover-padding) text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg",
        "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out)",
        "has-data-checked:border-accent",
        // A disabled card steps back to the hairline: nobody has to find its edge.
        "has-data-disabled:cursor-not-allowed has-data-disabled:border-border",
        className,
      )}
    >
      <Radio {...props} />
      {/* The radio fades itself; this fades with it, once each, not the card twice. */}
      <span
        data-slot="radio-card-content"
        className="flex min-w-0 flex-col gap-0.5 group-has-data-disabled/radio-card:opacity-(--ui-disabled-opacity)"
      >
        {children}
      </span>
    </label>
  );
}
