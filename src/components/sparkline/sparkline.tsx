import type { HTMLAttributes, Ref } from "react";

import { areaPath, linePath } from "../../lib/chart-scale.js";
import { cn } from "../../lib/cn.js";

export interface SparklineProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children"
> {
  /**
   * What the line shows, with what a reader would take from it: "Revenue, last 12
   * weeks, rising". It is an image to a screen reader, and this is all it says.
   */
  "aria-label": string;
  /** The values, oldest first. The line is fitted to them: it shows shape, not size. */
  data: readonly number[];
  /** Fills under the line with a faint wash. */
  area?: boolean;
  ref?: Ref<HTMLSpanElement>;
}

/**
 * The shape of a number over time, small enough to sit beside the number itself: in a
 * `Stat`, a table cell, a list row. No axis, no values, no interaction — the line is
 * quiet and only its last point, now, wears the brand.
 *
 * It is 96 by 32 pixels; size it with `className` (`h-6 w-20`). To let a reader read
 * the values, use a `LineChart`.
 *
 * @example
 * <Stat>
 *   <StatLabel>Revenue</StatLabel>
 *   <StatValue>$48,210</StatValue>
 *   <Sparkline aria-label="Revenue, last 8 weeks, rising" data={[31, 34, 33, 38, 41, 40, 45, 48]} />
 * </Stat>
 */
export function Sparkline({
  data,
  area = false,
  className,
  ...props
}: SparklineProps) {
  const low = Math.min(...data);
  const high = Math.max(...data);
  const span = high - low;
  const points = data.map(
    (value, at) =>
      [
        data.length > 1 ? (at / (data.length - 1)) * 100 : 50,
        // A flat line runs through the middle.
        span === 0 ? 50 : (1 - (value - low) / span) * 100,
      ] as const,
  );
  const last = points.at(-1);

  return (
    <span
      role="img"
      data-slot="sparkline"
      className={cn("relative inline-block h-8 w-24 shrink-0", className)}
      {...props}
    >
      {/* Inset by half the dot, so the last point is whole at the edge; mirrored as
          one piece, so under `dir="rtl"` now is on the left. */}
      <span className="absolute inset-1 rtl:-scale-x-100">
        <svg
          aria-hidden
          focusable={false}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
        >
          {area ? (
            <path
              d={areaPath(points, 100)}
              className="fill-fg-muted opacity-10"
            />
          ) : null}
          <path
            d={linePath(points)}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            className="stroke-border-strong stroke-(length:--ui-border-width-thick)"
          />
        </svg>
        {last ? (
          <span
            data-slot="sparkline-dot"
            className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chart-1"
            style={{ left: `${last[0]}%`, top: `${last[1]}%` }}
          />
        ) : null}
      </span>
    </span>
  );
}
