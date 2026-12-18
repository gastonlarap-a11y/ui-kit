import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { FolderGlyph, PlusGlyph, SearchGlyph } from "../../../site/glyphs.js";
import {
  expectBrandsDiffer,
  expectSchemesDiffer,
  matrixCell,
  readPerBrand,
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
 * Behaviour check, not a usage example.
 *
 * The title is a real heading at the level asked for, the glyph is hidden from assistive
 * tech, and the actions are reachable.
 */
export const HeadingAndHiddenGlyph: Story = {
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

const TONES = ["neutral", "accent", "success", "warning", "danger"] as const;

/** A tone on the disc, for a screen that reports how something went. */
export const Tones: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {TONES.map((tone) => (
        <EmptyState key={tone} className="w-40 px-2 py-4">
          <EmptyStateIcon tone={tone} data-testid={`icon-${tone}`}>
            <FolderGlyph />
          </EmptyStateIcon>
          <EmptyStateTitle level={3}>{tone}</EmptyStateTitle>
        </EmptyState>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const disc = (tone: string) =>
      getComputedStyle(canvas.getByTestId(`icon-${tone}`));
    // Five tones, five discs; and every toned one keeps the page's ink for its glyph.
    await expect(
      new Set(TONES.map((tone) => disc(tone).backgroundColor)).size,
    ).toBe(TONES.length);
    const ink = getComputedStyle(
      canvas.getByRole("heading", { name: "danger" }),
    ).color;
    for (const tone of TONES.slice(1)) {
      await expect(disc(tone).color).toBe(ink);
    }
  },
};

/**
 * Behaviour check, not a usage example. A status screen is the whole page: its title
 * is the `h1`, and the default is still an `h2` with a neutral disc.
 */
export const AStatusScreenCarriesTheH1: Story = {
  render: () => (
    <EmptyState>
      <EmptyStateIcon tone="danger">
        <SearchGlyph />
      </EmptyStateIcon>
      <EmptyStateTitle level={1}>Could not reach the server</EmptyStateTitle>
      <EmptyStateDescription>
        Check the address in the settings and try again.
      </EmptyStateDescription>
      <EmptyStateActions>
        <Button>Try again</Button>
      </EmptyStateActions>
    </EmptyState>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("heading", {
        level: 1,
        name: "Could not reach the server",
      }),
    ).toBeVisible();
    const icon = canvasElement.querySelector('[data-slot="empty-state-icon"]');
    await expect(icon).toHaveAttribute("aria-hidden", "true");
  },
};

export const ThemeMatrix: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <EmptyState className="py-4">
          <EmptyStateIcon>
            <FolderGlyph />
          </EmptyStateIcon>
          <EmptyStateIcon tone="accent" data-testid="toned">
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
    // A toned disc is a tint of the brand's accent: one per brand.
    await expectBrandsDiffer(
      readPerBrand(
        canvasElement,
        "light",
        (cell) => within(cell).getByTestId("toned"),
        "backgroundColor",
      ),
    );
    await expectSchemesDiffer(canvasElement);
  },
};
