import type { HTMLAttributes, Ref } from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { SpinnerIcon } from "../../lib/icons.js";

export const spinnerVariants = tv({
  base: [
    "inline-flex shrink-0 text-current [&>svg]:size-full",
    /* A stopped spinner says nothing, so reduced motion slows it to a calm turn rather
       than freezing it. */
    "[&>svg]:animate-spin motion-reduce:[&>svg]:animate-[spin_2s_linear_infinite]",
  ],
  variants: {
    /** Glyph size: 16, 20 or 24px, to sit beside `sm`, `base` and `lg` text. */
    size: {
      sm: "size-4",
      md: "size-5",
      lg: "size-6",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export interface SpinnerProps
  extends
    Omit<HTMLAttributes<HTMLSpanElement>, "role">,
    VariantProps<typeof spinnerVariants> {
  /** Glyph size: 16, 20 or 24px, to sit beside small, body and large text. */
  size?: VariantProps<typeof spinnerVariants>["size"];
  /** What a screen reader announces. Defaults to `"Loading"`. */
  label?: string;
  ref?: Ref<HTMLSpanElement>;
}

/**
 * Something is in progress and you cannot say how far along it is. It is a
 * `role="status"`, so a screen reader announces its `label` when it appears; it takes
 * the colour of the text around it.
 *
 * Prefer `Skeleton` when the shape of the coming content is known, `Progress` when the
 * amount is, and `Button`'s own `loading` for an action in flight.
 *
 * @example
 * <Spinner label="Loading invoices" />
 */
export function Spinner({
  size,
  label = "Loading",
  className,
  ...props
}: SpinnerProps) {
  return (
    <span
      data-slot="spinner"
      role="status"
      aria-label={label}
      className={spinnerVariants({ size, className })}
      {...props}
    >
      <SpinnerIcon aria-hidden />
    </span>
  );
}
