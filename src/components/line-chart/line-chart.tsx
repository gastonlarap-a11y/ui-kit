import { ChartFrame, type ChartFrameProps } from "../../lib/chart-frame.js";

export interface LineChartProps extends ChartFrameProps {
  /**
   * Fills under each line with a wash of its colour, down to zero. For one series, or
   * two that do not cross much: the washes add up where they overlap.
   */
  area?: boolean;
  /**
   * Fits the value axis to the data instead of starting it at zero, which shows a
   * small movement of a large number. A line can, since its slope is what is read; a
   * bar cannot, and `area` should not, since both are read by their height.
   */
  fitDomain?: boolean;
}

/**
 * Shows how a number moved over time: sign-ups per week, response time per day. One
 * line per series, up to five, on one value axis — two measures of different size are
 * two charts, never two axes.
 *
 * Drawn by the kit itself, with no charting library behind it. The colours are the
 * five `--ui-chart-*` properties, and every value can be read without seeing them: the
 * plot is one tab stop whose arrow keys read a category at a time, the same readout
 * follows the pointer, and a table with every number sits in the page for a screen
 * reader. A `null` in the data breaks the line there.
 *
 * @example
 * <LineChart
 *   aria-label="Sign-ups per week"
 *   categories={["W1", "W2", "W3", "W4"]}
 *   series={[
 *     { name: "Organic", data: [120, 132, 151, 170] },
 *     { name: "Paid", data: [80, 95, 90, 110] },
 *   ]}
 * />
 */
export function LineChart(props: LineChartProps) {
  return <ChartFrame data-slot="line-chart" kind="line" {...props} />;
}
