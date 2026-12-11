import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import {
  classNameArgType,
  variantArgType,
} from "../../../.storybook/arg-types.js";
import {
  expectBrandsDiffer,
  expectSchemesDiffer,
  readPerBrand,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { Spinner } from "./spinner.js";

const meta = {
  title: "Atoms/Spinner",
  component: Spinner,
  argTypes: {
    size: variantArgType(
      ["sm", "md", "lg"],
      "Glyph size: 16, 20 or 24px, to sit beside small, body and large text. `md` is " +
        "the default.",
    ),
    className: classNameArgType,
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4 text-fg-muted">
      <Spinner {...args} size="sm" label="Loading small" />
      <Spinner {...args} size="md" label="Loading medium" />
      <Spinner {...args} size="lg" label="Loading large" />
    </div>
  ),
};

/** It takes the colour of the text around it. */
export const InText: Story = {
  render: (args) => (
    <p className="flex items-center gap-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-accent">
      <Spinner {...args} size="sm" label="Loading invoices" />
      Loading invoices…
    </p>
  ),
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * A named status that turns, and three sizes that really differ.
 */
export const AnnouncesAndTurns: Story = {
  tags: ["!autodocs"],
  render: Sizes.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const statuses = canvas.getAllByRole("status");
    await expect(statuses).toHaveLength(3);
    await expect(
      canvas.getByRole("status", { name: "Loading small" }),
    ).toBeVisible();

    const glyph = statuses[0]?.querySelector("svg");
    if (!glyph) throw new Error("the spinner rendered no glyph");
    await expect(getComputedStyle(glyph).animationName).toBe("spin");
    await expect(glyph).toHaveAttribute("aria-hidden", "true");

    const widths = statuses.map((s) => s.getBoundingClientRect().width);
    await expect(widths).toEqual([16, 20, 24]);
  },
};

export const ThemeMatrix: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<div className="dark">',
          '  <div data-theme="purple">',
          '    <Spinner className="text-accent" />',
          "  </div>",
          "</div>",
        ].join("\n"),
      },
    },
  },
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <Spinner className="text-accent" label={`Loading ${scheme} ${brand}`} />
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const spinnerIn = (cell: HTMLElement) => within(cell).getByRole("status");
    // `text-current` means a `className` colour reaches the glyph, per brand and scheme.
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "light", spinnerIn, "color"),
    );
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "dark", spinnerIn, "color"),
    );
    await expectSchemesDiffer(canvasElement);
  },
};
