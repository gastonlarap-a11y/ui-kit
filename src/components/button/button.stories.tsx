import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import {
  classNameArgType,
  variantArgType,
} from "../../../.storybook/arg-types.js";
import { Button } from "./button.js";

/** A stand-in glyph: the kit ships no icon set, so a story draws its own. */
function TrashGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      aria-hidden
    >
      <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
    </svg>
  );
}

const meta = {
  title: "Atoms/Button",
  component: Button,
  /**
   * No `onClick: fn()` here on purpose. A spy in the shared args is serialised into
   * every snippet as `onClick={function eY(){}}`, which makes none of the examples
   * copyable. Stories that assert on the handler declare their own.
   */
  args: {
    children: "Save changes",
  },
  argTypes: {
    variant: variantArgType(
      [
        "solid",
        "outline",
        "ghost",
        "danger",
        "danger-ghost",
        "success",
        "warning",
      ],
      "Visual weight. `solid` for the one primary action on the screen, `outline` and " +
        "`ghost` for secondary ones, `danger` for destructive actions, " +
        "`danger-ghost` for a destructive action that is not the point of the screen, " +
        "and `success` / `warning` for an action whose outcome has a colour of its own.",
    ),
    size: variantArgType(
      ["sm", "md", "lg", "icon-sm", "icon-md", "icon-lg"],
      "Control height. `md` is the default; `sm` suits dense toolbars and table rows. " +
        "The `icon-*` steps are squares of the same heights, for a glyph-only button " +
        "that needs an `aria-label`.",
    ),
    loading: {
      description:
        "Shows a spinner and makes the button inert while an action is in flight. The " +
        "label stays visible so the button neither resizes nor loses its meaning.",
    },
    className: classNameArgType,
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} variant="solid">
        Solid
      </Button>
      <Button {...args} variant="outline">
        Outline
      </Button>
      <Button {...args} variant="ghost">
        Ghost
      </Button>
      <Button {...args} variant="danger">
        Danger
      </Button>
      <Button {...args} variant="danger-ghost">
        Danger ghost
      </Button>
      <Button {...args} variant="success">
        Success
      </Button>
      <Button {...args} variant="warning">
        Warning
      </Button>
      <Button {...args} variant="link">
        Link
      </Button>
    </div>
  ),
};

/**
 * Behaviour check, not a usage example.
 *
 * A `link` button is a button that reads as a link: underlined at rest, so it is not
 * told from the text around it by colour alone, as tall as the controls beside it, and
 * flush with the words when a sentence holds it.
 */
export const LinkReadsAsALinkAndStaysAButton: Story = {
  args: { onClick: fn() },
  render: (args) => (
    <div className="flex flex-col items-start gap-3 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg">
      <div className="flex items-center gap-2">
        <Button variant="outline">Cancel</Button>
        <Button {...args} variant="link">
          Send the code again
        </Button>
      </div>
      <p data-testid="sentence">
        No account yet?{" "}
        <Button variant="link" className="h-auto px-0">
          Create one
        </Button>
      </p>
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("button", { name: "Send the code again" });
    const style = getComputedStyle(link);
    await expect(style.textDecorationLine).toBe("underline");
    await expect(style.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    // In a row it is as tall as the control beside it.
    await expect(link.offsetHeight).toBe(
      canvas.getByRole("button", { name: "Cancel" }).offsetHeight,
    );
    await userEvent.click(link);
    await expect(args.onClick).toHaveBeenCalledOnce();
    link.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);

    // In a sentence it adds no height to the line and no gap around the words.
    const inline = canvas.getByRole("button", { name: "Create one" });
    await expect(getComputedStyle(inline).paddingInlineStart).toBe("0px");
    await expect(inline.offsetHeight).toBeLessThanOrEqual(
      canvas.getByTestId("sentence").offsetHeight,
    );
  },
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </div>
  ),
};

/**
 * A glyph-only button. The square matches the height of the same step, so it lines up
 * with text buttons in a row; the `aria-label` is what names it.
 */
