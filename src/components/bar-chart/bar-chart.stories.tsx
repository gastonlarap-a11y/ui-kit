import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { classNameArgType } from "../../../.storybook/arg-types.js";
import {
  expectBrandsDiffer,
  expectSchemesDiffer,
  readPerBrand,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { colorSlot, niceScale } from "../../lib/chart-scale.js";
import { BarChart } from "./bar-chart.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const REVENUE = { name: "Revenue", data: [4200, 5100, 4800, 5600, 5300, 6000] };
const COSTS = { name: "Costs", data: [3100, 3300, 3900, 3600, 4100, 4000] };
const dollars = (value: number) => `$${value.toLocaleString("en")}`;

const meta = {
  title: "Molecules/BarChart",
  component: BarChart,
  argTypes: { className: classNameArgType },
  args: {
    "aria-label": "Revenue by month",
    categories: MONTHS,
    series: [REVENUE],
    formatValue: dollars,
    className: "w-[32rem]",
  },
} satisfies Meta<typeof BarChart>;

export default meta;
type Story = StoryObj<typeof meta>;

const slots = (root: HTMLElement, slot: string) => [
  ...root.querySelectorAll<HTMLElement>(`[data-slot="${slot}"]`),
];
const one = (root: HTMLElement, slot: string) => {
  const found = root.querySelector<HTMLElement>(`[data-slot="${slot}"]`);
  if (!found) throw new Error(`no ${slot}`);
  return found;
};

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // A named figure, and one series needs no legend: the name says what is plotted.
    await expect(
      canvas.getByRole("figure", { name: "Revenue by month" }),
    ).toBeInTheDocument();
    await expect(
      canvasElement.querySelector('[data-slot="chart-legend"]'),
    ).toBeNull();

    // A bar's length is its value: all six stand on the plot's floor, and the
    // tallest, 6,000 on an axis that ends at 6,000, is as tall as the plot.
    const plot = one(canvasElement, "chart-plot").getBoundingClientRect();
    const bars = slots(canvasElement, "chart-bar").map((bar) =>
      bar.getBoundingClientRect(),
    );
    await expect(bars).toHaveLength(6);
    for (const bar of bars) {
      await expect(bar.bottom).toBeCloseTo(plot.bottom, 0);
      // Thin, with air around it: a bar is capped at 24px however wide its band is.
      await expect(bar.width).toBe(24);
    }
    await expect(bars[5]?.height).toBeCloseTo(plot.height, 0);
    await expect(bars[0]?.height).toBeCloseTo(plot.height * 0.7, 0);
    await expect(slots(canvasElement, "chart-value-axis")[0]?.textContent).toBe(
      "02K4K6K",
    );

    // Every number is in the page as a table, for a reader who cannot see the bars.
    const table = canvas.getByRole("table", { name: "Revenue by month" });
    await expect(within(table).getAllByRole("row")).toHaveLength(7);
    await expect(
      within(table).getByRole("row", { name: "Mar $4,800" }),
    ).toBeInTheDocument();

    // And nothing is read out until a reader asks.
    await expect(
      canvasElement.querySelector('[data-slot="chart-tooltip"]'),
    ).toBeNull();
  },
};

