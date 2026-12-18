import type { HTMLAttributes, Ref } from "react";

import { cn } from "../../lib/cn.js";

type DivProps = HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> };

/**
 * Surface container for a single unit of content. Compose it with `CardHeader`,
 * `CardTitle`, `CardDescription`, `CardContent` and `CardFooter`; every part is a
 * plain element with a `data-slot`, so nothing here traps you into one layout.
 *
 * @example
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Monthly report</CardTitle>
 *     <CardDescription>Generated on the first day of every month.</CardDescription>
 *   </CardHeader>
 *   <CardContent>…</CardContent>
 *   <CardFooter><Button size="sm">Download</Button></CardFooter>
 * </Card>
 */
export function Card({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="card"
      className={cn(
        "flex flex-col gap-(--ui-surface-gap) rounded-(--ui-radius-lg) border-(length:--ui-border-width) border-border bg-surface p-(--ui-surface-padding) text-fg shadow-(--ui-shadow-sm)",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex flex-col gap-1", className)}
      {...props}
    />
  );
}

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /**
   * Heading level, so the card slots into the page's outline. Defaults to `3`, a card
   * inside a section with its own `h2`; use `2` for a card that is itself a section of
   * the page, right under its `h1`, and `1` for a card that is the whole page — a
   * sign-in form. The size stays the same: pass a `className` to change it.
   */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  ref?: Ref<HTMLHeadingElement>;
}

export function CardTitle({ level = 3, className, ...props }: CardTitleProps) {
  const Heading = `h${level}` as const;
  return (
    <Heading
      data-slot="card-title"
      className={cn(
        "text-(length:--ui-text-base) leading-none font-(--ui-font-weight-semibold)",
        className,
      )}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement> & { ref?: Ref<HTMLParagraphElement> }) {
  return (
    <p
      data-slot="card-description"
      className={cn(
        "text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="card-content"
      className={cn(
        "text-(length:--ui-text-sm)/(--ui-text-sm--line-height)",
        className,
      )}
      {...props}
    />
  );
}

export function CardFooter({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center gap-2", className)}
      {...props}
    />
  );
}
