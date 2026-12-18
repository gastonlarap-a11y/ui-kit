import type { HTMLAttributes, Ref } from "react";

import { cn } from "../../lib/cn.js";

/**
 * The top of a page: where it sits, what it is called, what it is for, and its main
 * actions. Put a `Breadcrumb` first inside `PageHeaderContent` when the page is nested.
 *
 * The actions sit beside the title while there is room and drop below it when there is
 * not. That follows the header's own width rather than the viewport's, so it holds in a
 * narrow column as well as on a phone.
 *
 * @example
 * <PageHeader>
 *   <PageHeaderContent>
 *     <Breadcrumb>…</Breadcrumb>
 *     <PageHeaderTitle>Invoices</PageHeaderTitle>
 *     <PageHeaderDescription>Everything you billed this year.</PageHeaderDescription>
 *   </PageHeaderContent>
 *   <PageHeaderActions>
 *     <Button variant="outline">Export</Button>
 *     <Button>New invoice</Button>
 *   </PageHeaderActions>
 * </PageHeader>
 */
export function PageHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      data-slot="page-header"
      className={cn(
        "flex flex-wrap items-end justify-between gap-x-6 gap-y-4 text-fg",
        className,
      )}
      {...props}
    />
  );
}

/**
 * The breadcrumb, title and description. Its 20rem basis is what decides when the
 * actions drop below: below that, the two no longer share a row.
 */
export function PageHeaderContent({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      data-slot="page-header-content"
      className={cn("flex min-w-0 flex-1 basis-80 flex-col gap-1.5", className)}
      {...props}
    />
  );
}

/** The page's `h1`. A page has exactly one. */
export function PageHeaderTitle({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement> & { ref?: Ref<HTMLHeadingElement> }) {
  return (
    <h1
      data-slot="page-header-title"
      className={cn(
        "text-(length:--ui-text-2xl)/(--ui-text-2xl--line-height) font-(--ui-font-weight-semibold) tracking-(--ui-text-2xl--letter-spacing) text-balance",
        className,
      )}
      {...props}
    />
  );
}

export function PageHeaderDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement> & { ref?: Ref<HTMLParagraphElement> }) {
  return (
    <p
      data-slot="page-header-description"
      className={cn(
        "max-w-prose text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-pretty text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}

export function PageHeaderActions({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      data-slot="page-header-actions"
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  );
}
