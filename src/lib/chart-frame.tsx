"use client";

import {
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type Ref,
} from "react";

import {
  areaPath,
  colorSlot,
  extentOf,
  fractionOf,
  linePath,
  niceScale,
  type ChartSeries,
} from "./chart-scale.js";
import { cn } from "./cn.js";

/**
 * What `BarChart` and `LineChart` share, which is everything but the marks: the value
 * axis and its gridlines, the category axis, the legend, the readout that follows the
 * pointer and the keyboard, and the table a screen reader reads in the chart's place.
 *
 * Internal: neither the frame nor the class lists below ship in the barrel.
 *
 * Nothing here is measured. The plot is laid out in percentages by CSS, so it is drawn
 * on the server at any width and needs no resize observer; the one SVG stretches with
 * `preserveAspectRatio="none"` and keeps its strokes with `non-scaling-stroke`.
 */

/** Written out, so the host's Tailwind build finds every one of them. */
export const CHART_FILL = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
] as const;

export const CHART_STROKE = [
  "stroke-chart-1",
  "stroke-chart-2",
  "stroke-chart-3",
  "stroke-chart-4",
  "stroke-chart-5",
] as const;

const CHART_AREA = [
  "fill-chart-1",
  "fill-chart-2",
  "fill-chart-3",
  "fill-chart-4",
  "fill-chart-5",
] as const;

/** English, so the server and the browser print the same: pass your own for a locale. */
export const formatFull = (value: number) => value.toLocaleString("en");
const formatCompact = (value: number) =>
  value.toLocaleString("en", { notation: "compact", maximumFractionDigits: 1 });

export const chartTextClasses =
  "text-(length:--ui-text-xs)/(--ui-text-xs--line-height)";

export interface ChartFrameProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "children"
> {
  /**
   * What the chart shows, in a few words: its accessible name, and the caption of the
   * table a screen reader reads in its place.
   */
  "aria-label": string;
  /** What runs along the horizontal axis: months, plans, regions. One per value. */
  categories: readonly string[];
  /**
   * What is plotted: up to five series, each with one value per category. One series
   * needs no legend; with two or more, the legend names each beside its colour.
   */
  series: readonly ChartSeries[];
  /** How tall the plot is, in pixels, without its legend and axis labels. Defaults to `220`. */
  height?: number;
  /**
   * Writes a value in the readout and in the table. Defaults to English digits with
   * thousands separators (`4,200`): pass your own for a currency, a unit or a locale.
   */
  formatValue?: (value: number) => string;
  /**
   * Writes a value on the axis, where room is short. Defaults to compact English
   * digits (`4.2K`).
   */
  formatTick?: (value: number) => string;
  /**
   * The most category labels printed under the plot: with more categories than this,
   * every second or third one is labelled. Defaults to `12`.
   */
  maxLabels?: number;
  /**
   * Accessible name of the control that reads the values one category at a time.
   * Defaults to `"Inspect values"`.
   */
  inspectLabel?: string;
  /**
   * Heading of the first column in the table a screen reader reads: what the
   * categories are. Defaults to `"Category"`.
   */
  categoryLabel?: string;
  ref?: Ref<HTMLElement>;
}

interface FrameOwnProps {
  /** The component's own name: `bar-chart`, `line-chart`. */
  "data-slot": string;
  kind: "bar" | "line";
  area?: boolean;
  fitDomain?: boolean;
}

