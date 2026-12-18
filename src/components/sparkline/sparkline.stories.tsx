import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { classNameArgType } from "../../../.storybook/arg-types.js";
import {
  expectBrandsDiffer,
  expectSchemesDiffer,
  readPerBrand,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { Sparkline } from "./sparkline.js";

const RISING = [31, 34, 33, 38, 41, 40, 45, 48];

const meta = {
  title: "Atoms/Sparkline",
  component: Sparkline,
  argTypes: { className: classNameArgType },
  args: { "aria-label": "Revenue, last 8 weeks, rising", data: RISING },
} satisfies Meta<typeof Sparkline>;

export default meta;
type Story = StoryObj<typeof meta>;

const dotOf = (root: HTMLElement) => {
  const dot = root.querySelector<HTMLElement>('[data-slot="sparkline-dot"]');
  if (!dot) throw new Error("no dot");
  return dot;
};

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // One image, and its name is all it says.
    const image = canvas.getByRole("img", {
      name: "Revenue, last 8 weeks, rising",
    });
    const box = image.getBoundingClientRect();
    await expect([box.width, box.height]).toEqual([96, 32]);

    const line = image.querySelector("path");
    if (!line) throw new Error("no line");
    await expect(line.getAttribute("d")?.match(/L/g)).toHaveLength(7);
    await expect(getComputedStyle(line).strokeWidth).toBe("2px");
    // The line is quiet; only the last point, now, wears the brand.
    const dot = dotOf(canvasElement);
    await expect(getComputedStyle(line).stroke).not.toBe(
      getComputedStyle(dot).backgroundColor,
    );
    // The last value is the highest: the dot is whole, at the end and at the top.
    const at = dot.getBoundingClientRect();
    await expect(at.right).toBeCloseTo(box.right, 0);
    await expect(at.top).toBeCloseTo(box.top, 0);
    await expect(at.width).toBe(8);
  },
};

/** A flat run draws through the middle, one value draws its point, none draws nothing. */
export const FlatOneAndNone: Story = {
  render: (args) => (
    <div className="flex items-center gap-6">
      <Sparkline {...args} aria-label="Flat" data={[5, 5, 5, 5]} area />
      <Sparkline {...args} aria-label="One value" data={[7]} />
      <Sparkline {...args} aria-label="No values" data={[]} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const flat = canvas.getByRole("img", { name: "Flat" });
    const middle = (box: DOMRect) => box.top + box.height / 2;
    await expect(middle(dotOf(flat).getBoundingClientRect())).toBeCloseTo(
      middle(flat.getBoundingClientRect()),
      0,
    );
    await expect(flat.querySelectorAll("path")).toHaveLength(2);

    const single = canvas.getByRole("img", { name: "One value" });
    const centre = (box: DOMRect) => box.left + box.width / 2;
    await expect(centre(dotOf(single).getBoundingClientRect())).toBeCloseTo(
      centre(single.getBoundingClientRect()),
      0,
    );
    await expect(
      canvas
        .getByRole("img", { name: "No values" })
        .querySelector('[data-slot="sparkline-dot"]'),
    ).toBeNull();
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * Under `dir="rtl"` time runs leftwards, so now — the dot — is at the left edge.
 */
export const MirrorsUnderRtl: Story = {
  render: (args) => (
    <div dir="rtl">
      <Sparkline {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const image = within(canvasElement).getByRole("img");
    await expect(dotOf(canvasElement).getBoundingClientRect().left).toBeCloseTo(
      image.getBoundingClientRect().left,
      0,
    );
  },
};

export const ThemeMatrix: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <Sparkline aria-label={`${scheme} ${brand} trend`} data={RISING} area />
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "light", dotOf, "backgroundColor"),
    );
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "dark", dotOf, "backgroundColor"),
    );
    await expectSchemesDiffer(canvasElement);
  },
};
