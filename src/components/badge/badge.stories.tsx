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
import { Badge } from "./badge.js";

const meta = {
  title: "Atoms/Badge",
  component: Badge,
  args: { children: "Active" },
  argTypes: {
    variant: variantArgType(
      ["neutral", "accent", "success", "warning", "danger", "outline"],
      "Intent of the label. `neutral` for plain metadata, `success`/`warning`/`danger` " +
        "for state, `accent` to tie it to the current brand, `outline` when the badge " +
        "sits on an already busy surface.",
    ),
    className: classNameArgType,
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge {...args} variant="neutral">
        Neutral
      </Badge>
      <Badge {...args} variant="accent">
        Accent
      </Badge>
      <Badge {...args} variant="success">
        Success
      </Badge>
      <Badge {...args} variant="warning">
        Warning
      </Badge>
      <Badge {...args} variant="danger">
        Danger
      </Badge>
      <Badge {...args} variant="outline">
        Outline
      </Badge>
    </div>
  ),
};

const VARIANTS = [
  "neutral",
  "accent",
  "success",
  "warning",
  "danger",
  "outline",
] as const;

const TONES = ["accent", "success", "warning", "danger"] as const;

/**
 * Behaviour check, not a usage example. `soft` tints the badge with its tone and keeps
 * the page's ink; the two variants with no fill are the same in both appearances; and a
 * consumer's class still wins over the tint.
 */
export const Soft: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2 text-fg">
      {TONES.map((variant) => (
        <Badge key={variant} {...args} variant={variant} appearance="soft">
          {variant}
        </Badge>
      ))}
      <Badge {...args} variant="neutral" appearance="soft">
        neutral
      </Badge>
      <Badge {...args} variant="success">
        solid
      </Badge>
      <Badge {...args} variant="success" appearance="soft" className="bg-muted">
        overridden
      </Badge>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = canvasElement.querySelector("div.text-fg");
    if (!page) throw new Error("the story rendered no wrapper");
    const ink = getComputedStyle(page).color;
    /** The alpha of a computed colour, whatever space the browser reports it in. */
    const alpha = (color: string) => {
      const match = /\/\s*([\d.]+)\)$|,\s*([\d.]+)\)$/.exec(color);
      return match ? Number(match[1] ?? match[2]) : 1;
    };

    for (const tone of TONES) {
      const style = getComputedStyle(canvas.getByText(tone));
      await expect(style.color).toBe(ink);
      await expect(alpha(style.backgroundColor)).toBeLessThan(0.25);
      await expect(alpha(style.backgroundColor)).toBeGreaterThan(0.1);
    }
    // A solid badge is opaque and carries its own ink.
    const solid = getComputedStyle(canvas.getByText("solid"));
    await expect(alpha(solid.backgroundColor)).toBe(1);
    await expect(solid.color).not.toBe(ink);

    const classes = (label: string) =>
      canvas.getByText(label).className.split(" ");
    await expect(classes("neutral")).toContain("bg-muted");
    await expect(classes("overridden")).toContain("bg-muted");
    await expect(classes("overridden")).not.toContain("bg-success/15");
    await expect(classes("overridden")).not.toContain("bg-success");
  },
};

/**
 * Every variant in every brand and scheme. Badge is the densest contrast surface in the
 * kit — six foreground/background pairs, one of which (`warning`) inverts its ink — so
 * auditing it in the `blue`/light default alone would leave thirty combinations unchecked.
 */
export const ThemeMatrix: Story = {
  render: (args) => (
    <ThemeMatrixGrid>
      {() => (
        <div className="flex flex-col items-start gap-1">
          {VARIANTS.map((variant) => (
            <Badge key={variant} {...args} variant={variant}>
              {variant}
            </Badge>
          ))}
          {/* The soft tints carry the page's ink on a translucent fill: axe composites
              them over each cell's own surface, in all six. */}
          {TONES.map((variant) => (
            <Badge key={variant} {...args} variant={variant} appearance="soft">
              soft {variant}
            </Badge>
          ))}
        </div>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const byLabel = (label: string) => (cell: HTMLElement) =>
      within(cell).getByText(label);

    // The accent badge carries the brand hue outright.
    await expectBrandsDiffer(
      readPerBrand(
        canvasElement,
        "light",
        byLabel("accent"),
        "backgroundColor",
      ),
    );

    // And so does the neutral one: the muted fill is brand-tinted rather than a flat
    // grey, which is the whole reason `--ui-muted` lives in the brand blocks and not
    // in the scheme-only ones.
    await expectBrandsDiffer(
      readPerBrand(
        canvasElement,
        "light",
        byLabel("neutral"),
        "backgroundColor",
      ),
    );

    await expectSchemesDiffer(canvasElement);
  },
};
