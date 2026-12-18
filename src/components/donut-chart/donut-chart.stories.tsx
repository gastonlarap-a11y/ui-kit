import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { classNameArgType } from "../../../.storybook/arg-types.js";
import {
  expectBrandsDiffer,
  expectSchemesDiffer,
  readPerBrand,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { DonutChart } from "./donut-chart.js";

const PLANS = [
  { name: "Pro", value: 64 },
  { name: "Team", value: 28 },
  { name: "Free", value: 12 },
];

const meta = {
  title: "Molecules/DonutChart",
  component: DonutChart,
  argTypes: { className: classNameArgType },
  args: { "aria-label": "Seats by plan", data: PLANS, className: "w-96" },
} satisfies Meta<typeof DonutChart>;

export default meta;
type Story = StoryObj<typeof meta>;

const segments = (root: HTMLElement) =>
  [...root.querySelectorAll('[data-slot="donut-chart-segment"]')].map(
    (segment) => ({
      length: Number(segment.getAttribute("stroke-dasharray")?.split(" ")[0]),
      from: -Number(segment.getAttribute("stroke-dashoffset")),
      stroke: getComputedStyle(segment).stroke,
    }),
  );

export const Default: Story = {
  render: (args) => (
    <DonutChart {...args}>
      <strong>104</strong> seats
    </DonutChart>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("figure", { name: "Seats by plan" }),
    ).toBeInTheDocument();

    // The numbers are printed, each with its name and its share: nothing is read
    // from a colour or from the size of an arc.
    await expect(
      canvas.getAllByRole("listitem").map((item) => item.textContent),
    ).toEqual(["Pro6462%", "Team2827%", "Free1212%"]);
    await expect(
      canvasElement.querySelector('[data-slot="donut-chart-center"]'),
    ).toHaveTextContent("104 seats");

    // The ring is counted as 100: each part its share, less the gap that separates
    // it from the next, starting where the one before it ended.
    const drawn = segments(canvasElement);
    await expect(drawn).toHaveLength(3);
    await expect(drawn[0]?.length).toBeCloseTo((64 / 104) * 100 - 0.6, 5);
    await expect(drawn[1]?.from).toBeCloseTo((64 / 104) * 100 + 0.3, 5);
    await expect(
      drawn.reduce((sum, part) => sum + part.length + 0.6, 0),
    ).toBeCloseTo(100, 5);
    await expect(new Set(drawn.map((part) => part.stroke)).size).toBe(3);
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * A part keeps the colour it is given, a part at zero is listed and not drawn, and a
 * whole of nothing draws the empty ring and no gap.
 */
export const ZeroAndFixedColours: Story = {
  render: (args) => (
    <div className="flex flex-col gap-6">
      <DonutChart
        {...args}
        aria-label="Storage by kind"
        data={[
          { name: "Images", value: 30, color: 3 },
          { name: "Video", value: 0, color: 1 },
        ]}
        formatValue={(value) => `${value} GB`}
      />
      <DonutChart
        {...args}
        aria-label="Nothing yet"
        data={[
          { name: "Images", value: 0 },
          { name: "Video", value: 0 },
        ]}
      />
      <span data-testid="third" className="size-2 bg-chart-3" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [some, none] = [
      ...canvasElement.querySelectorAll<HTMLElement>(
        '[data-slot="donut-chart"]',
      ),
    ];
    if (!some || !none) throw new Error("two charts expected");
    const drawn = segments(some);
    // Alone on the ring: the whole of it, with no gap to leave.
    await expect(drawn).toHaveLength(1);
    await expect(drawn[0]?.length).toBe(100);
    await expect(drawn[0]?.stroke).toBe(
      getComputedStyle(canvas.getByTestId("third")).backgroundColor,
    );
    await expect(
      within(some)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["Images30 GB100%", "Video0 GB0%"]);
    await expect(segments(none)).toHaveLength(0);
    await expect(
      within(none)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["Images00%", "Video00%"]);
  },
};

export const ThemeMatrix: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <DonutChart
          aria-label={`${scheme} ${brand} seats by plan`}
          data={PLANS}
          className="w-64"
        />
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const firstKey = (cell: HTMLElement) => {
      const key = cell.querySelector('[data-slot="donut-chart-legend"] span');
      if (!key) throw new Error("no legend key in the cell");
      return key;
    };
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "light", firstKey, "backgroundColor"),
    );
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "dark", firstKey, "backgroundColor"),
    );
    await expectSchemesDiffer(canvasElement);
  },
};
