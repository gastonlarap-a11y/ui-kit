import { ChartFrame, type ChartFrameProps } from "../../lib/chart-frame.js";

export type BarChartProps = ChartFrameProps;

/**
 * Compares amounts across categories: revenue by month, tickets by team. Bars grow from
 * zero, always, so their lengths can be compared; with two or more series, each
 * category holds one bar per series, side by side.
 *
 * Drawn by the kit itself, with no charting library behind it. The colours are the
 * five `--ui-chart-*` properties, and every value can be read without seeing them: the
 * plot is one tab stop whose arrow keys read a category at a time, the same readout
 * follows the pointer, and a table with every number sits in the page for a screen
 * reader. It takes up to five series; a sixth throws, because a sixth colour would not
 * be told apart from the first five.
 *
 * @example
 * <BarChart
 *   aria-label="Revenue by month"
 *   categories={["Jan", "Feb", "Mar"]}
 *   series={[{ name: "Revenue", data: [4200, 5100, 4800] }]}
 *   formatValue={(value) => `$${value.toLocaleString("en")}`}
 * />
 */
export function BarChart(props: BarChartProps) {
  return <ChartFrame data-slot="bar-chart" kind="bar" {...props} />;
}
