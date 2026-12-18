import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { classNameArgType } from "../../../.storybook/arg-types.js";
import {
  expectBrandsDiffer,
  expectSchemesDiffer,
  readPerBrand,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { LineChart } from "./line-chart.js";

const WEEKS = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"];
const ORGANIC = {
  name: "Organic",
  data: [120, 132, 151, 170, 164, 189, 204, 230],
};
const PAID = { name: "Paid", data: [80, 95, 90, 110, 125, 118, 140, 150] };

const meta = {
  title: "Molecules/LineChart",
  component: LineChart,
  argTypes: { className: classNameArgType },
  args: {
    "aria-label": "Sign-ups per week",
    categories: WEEKS,
    series: [ORGANIC, PAID],
    className: "w-[32rem]",
  },
} satisfies Meta<typeof LineChart>;

export default meta;
type Story = StoryObj<typeof meta>;

const slots = (root: HTMLElement, slot: string) => [
  ...root.querySelectorAll<HTMLElement | SVGElement>(`[data-slot="${slot}"]`),
];
const one = (root: HTMLElement, slot: string) => {
  const found = root.querySelector<HTMLElement>(`[data-slot="${slot}"]`);
  if (!found) throw new Error(`no ${slot}`);
  return found;
};

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("figure", { name: "Sign-ups per week" }),
    ).toBeInTheDocument();
    // A legend names the two lines; their colours are not the only thing telling them apart.
    await expect(
      within(one(canvasElement, "chart-legend"))
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["Organic", "Paid"]);

    // One unbroken line per series, two pixels wide however the plot is stretched.
    const lines = slots(canvasElement, "chart-line");
    await expect(lines).toHaveLength(2);
    for (const line of lines) {
      const path = line.getAttribute("d") ?? "";
      await expect(path.match(/M/g)).toHaveLength(1);
      await expect(path.match(/L/g)).toHaveLength(7);
      await expect(getComputedStyle(line).strokeWidth).toBe("2px");
      await expect(line.getAttribute("vector-effect")).toBe(
        "non-scaling-stroke",
      );
    }
    await expect(getComputedStyle(lines[0]!).stroke).not.toBe(
      getComputedStyle(lines[1]!).stroke,
    );
    // One axis, from zero.
    await expect(one(canvasElement, "chart-value-axis").textContent).toBe(
      "050100150200250",
    );

    // At rest the lines are bare; the points and the numbers come when asked for.
    await expect(slots(canvasElement, "chart-dot")).toHaveLength(0);
    const table = canvas.getByRole("table", { name: "Sign-ups per week" });
    await expect(
      within(table).getByRole("row", { name: "W4 170 110" }),
    ).toBeInTheDocument();
  },
};

/** The pointer finds a week, not a line: a hairline, a dot on each series and every value. */
export const ThePointerReadsAWeek: Story = {
  play: async ({ canvasElement }) => {
    const bands = slots(canvasElement, "chart-band");
    await userEvent.hover(bands[3]!);
    await expect(bands[3]).toHaveAttribute("data-active");
    await expect(one(canvasElement, "chart-tooltip")).toHaveTextContent(
      "W4170Organic110Paid",
    );

    // Each dot sits on its own line: over the middle of the band, at its value's height.
    const plot = one(canvasElement, "chart-plot").getBoundingClientRect();
    const band = bands[3]!.getBoundingClientRect();
    const dots = slots(canvasElement, "chart-dot").map((dot) =>
      dot.getBoundingClientRect(),
    );
    await expect(dots).toHaveLength(2);
    const [organic, paid] = dots;
    if (!organic || !paid) throw new Error("no dots");
    const middle = (box: DOMRect) => box.left + box.width / 2;
    await expect(middle(organic)).toBeCloseTo(middle(band), 0);
    await expect(organic.top + organic.height / 2).toBeCloseTo(
      plot.bottom - (170 / 250) * plot.height,
      0,
    );
    await expect(paid.top + paid.height / 2).toBeCloseTo(
      plot.bottom - (110 / 250) * plot.height,
      0,
    );
    await expect(organic.width).toBeGreaterThanOrEqual(8);

    await userEvent.unhover(bands[3]!);
    await waitFor(() =>
      expect(slots(canvasElement, "chart-dot")).toHaveLength(0),
    );
  },
};