/** One tab stop reads the chart a category at a time: arrows, Home and End. */
export const KeyboardReadsIt: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const slider = canvas.getByRole("slider", { name: "Inspect values" });
    await expect(slider).toHaveAttribute("aria-valuetext", "Jan: $4,200");
    await expect(slider).toHaveAttribute("aria-valuemax", "6");

    await userEvent.tab();
    await expect(slider).toHaveFocus();
    // What the slider says is also drawn, beside the category it is about.
    const tooltip = () => one(canvasElement, "chart-tooltip");
    await expect(tooltip()).toHaveTextContent("Jan$4,200");
    await expect(slots(canvasElement, "chart-band")[0]).toHaveAttribute(
      "data-active",
    );

    await userEvent.keyboard("{ArrowRight}");
    await expect(slider).toHaveAttribute("aria-valuetext", "Feb: $5,100");
    await expect(slider).toHaveAttribute("aria-valuenow", "2");
    await expect(tooltip()).toHaveTextContent("Feb$5,100");
    await userEvent.keyboard("{End}");
    await expect(slider).toHaveAttribute("aria-valuetext", "Jun: $6,000");
    await userEvent.keyboard("{ArrowRight}");
    await expect(slider).toHaveAttribute("aria-valuenow", "6");
    await userEvent.keyboard("{ArrowLeft}");
    await expect(slider).toHaveAttribute("aria-valuetext", "May: $5,300");
    await userEvent.keyboard("{Home}");
    await expect(slider).toHaveAttribute("aria-valuetext", "Jan: $4,200");

    // The readout stays on its side of the plot: never past either edge.
    const plot = one(canvasElement, "chart-plot").getBoundingClientRect();
    await expect(tooltip().getBoundingClientRect().right).toBeLessThanOrEqual(
      plot.right,
    );
    await userEvent.keyboard("{End}");
    await expect(tooltip().getBoundingClientRect().left).toBeGreaterThanOrEqual(
      plot.left,
    );
  },
};

/** Two series: a legend names them, and each category holds one bar of each. */
export const Grouped: Story = {
  args: {
    "aria-label": "Revenue and costs by month",
    series: [REVENUE, COSTS],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const legend = one(canvasElement, "chart-legend");
    await expect(
      within(legend)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["Revenue", "Costs"]);

    const bars = slots(canvasElement, "chart-bar");
    await expect(bars).toHaveLength(12);
    const [revenue, costs] = bars.map((bar) => bar.getBoundingClientRect());
    if (!revenue || !costs) throw new Error("no bars");
    // Side by side, apart by two pixels of the surface, and not the same colour.
    await expect(costs.left - revenue.right).toBeCloseTo(2, 0);
    await expect([revenue.width, costs.width]).toEqual([24, 24]);
    await expect(getComputedStyle(bars[0]!).backgroundColor).not.toBe(
      getComputedStyle(bars[1]!).backgroundColor,
    );

    // The pointer aims at a month, anywhere in its band, and reads every series.
    const bands = slots(canvasElement, "chart-band");
    await userEvent.hover(bands[2]!);
    await expect(one(canvasElement, "chart-tooltip")).toHaveTextContent(
      "Mar$4,800Revenue$3,900Costs",
    );
    await expect(
      canvas.getByRole("slider", { name: "Inspect values" }),
    ).toHaveAttribute("aria-valuetext", "Jan: Revenue $4,200, Costs $3,100");
    await userEvent.unhover(bands[2]!);
    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-slot="chart-tooltip"]'),
      ).toBeNull(),
    );
  },
};

