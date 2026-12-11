import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import {
  expectBrandsDiffer,
  expectSchemesDiffer,
  readPerBrand,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "./preview-card.js";

const meta = {
  title: "Molecules/PreviewCard",
  component: PreviewCard,
} satisfies Meta<typeof PreviewCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Rest the pointer on the link. Everything in the card is also on the linked page. */
export const Default: Story = {
  render: (args) => (
    <p className="max-w-80 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted">
      The first published algorithm is usually credited to{" "}
      <PreviewCard {...args}>
        <PreviewCardTrigger href="#ada-lovelace">
          Ada Lovelace
        </PreviewCardTrigger>
        <PreviewCardContent>
          <p className="font-medium text-fg">Ada Lovelace</p>
          <p className="text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted">
            Mathematician. Her notes on the Analytical Engine include a method
            for computing Bernoulli numbers.
          </p>
        </PreviewCardContent>
      </PreviewCard>
      , in 1843.
    </p>
  ),
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * Hovering opens the card after the delay; leaving closes it. The link stays a plain
 * link throughout — the card adds nothing a keyboard user would miss.
 */
export const OpensOnHover: Story = {
  tags: ["!autodocs"],
  render: () => (
    <PreviewCard>
      <PreviewCardTrigger href="#ada-lovelace" delay={0} closeDelay={0}>
        Ada Lovelace
      </PreviewCardTrigger>
      <PreviewCardContent>
        <p>Mathematician.</p>
      </PreviewCardContent>
    </PreviewCard>
  ),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", {
      name: "Ada Lovelace",
    });
    await expect(link).toHaveAttribute("href", "#ada-lovelace");

    await userEvent.hover(link);
    await waitFor(() =>
      expect(within(document.body).getByText("Mathematician.")).toBeVisible(),
    );

    await userEvent.unhover(link);
    await waitFor(() =>
      expect(
        within(document.body).queryByText("Mathematician."),
      ).not.toBeInTheDocument(),
    );
  },
};

/** Links only; the card is portalled and follows the document theme. */
export const ThemeMatrix: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<div className="dark">',
          '  <div data-theme="purple">',
          "    <PreviewCard>…</PreviewCard>",
          "  </div>",
          "</div>",
        ].join("\n"),
      },
    },
  },
  render: (args) => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <PreviewCard {...args}>
          <PreviewCardTrigger href={`#${scheme}-${brand}`}>
            {`${scheme} ${brand}`}
          </PreviewCardTrigger>
          <PreviewCardContent>Preview</PreviewCardContent>
        </PreviewCard>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const linkIn = (cell: HTMLElement) => within(cell).getByRole("link");
    // The link is drawn in the accent, so it must follow both the brand and the scheme.
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "light", linkIn, "color"),
    );
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "dark", linkIn, "color"),
    );
    await expectSchemesDiffer(canvasElement);
  },
};