export function ChartFrame({
  "data-slot": slot,
  kind,
  area = false,
  fitDomain = false,
  categories,
  series,
  height = 220,
  formatValue = formatFull,
  formatTick = formatCompact,
  maxLabels = 12,
  inspectLabel = "Inspect values",
  categoryLabel = "Category",
  className,
  "aria-label": label,
  ...props
}: ChartFrameProps & FrameOwnProps) {
  // The category the keyboard is on; the pointer has one of its own while it is over.
  const [active, setActive] = useState(0);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);

  const count = categories.length;
  const slots = series.map((one, at) => colorSlot(one.color, at));
  const extent = extentOf(series) ?? [0, 1];
  // A bar's length is its value, so its axis holds zero; a line may fit its data.
  const scale =
    kind === "line" && fitDomain
      ? niceScale(extent[0], extent[1])
      : niceScale(Math.min(0, extent[0]), Math.max(0, extent[1]));
  const zero = fractionOf(0, scale);
  const at = Math.min(active, Math.max(0, count - 1));
  const shown =
    count === 0
      ? null
      : (hovered ?? (focused ? at : count === 1 && kind === "line" ? 0 : null));
  const every = Math.max(1, Math.ceil(count / Math.max(1, maxLabels)));

  const valueOf = (one: ChartSeries, category: number) =>
    one.data[category] ?? null;
  const written = (value: number | null) =>
    value === null ? "–" : formatValue(value);
  const sentence = (category: number) =>
    `${categories[category] ?? ""}: ${series
      .map((one) =>
        series.length > 1
          ? `${one.name} ${written(valueOf(one, category))}`
          : written(valueOf(one, category)),
      )
      .join(", ")}`;

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    const step =
      event.key === "ArrowUp" ||
      event.key === (rtl ? "ArrowLeft" : "ArrowRight")
        ? 1
        : event.key === "ArrowDown" ||
            event.key === (rtl ? "ArrowRight" : "ArrowLeft")
          ? -1
          : 0;
    if (step !== 0) setActive(Math.min(count - 1, Math.max(0, at + step)));
    else if (event.key === "Home") setActive(0);
    else if (event.key === "End") setActive(count - 1);
    else return;
    event.preventDefault();
    // The keyboard takes the readout back from a pointer left resting on the plot.
    setHovered(null);
  }

  return (
    <figure
      data-slot={slot}
      aria-label={label}
      className={cn("flex min-w-0 flex-col gap-3 text-fg", className)}
      {...props}
    >
      {series.length > 1 ? (
        <ul
          data-slot="chart-legend"
          className={cn(
            "flex flex-wrap gap-x-4 gap-y-1 text-fg-muted",
            chartTextClasses,
          )}
        >
          {series.map((one, index) => (
            <li key={one.name} className="flex items-center gap-1.5">
              {/* The key mirrors the mark: a block for a bar, a stroke for a line. */}
              <span
                aria-hidden
                className={cn(
                  kind === "bar" ? "size-2.5" : "h-0.5 w-3 rounded-full",
                  CHART_FILL[slots[index] ?? 0],
                )}
              />
              {one.name}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2">
        {/* Zero-height rows spread from the bottom up: each label's middle lands on
            its own gridline, and the column is as wide as the longest of them. */}
        <div
          aria-hidden
          data-slot="chart-value-axis"
          className={cn(
            "flex flex-col-reverse justify-between text-fg-muted tabular-nums",
            chartTextClasses,
          )}
          style={{ height }}
        >
          {scale.ticks.map((tick) => (
            <span key={tick} className="flex h-0 items-center justify-end">
              {formatTick(tick)}
            </span>
          ))}
        </div>

        <div
          data-slot="chart-plot"
          {...(count > 0
            ? {
                role: "slider",
                tabIndex: 0,
                "aria-label": inspectLabel,
                "aria-orientation": "horizontal" as const,
                "aria-valuemin": 1,
                "aria-valuemax": count,
                "aria-valuenow": at + 1,
                "aria-valuetext": sentence(at),
                onKeyDown,
              }
            : {})}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onPointerLeave={() => setHovered(null)}
          className={cn(
            "relative rounded-(--ui-radius-sm) outline-none",
            "focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
          )}
          style={{ height }}
        >
          {/* Hairlines, one step off the surface; the line values grow from is firmer. */}
          {scale.ticks.map((tick) => (
            <span
              key={tick}
              aria-hidden
              data-slot="chart-gridline"
              className={cn(
                "absolute inset-x-0 h-(--ui-border-width) translate-y-1/2",
                tick === 0 ? "bg-border-strong" : "bg-border",
              )}
              style={{ bottom: `${fractionOf(tick, scale) * 100}%` }}
            />
          ))}

          {/* One band per category, full height: the pointer aims at a month, never
              at a two-pixel line or a short bar. */}
          <div aria-hidden className="absolute inset-0 flex">
            {categories.map((category, index) => (
              <div
                key={category}
                data-slot="chart-band"
                data-active={shown === index ? "" : undefined}
                onPointerEnter={() => setHovered(index)}
                onPointerDown={() => setActive(index)}
                className={cn(
                  "group/chart-band flex flex-1 justify-center",
                  kind === "bar" && "data-active:bg-muted",
                )}
              >
                {kind === "line" ? (
                  <span className="hidden h-full w-(--ui-border-width) bg-border-strong group-data-active/chart-band:block" />
                ) : null}
              </div>
            ))}
          </div>

          {kind === "bar" ? (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 flex"
            >
              {categories.map((category, index) => (
                <div
                  key={category}
                  className="flex min-w-0 flex-1 justify-center gap-0.5 px-1"
                >
                  {series.map((one, position) => {
                    const value = valueOf(one, index);
                    const end =
                      value === null ? zero : fractionOf(value, scale);
                    const from = Math.min(zero, end);
                    return (
                      // The slot keeps a group's bars in place when one has no value.
                      <span key={one.name} className="relative w-full max-w-6">
                        {value === null || value === 0 ? null : (
                          <span
                            data-slot="chart-bar"
                            className={cn(
                              "absolute inset-x-0",
                              // Round where the value ends, square where it starts.
                              value > 0
                                ? "rounded-t-(--ui-radius-sm)"
                                : "rounded-b-(--ui-radius-sm)",
                              CHART_FILL[slots[position] ?? 0],
                            )}
                            style={{
                              bottom: `${from * 100}%`,
                              height: `${Math.abs(end - zero) * 100}%`,
                            }}
                          />
                        )}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          ) : (
            <svg
              aria-hidden
              focusable={false}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 size-full overflow-visible rtl:-scale-x-100"
            >
              {series.map((one, position) => {
                const points = categories.map((_, index) => {
                  const value = valueOf(one, index);
                  return value === null
                    ? null
                    : ([
                        ((index + 0.5) / count) * 100,
                        (1 - fractionOf(value, scale)) * 100,
                      ] as const);
                });
                const slotAt = slots[position] ?? 0;
                return (
                  <g key={one.name}>
                    {area ? (
                      <path
                        data-slot="chart-area"
                        d={areaPath(points, (1 - zero) * 100)}
                        className={cn("opacity-10", CHART_AREA[slotAt])}
                      />
                    ) : null}
                    <path
                      data-slot="chart-line"
                      d={linePath(points)}
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                      className={cn(
                        "stroke-(length:--ui-border-width-thick)",
                        CHART_STROKE[slotAt],
                      )}
                    />
                  </g>
                );
              })}
            </svg>
          )}

          {/* A line's values at the category being read: a dot on each, ringed in the
              surface so it stays whole where two lines cross. */}
          {kind === "line" && shown !== null
            ? series.map((one, position) => {
                const value = valueOf(one, shown);
                return value === null ? null : (
                  <span
                    key={one.name}
                    aria-hidden
                    data-slot="chart-dot"
                    className={cn(
                      "pointer-events-none absolute size-2.5 -translate-x-1/2 translate-y-1/2 rounded-full ring-(length:--ui-border-width-thick) ring-surface rtl:translate-x-1/2",
                      CHART_FILL[slots[position] ?? 0],
                    )}
                    style={{
                      insetInlineStart: `${((shown + 0.5) / count) * 100}%`,
                      bottom: `${fractionOf(value, scale) * 100}%`,
                    }}
                  />
                );
              })
            : null}

          {/* Beside the category it reads, on the side with more room, so it never
              covers the marks it is about. For the eye: the slider says the same. */}
          {shown !== null ? (
            <div
              aria-hidden
              data-slot="chart-tooltip"
              className={cn(
                "pointer-events-none absolute top-0 z-10 flex flex-col gap-1 rounded-(--ui-radius-md) border-(length:--ui-border-width) border-border bg-surface-overlay px-(--ui-item-padding-x) py-(--ui-item-padding-y) whitespace-nowrap shadow-(--ui-shadow-md) backdrop-filter-(--ui-overlay-backdrop)",
                chartTextClasses,
              )}
              style={
                shown < count / 2
                  ? {
                      insetInlineStart: `calc(${((shown + 1) / count) * 100}% + 0.25rem)`,
                    }
                  : {
                      insetInlineEnd: `calc(${((count - shown) / count) * 100}% + 0.25rem)`,
                    }
              }
            >
              <span className="text-fg-muted">{categories[shown]}</span>
              {series.map((one, position) => (
                <span key={one.name} className="flex items-center gap-2">
                  <span
                    className={cn(
                      "h-0.5 w-3 rounded-full",
                      CHART_FILL[slots[position] ?? 0],
                    )}
                  />
                  <span className="font-(--ui-font-weight-medium) text-fg tabular-nums">
                    {written(valueOf(one, shown))}
                  </span>
                  {series.length > 1 ? (
                    <span className="text-fg-muted">{one.name}</span>
                  ) : null}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <span />
        <div
          aria-hidden
          data-slot="chart-category-axis"
          className={cn("flex pt-1.5 text-fg-muted", chartTextClasses)}
        >
          {categories.map((category, index) => (
            // No width of its own: a label is centred on its band and may reach past it.
            <span key={category} className="flex w-0 flex-1 justify-center">
              {index % every === 0 ? (
                <span className="whitespace-nowrap">{category}</span>
              ) : null}
            </span>
          ))}
        </div>
      </div>

      {/* The chart again, as what it is: a table. Out of sight, not out of the page. */}
      <div className="sr-only">
        <table data-slot="chart-table">
          <caption>{label}</caption>
          <thead>
            <tr>
              <th scope="col">{categoryLabel}</th>
              {series.map((one) => (
                <th key={one.name} scope="col">
                  {one.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {categories.map((category, index) => (
              <tr key={category}>
                <th scope="row">{category}</th>
                {series.map((one) => (
                  <td key={one.name}>{written(valueOf(one, index))}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
