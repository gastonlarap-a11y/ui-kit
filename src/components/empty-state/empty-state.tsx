import type { HTMLAttributes, Ref } from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cn } from "../../lib/cn.js";

/**
 * What a list, a search or a whole page shows when there is nothing in it yet — and what
 * to do about it. Centered, at a readable width, with an optional icon and actions.
 *
 * Say why it is empty and offer the next step: "No invoices yet" with a "Create invoice"
 * button, or "No results for …" with "Clear filters". An empty state with no way out is a
 * dead end.
 *
 * @example
 * <EmptyState>
 *   <EmptyStateIcon><InboxGlyph /></EmptyStateIcon>
 *   <EmptyStateTitle>No invoices yet</EmptyStateTitle>
 *   <EmptyStateDescription>Invoices you send will show up here.</EmptyStateDescription>
 *   <EmptyStateActions>
 *     <Button>Create invoice</Button>
 *   </EmptyStateActions>
 * </EmptyState>
 *
 * // A whole page that says what happened: it carries the `h1`, and its tone.
 * <EmptyState>
 *   <EmptyStateIcon tone="danger"><PlugGlyph /></EmptyStateIcon>
 *   <EmptyStateTitle level={1}>Could not reach the server</EmptyStateTitle>
 *   <EmptyStateDescription>Check the address and try again.</EmptyStateDescription>
 * </EmptyState>
 */
export function EmptyState({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        "mx-auto flex w-full max-w-md flex-col items-center gap-2 px-6 py-12 text-center text-fg",
        className,
      )}
      {...props}
    />
  );
}

export const emptyStateIconVariants = tv({
  base: "mb-2 grid size-12 place-items-center rounded-full [&>svg]:size-6",
  variants: {
    /**
     * A tone tints the disc and keeps the page's ink for the glyph, as a soft `Badge`
     * does: the tint says which kind of news it is, and the glyph stays readable on it
     * in every brand and scheme.
     */
    tone: {
      neutral: "bg-muted text-fg-muted",
      accent: "bg-accent/15 text-fg",
      success: "bg-success/15 text-fg",
      warning: "bg-warning/20 text-fg",
      danger: "bg-danger/15 text-fg",
    },
  },
  defaultVariants: {
    tone: "neutral",
  },
});

export interface EmptyStateIconProps
  extends
    HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof emptyStateIconVariants> {
  /**
   * What kind of news the state is. `neutral` for nothing here yet; `success`,
   * `warning` and `danger` for a screen that reports how something went; `accent` to
   * tie it to the brand. Never the only cue: the title says it in words.
   */
  tone?: VariantProps<typeof emptyStateIconVariants>["tone"];
  ref?: Ref<HTMLDivElement>;
}

/** A decorative glyph in a soft disc. Hidden from assistive tech: the title says it all. */
export function EmptyStateIcon({
  className,
  tone,
  ...props
}: EmptyStateIconProps) {
  return (
    <div
      data-slot="empty-state-icon"
      aria-hidden
      className={emptyStateIconVariants({ tone, className })}
      {...props}
    />
  );
}

export interface EmptyStateTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /**
   * Heading level, so the empty state slots into the page's outline. Defaults to `2`,
   * right under a page's `h1`; use `3` inside a section that has its own `h2`, and `1`
   * when the state is the whole page — a status screen, a "not found" — and nothing
   * else carries the `h1`.
   */
  level?: 1 | 2 | 3 | 4;
  ref?: Ref<HTMLHeadingElement>;
}

export function EmptyStateTitle({
  level = 2,
  className,
  ...props
}: EmptyStateTitleProps) {
  const Heading = `h${level}` as const;
  return (
    <Heading
      data-slot="empty-state-title"
      className={cn(
        "text-(length:--ui-text-lg)/(--ui-text-lg--line-height) font-(--ui-font-weight-semibold) tracking-(--ui-text-lg--letter-spacing)",
        className,
      )}
      {...props}
    />
  );
}

export function EmptyStateDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement> & { ref?: Ref<HTMLParagraphElement> }) {
  return (
    <p
      data-slot="empty-state-description"
      className={cn(
        "text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-pretty text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}

/** The way out. They wrap onto a second line rather than overflow. */
export function EmptyStateActions({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      data-slot="empty-state-actions"
      className={cn("mt-4 flex flex-wrap justify-center gap-2", className)}
      {...props}
    />
  );
}
