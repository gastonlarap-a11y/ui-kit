import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { expect, within } from "storybook/test";

import {
  expectSchemesDiffer,
  matrixCell,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { Code } from "./code.js";

const meta = {
  title: "Atoms/Code",
  component: Code,
  args: { children: "tokens.css" },
} satisfies Meta<typeof Code>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** In a sentence it takes the size of the words around it, whatever that is. */
export const InASentence: Story = {
  render: () => (
    <div className="flex flex-col gap-2 text-fg">
      <p className="text-(length:--ui-text-sm)/(--ui-text-sm--line-height)">
        Run <Code>npm install @galarap/ui</Code> and import{" "}
        <Code>tokens.css</Code>.
      </p>
      <p className="text-(length:--ui-text-lg)/(--ui-text-lg--line-height)">
        The entry point is <Code>src/index.ts</Code>.
      </p>
    </div>
  ),
};

/**
 * Behaviour check, not a usage example.
 *
 * A real `<code>`, in the host's monospace and not in a face of the kit's: by default
 * the family the host's Tailwind calls `font-mono`, and whatever the host restates
 * `--ui-font-mono` to. Its size follows the text it sits in.
 */
export const IsACodeInTheHostMonospace: Story = {
  render: () => (
    <div className="flex flex-col gap-2 text-fg">
      <p style={{ fontSize: "20px" }}>
        Open <Code>tokens.css</Code>{" "}
        <span className="font-mono" data-testid="host-mono">
          host mono
        </span>
      </p>
      <p style={{ "--ui-font-mono": "Georgia, serif" } as CSSProperties}>
        Open <Code>restated.css</Code>
      </p>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const code = canvas.getByText("tokens.css");
    await expect(code.tagName).toBe("CODE");
    await expect(code).toHaveAttribute("data-slot", "code");
    const style = getComputedStyle(code);
    await expect(style.fontFamily).toBe(
      getComputedStyle(canvas.getByTestId("host-mono")).fontFamily,
    );
    // 0.875em of the 20px around it.
    await expect(style.fontSize).toBe("17.5px");
    await expect(
      getComputedStyle(canvas.getByText("restated.css")).fontFamily,
    ).toBe("Georgia, serif");
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * Code keeps its own direction: in a right-to-left sentence the quotes and the slash
 * stay where they were typed instead of moving to the other end.
 */
export const StaysLeftToRight: Story = {
  render: () => (
    <p dir="rtl" className="text-fg">
      استورد <Code>&quot;@galarap/ui&quot;</Code>
    </p>
  ),
  play: async ({ canvasElement }) => {
    const code = within(canvasElement).getByText('"@galarap/ui"');
    await expect(code).toHaveAttribute("dir", "ltr");
    await expect(getComputedStyle(code).direction).toBe("ltr");
  },
};

/** Behaviour check, not a usage example. */
export const ConsumerClassNameWins: Story = {
  args: { className: "bg-surface" },
  play: async ({ canvasElement }) => {
    const classes = [
      ...within(canvasElement).getByText("tokens.css").classList,
    ];
    await expect(classes).toContain("bg-surface");
    await expect(classes).not.toContain("bg-muted");
  },
};

/** The tint and its ink are `muted` and `muted-fg`: both follow the brand and the scheme. */
export const ThemeMatrix: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => <Code>{`${scheme}-${brand}.css`}</Code>}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const code = (scheme: "light" | "dark") =>
      within(matrixCell(canvasElement, scheme, "blue")).getByText(
        `${scheme}-blue.css`,
      );
    await expect(getComputedStyle(code("light")).backgroundColor).not.toBe(
      getComputedStyle(code("dark")).backgroundColor,
    );
    await expect(getComputedStyle(code("light")).color).not.toBe(
      getComputedStyle(code("dark")).color,
    );
    await expectSchemesDiffer(canvasElement);
  },
};
