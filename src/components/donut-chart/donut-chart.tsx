import type { HTMLAttributes, ReactNode, Ref } from "react";

import { CHART_FILL, CHART_STROKE, formatFull } from "../../lib/chart-frame.js";
import { colorSlot, type ChartColor } from "../../lib/chart-scale.js";
import { cn } from "../../lib/cn.js";

export interface DonutChartSegment {
  /** What the part is called, in the list beside the ring. */
  name: string;
  /** How much of the whole it is, in any unit: the ring draws its share. */
  value: number;
  /**
   * Which of the five chart colours it wears. Defaults to its position. Set it when
   * the list is filtered or reordered, so a part keeps its colour.
   */
  color?: ChartColor;
}

export interface DonutChartProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "children"
> {
  /** What the whole is, in a few words: the chart's accessible name. */
  "aria-label": string;
  /**
   * The parts of the whole: up to five, largest first reads best. Fold a long tail
   * into one part called "Other".
   */
  data: readonly DonutChartSegment[];
  /**
   * Writes a value in the list. Defaults to English digits with thousands separators:
   * pass your own for a currency, a unit or a locale.
   */
  formatValue?: (value: number) => string;
  /**
   * Writes a part's share of the whole, given from 0 to 1. Defaults to a whole
   * percentage (`46%`).
   */
  formatShare?: (share: number) => string;
  /** What is printed in the hole: usually the total and what it counts. */
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}

/** Of a ring measured as 100: the surface left between two parts, about two pixels. */
const GAP = 0.6;

/**
 * How one whole splits into a few parts: plan mix, storage by kind, traffic by source.
 * The ring gives the picture at a glance and the list beside it gives the numbers:
 * every part is printed with its name, its value and its share, so nothing is read
 * from colour or from the size of an arc alone.
 *
 * Up to five parts; a sixth throws. To compare parts that are close in size, or to
 * show more of them, use a `BarChart`: lengths on one baseline compare more exactly
 * than arcs.
 *
 * @example
 * <DonutChart
 *   aria-label="Seats by plan"
 *   data={[
 *     { name: "Pro", value: 64 },
 *     { name: "Team", value: 28 },
 *     { name: "Free", value: 12 },
 *   ]}
 * >
 *   <strong>104</strong> seats
 * </DonutChart>
 */
export function DonutChart({
  data,
  formatValue = formatFull,
  formatShare = (share) => `${Math.round(share * 100)}%`,
  children,
  className,
  ...props
}: DonutChartProps) {
  const total = data.reduce((sum, part) => sum + Math.max(0, part.value), 0);
  const shares = data.map((part) =>
    total > 0 ? Math.max(0, part.value) / total : 0,
  );
  const parts = data.map((part, at) => ({
    ...part,
    slot: colorSlot(part.color, at),
    share: shares[at] ?? 0,
    // How far round the ring this part starts, out of 100: the shares before it.
    from: shares.slice(0, at).reduce((sum, share) => sum + share * 100, 0),
  }));
  const drawn = parts.filter((part) => part.share > 0);
  const gap = drawn.length > 1 ? GAP : 0;

  return (
    <figure
      data-slot="donut-chart"
      className={cn(
        "flex min-w-0 flex-wrap items-center gap-x-6 gap-y-4 text-fg",
        className,
      )}
      {...props}
    >
      <div className="relative size-36 shrink-0">
        {/* Each part is a dash on a circle whose length is counted as 100, turned to
            start at twelve o'clock. Under them, the whole ring: what an empty chart shows. */}
        <svg
          aria-hidden
          focusable={false}
          viewBox="0 0 100 100"
          className="size-full -rotate-90"
        >
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            strokeWidth="12"
            className="stroke-muted"
          />
          {drawn.map((part) => {
            // A part thinner than the gap still shows as a sliver.
            const length = Math.max(part.share * 100 - gap, 0.4);
            return (
              <circle
                key={part.name}
                data-slot="donut-chart-segment"
                cx="50"
                cy="50"
                r="42"
                fill="none"
                strokeWidth="12"
                pathLength={100}
                strokeDasharray={`${length} ${100 - length}`}
                strokeDashoffset={-(part.from + gap / 2)}
                className={CHART_STROKE[part.slot]}
              />
            );
          })}
        </svg>
        {children ? (
          <div
            data-slot="donut-chart-center"
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-fg-muted [&>strong]:text-(length:--ui-text-lg)/(--ui-text-lg--line-height) [&>strong]:font-(--ui-font-weight-semibold) [&>strong]:text-fg"
          >
            {children}
          </div>
        ) : null}
      </div>
      <ul
        data-slot="donut-chart-legend"
        className="flex min-w-40 flex-1 flex-col gap-1.5 text-(length:--ui-text-sm)/(--ui-text-sm--line-height)"
      >
        {parts.map((part) => (
          <li key={part.name} className="flex items-center gap-2">
            <span
              aria-hidden
              className={cn("size-2.5 shrink-0", CHART_FILL[part.slot])}
            />
            <span className="min-w-0 flex-1 truncate">{part.name}</span>
            <span className="tabular-nums">{formatValue(part.value)}</span>
            <span className="w-10 text-end text-fg-muted tabular-nums">
              {formatShare(part.share)}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
