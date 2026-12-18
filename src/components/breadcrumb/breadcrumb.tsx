"use client";

import { useRender } from "@base-ui/react/use-render";
import type { HTMLAttributes, LiHTMLAttributes, Ref } from "react";

import { cn } from "../../lib/cn.js";
import { ChevronRightIcon } from "../../lib/icons.js";

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  /** Accessible name of the landmark. Defaults to `"Breadcrumb"`. */
  label?: string;
  ref?: Ref<HTMLElement>;
}

/**
 * Where the current page sits in the hierarchy, as a `<nav>` landmark around an ordered
 * list. The last entry is a `BreadcrumbPage`, which carries `aria-current="page"`; every
 * other entry is a `BreadcrumbLink`.
 *
 * @example
 * <Breadcrumb>
 *   <BreadcrumbList>
 *     <BreadcrumbItem>
 *       <BreadcrumbLink href="/projects">Projects</BreadcrumbLink>
 *     </BreadcrumbItem>
 *     <BreadcrumbSeparator />
 *     <BreadcrumbItem>
 *       <BreadcrumbPage>Settings</BreadcrumbPage>
 *     </BreadcrumbItem>
 *   </BreadcrumbList>
 * </Breadcrumb>
 */
export function Breadcrumb({
  label = "Breadcrumb",
  ...props
}: BreadcrumbProps) {
  return <nav data-slot="breadcrumb" aria-label={label} {...props} />;
}

export function BreadcrumbList({
  className,
  ...props
}: HTMLAttributes<HTMLOListElement> & { ref?: Ref<HTMLOListElement> }) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "flex flex-wrap items-center gap-1.5 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) break-words text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}

export function BreadcrumbItem({
  className,
  ...props
}: LiHTMLAttributes<HTMLLIElement> & { ref?: Ref<HTMLLIElement> }) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center gap-1.5", className)}
      {...props}
    />
  );
}

export type BreadcrumbLinkProps = useRender.ComponentProps<"a">;

/**
 * An ancestor page. It renders an `<a>`; `render` swaps in your router's link —
 * `render={<NextLink href="/projects" />}` — which has no styling of its own, so the
 * breadcrumb's styling is applied to it.
 */
export function BreadcrumbLink({
  render,
  className,
  ref,
  ...props
}: BreadcrumbLinkProps) {
  return useRender({
    defaultTagName: "a",
    render,
    ref,
    props: {
      ...props,
      "data-slot": "breadcrumb-link",
      className: cn(
        "rounded-(--ui-radius-sm) transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) hover:text-fg",
        "outline-none focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
        className,
      ),
    },
  });
}

/** The current page: not a link, and marked as the current one for assistive tech. */
export function BreadcrumbPage({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { ref?: Ref<HTMLSpanElement> }) {
  return (
    <span
      data-slot="breadcrumb-page"
      aria-current="page"
      className={cn("font-(--ui-font-weight-medium) text-fg", className)}
      {...props}
    />
  );
}

/**
 * The glyph between two entries, hidden from assistive tech — the list already says
 * where one entry ends. It points from parent to child, so it mirrors in a right-to-left
 * document. Pass children to draw your own.
 */
export function BreadcrumbSeparator({
  className,
  children,
  ...props
}: LiHTMLAttributes<HTMLLIElement> & { ref?: Ref<HTMLLIElement> }) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden
      className={cn("text-fg-muted [&>svg]:size-3.5", className)}
      {...props}
    >
      {children ?? <ChevronRightIcon className="rtl:-scale-x-100" />}
    </li>
  );
}

export interface BreadcrumbEllipsisProps extends HTMLAttributes<HTMLSpanElement> {
  /** What a screen reader hears in place of the glyph. Defaults to `"More pages"`. */
  label?: string;
  ref?: Ref<HTMLSpanElement>;
}

/**
 * Stands in for the levels a long trail collapses. On its own it is only a marker; wrap
 * it in a `DropdownMenuTrigger` to let the reader reach the hidden levels.
 */
export function BreadcrumbEllipsis({
  label = "More pages",
  className,
  ...props
}: BreadcrumbEllipsisProps) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      className={cn("inline-flex min-w-4 justify-center", className)}
      {...props}
    >
      <span aria-hidden>…</span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
