import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import {
  classNameArgType,
  variantArgType,
} from "../../../.storybook/arg-types.js";
import {
  expectSchemesDiffer,
  matrixCell,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import {
  Stat,
  StatChange,
  StatDescription,
  StatLabel,
  StatValue,
} from "./stat.js";

const meta = {
  title: "Atoms/Stat",
  component: StatChange,
  argTypes: {
    trend: variantArgType(
      ["up", "down", "flat"],
      "The direction the number moved: it picks the arrow.",
    ),
    tone: variantArgType(
      ["positive", "negative", "neutral"],
      "Whether the movement is good news. Follows `trend` when omitted.",
    ),
    className: classNameArgType,
  },
  args: { trend: "up", children: "+12.4%" },
} satisfies Meta<typeof StatChange>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Stat>
      <StatLabel>Revenue</StatLabel>
      <StatValue>$48,210</StatValue>
      <StatChange {...args} />
      <StatDescription>vs. last month</StatDescription>
    </Stat>
  ),
};

/** Up is not always good: the arrow follows `trend`, the colour follows `tone`. */
export const TrendsAndTones: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
      <Stat>
        <StatLabel>Revenue</StatLabel>
        <StatValue>$48,210</StatValue>
        <StatChange trend="up">+12.4%</StatChange>
      </Stat>
      <Stat>
        <StatLabel>New customers</StatLabel>
        <StatValue>184</StatValue>
        <StatChange trend="down">−8.0%</StatChange>
      </Stat>
      <Stat>
        <StatLabel>Churn</StatLabel>
        <StatValue>1.9%</StatValue>
        <StatChange trend="up" tone="negative">
          +0.3 pts
        </StatChange>
      </Stat>
      <Stat>
        <StatLabel>Seats</StatLabel>
        <StatValue>40</StatValue>
        <StatChange>No change</StatChange>
      </Stat>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const change = (text: string) => {
      const element = within(canvasElement).getByText(text);
      return {
        trend: element.getAttribute("data-trend"),
        classes: element.className.split(" "),
        color: getComputedStyle(element).color,
      };
    };
    const up = change("+12.4%");
    const down = change("−8.0%");
    const churn = change("+0.3 pts");
    const flat = change("No change");

    // The tone follows the trend until it is told otherwise.
    await expect(up.classes).toContain("text-success");
    await expect(down.classes).toContain("text-danger");
    await expect(flat.classes).toContain("text-fg-muted");
    await expect(churn.trend).toBe("up");
    await expect(churn.classes).toContain("text-danger");
    await expect(churn.classes).not.toContain("text-success");
    await expect(new Set([up.color, down.color, flat.color]).size).toBe(3);

    // The arrow is drawn for the eye only; the text carries the direction.
    for (const glyph of canvasElement.querySelectorAll("svg")) {
      await expect(glyph).toHaveAttribute("aria-hidden", "true");
    }
    await expect(canvasElement.querySelectorAll("svg")).toHaveLength(4);
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * A consumer's `className` beats the tone, and the value's figures are tabular so a
 * number that updates in place does not move what is beside it.
 */
export const ConsumerClassNameWins: Story = {
  render: () => (
    <Stat>
      <StatLabel>Uptime</StatLabel>
      <StatValue>99.98%</StatValue>
      <StatChange trend="up" className="text-fg">
        +0.01
      </StatChange>
    </Stat>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const change = canvas.getByText("+0.01").className.split(" ");
    await expect(change).toContain("text-fg");
    await expect(change).not.toContain("text-success");
    await expect(
      getComputedStyle(canvas.getByText("99.98%")).fontVariantNumeric,
    ).toBe("tabular-nums");
  },
};

export const ThemeMatrix: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <Stat>
          <StatLabel>{`${scheme} ${brand}`}</StatLabel>
          <StatValue>$48,210</StatValue>
          <StatChange trend="up">+12.4%</StatChange>
          <StatChange trend="down">−3.1%</StatChange>
          <StatDescription>vs. last month</StatDescription>
        </Stat>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    // The semantic inks are scheme tokens: each has a light and a dark value, measured
    // against the surface in `Guides/Tokens`, and axe audits all six cells here.
    const ink = (scheme: "light" | "dark", text: string) =>
      getComputedStyle(
        within(matrixCell(canvasElement, scheme, "blue")).getByText(text),
      ).color;
    await expect(ink("light", "+12.4%")).not.toBe(ink("dark", "+12.4%"));
    await expect(ink("light", "−3.1%")).not.toBe(ink("dark", "−3.1%"));
    await expect(ink("light", "$48,210")).not.toBe(ink("dark", "$48,210"));
    await expectSchemesDiffer(canvasElement);
  },
};
