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
import {
  Stepper,
  StepperDescription,
  StepperItem,
  StepperTitle,
} from "./stepper.js";

const meta = {
  title: "Molecules/Stepper",
  component: Stepper,
  argTypes: {
    orientation: variantArgType(
      ["horizontal", "vertical"],
      "A row of steps, or a stack of them.",
    ),
    className: classNameArgType,
  },
  args: { "aria-label": "Checkout" },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

const slots = (canvasElement: HTMLElement, slot: string) => [
  ...canvasElement.querySelectorAll<HTMLElement>(`[data-slot="${slot}"]`),
];

export const Default: Story = {
  render: (args) => (
    <Stepper {...args} className="w-full max-w-2xl">
      <StepperItem status="complete">
        <StepperTitle>Cart</StepperTitle>
        <StepperDescription>3 items.</StepperDescription>
      </StepperItem>
      <StepperItem status="current">
        <StepperTitle>Shipping</StepperTitle>
        <StepperDescription>Where it goes, and how fast.</StepperDescription>
      </StepperItem>
      <StepperItem>
        <StepperTitle>Payment</StepperTitle>
      </StepperItem>
      <StepperItem>
        <StepperTitle>Review</StepperTitle>
      </StepperItem>
    </Stepper>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The order and the count are in the markup: a named, ordered list of four.
    const list = canvas.getByRole("list", { name: "Checkout" });
    await expect(list.tagName).toBe("OL");
    const items = within(list).getAllByRole("listitem");
    await expect(items).toHaveLength(4);

    // Only the step in progress says so.
    await expect(
      items.map((item) => item.getAttribute("aria-current")),
    ).toEqual([null, "step", null, null]);
    // A completed step says it in words: the check and the colour are for the eye.
    await expect(items[0]).toHaveTextContent("Completed: Cart");
    await expect(items[1]).not.toHaveTextContent("Completed");

    const markers = slots(canvasElement, "stepper-marker");
    for (const marker of markers) {
      await expect(marker.parentElement).toHaveAttribute("aria-hidden", "true");
    }
    // The check replaces the number once a step is done, and steps number themselves.
    await expect(markers[0]?.querySelector("svg")).not.toBeNull();
    await expect(
      markers.map((marker) => getComputedStyle(marker, "::before").content),
    ).toEqual(["none", "counter(step)", "counter(step)", "counter(step)"]);

    // In a row: one line of markers, each step as wide as the next, and a line from
    // every step but the last, coloured where the step before it is done.
    const tops = markers.map((marker) => marker.getBoundingClientRect().top);
    await expect(new Set(tops).size).toBe(1);
    const widths = items.map((item) =>
      Math.round(item.getBoundingClientRect().width),
    );
    await expect(new Set(widths).size).toBe(1);
    const connectors = slots(canvasElement, "stepper-connector").map(
      (connector) => getComputedStyle(connector),
    );
    await expect(connectors.map((style) => style.display)).toEqual([
      "block",
      "block",
      "block",
      "none",
    ]);
    await expect(connectors[0]?.height).toBe("2px");
    await expect(connectors[0]?.backgroundColor).not.toBe(
      connectors[1]?.backgroundColor,
    );
  },
};

/** Stacked: what fits a phone or a sidebar, with room for a sentence under each title. */
export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <Stepper {...args} className="max-w-xs">
      <StepperItem status="complete">
        <StepperTitle>Create your workspace</StepperTitle>
        <StepperDescription>Named Acme, on the Pro plan.</StepperDescription>
      </StepperItem>
      <StepperItem status="current">
        <StepperTitle>Invite your team</StepperTitle>
        <StepperDescription>
          By email, or with a link anyone in your domain can use.
        </StepperDescription>
      </StepperItem>
      <StepperItem>
        <StepperTitle>Connect a repository</StepperTitle>
      </StepperItem>
    </Stepper>
  ),
  play: async ({ canvasElement }) => {
    const markers = slots(canvasElement, "stepper-marker").map((marker) =>
      marker.getBoundingClientRect(),
    );
    // One column of markers, top to bottom.
    await expect(new Set(markers.map((box) => box.left)).size).toBe(1);
    await expect(markers[1]?.top).toBeGreaterThan(markers[0]?.bottom ?? 0);
    // The line runs down from a marker to the next one.
    const connector = slots(
      canvasElement,
      "stepper-connector",
    )[0]?.getBoundingClientRect();
    await expect(connector?.width).toBe(2);
    await expect(connector?.height).toBeGreaterThan(16);
    await expect(connector?.top).toBeGreaterThanOrEqual(
      markers[0]?.bottom ?? 0,
    );
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * Under `dir="rtl"` the first step is on the right and the row runs leftwards, with no
 * offset to flip, and a long title wraps inside its step.
 */
export const MirrorsAndWraps: Story = {
  render: (args) => (
    <div dir="rtl" className="w-80">
      <Stepper {...args}>
        <StepperItem status="complete">
          <StepperTitle>Account</StepperTitle>
        </StepperItem>
        <StepperItem status="current">
          <StepperTitle>Organisation and billing details</StepperTitle>
        </StepperItem>
        <StepperItem>
          <StepperTitle>Done</StepperTitle>
        </StepperItem>
      </Stepper>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const markers = slots(canvasElement, "stepper-marker").map((marker) =>
      marker.getBoundingClientRect(),
    );
    await expect(markers[0]?.left).toBeGreaterThan(markers[1]?.left ?? 0);
    await expect(markers[1]?.left).toBeGreaterThan(markers[2]?.left ?? 0);
    const list = canvasElement.querySelector("ol");
    await expect(list?.scrollWidth).toBe(list?.clientWidth);
  },
};

export const ThemeMatrix: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <Stepper aria-label={`${scheme} ${brand}`} className="w-64">
          <StepperItem status="complete">
            <StepperTitle>Done</StepperTitle>
          </StepperItem>
          <StepperItem status="current">
            <StepperTitle>Now</StepperTitle>
            <StepperDescription>In progress.</StepperDescription>
          </StepperItem>
          <StepperItem>
            <StepperTitle>Next</StepperTitle>
          </StepperItem>
        </Stepper>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const completeMarker = (cell: HTMLElement) => {
      const marker = cell.querySelector('[data-slot="stepper-marker"]');
      if (!marker) throw new Error("no marker in the cell");
      return marker;
    };
    // The completed marker carries the brand in both schemes.
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "light", completeMarker, "backgroundColor"),
    );
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "dark", completeMarker, "backgroundColor"),
    );
    await expectSchemesDiffer(canvasElement);
  },
};