export const IconOnly: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {(["sm", "md", "lg"] as const).map((step) => (
        <div key={step} className="flex items-center gap-2">
          <Button {...args} size={step}>
            Save
          </Button>
          <Button
            {...args}
            size={`icon-${step}`}
            variant="danger-ghost"
            aria-label={`Delete ${step}`}
          >
            <TrashGlyph />
          </Button>
        </div>
      ))}
    </div>
  ),
};

/** Behaviour check, not a usage example. */
export const IconSizesAreSquaresOfTheirStep: Story = {
  render: IconOnly.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const texts = canvas.getAllByRole("button", { name: "Save" });
    const mismatches: string[] = [];

    (["sm", "md", "lg"] as const).forEach((step, index) => {
      const icon = canvas.getByRole("button", { name: `Delete ${step}` });
      const box = icon.getBoundingClientRect();
      const textHeight = Math.round(
        (texts[index] as HTMLElement).getBoundingClientRect().height,
      );
      if (Math.round(box.width) !== Math.round(box.height)) {
        mismatches.push(`icon-${step}: ${box.width}x${box.height}, not square`);
      }
      if (Math.round(box.height) !== textHeight) {
        mismatches.push(
          `icon-${step}: ${Math.round(box.height)}px beside a ${textHeight}px ${step} button`,
        );
      }
    });

    await expect(mismatches).toEqual([]);
  },
};

/** Behaviour check, not a usage example. */
export const IconButtonLoadingSwapsTheGlyph: Story = {
  render: (args) => (
    <Button
      {...args}
      size="icon-md"
      variant="ghost"
      loading
      aria-label="Delete row"
    >
      <TrashGlyph />
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", {
      name: "Delete row",
    });
    const box = button.getBoundingClientRect();

    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("aria-busy", "true");
    // One glyph, the spinner, and a square that did not grow to hold two.
    await expect(button.querySelectorAll("svg")).toHaveLength(1);
    await expect(
      button.querySelector('[data-slot="button-spinner"]'),
    ).not.toBeNull();
    await expect(Math.round(box.width)).toBe(Math.round(box.height));
  },
};

export const Loading: Story = {
  args: { loading: true },
};

/** Behaviour check, not a usage example. */
export const LoadingIsInertAndAnnounced: Story = {
  args: { loading: true, onClick: fn() },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole("button");

    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button).toBeDisabled();

    // A second click must not fire the action again while it is in flight.
    await userEvent.click(button, { pointerEventsCheck: 0 });
    await expect(args.onClick).not.toHaveBeenCalled();

    // The label stays: a spinner alone loses what the button was going to do.
    await expect(button).toHaveTextContent("Save changes");
  },
};

/** Behaviour check, not a usage example. */
export const ExplicitlyEnabledStillLoadsAsInert: Story = {
  args: { loading: true, disabled: false },
  play: async ({ canvasElement }) => {
    // `disabled={false}` must not re-enable a loading button.
    await expect(within(canvasElement).getByRole("button")).toBeDisabled();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button");
    await expect(button).toBeDisabled();
    // Genuinely inert, not just faded: pointer events are off, so no click lands.
    await expect(getComputedStyle(button).pointerEvents).toBe("none");
  },
};

