"use client";

import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn.js";
import { MinusIcon, PlusIcon } from "../../lib/icons.js";

export type NumberFieldProps = ComponentProps<typeof BaseNumberField.Root>;

/**
 * Numeric input with stepper buttons. Base UI handles the parsing, clamping to
 * `min`/`max`, keyboard stepping with the arrow keys and locale-aware formatting —
 * the parts a bare `<input type="number">` gets wrong.
 *
 * Uncontrolled by default; pass `value` with `onValueChange` to drive it. The value is
 * `null` when the field is empty, not `0`.
 *
 * @example
 * <Field name="seats">
 *   <FieldLabel>Seats</FieldLabel>
 *   <NumberField defaultValue={1} min={1} max={20} />
 * </Field>
 */
export function NumberField({ className, ...props }: NumberFieldProps) {
  return (
    <BaseNumberField.Root
      data-slot="number-field"
      className={cn("w-full", className)}
      {...props}
    >
      <BaseNumberField.Group
        data-slot="number-field-group"
        className={cn(
          "flex h-(--ui-control-height-md) w-full items-center overflow-hidden rounded-(--ui-radius-md) border-(length:--ui-border-width) border-border-strong bg-surface shadow-(--ui-control-shadow)",
          "focus-within:outline-(length:--ui-focus-ring-width) focus-within:outline-offset-(--ui-focus-ring-offset) focus-within:outline-ring focus-within:outline-solid",
          "data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity)",
          "data-invalid:border-danger data-invalid:focus-within:outline-danger",
        )}
      >
        <BaseNumberField.Decrement
          data-slot="number-field-decrement"
          className={stepperClasses("border-e-(length:--ui-border-width)")}
        >
          <MinusIcon className="size-(--ui-icon-size)" />
        </BaseNumberField.Decrement>

        <BaseNumberField.Input
          data-slot="number-field-input"
          className="h-full min-w-0 flex-1 bg-transparent px-(--ui-control-padding-md) text-center text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg tabular-nums outline-none"
        />

        <BaseNumberField.Increment
          data-slot="number-field-increment"
          className={stepperClasses("border-s-(length:--ui-border-width)")}
        >
          <PlusIcon className="size-(--ui-icon-size)" />
        </BaseNumberField.Increment>
      </BaseNumberField.Group>
    </BaseNumberField.Root>
  );
}

/**
 * Both steppers are identical apart from which side carries the divider.
 *
 * The divider stays on the soft `--ui-border` while the group's perimeter uses the strong
 * one: matching them would turn a single control into a visible three-cell grid.
 */
function stepperClasses(side: string): string {
  return cn(
    "flex h-full w-9 shrink-0 items-center justify-center border-border text-fg-muted",
    "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) hover:bg-muted hover:text-fg",
    "disabled:pointer-events-none disabled:opacity-(--ui-disabled-opacity)",
    side,
  );
}
