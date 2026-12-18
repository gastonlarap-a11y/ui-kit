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
import { CheckIcon, XIcon } from "../../lib/icons.js";
import {
  Timeline,
  TimelineDescription,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "./timeline.js";

const meta = {
  title: "Molecules/Timeline",
  component: TimelineItem,
  argTypes: {
    tone: variantArgType(
      ["neutral", "accent", "success", "warning", "danger"],
      "What kind of event this is. Colour only: the title still has to say it.",
    ),
    className: classNameArgType,
  },
} satisfies Meta<typeof TimelineItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Timeline className="max-w-md">
      <TimelineItem {...args}>
        <TimelineTitle>Invoice paid</TimelineTitle>
        <TimelineDescription>Visa ending in 4242.</TimelineDescription>
        <TimelineTime dateTime="2026-03-02T10:14">2 March, 10:14</TimelineTime>
      </TimelineItem>
      <TimelineItem>
        <TimelineTitle>Reminder sent</TimelineTitle>
        <TimelineTime dateTime="2026-03-01T09:00">1 March, 09:00</TimelineTime>
      </TimelineItem>
      <TimelineItem>
        <TimelineTitle>Invoice created</TimelineTitle>
        <TimelineDescription>By Grace Hopper.</TimelineDescription>
        <TimelineTime dateTime="2026-02-24T16:30">
          24 February, 16:30
        </TimelineTime>
      </TimelineItem>
    </Timeline>
  ),
  args: { tone: "success" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The order is in the markup: an ordered list of three, each with a real <time>.
    await expect(canvasElement.querySelector("ol")).toBeInTheDocument();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    await expect(canvas.getByText("2 March, 10:14")).toHaveAttribute(
      "datetime",
      "2026-03-02T10:14",
    );

    // Every item but the last draws the line down to the next one.
    const connectors = [
      ...canvasElement.querySelectorAll('[data-slot="timeline-connector"]'),
    ].map((connector) => ({
      display: getComputedStyle(connector).display,
      height: connector.getBoundingClientRect().height,
      width: getComputedStyle(connector).width,
    }));
    await expect(connectors.map((connector) => connector.display)).toEqual([
      "block",
      "block",
      "none",
    ]);
    await expect(connectors[0]?.height).toBeGreaterThan(20);
    await expect(connectors[0]?.width).toBe("1px");

    // Marker and line are for the eye; nothing in them is announced.
    for (const marker of canvasElement.querySelectorAll(
      '[data-slot="timeline-marker"]',
    )) {
      await expect(marker.parentElement).toHaveAttribute("aria-hidden", "true");
    }
  },
};

/** A glyph in the marker says what kind of event it was before the title is read. */
export const WithIcons: Story = {
  render: () => (
    <Timeline className="max-w-md">
      <TimelineItem tone="danger" icon={<XIcon />}>
        <TimelineTitle>Payment failed</TimelineTitle>
        <TimelineDescription>The card was declined.</TimelineDescription>
      </TimelineItem>
      <TimelineItem tone="success" icon={<CheckIcon />}>
        <TimelineTitle>Card updated</TimelineTitle>
      </TimelineItem>
      <TimelineItem tone="accent">
        <TimelineTitle>Plan changed to Pro</TimelineTitle>
      </TimelineItem>
    </Timeline>
  ),
  play: async ({ canvasElement }) => {
    const markers = [
      ...canvasElement.querySelectorAll('[data-slot="timeline-marker"]'),
    ].map((marker) => {
      const shape = marker.firstElementChild as HTMLElement;
      return {
        box: marker.getBoundingClientRect().width,
        shape: shape.getBoundingClientRect().width,
        classes: shape.className.split(" "),
      };
    });
    // Every marker takes the same column, so titles line up whether it holds a glyph.
    await expect(markers.map((marker) => marker.box)).toEqual([24, 24, 24]);
    await expect(markers.map((marker) => marker.shape)).toEqual([24, 24, 10]);
    await expect(markers[0]?.classes).toEqual(
      expect.arrayContaining(["bg-danger", "text-danger-fg"]),
    );
    await expect(markers[2]?.classes).toContain("bg-accent");
    await expect(markers[2]?.classes).not.toContain("text-accent-fg");
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * Under `dir="rtl"` the marker column sits at the inline start — the right — with no
 * offset to flip, and a long description wraps inside the item.
 */
export const MirrorsAndWraps: Story = {
  render: () => (
    <div dir="rtl" className="w-64">
      <Timeline>
        <TimelineItem>
          <TimelineTitle>Deployed</TimelineTitle>
          <TimelineDescription>
            https://example.com/deployments/7f3c9e2a4b6d8f0a1c3e5b7d9f1a3c5e
          </TimelineDescription>
        </TimelineItem>
        <TimelineItem>
          <TimelineTitle>Queued</TimelineTitle>
        </TimelineItem>
      </Timeline>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const marker = canvasElement
      .querySelector('[data-slot="timeline-marker"]')
      ?.getBoundingClientRect();
    const title = within(canvasElement)
      .getByText("Deployed")
      .getBoundingClientRect();
    await expect(marker?.left).toBeGreaterThanOrEqual(title.right);
    const list = canvasElement.querySelector("ol");
    await expect(list?.scrollWidth).toBe(list?.clientWidth);
  },
};

export const ThemeMatrix: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <Timeline>
          <TimelineItem tone="accent" icon={<CheckIcon />}>
            <TimelineTitle>{`${scheme} ${brand}`}</TimelineTitle>
            <TimelineDescription>Accent, with a glyph.</TimelineDescription>
          </TimelineItem>
          <TimelineItem>
            <TimelineTitle>Neutral</TimelineTitle>
            <TimelineTime dateTime="2026-03-01">1 March</TimelineTime>
          </TimelineItem>
        </Timeline>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const accentMarker = (cell: HTMLElement) => {
      const shape = cell.querySelector(
        '[data-slot="timeline-marker"]',
      )?.firstElementChild;
      if (!shape) throw new Error("no marker in the cell");
      return shape;
    };
    // The accent marker carries the brand in both schemes.
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "light", accentMarker, "backgroundColor"),
    );
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "dark", accentMarker, "backgroundColor"),
    );
    await expectSchemesDiffer(canvasElement);
  },
};