/** A loss hangs below zero: the axis reaches under it and the zero line is the firm one. */
export const BelowZero: Story = {
  args: {
    "aria-label": "Net change by month",
    series: [{ name: "Net", data: [120, -80, 40, -160, 0, 90] }],
    formatValue: undefined,
  },
  play: async ({ canvasElement }) => {
    const lines = slots(canvasElement, "chart-gridline");
    const zero = lines.find((line) =>
      line.className.split(" ").includes("bg-border-strong"),
    );
    if (!zero) throw new Error("no zero line");
    const floor = zero.getBoundingClientRect();
    const bars = slots(canvasElement, "chart-bar");
    // Zero draws no bar at all.
    await expect(bars).toHaveLength(5);
    const [up, down] = bars.map((bar) => bar.getBoundingClientRect());
    await expect(up?.bottom).toBeCloseTo(floor.top + floor.height / 2, 0);
    await expect(down?.top).toBeCloseTo(floor.top + floor.height / 2, 0);
    // Round where the value ends, square where it starts.
    await expect(getComputedStyle(bars[1]!).borderTopLeftRadius).toBe("0px");
    await expect(getComputedStyle(bars[1]!).borderBottomLeftRadius).not.toBe(
      "0px",
    );
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * Colour follows the series, not its place in the list: with `color` set, filtering one
 * out does not repaint the rest. And there are five colours: a sixth series is an error.
 */
export const ColourFollowsTheSeries: Story = {
  args: { series: [{ ...COSTS, color: 2 }] },
  render: (args) => (
    <div className="flex flex-col gap-4">
      <BarChart {...args} />
      <span data-testid="second" className="size-2 bg-chart-2" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      getComputedStyle(one(canvasElement, "chart-bar")).backgroundColor,
    ).toBe(getComputedStyle(canvas.getByTestId("second")).backgroundColor);
    await expect(() => colorSlot(undefined, 5)).toThrow(/up to five series/);
    await expect(colorSlot(4, 9)).toBe(3);
  },
};

/** With more categories than labels fit, every second one is printed; the bars are all there. */
export const ManyCategories: Story = {
  args: {
    "aria-label": "Deploys per hour",
    categories: Array.from({ length: 24 }, (_, hour) => `${hour}h`),
    series: [
      {
        name: "Deploys",
        data: Array.from({ length: 24 }, (_, hour) => 3 + ((hour * 7) % 11)),
      },
    ],
    formatValue: undefined,
  },
  play: async ({ canvasElement }) => {
    const bars = slots(canvasElement, "chart-bar");
    await expect(bars).toHaveLength(24);
    // Narrow bands make narrow bars, never none.
    await expect(bars[0]?.getBoundingClientRect().width).toBeGreaterThan(8);
    const labels = [...one(canvasElement, "chart-category-axis").children].map(
      (cell) => cell.textContent,
    );
    await expect(labels.filter(Boolean)).toHaveLength(12);
    await expect(labels.slice(0, 4)).toEqual(["0h", "", "2h", ""]);
    // Round steps: 0 to 13 is cut at fives, and the axis ends on a tick.
    await expect(niceScale(0, 13).ticks).toEqual([0, 5, 10, 15]);
    await expect(niceScale(0, 0.3).ticks).toEqual([0, 0.1, 0.2, 0.3]);
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * Under `dir="rtl"` the first category is on the right, the value axis too, and the
 * left arrow is the one that moves forward.
 */
export const MirrorsUnderRtl: Story = {
  render: (args) => (
    <div dir="rtl">
      <BarChart {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bars = slots(canvasElement, "chart-bar").map((bar) =>
      bar.getBoundingClientRect(),
    );
    await expect(bars[0]?.left).toBeGreaterThan(bars[5]?.left ?? 0);
    await expect(
      one(canvasElement, "chart-value-axis").getBoundingClientRect().left,
    ).toBeGreaterThan(
      one(canvasElement, "chart-plot").getBoundingClientRect().left,
    );

    const slider = canvas.getByRole("slider", { name: "Inspect values" });
    slider.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(slider).toHaveAttribute("aria-valuetext", "Feb: $5,100");
    await userEvent.keyboard("{ArrowRight}");
    await expect(slider).toHaveAttribute("aria-valuetext", "Jan: $4,200");
  },
};

export const ThemeMatrix: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <BarChart
          aria-label={`${scheme} ${brand} revenue and costs`}
          categories={MONTHS.slice(0, 4)}
          series={[
            { name: "Revenue", data: REVENUE.data.slice(0, 4) },
            { name: "Costs", data: COSTS.data.slice(0, 4) },
          ]}
          height={120}
          className="w-64"
        />
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const firstBar = (cell: HTMLElement) => one(cell, "chart-bar");
    // The first series wears the brand's own hue, in both schemes.
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "light", firstBar, "backgroundColor"),
    );
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "dark", firstBar, "backgroundColor"),
    );
    await expectSchemesDiffer(canvasElement);
  },
};
