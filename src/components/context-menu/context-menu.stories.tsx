import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import {
  expectSchemesDiffer,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { Button } from "../button/button.js";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "./context-menu.js";

const meta = {
  title: "Molecules/ContextMenu",
  component: ContextMenu,
} satisfies Meta<typeof ContextMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const AREA =
  "grid h-40 w-full max-w-80 place-items-center rounded-(--ui-radius-lg) border border-dashed border-border-strong text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted select-none";

export const Default: Story = {
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className={AREA}>Right-click here</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Open</ContextMenuItem>
        <ContextMenuItem>Rename</ContextMenuItem>
        <ContextMenuItem>Duplicate</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem className="text-danger">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

/** Groups with a label, and an item that keeps its own on/off state. */
export const Grouped: Story = {
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className={AREA}>
        Right-click the canvas
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuGroupLabel>View</ContextMenuGroupLabel>
          <ContextMenuCheckboxItem defaultChecked>
            Show grid
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem>Show rulers</ContextMenuCheckboxItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuItem>Paste</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * A right click opens the menu at the pointer rather than below the area, the arrow keys
 * move through it, and choosing an item runs it and closes the menu.
 */
export const OpensAtThePointerAndRunsAnItem: Story = {
  tags: ["!autodocs"],
  args: { onOpenChange: fn() },
  render: (args) => {
    const onRename = fn().mockName("rename");
    return (
      <ContextMenu {...args}>
        <ContextMenuTrigger className={AREA}>
          Right-click here
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Open</ContextMenuItem>
          <ContextMenuItem
            onClick={() => {
              onRename();
              document.body.dataset.renamed = "true";
            }}
          >
            Rename
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    );
  },
  play: async ({ canvasElement }) => {
    delete document.body.dataset.renamed;
    const area = within(canvasElement).getByText("Right-click here");
    const box = area.getBoundingClientRect();
    const at = { x: box.left + 40, y: box.top + 30 };

    await userEvent.pointer({
      keys: "[MouseRight]",
      target: area,
      coords: { clientX: at.x, clientY: at.y },
    });

    const menu = await within(document.body).findByRole("menu");
    await waitFor(() => expect(menu).toBeVisible());

    // Anchored to the pointer: the menu starts within a few pixels of the click, not
    // under the area's bottom edge as a dropdown would.
    const popup = menu.getBoundingClientRect();
    await expect(Math.abs(popup.left - at.x)).toBeLessThan(12);
    await expect(Math.abs(popup.top - at.y)).toBeLessThan(12);

    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() =>
      expect(
        within(menu).getByRole("menuitem", { name: "Rename" }),
      ).toHaveFocus(),
    );
    await userEvent.keyboard("{Enter}");

    await waitFor(() =>
      expect(within(document.body).queryByRole("menu")).not.toBeInTheDocument(),
    );
    await expect(document.body.dataset.renamed).toBe("true");
    delete document.body.dataset.renamed;
  },
};

/**
 * The same menu opened from a visible control. With `open` controlled on `ContextMenu`, the
 * positioner's `anchor` puts it at a point — here the "…" button's lower-left corner — and
 * no `ContextMenuTrigger` is needed. A context menu is a shortcut; this is how its actions
 * stay reachable without a right click.
 */
export const OpensAtAPoint: Story = {
  tags: ["!autodocs"],
  render: function Render() {
    const [at, setAt] = useState<{ x: number; y: number } | null>(null);
    return (
      <>
        <Button
          variant="outline"
          onClick={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            setAt({ x: box.left, y: box.bottom });
          }}
        >
          More actions
        </Button>
        <ContextMenu
          open={at !== null}
          onOpenChange={(open) => {
            if (!open) setAt(null);
          }}
        >
          <ContextMenuContent
            positionerProps={{
              anchor: {
                getBoundingClientRect: () =>
                  DOMRect.fromRect({ x: at?.x ?? 0, y: at?.y ?? 0 }),
              },
              side: "bottom",
              align: "start",
            }}
          >
            <ContextMenuItem>Open</ContextMenuItem>
            <ContextMenuItem>Rename</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", {
      name: "More actions",
    });
    await userEvent.click(button);

    const menu = await within(document.body).findByRole("menu");
    await waitFor(() => expect(menu).toBeVisible());
    const box = button.getBoundingClientRect();
    await waitFor(() => {
      const popup = menu.getBoundingClientRect();
      return Promise.all([
        expect(Math.round(popup.left)).toBe(Math.round(box.left)),
        expect(Math.round(popup.top)).toBe(Math.round(box.bottom)),
      ]);
    });

    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(within(document.body).queryByRole("menu")).not.toBeInTheDocument(),
    );
  },
};

/**
 * Triggers only. `ContextMenuContent` is portalled to `<body>` and follows the theme of
 * `<html>` — asserted once for the whole kit by `PortalledDialogFollowsTheDocumentTheme`
 * in `confirm.stories.tsx`. The trigger imposes no colour of its own, so there is nothing
 * brand-dependent to assert here; the six cells are for axe.
 */
export const ThemeMatrix: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<div className="dark">',
          '  <div data-theme="purple">',
          "    <ContextMenu>…</ContextMenu>",
          "  </div>",
          "</div>",
        ].join("\n"),
      },
    },
  },
  render: (args) => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <ContextMenu {...args}>
          <ContextMenuTrigger className="rounded-(--ui-radius-md) border border-dashed border-border-strong px-3 py-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted">
            {`${scheme} ${brand}`}
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>Rename</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    await expectSchemesDiffer(canvasElement);
  },
};
