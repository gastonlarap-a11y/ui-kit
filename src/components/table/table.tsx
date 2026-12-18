import type {
  HTMLAttributes,
  Ref,
  TableHTMLAttributes,
  TdHTMLAttributes,
  ThHTMLAttributes,
} from "react";

import { cn } from "../../lib/cn.js";

type SectionProps = HTMLAttributes<HTMLTableSectionElement> & {
  ref?: Ref<HTMLTableSectionElement>;
};

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  ref?: Ref<HTMLTableElement>;
  /**
   * Props for the scroll box the table sits in. A table wider than its container
   * scrolls sideways, and when no cell holds a link or a button a keyboard user can only
   * reach that scroll in browsers that focus scroll boxes on their own — not every
   * browser does, and Safari does not. Give a wide table
   * `containerProps={{ tabIndex: 0, role: "region", "aria-label": "…" }}` so it is one
   * tab stop with a name in all of them.
   */
  containerProps?: HTMLAttributes<HTMLDivElement> & {
    ref?: Ref<HTMLDivElement>;
  };
}

/**
 * Styled wrappers around the native table elements. They add no behaviour — no sorting,
 * no virtualisation — because a real `<table>` already gives screen readers the row and
 * column relationships that a grid of divs throws away.
 *
 * Always write a `TableCaption`: it is the table's accessible name.
 *
 * @example
 * <Table>
 *   <TableCaption>Invoices from the last quarter</TableCaption>
 *   <TableHeader>
 *     <TableRow>
 *       <TableHead>Invoice</TableHead>
 *       <TableHead>Amount</TableHead>
 *     </TableRow>
 *   </TableHeader>
 *   <TableBody>
 *     <TableRow>
 *       <TableCell>INV-001</TableCell>
 *       <TableCell>€49.00</TableCell>
 *     </TableRow>
 *   </TableBody>
 * </Table>
 */
export function Table({ className, containerProps, ...props }: TableProps) {
  return (
    /* `relative` makes the scroll box the containing block of anything absolutely
       positioned inside it. Without it a visually hidden header (`sr-only` is
       `position: absolute`) escaped the clip and widened the whole page on a phone. */
    <div
      {...containerProps}
      data-slot="table-container"
      className={cn(
        "relative w-full scrollbar-thin scrollbar-thumb-border-strong scrollbar-track-transparent overflow-x-auto focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
        containerProps?.className,
      )}
    >
      <table
        data-slot="table"
        className={cn(
          "w-full caption-bottom border-collapse text-(length:--ui-text-sm)/(--ui-text-sm--line-height)",
          className,
        )}
        {...props}
      />
    </div>
  );
}

export function TableHeader({ className, ...props }: SectionProps) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b-(length:--ui-border-width)", className)}
      {...props}
    />
  );
}

export function TableBody({ className, ...props }: SectionProps) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
}

export function TableFooter({ className, ...props }: SectionProps) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t-(length:--ui-border-width) border-border font-(--ui-font-weight-medium)",
        className,
      )}
      {...props}
    />
  );
}

export function TableRow({
  className,
  ...props
}: HTMLAttributes<HTMLTableRowElement> & { ref?: Ref<HTMLTableRowElement> }) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b-(length:--ui-border-width) border-border transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) hover:bg-muted",
        className,
      )}
      {...props}
    />
  );
}

export function TableHead({
  className,
  ...props
}: ThHTMLAttributes<HTMLTableCellElement> & {
  ref?: Ref<HTMLTableCellElement>;
}) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "px-(--ui-cell-padding-x) py-(--ui-cell-padding-y) text-start font-(--ui-font-weight-medium) text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}

export function TableCell({
  className,
  ...props
}: TdHTMLAttributes<HTMLTableCellElement> & {
  ref?: Ref<HTMLTableCellElement>;
}) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "px-(--ui-cell-padding-x) py-(--ui-cell-padding-y) text-fg",
        className,
      )}
      {...props}
    />
  );
}

/** The table's accessible name. Keep it, and hide it visually if the design needs to. */
export function TableCaption({
  className,
  ...props
}: HTMLAttributes<HTMLTableCaptionElement> & {
  ref?: Ref<HTMLTableCaptionElement>;
}) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(
        "mt-3 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}
