"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn.js";

export type SwitchProps = ComponentProps<typeof BaseSwitch.Root>;

/**
 * Toggles a setting that takes effect immediately. If the change only applies after
 * the user submits a form, use a `Checkbox` instead — a switch implies it already
 * happened.
 *
 * Uncontrolled by default; pass `checked` with `onCheckedChange` to drive it.
 *
 * @example
 * <label className="flex items-center gap-2">
 *   <Switch name="notifications" defaultChecked />
 *   <span>Email notifications</span>
 * </label>
 */
export function Switch({ className, ...props }: SwitchProps) {
  return (
    <BaseSwitch.Root
      data-slot="switch"
      className={cn(
        "relative inline-flex h-(--ui-switch-height) w-(--ui-switch-width) shrink-0 items-center rounded-full border-(length:--ui-border-width) border-border-strong bg-muted p-0.5",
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
      <BaseSwitch.Thumb
        data-slot="switch-thumb"
        className={cn(
          "aspect-square h-full rounded-full bg-surface shadow-(--ui-shadow-sm)",
          "transition-transform duration-(--ui-duration-fast) ease-(--ui-ease-out)",
          /* `translate-x` is a physical transform — CSS has no logical equivalent — so
             the thumb's travel is flipped by hand rather than by renaming a utility.
             The thumb fills the track's height, so it is a circle as wide as the track is
             tall minus the same padding and border it travels between: the distance is
             the track's width less its height, whatever either is restated to. */
          "data-checked:translate-x-[calc(var(--ui-switch-width)-var(--ui-switch-height))] rtl:data-checked:-translate-x-[calc(var(--ui-switch-width)-var(--ui-switch-height))]",
        )}
      />
    </BaseSwitch.Root>
  );
}
