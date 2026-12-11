import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { Button } from "../components/button/button.js";

/**
 * What importing the kit does to the application around it: nothing.
 *
 * `@galarap/ui/tokens.css` goes through the host's own Tailwind build, so anything it put
 * in `@theme` became part of the host's theme. It used to declare `--radius-md`,
 * `--shadow-sm`, `--text-sm` and `--ease-out`, which are Tailwind's own keys — and an
 * application with 238 `rounded-md` of its own saw every one of them grow from 6px to 10px
 * the moment it installed the kit. The kit's scale now lives in `--ui-*` custom properties
 * that only its components read.
 *
 * The other half is the reason to adopt the kit at all: a host restates those properties
 * and the components follow, without a `className` per call site.
 */
const meta = {
  title: "Guides/Host",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Tailwind v4's own defaults for the four keys the kit used to redefine. Changing one of
 * these is a Tailwind release, not a kit decision.
 */
const TAILWIND_DEFAULTS = {
  radiusMd: "6px",
  shadowSm:
    "rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px",
  textSmLineHeight: "20px",
  easeOut: "cubic-bezier(0, 0, 0.2, 1)",
} as const;

/** Host markup next to a kit component, as an application would write it. */
function HostPage() {
  return (
    <div className="flex flex-col items-start gap-4">
      <div
        data-testid="host-box"
        className="rounded-md p-3 text-sm shadow-sm transition-colors ease-out"
      >
        The host application's own markup, with Tailwind's stock utilities.
      </div>
      <Button data-testid="kit-button">Kit button</Button>
    </div>
  );
}

export const HostUtilitiesKeepTheirDefaults: Story = {
  tags: ["!autodocs"],
  render: () => <HostPage />,
  play: async ({ canvasElement }) => {
    const box = within(canvasElement).getByTestId("host-box");
    const style = getComputedStyle(box);

    await expect({
      radiusMd: style.borderTopLeftRadius,
      /* Tailwind composes `box-shadow` from four empty ring layers plus the shadow
         itself, so the shadow is the trailing part of the computed value. */
      shadowSm: style.boxShadow.endsWith(TAILWIND_DEFAULTS.shadowSm)
        ? TAILWIND_DEFAULTS.shadowSm
        : style.boxShadow,
      textSmLineHeight: style.lineHeight,
      easeOut: style.transitionTimingFunction,
    }).toEqual(TAILWIND_DEFAULTS);

    // The kit no longer pins the document to light: the browser default is `normal`.
    await expect(
      getComputedStyle(document.documentElement).colorScheme,
    ).not.toBe("light");
  },
};

/**
 * The kit's own components still render the kit's scale: moving it out of `@theme` was
 * not allowed to change what a component looks like.
 */
export const KitComponentsKeepTheKitScale: Story = {
  tags: ["!autodocs"],
  render: () => <HostPage />,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByTestId("kit-button");
    const style = getComputedStyle(button);

    await expect({
      radius: style.borderTopLeftRadius,
      fontSize: style.fontSize,
      lineHeight: style.lineHeight,
      easing: style.transitionTimingFunction,
    }).toEqual({
      radius: "10px",
      fontSize: "14px",
      lineHeight: "21px",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    });
  },
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * A host restating the scale on a subtree — here a denser one — moves the kit's component
 * with it: the properties inherit down to the component, so restating them on `:root` or
 * on any element above the component works alike.
 */
export const HostCanRestateTheScale: Story = {
  tags: ["!autodocs"],
  render: () => (
    <div
      style={
        {
          "--ui-radius-md": "6px",
          "--ui-text-sm": "13px",
          "--ui-text-sm--line-height": "20px",
        } as React.CSSProperties
      }
    >
      <Button data-testid="dense-button">Dense button</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(
      within(canvasElement).getByTestId("dense-button"),
    );

    await expect({
      radius: style.borderTopLeftRadius,
      fontSize: style.fontSize,
      lineHeight: style.lineHeight,
    }).toEqual({ radius: "6px", fontSize: "13px", lineHeight: "20px" });
  },
};
