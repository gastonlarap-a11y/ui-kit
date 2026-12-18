/** One of the five series colours, `--ui-chart-1` to `--ui-chart-5`. */
export type ChartColor = 1 | 2 | 3 | 4 | 5;

export interface ChartSeries {
  /** What the series is called: in the legend, the tooltip and the table. */
  name: string;
  /**
   * One value per category, in the categories' order. `null` is a value that is not
   * known: a bar is not drawn and a line breaks there, instead of dropping to zero.
   */
  data: readonly (number | null)[];
  /**
   * Which of the five chart colours it wears. Defaults to its position: the first
   * series takes `1`. Set it when the list is filtered or reordered, so a series keeps
   * the colour a reader has learnt for it.
   */
  color?: ChartColor;
}

/** A value axis: where it starts, where it ends and the round numbers in between. */
export interface ChartScale {
  min: number;
  max: number;
  ticks: readonly number[];
}

/**
 * An axis that holds `low` to `high` and is cut at round numbers: the finest step of 1,
 * 2, 2.5 or 5 times a power of ten that needs no more than `most` intervals. The ends
 * are ticks themselves, so the first and last gridlines are the plot's own edges.
 */
export function niceScale(low: number, high: number, most = 5): ChartScale {
  if (!Number.isFinite(low) || !Number.isFinite(high)) {
    return { min: 0, max: 1, ticks: [0, 1] };
  }
  if (low === high) {
    // One value: an axis from zero to it, or around zero when it is zero.
    if (low === 0) return { min: 0, max: 1, ticks: [0, 1] };
    return low > 0 ? niceScale(0, high, most) : niceScale(low, 0, most);
  }
  const magnitude = 10 ** Math.floor(Math.log10((high - low) / 10));
  const step =
    [1, 2, 2.5, 5, 10, 20, 25, 50, 100]
      .map((leading) => leading * magnitude)
      .find(
        (size) => Math.ceil(high / size) - Math.floor(low / size) <= most,
      ) ?? 100 * magnitude;
  const first = Math.floor(low / step);
  const last = Math.ceil(high / step);
  // From whole multiples, so 0.1 + 0.2 never prints as 0.30000000000000004.
  const ticks = Array.from({ length: last - first + 1 }, (_, at) =>
    Number(((first + at) * step).toPrecision(12)),
  );
  return { min: ticks[0] ?? low, max: ticks.at(-1) ?? high, ticks };
}

/** Where a value sits on the axis, from 0 at its start to 1 at its end. */
export function fractionOf(value: number, scale: ChartScale): number {
  const span = scale.max - scale.min;
  if (span === 0) return 0;
  return Math.min(1, Math.max(0, (value - scale.min) / span));
}

/** The smallest and the largest known value of every series, or `null` with none. */
export function extentOf(
  series: readonly ChartSeries[],
): [low: number, high: number] | null {
  let low = Infinity;
  let high = -Infinity;
  for (const { data } of series) {
    for (const value of data) {
      if (value === null) continue;
      if (value < low) low = value;
      if (value > high) high = value;
    }
  }
  return low <= high ? [low, high] : null;
}

/** A chart colours a series by entity and has five colours: a sixth is not a new hue. */
export function colorSlot(color: ChartColor | undefined, position: number) {
  if (color === undefined && position > 4) {
    throw new Error(
      'A chart takes up to five series: fold the rest into one called "Other".',
    );
  }
  return (color ?? position + 1) - 1;
}

/** `M` and `L` commands through the known points, lifting the pen over a gap. */
export function linePath(
  points: readonly (readonly [x: number, y: number] | null)[],
): string {
  let path = "";
  let drawing = false;
  for (const point of points) {
    if (!point) {
      drawing = false;
      continue;
    }
    path += `${drawing ? "L" : "M"}${round(point[0])} ${round(point[1])}`;
    drawing = true;
  }
  return path;
}

/** The same runs of points, each closed down to `floor`: what an area fills. */
export function areaPath(
  points: readonly (readonly [x: number, y: number] | null)[],
  floor: number,
): string {
  let path = "";
  let run: (readonly [number, number])[] = [];
  const close = () => {
    const first = run[0];
    const last = run.at(-1);
    if (first && last && run.length > 1) {
      path += `M${round(first[0])} ${round(floor)}`;
      for (const [x, y] of run) path += `L${round(x)} ${round(y)}`;
      path += `L${round(last[0])} ${round(floor)}Z`;
    }
    run = [];
  };
  for (const point of points) {
    if (point) run.push(point);
    else close();
  }
  close();
  return path;
}

const round = (value: number) => Number(value.toFixed(3));