/** Behaviour check, not a usage example. */
export const ClickIsForwarded: Story = {
  args: { onClick: fn() },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole("button");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

const BRANDS = ["blue", "green", "purple"] as const;

/**
 * Every brand in both color schemes, all in one canvas. Two jobs: it proves the
 * tokens can be scoped to a subtree rather than only to `<html>`, and it puts all
 * six combinations in front of axe so a contrast regression in any of them fails CI
 * — the blue default alone would hide problems in the other two palettes.
 */
export const ThemeMatrix: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      {(["light", "dark"] as const).map((scheme) => (
        <div key={scheme} className={scheme === "dark" ? "dark" : undefined}>
          <div
            data-testid={`row-${scheme}`}
            className="flex flex-wrap items-center gap-3 rounded-lg bg-canvas p-4"
          >
            {BRANDS.map((brand) => (
              <div
                key={brand}
                data-theme={brand}
                className="flex items-center gap-2"
              >
                <Button {...args} variant="solid">
                  {brand}
                </Button>
                <Button {...args} variant="outline">
                  {brand}
                </Button>
                {/* Named apart from the brand so the index-based lookups below keep
                    addressing the solid and outline buttons. */}
                <Button
                  {...args}
                  variant="danger-ghost"
                  size="icon-md"
                  aria-label={`Delete ${brand}`}
                >
                  <TrashGlyph />
                </Button>
                <Button
                  {...args}
                  variant="success"
                  size="sm"
                  aria-label={`Approve ${scheme} ${brand}`}
                >
                  Approve
                </Button>
                <Button
                  {...args}
                  variant="warning"
                  size="sm"
                  aria-label={`Proceed ${scheme} ${brand}`}
                >
                  Proceed
                </Button>
                <Button
                  {...args}
                  variant="link"
                  size="sm"
                  aria-label={`Learn more ${scheme} ${brand}`}
                >
                  Learn more
                </Button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const light = canvas.getAllByRole("button", { name: "blue" });

    // Each brand must resolve to a different accent within its own subtree.
    const solids = BRANDS.map(
      (brand) =>
        canvas.getAllByRole("button", { name: brand })[0] as HTMLElement,
    );
    const colors = solids.map((b) => getComputedStyle(b).backgroundColor);
    await expect(new Set(colors).size).toBe(BRANDS.length);

    // And the same brand must differ between the light and dark subtrees.
    await expect(
      getComputedStyle(light[0] as HTMLElement).backgroundColor,
    ).not.toBe(getComputedStyle(light[2] as HTMLElement).backgroundColor);

    // `success` and `warning` carry no brand, but they are scheme-dependent: the dark
    // fills are lighter so their dark ink keeps its ratio.
    for (const name of ["Approve", "Proceed"]) {
      await expect(
        getComputedStyle(
          canvas.getByRole("button", { name: `${name} light blue` }),
        ).backgroundColor,
      ).not.toBe(
        getComputedStyle(
          canvas.getByRole("button", { name: `${name} dark blue` }),
        ).backgroundColor,
      );
    }

    // A `link` wears the accent as ink: a colour per brand, and another per scheme.
    const linkInk = (scheme: string, brand: string) =>
      getComputedStyle(
        canvas.getByRole("button", { name: `Learn more ${scheme} ${brand}` }),
      ).color;
    await expect(
      new Set(BRANDS.map((brand) => linkInk("light", brand))).size,
    ).toBe(BRANDS.length);
    await expect(linkInk("light", "blue")).not.toBe(linkInk("dark", "blue"));

    // The neutrals must flip too, not just the accents. Checking only the accent
    // hid a real bug: the accents are declared on [data-theme], which re-resolves
    // inside a nested `.dark`, while the neutrals were declared on :root alone and
    // stayed light forever.
    const lightCanvas = getComputedStyle(
      canvas.getByTestId("row-light"),
    ).backgroundColor;
    const darkCanvas = getComputedStyle(
      canvas.getByTestId("row-dark"),
    ).backgroundColor;
    await expect(lightCanvas).not.toBe(darkCanvas);

    // Outline buttons read their border and text from the neutral tokens.
    const lightOutline = canvas.getAllByRole("button", {
      name: "blue",
    })[1] as HTMLElement;
    const darkOutline = canvas.getAllByRole("button", {
      name: "blue",
    })[3] as HTMLElement;
    await expect(getComputedStyle(lightOutline).color).not.toBe(
      getComputedStyle(darkOutline).color,
    );
  },
};

/** Behaviour check, not a usage example. */
export const ConsumerClassNameWins: Story = {
  args: { className: "bg-danger" },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button");
    // Assert on class tokens, not substrings: `hover:bg-accent-hover` contains
    // "bg-accent" and would make a substring check pass for the wrong reason.
    const classes = [...button.classList];
    await expect(classes).toContain("bg-danger");
    // tailwind-merge must drop the base `bg-accent` instead of letting both land.
    await expect(classes).not.toContain("bg-accent");
  },
};
