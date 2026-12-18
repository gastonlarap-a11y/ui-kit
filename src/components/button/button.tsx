import type { ButtonHTMLAttributes, Ref } from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { SpinnerIcon } from "../../lib/icons.js";

export const buttonVariants = tv({
  base: [
    "inline-flex shrink-0 items-center justify-center gap-(--ui-control-gap) whitespace-nowrap",
    "font-(--ui-font-weight-medium) transition-[color,background-color,box-shadow,translate] duration-(--ui-duration-fast) ease-(--ui-ease-out)",
    "outline-none focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
    /* A button that visibly gives under the pointer feels connected to the click. */
    "active:translate-y-(--ui-press-offset)",
    "disabled:pointer-events-none disabled:opacity-(--ui-disabled-opacity)",
  ],
  variants: {
    variant: {
      solid:
        "bg-accent text-accent-fg shadow-(--ui-control-shadow) hover:bg-accent-hover",
      outline:
        "border-(length:--ui-border-width) border-border-strong bg-surface text-fg shadow-(--ui-control-shadow) hover:bg-muted",
      ghost: "text-fg hover:bg-muted",
      danger:
        "bg-danger text-danger-fg shadow-(--ui-control-shadow) hover:opacity-(--ui-hover-opacity)",
      /**
       * A destructive action that is not the point of the screen — the delete in a row,
       * the remove beside a list item. The colour still says "destructive", the missing
       * fill says "not the primary thing here". Danger on surface and on canvas is
       * measured at 4.5:1 or more in `Guides/Tokens`.
       */
      "danger-ghost": "text-danger hover:bg-danger/10",
      /**
       * A confirming or a cautioning action, for the screens where the outcome has a
       * colour of its own — approve a deploy, proceed despite a warning. Both fills and
       * their ink are measured in `Guides/Tokens` (`success-fg on success`,
       * `warning-fg on warning`). Never the only cue: the label still says what happens.
       */
      success:
        "bg-success text-success-fg shadow-(--ui-control-shadow) hover:opacity-(--ui-hover-opacity)",
      warning:
        "bg-warning text-warning-fg shadow-(--ui-control-shadow) hover:opacity-(--ui-hover-opacity)",
      /**
       * An action that reads as a link: "Forgot your password?", "Show", "Undo". Still a
       * `<button>` — it does something; what goes somewhere is an `<a>`. Underlined at
       * rest, as the kit's other inline link is, because colour alone does not tell it
       * from the words around it (SC 1.4.1); the accent as ink is measured on surface
       * and on canvas in `Guides/Tokens`. It keeps the height of its `size`, so it lines
       * up in a row of controls and stays a 24px target; inside a sentence, pass
       * `className="h-auto px-0"`.
       */
      link: "text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent",
    },
    /**
     * Height first: `sm`/`md`/`lg` are 32/36/44px, the same three steps `Input`,
     * `SelectTrigger` and `Toggle` use, so controls of the same size line up in a row
     * without anyone reaching for a `className`.
     */
    size: {
      sm: "h-(--ui-control-height-sm) rounded-(--ui-radius-md) px-(--ui-button-padding-sm) text-(length:--ui-text-sm)/(--ui-text-sm--line-height)",
      md: "h-(--ui-control-height-md) rounded-(--ui-radius-md) px-(--ui-button-padding-md) text-(length:--ui-text-sm)/(--ui-text-sm--line-height)",
      lg: "h-(--ui-control-height-lg) rounded-(--ui-radius-lg) px-(--ui-button-padding-lg) text-(length:--ui-text-base)/(--ui-text-base--line-height)",
      /**
       * Square, for a button whose only content is a glyph. The side is the height of the
       * matching step, so an icon button lines up with the text buttons beside it. It has
       * no visible label, so it needs an `aria-label`.
       */
      "icon-sm": "size-(--ui-control-height-sm) rounded-(--ui-radius-md)",
      "icon-md": "size-(--ui-control-height-md) rounded-(--ui-radius-md)",
      "icon-lg": "size-(--ui-control-height-lg) rounded-(--ui-radius-lg)",
    },
  },
  defaultVariants: {
    variant: "solid",
    size: "md",
  },
});

export interface ButtonProps
  extends
    ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * Visual weight. `solid` for the one primary action on the screen, `outline` and
   * `ghost` for secondary ones, `danger` for destructive actions, `danger-ghost` for a
   * destructive action that is not the point of the screen, `success` / `warning` for
   * an action whose outcome has a colour of its own, and `link` for one that reads as
   * a link in a row or inside a sentence.
   */
  variant?: VariantProps<typeof buttonVariants>["variant"];
  /**
   * Control height. `sm` suits dense toolbars and table rows. The `icon-*` steps are
   * squares of the same heights, for a glyph-only button that needs an `aria-label`.
   */
  size?: VariantProps<typeof buttonVariants>["size"];
  /**
   * Shows a spinner and makes the button inert while an action is in flight.
   *
   * The label stays visible on purpose: replacing it with a spinner alone loses what the
   * button was going to do, and the button would resize under the pointer. The `icon-*`
   * sizes are the exception: their only content is the glyph, and the spinner takes its
   * place, so the square keeps its size and the `aria-label` still says what it does.
   */
  loading?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

/**
 * Trigger for an action. Renders a native `<button>`, so keyboard activation, focus
 * and form participation come from the platform rather than from JavaScript.
 *
 * Defaults to `type="button"` so it never submits a surrounding form by accident;
 * pass `type="submit"` explicitly when that is what you want.
 *
 * To render a link that looks like a button, style an `<a>` with `buttonVariants()`
 * instead of nesting one inside — a button containing a link is invalid markup.
 *
 * @example
 * <Button onClick={save}>Save changes</Button>
 * <Button variant="danger" size="sm">Delete</Button>
 * <Button loading={saving}>Save changes</Button>
 * <Button variant="danger-ghost" size="icon-sm" aria-label="Delete row">
 *   <TrashIcon aria-hidden />
 * </Button>
 * <Button variant="link" onClick={resend}>Send the code again</Button>
 * <a className={buttonVariants({ variant: "outline" })} href="/docs">Docs</a>
 */
export function Button({
  className,
  variant,
  size,
  type = "button",
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const iconOnly =
    size === "icon-sm" || size === "icon-md" || size === "icon-lg";
  return (
    <button
      type={type}
      data-slot="button"
      className={buttonVariants({ variant, size, className })}
      /* Inert while loading, so a second click cannot fire the action twice. */
      disabled={disabled || loading}
      /* Announces the wait without stealing focus, unlike a live region would. */
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <SpinnerIcon
          data-slot="button-spinner"
          className="size-(--ui-icon-size) shrink-0 animate-spin"
        />
      ) : null}
      {loading && iconOnly ? null : children}
    </button>
  );
}
