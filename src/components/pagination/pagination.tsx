import type { HTMLAttributes, ReactNode, Ref } from "react";

import { cn } from "../../lib/cn.js";
import {
  ChevronFirstIcon,
  ChevronLastIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "../../lib/icons.js";
import { Button } from "../button/button.js";

export interface PaginationProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "onChange"
> {
  /** 1-based, like the numbers the reader sees. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** How many numbers to keep on each side of the current one. Defaults to `1`. */
  siblingCount?: number;
  /** Adds the jump-to-first and jump-to-last controls. */
  showEdges?: boolean;
  /**
   * Replaces the page numbers with a "Page 2 of 10" status between the arrows. For a
   * narrow container — a card, a sidebar, a phone with `showEdges` — where the numbers
   * would not fit. It is a prop rather than a breakpoint because what runs out is the
   * container's width, which a viewport query cannot see.
   */
  compact?: boolean;
  /** Accessible name of the navigation landmark. Change it if the page has two. */
  label?: string;
  ref?: Ref<HTMLElement>;
}

/** The current page's number, the one part of "Page 3 of 12" that is not muted. */
const currentPageClasses = "font-(--ui-font-weight-medium) text-fg";

/**
 * Page navigation. Fully controlled: it renders the `page` you give it and reports
 * where the reader wants to go.
 *
 * Disabled controls carry `aria-disabled` rather than `disabled`, so they keep their
 * place in the tab order — a reader who tabs to "Next" and reaches the last page does
 * not have focus yanked back to the top of the document.
 *
 * `DataTable` renders this for you; use it directly for lists, grids or anything else
 * that pages.
 *
 * @example
 * <Pagination page={page} pageCount={12} onPageChange={setPage} />
 *
 * @example
 * // In a narrow container: arrows and a status instead of numbers.
 * <Pagination compact page={page} pageCount={12} onPageChange={setPage} />
 */
export function Pagination({
  page,
  pageCount,
  onPageChange,
  siblingCount = 1,
  showEdges = false,
  compact = false,
  label = "Pagination",
  className,
  ...props
}: PaginationProps) {
  const canPrevious = page > 1;
  const canNext = page < pageCount;

  function goTo(target: number) {
    const clamped = Math.max(1, Math.min(target, pageCount));
    if (clamped !== page) onPageChange(clamped);
  }

  return (
    <nav
      data-slot="pagination"
      aria-label={label}
      className={cn("flex items-center gap-1", className)}
      {...props}
    >
      {/* The four chevrons mean previous/next, not left/right, so they mirror in a
          right-to-left document. `rtl:-scale-x-100` on each icon does that; the vertical
          glyphs elsewhere in the kit (expand, sort) are direction-neutral and do not. */}
      {showEdges ? (
        <PaginationControl
          slot="first"
          label="First page"
          disabled={!canPrevious}
          onActivate={() => goTo(1)}
        >
          <ChevronFirstIcon className="size-(--ui-icon-size) rtl:-scale-x-100" />
        </PaginationControl>
      ) : null}

      <PaginationControl
        slot="previous"
        label="Previous page"
        disabled={!canPrevious}
        onActivate={() => goTo(page - 1)}
      >
        <ChevronLeftIcon className="size-(--ui-icon-size) rtl:-scale-x-100" />
      </PaginationControl>

      {compact ? (
        /* The arrows already say where they go; this says where the reader is. It is
           plain text, not a live region: it changes only as a result of the reader's own
           click, which a screen reader announces on its own. */
        <span
          data-slot="pagination-status"
          aria-current="page"
          className="px-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) whitespace-nowrap text-fg-muted tabular-nums"
        >
          Page <span className={currentPageClasses}>{page}</span> of {pageCount}
        </span>
      ) : (
        buildRange(page, pageCount, siblingCount).map((entry, index) =>
          entry === "gap" ? (
            /* Decorative: the gap says nothing a screen reader needs, and the page
             numbers around it already convey that the list is not contiguous. */
            <span
              key={`gap-${index}`}
              data-slot="pagination-gap"
              aria-hidden
              className="px-1 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted"
            >
              …
            </span>
          ) : (
            <Button
              key={entry}
              data-slot="pagination-page"
              size="sm"
              variant={entry === page ? "solid" : "ghost"}
              aria-label={`Page ${entry}`}
              aria-current={entry === page ? "page" : undefined}
              className="min-w-8 tabular-nums"
              onClick={() => goTo(entry)}
            >
              {entry}
            </Button>
          ),
        )
      )}

      <PaginationControl
        slot="next"
        label="Next page"
        disabled={!canNext}
        onActivate={() => goTo(page + 1)}
      >
        <ChevronRightIcon className="size-(--ui-icon-size) rtl:-scale-x-100" />
      </PaginationControl>

      {showEdges ? (
        <PaginationControl
          slot="last"
          label="Last page"
          disabled={!canNext}
          onActivate={() => goTo(pageCount)}
        >
          <ChevronLastIcon className="size-(--ui-icon-size) rtl:-scale-x-100" />
        </PaginationControl>
      ) : null}
    </nav>
  );
}

interface PaginationControlProps {
  slot: string;
  label: string;
  disabled: boolean;
  onActivate: () => void;
  children: ReactNode;
}

/** The four arrow controls, identical apart from their glyph and destination. */
function PaginationControl({
  slot,
  label,
  disabled,
  onActivate,
  children,
}: PaginationControlProps) {
  return (
    <Button
      data-slot={`pagination-${slot}`}
      size="sm"
      variant="ghost"
      aria-label={label}
      aria-disabled={disabled || undefined}
      className="aria-disabled:pointer-events-none aria-disabled:opacity-(--ui-disabled-opacity)"
      onClick={() => {
        if (!disabled) onActivate();
      }}
    >
      {children}
    </Button>
  );
}

/**
 * The page numbers to render, with `"gap"` where the sequence breaks.
 *
 * The window keeps a constant width, so the control does not resize as the reader pages
 * through it — a moving target is hard to click twice in a row.
 */
function buildRange(
  page: number,
  pageCount: number,
  siblingCount: number,
): (number | "gap")[] {
  /* First, last, the current page, its siblings and one slot for each gap. Below that
     total there is nothing to collapse and every page gets a number. */
  const windowSize = siblingCount * 2 + 5;
  if (pageCount <= windowSize) {
    return range(1, pageCount);
  }

  /* Near an edge the window would waste a slot on a gap that hides a single number, so
     it grows inwards instead — which is also what keeps the width constant. */
  const edgeSpan = siblingCount * 2 + 3;

  if (page <= edgeSpan - 1) {
    return [...range(1, edgeSpan), "gap", pageCount];
  }
  if (page >= pageCount - edgeSpan + 2) {
    return [1, "gap", ...range(pageCount - edgeSpan + 1, pageCount)];
  }
  return [
    1,
    "gap",
    ...range(page - siblingCount, page + siblingCount),
    "gap",
    pageCount,
  ];
}

/** Inclusive integer range. */
function range(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, index) => from + index);
}
