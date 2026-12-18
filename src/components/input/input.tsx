"use client";

import { Input as BaseInput } from "@base-ui/react/input";
import { useState, type ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cn } from "../../lib/cn.js";
import { EyeIcon, EyeOffIcon, XIcon } from "../../lib/icons.js";

/**
 * The visual box, which is the group rather than the field.
 *
 * `Input` renders a wrapper around its `<input>` the way `Combobox` and `Autocomplete`
 * already do, so that a consumer's `className` reaches the element that actually has a
 * size. It used to land on the field while the wrapper stayed `w-full`, which put
 * `<Input className="w-56" onClear={…} />`'s clear button at the edge of the page instead
 * of the edge of the field.
 *
 * The states are read off the child: Base UI marks `data-invalid` and `disabled` on the
 * `<input>`, so the group asks about its descendant instead of about itself.
 */
export const inputVariants = tv({
  base: [
    "flex w-full items-center gap-1 rounded-(--ui-radius-md) border-(length:--ui-border-width) border-border-strong bg-surface text-fg shadow-(--ui-control-shadow)",
    "transition-[border-color,box-shadow] duration-(--ui-duration-fast) ease-(--ui-ease-out)",
    "focus-within:outline-(length:--ui-focus-ring-width) focus-within:outline-offset-(--ui-focus-ring-offset) focus-within:outline-ring focus-within:outline-solid",
    "has-disabled:cursor-not-allowed has-disabled:opacity-(--ui-disabled-opacity)",
    "has-data-invalid:border-danger has-data-invalid:focus-within:outline-danger",
    /* Outside a `Field` nothing sets `data-invalid`, and a consumer validating by hand
       marks the field the way the platform does. */
    "has-aria-invalid:border-danger has-aria-invalid:focus-within:outline-danger",
  ],
  variants: {
    /** 32/36/44px, matching `Button` so a search field and its action line up. */
    size: {
      sm: "h-(--ui-control-height-sm) px-(--ui-control-padding-sm)",
      md: "h-(--ui-control-height-md) px-(--ui-control-padding-md)",
      lg: "h-(--ui-control-height-lg) px-(--ui-control-padding-lg)",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

/**
 * The field itself: transparent, filling whatever the group is.
 *
 * The type size is set here rather than inherited from the group. An `<input>` does not
 * inherit `font-size` on its own — Tailwind's preflight is what normally fixes that — and
 * this package is also distributed without preflight, so relying on inheritance would make
 * the two installation paths render differently.
 */
function fieldClasses(size: InputSize): string {
  return cn(
    "h-full min-w-0 flex-1 bg-transparent text-fg outline-none placeholder:text-muted-fg",
    size === "lg"
      ? "text-(length:--ui-text-base)/(--ui-text-base--line-height)"
      : "text-(length:--ui-text-sm)/(--ui-text-sm--line-height)",
  );
}

type InputSize = NonNullable<VariantProps<typeof inputVariants>["size"]>;

/** The buttons at the end of the field: clear, and show or hide a password. */
const trailingButtonClasses = cn(
  "flex size-6 shrink-0 items-center justify-center rounded-(--ui-radius-sm) text-fg-muted",
  "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) outline-none hover:text-fg",
  "focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid",
);

/**
 * `size` is omitted from the native attributes on purpose: `<input size>` is a width in
 * characters, a different thing from the kit's control scale, and leaving both would make
 * `size="sm"` a type error for no reason a consumer could guess. Character width is still
 * reachable with `className="w-*"`, which is the modern way to ask for it anyway.
 */
interface InputOwnProps
  extends
    Omit<ComponentProps<typeof BaseInput>, "size" | "className">,
    VariantProps<typeof inputVariants> {
  /**
   * Control height, one `--ui-control-height-*` property per step: the same three steps
   * `Button`, `SelectTrigger` and `Toggle` use, so controls of one size line up in a row.
   */
  size?: VariantProps<typeof inputVariants>["size"];
  /**
   * Styles the group — the bordered box — not the `<input>` inside it, which is
   * transparent and fills whatever the group is. Target the field itself with
   * `[data-slot="input"]` on the rare occasion you need to.
   *
   * A plain string rather than Base UI's state function: the group is a `<div>` and has
   * no input state to react to.
   */
  className?: string;
  /** Accessible name of the clear button. Defaults to `"Clear"`. */
  clearLabel?: string;
  /**
   * On a `type="password"` field, adds a button at its end that shows what was typed
   * and hides it again. It is a toggle: its name stays the same and `aria-pressed`
   * says which way it is. Ignored on any other `type`.
   */
  revealable?: boolean;
  /** Accessible name of that button. Defaults to `"Show password"`. */
  revealLabel?: string;
}

/**
 * `onClear` requires `value`, enforced by the type rather than by documentation.
 *
 * The component reads `value` to decide whether there is anything to clear, so an
 * uncontrolled input would render a button that never appears — a failure with no
 * symptom to debug. As a union it is a compile error instead.
 */
export type InputProps =
  | (InputOwnProps & { onClear?: undefined })
  | (InputOwnProps & {
      /**
       * Shows a clear button while the field has content, and calls this when it is
       * pressed. Requires `value`: an uncontrolled input would need its own state to
       * know whether it is empty, and two sources of truth for one value is how a form
       * drifts out of sync with itself.
       */
      onClear: () => void;
      value: string;
    });

/**
 * Single-line text input. Wraps Base UI's Input, which wires itself to a surrounding
 * `Field` automatically — id/label association, `aria-describedby` for the description
 * and `aria-invalid` on error — with no extra props on your side.
 *
 * Prefer using it inside a `Field`; standalone it still needs a label of your own.
 *
 * @example
 * <Field name="email">
 *   <FieldLabel>Work email</FieldLabel>
 *   <Input type="email" placeholder="you@company.com" />
 *   <FieldError match="valueMissing">An email address is required.</FieldError>
 * </Field>
 *
 * @example
 * // Clearable, which requires driving the value yourself.
 * <Input value={query} onValueChange={setQuery} onClear={() => setQuery("")} />
 *
 * @example
 * // A password that can be looked at before it is sent.
 * <Input type="password" revealable autoComplete="current-password" />
 */
export function Input({
  className,
  size = "md",
  onClear,
  clearLabel = "Clear",
  revealable = false,
  revealLabel = "Show password",
  type,
  ...props
}: InputProps) {
  /* `value` is guaranteed by the type union whenever `onClear` is present. */
  const showClear = onClear !== undefined && props.value !== "";
  const [revealed, setRevealed] = useState(false);
  const canReveal = revealable && type === "password";

  return (
    <div
      data-slot="input-wrapper"
      className={inputVariants({ size, className })}
    >
      <BaseInput
        data-slot="input"
        /* Base UI allows `className` to be a function of the input's state. Nothing is
           forwarded here — the consumer's `className` styles the group — but resolving
           it keeps the prop's own shape intact for anyone reading the types. */
        className={fieldClasses(size)}
        type={canReveal && revealed ? "text" : type}
        {...props}
      />
      {/* Hidden rather than disabled when empty: a clear button that is present but
          does nothing is a control a screen reader user has to skip for no reason.
          A flex sibling rather than absolutely positioned, so it sits at the field's
          edge whatever width the group has, and follows the writing direction for
          free. */}
      {showClear ? (
        <button
          type="button"
          data-slot="input-clear"
          aria-label={clearLabel}
          onClick={onClear}
          className={trailingButtonClasses}
        >
          <XIcon className="size-(--ui-icon-size)" />
        </button>
      ) : null}
      {/* A toggle with one name: "Show password", pressed or not. Renaming it on
          every press is what makes a screen reader announce the wrong state. */}
      {canReveal ? (
        <button
          type="button"
          data-slot="input-reveal"
          aria-label={revealLabel}
          aria-pressed={revealed}
          disabled={props.disabled}
          onClick={() => setRevealed((shown) => !shown)}
          className={trailingButtonClasses}
        >
          {revealed ? (
            <EyeOffIcon className="size-(--ui-icon-size)" />
          ) : (
            <EyeIcon className="size-(--ui-icon-size)" />
          )}
        </button>
      ) : null}
    </div>
  );
}
