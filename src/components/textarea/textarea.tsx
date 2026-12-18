"use client";

import { Field as BaseField } from "@base-ui/react/field";
import type { Ref, TextareaHTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cn } from "../../lib/cn.js";

export const textareaVariants = tv({
  base: [
    "flex w-full rounded-(--ui-radius-md) border-(length:--ui-border-width) border-border-strong bg-surface text-fg",
    "placeholder:text-muted-fg",
    "transition-[border-color,box-shadow] duration-(--ui-duration-fast) ease-(--ui-ease-out)",
    "outline-none focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
    "disabled:cursor-not-allowed disabled:opacity-(--ui-disabled-opacity)",
    "aria-invalid:border-danger aria-invalid:focus-visible:outline-danger",
  ],
  variants: {
    /**
     * A textarea has no fixed height to align with, so `size` sets its type and its
     * minimum box — matching the single-line controls it sits above in a form.
     */
    size: {
      sm: "min-h-16 px-(--ui-control-padding-sm) py-1.5 text-(length:--ui-text-sm)/(--ui-text-sm--line-height)",
      md: "min-h-20 px-(--ui-control-padding-md) py-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height)",
      lg: "min-h-24 px-(--ui-control-padding-lg) py-2.5 text-(length:--ui-text-base)/(--ui-text-base--line-height)",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export interface TextareaProps
  extends
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {
  /**
   * Type size and minimum box. A textarea has no fixed height to align with, so `size`
   * matches the single-line controls it sits above rather than a row.
   */
  size?: VariantProps<typeof textareaVariants>["size"];
  /**
   * Grows with its content instead of scrolling inside a fixed box.
   *
   * Done with CSS `field-sizing`, so there is no measuring, no ref and no layout thrash
   * on every keystroke. It is a 2026 baseline feature: where it is missing the textarea
   * simply stays fixed-height and `rows` applies as usual — worth knowing, because where
   * it *is* supported `rows` is ignored.
   */
  autosize?: boolean;
  ref?: Ref<HTMLTextAreaElement>;
}

/**
 * Multi-line text input. A native `<textarea>`, rendered through Base UI's field control
 * so that a surrounding `Field` names it, describes it and marks it invalid the way it
 * does an `Input`. A bare `<textarea>` inside a `Field` gets none of that: the label is
 * not associated and `aria-invalid` is never set.
 *
 * Standalone it behaves as the native element and still needs a label of your own.
 *
 * @example
 * <Field name="summary">
 *   <FieldLabel>Summary</FieldLabel>
 *   <Textarea rows={4} placeholder="What changed?" />
 * </Field>
 *
 * @example
 * <Textarea autosize placeholder="Grows as you type" />
 */
export function Textarea({
  className,
  size,
  autosize,
  id,
  name,
  value,
  defaultValue,
  disabled,
  autoFocus,
  ...props
}: TextareaProps) {
  return (
    <BaseField.Control
      /* What the control reads to know its own state goes to it; everything else stays
         on the element, typed as a textarea's. */
      id={id}
      name={name}
      value={value}
      defaultValue={defaultValue}
      disabled={disabled}
      autoFocus={autoFocus}
      render={
        <textarea
          data-slot="textarea"
          data-autosize={autosize || undefined}
          className={textareaVariants({
            size,
            className: cn(
              autosize && "field-sizing-content resize-none",
              className,
            ),
          })}
          {...props}
        />
      }
    />
  );
}
