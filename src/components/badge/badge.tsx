import type { HTMLAttributes, Ref } from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const badgeVariants = tv({
  base: "inline-flex items-center gap-1 rounded-(--ui-radius-sm) px-(--ui-badge-padding-x) py-(--ui-badge-padding-y) text-(length:--ui-text-xs)/(--ui-text-xs--line-height) font-(--ui-font-weight-medium) whitespace-nowrap",
  variants: {
    variant: {
      neutral: "bg-muted text-muted-fg",
      accent: "bg-accent text-accent-fg",
      success: "bg-success text-success-fg",
      warning: "bg-warning text-warning-fg",
      danger: "bg-danger text-danger-fg",
      outline: "border-(length:--ui-border-width) border-border text-fg",
    },
    /**
     * How loud the tone is. `solid` fills the badge with it; `soft` tints the badge and
     * keeps the page's own ink, the way `Alert` does, for a status that should be
     * readable in a dense table without shouting from it.
     */
    appearance: {
      solid: "",
      soft: "",
    },
  },
  compoundVariants: [
    // `neutral` and `outline` have no fill to soften: they look the same in both.
    { appearance: "soft", variant: "accent", class: "bg-accent/15 text-fg" },
    { appearance: "soft", variant: "success", class: "bg-success/15 text-fg" },
    { appearance: "soft", variant: "warning", class: "bg-warning/20 text-fg" },
    { appearance: "soft", variant: "danger", class: "bg-danger/15 text-fg" },
  ],
  defaultVariants: {
    variant: "neutral",
    appearance: "solid",
  },
});

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
  /**
   * Intent of the label. `neutral` for plain metadata, `success`, `warning` and `danger`
   * for state, `accent` to tie it to the current brand, `outline` when the badge sits on
   * an already busy surface.
   */
  variant?: VariantProps<typeof badgeVariants>["variant"];
  /**
   * `solid` fills the badge with the variant's colour. `soft` tints it and keeps the ink
   * of the page, for a status that repeats down a dense table. `neutral` and `outline`
   * look the same in both.
   */
  appearance?: VariantProps<typeof badgeVariants>["appearance"];
  ref?: Ref<HTMLSpanElement>;
}

/**
 * Short, non-interactive status label. Renders a `<span>`, so it can sit inline
 * inside a sentence, a table cell or a card footer.
 *
 * It carries no ARIA role: the text itself is the meaning. If the badge conveys a
 * state that changes at runtime, announce that change from the surrounding live
 * region rather than from here.
 *
 * @example
 * <Badge variant="success">Paid</Badge>
 * <Badge variant="warning" appearance="soft">Invited</Badge>
 */
export function Badge({
  className,
  variant,
  appearance,
  ...props
}: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={badgeVariants({ variant, appearance, className })}
      {...props}
    />
  );
}
