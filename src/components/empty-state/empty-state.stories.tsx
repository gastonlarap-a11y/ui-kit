import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import {
  FolderGlyph,
  PlusGlyph,
  SearchGlyph,
} from "../../../.storybook/glyphs.js";
import {
  expectSchemesDiffer,
  matrixCell,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { Button } from "../button/button.js";
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from "./empty-state.js";

const meta = {
  title: "Organisms/EmptyState",
  component: EmptyState,
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Nothing here yet: say so, and offer the first step. */
export const Default: Story = {
  render: (args) => (
    <EmptyState {...args}>
      <EmptyStateIcon>
        <FolderGlyph />
      </EmptyStateIcon>
      <EmptyStateTitle>No projects yet</EmptyStateTitle>
      <EmptyStateDescription>
        Projects group your deployments, environment variables and domains.
        Create one to get started.
      </EmptyStateDescription>
      <EmptyStateActions>
        <Button variant="outline">Import from Git</Button>
        <Button>
          <PlusGlyph className="size-4" />
          New project
        </Button>
      </EmptyStateActions>
    </EmptyState>
  ),
};

/** Nothing matched: name the query, and offer the way back. */
export const NoResults: Story = {
  render: (args) => (
    <EmptyState
      {...args}
      className="rounded-(--ui-radius-lg) border border-dashed border-border-strong"
    >
      <EmptyStateIcon>
        <SearchGlyph />
      </EmptyStateIcon>
      <EmptyStateTitle level={3}>No results for “invoice 2024”</EmptyStateTitle>
      <EmptyStateDescription>
        Check the spelling, or search across every workspace.
      </EmptyStateDescription>
      <EmptyStateActions>
        <Button variant="ghost">Clear search</Button>
      </EmptyStateActions>
    </EmptyState>
  ),
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * The title is a real heading at the level asked for, the glyph is hidden from assistive
 * tech, and the actions are reachable.
 */
export const HeadingAndHiddenGlyph: Story = {
  tags: ["!autodocs"],
  render: NoResults.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("heading", {
        level: 3,
        name: "No results for “invoice 2024”",
      }),
    ).toBeInTheDocument();
    const icon = canvasElement.querySelector('[data-slot="empty-state-icon"]');
    await expect(icon).toHaveAttribute("aria-hidden", "true");
    await expect(
      canvas.getByRole("button", { name: "Clear search" }),
    ).toBeVisible();
  },
};

export const ThemeMatrix: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<div className="dark">',
          '  <div data-theme="purple">',
          "    <EmptyState>…</EmptyState>",
          "  </div>",
          "</div>",
        ].join("\n"),
      },
    },
  },
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <EmptyState className="py-4">
          <EmptyStateIcon>
            <FolderGlyph />
          </EmptyStateIcon>
          <EmptyStateTitle level={3}>{`${scheme} ${brand}`}</EmptyStateTitle>
          <EmptyStateDescription>Nothing here yet.</EmptyStateDescription>
        </EmptyState>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const part = (scheme: "light" | "dark", slot: string) => {
      const el = matrixCell(canvasElement, scheme, "blue").querySelector(
        `[data-slot="${slot}"]`,
      );
      if (!el) throw new Error(`no ${slot} in ${scheme}`);
      return getComputedStyle(el);
    };
    await expect(part("light", "empty-state-icon").backgroundColor).not.toBe(
      part("dark", "empty-state-icon").backgroundColor,
    );
    await expect(part("light", "empty-state-title").color).not.toBe(
      part("dark", "empty-state-title").color,
    );
    await expectSchemesDiffer(canvasElement);
  },
};