/** The same single tab stop as a bar chart: arrows read a week at a time. */
export const KeyboardReadsIt: Story = {
  play: async ({ canvasElement }) => {
    const slider = within(canvasElement).getByRole("slider", {
      name: "Inspect values",
    });
    await userEvent.tab();
    await expect(slider).toHaveFocus();
    await expect(slider).toHaveAttribute(
      "aria-valuetext",
      "W1: Organic 120, Paid 80",
    );
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    await expect(slider).toHaveAttribute(
      "aria-valuetext",
      "W3: Organic 151, Paid 90",
    );
    await expect(slots(canvasElement, "chart-dot")).toHaveLength(2);
    await userEvent.keyboard("{End}");
    await expect(slider).toHaveAttribute("aria-valuenow", "8");
    await userEvent.keyboard("{Home}{ArrowLeft}");
    await expect(slider).toHaveAttribute("aria-valuenow", "1");
  },
};

/** `area` washes under the line; `fitDomain` lets the axis leave zero to show a small move. */
export const AreaAndFittedAxis: Story = {
  render: (args) => (
    <div className="flex flex-col gap-6">
      <LineChart
        {...args}
        aria-label="Sign-ups, filled"
        series={[ORGANIC]}
        area
      />
      <LineChart
        {...args}
        aria-label="Response time, fitted"
        series={[
          { name: "p95", data: [412, 409, 415, 421, 418, 411, 407, 404] },
        ]}
        formatValue={(value) => `${value} ms`}
        fitDomain
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [filled, fitted] = slots(
      canvasElement,
      "line-chart",
    ) as HTMLElement[];
    if (!filled || !fitted) throw new Error("two charts expected");
    // A wash, not a block: the series colour at a tenth, closed down to zero.
    const area = one(filled, "chart-area");
    await expect(getComputedStyle(area).opacity).toBe("0.1");
    await expect(area.getAttribute("d")).toMatch(/Z$/);
    await expect(one(filled, "chart-value-axis").textContent).toMatch(/^0/);
    // One series: no legend, and no area unless asked.
    await expect(filled.querySelector('[data-slot="chart-legend"]')).toBeNull();
    await expect(fitted.querySelector('[data-slot="chart-area"]')).toBeNull();
    await expect(one(fitted, "chart-value-axis").textContent).toBe(
      "400405410415420425",
    );
  },
};

/** A value that is not known breaks the line: it does not fall to zero. */
export const AGapBreaksTheLine: Story = {
  args: {
    series: [
      { name: "Organic", data: [120, 132, null, null, 164, 189, 204, 230] },
    ],
  },
  play: async ({ canvasElement }) => {
    const path = one(canvasElement, "chart-line").getAttribute("d") ?? "";
    await expect(path.match(/M/g)).toHaveLength(2);
    await expect(path.match(/L/g)).toHaveLength(4);
    const table = within(canvasElement).getByRole("table");
    await expect(
      within(table).getByRole("row", { name: "W3 –" }),
    ).toBeInTheDocument();
    await userEvent.hover(slots(canvasElement, "chart-band")[2]!);
    await expect(one(canvasElement, "chart-tooltip")).toHaveTextContent("W3–");
    await expect(slots(canvasElement, "chart-dot")).toHaveLength(0);
    await userEvent.unhover(slots(canvasElement, "chart-band")[2]!);
    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-slot="chart-tooltip"]'),
      ).toBeNull(),
    );
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * Under `dir="rtl"` time runs leftwards: the drawing is mirrored as one piece, the
 * dots follow it, and the left arrow moves forward.
 */
export const MirrorsUnderRtl: Story = {
  render: (args) => (
    <div dir="rtl">
      <LineChart {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const drawing = canvasElement.querySelector("svg");
    if (!drawing) throw new Error("no drawing");
    await expect(getComputedStyle(drawing).scale).toBe("-1 1");

    const slider = within(canvasElement).getByRole("slider");
    slider.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(slider).toHaveAttribute(
      "aria-valuetext",
      "W2: Organic 132, Paid 95",
    );
    const plot = one(canvasElement, "chart-plot").getBoundingClientRect();
    const dot = slots(canvasElement, "chart-dot")[0]?.getBoundingClientRect();
    if (!dot) throw new Error("no dot");
    // The second of eight weeks, counted from the right edge.
    await expect(dot.left + dot.width / 2).toBeCloseTo(
      plot.right - (1.5 / 8) * plot.width,
      0,
    );
  },
};

export const ThemeMatrix: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <LineChart
          aria-label={`${scheme} ${brand} sign-ups`}
          categories={WEEKS.slice(0, 5)}
          series={[
            { name: "Organic", data: ORGANIC.data.slice(0, 5) },
            { name: "Paid", data: PAID.data.slice(0, 5) },
          ]}
          height={120}
          className="w-64"
          area
        />
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    // The legend's key is the series colour as a fill, which the matrix can read.
    const firstKey = (cell: HTMLElement) => {
      const key = cell.querySelector('[data-slot="chart-legend"] span');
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
