import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import {
  expectSchemesDiffer,
  matrixCell,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { Kbd, KbdGroup } from "./kbd.js";

const meta = {
  title: "Atoms/Kbd",
  component: Kbd,
  args: { children: "Esc" },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A shortcut is a group. Give a glyph the name a screen reader should say. */
export const Shortcut: Story = {
  render: () => (
    <p className="flex items-center gap-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted">
      Search with
      <KbdGroup>
        <Kbd aria-label="Command">⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </p>
  ),
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * A real `<kbd>`, in the host's typeface rather than the browser's monospace default.
 */
export const IsAKbdInTheHostTypeface: Story = {
  tags: ["!autodocs"],
  render: () => (
    <p data-testid="host" style={{ fontFamily: "Georgia, serif" }}>
      Press <Kbd>Esc</Kbd>
    </p>
  ),
  play: async ({ canvasElement }) => {
    const key = within(canvasElement).getByText("Esc");
    await expect(key.tagName).toBe("KBD");
    await expect(getComputedStyle(key).fontFamily).toBe(
      getComputedStyle(within(canvasElement).getByTestId("host")).fontFamily,
    );
  },
};

export const ThemeMatrix: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<div className="dark">',
          '  <div data-theme="purple">',
          "    <Kbd>Esc</Kbd>",
          "  </div>",
          "</div>",
        ].join("\n"),
      },
    },
  },
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => <Kbd>{`${scheme} ${brand}`}</Kbd>}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const key = (scheme: "light" | "dark") =>
      within(matrixCell(canvasElement, scheme, "blue")).getByText(
        `${scheme} blue`,
      );
    await expect(getComputedStyle(key("light")).backgroundColor).not.toBe(
      getComputedStyle(key("dark")).backgroundColor,
    );
    await expect(getComputedStyle(key("light")).color).not.toBe(
      getComputedStyle(key("dark")).color,
    );
    await expectSchemesDiffer(canvasElement);
  },
};
