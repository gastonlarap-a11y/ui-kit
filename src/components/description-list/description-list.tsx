import type { HTMLAttributes, Ref } from "react";

import { cn } from "../../lib/cn.js";

export interface DescriptionListProps extends HTMLAttributes<HTMLDListElement> {
  /**
   * `horizontal` puts each term beside its details from the `sm` breakpoint up and
   * stacks them below it; `vertical` always stacks. Defaults to `horizontal`.
   */
  orientation?: "horizontal" | "vertical";
  ref?: Ref<HTMLDListElement>;
}

/**
 * The facts about one record, as pairs of a name and a value: a customer's email and
 * plan, an invoice's number and due date. A real `<dl>`, so a screen reader announces
 * each value with the term it belongs to.
 *
 * Wrap every pair in a `DescriptionListItem`: it is the row that is ruled off from the
 * next one. Details take any content — a badge, a link, several lines.
 *
 * @example
 * <DescriptionList>
 *   <DescriptionListItem>
 *     <DescriptionListTerm>Email</DescriptionListTerm>
 *     <DescriptionListDetails>ada@example.com</DescriptionListDetails>
 *   </DescriptionListItem>
 *   <DescriptionListItem>
 *     <DescriptionListTerm>Plan</DescriptionListTerm>
 *     <DescriptionListDetails><Badge>Pro</Badge></DescriptionListDetails>
 *   </DescriptionListItem>
 * </DescriptionList>
 */
export function DescriptionList({
  orientation = "horizontal",
  className,
  ...props
}: DescriptionListProps) {
  return (
    <dl
      data-slot="description-list"
      data-orientation={orientation}
      className={cn(
        "group/description-list flex flex-col text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg",
        className,
      )}
      {...props}
    />
  );
}

/** One term with its details: a row, ruled off from the next. */
export function DescriptionListItem({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      data-slot="description-list-item"
      className={cn(
        "grid gap-1 border-b-(length:--ui-border-width) border-border py-3 first:pt-0 last:border-b-0 last:pb-0",
        "group-data-[orientation=horizontal]/description-list:sm:grid-cols-3 group-data-[orientation=horizontal]/description-list:sm:gap-4",
        className,
      )}
      {...props}
    />
  );
}

/** The name of the fact. */
export function DescriptionListTerm({
  className,
  ...props
}: HTMLAttributes<HTMLElement> & { ref?: Ref<HTMLElement> }) {
  return (
    <dt
      data-slot="description-list-term"
      className={cn("font-(--ui-font-weight-medium) text-fg-muted", className)}
      {...props}
    />
  );
}

/** Its value. Long content wraps instead of widening the list. */
export function DescriptionListDetails({
  className,
  ...props
}: HTMLAttributes<HTMLElement> & { ref?: Ref<HTMLElement> }) {
  return (
    <dd
      data-slot="description-list-details"
      className={cn(
        "min-w-0 wrap-break-word group-data-[orientation=horizontal]/description-list:sm:col-span-2",
        className,
      )}
      {...props}
    />
  );
}
