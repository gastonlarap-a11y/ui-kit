import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent, waitFor, within } from "storybook/test";

import {
  expectBrandsDiffer,
  expectSchemesDiffer,
  readPerBrand,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { Button } from "../button/button.js";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuGroupLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu.js";

const meta = {
  title: "Molecules/DropdownMenu",
  component: DropdownMenu,
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger
        render={<Button variant="outline">Actions</Button>}
      />
      <DropdownMenuContent>
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const Grouped: Story = {
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline">View</Button>} />
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuGroupLabel>Sort by</DropdownMenuGroupLabel>
          <DropdownMenuItem>Name</DropdownMenuItem>
          <DropdownMenuItem>Last updated</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem defaultChecked>
          Show archived
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const OpensAndNavigatesWithArrowKeys: Story = {
  tags: ["!autodocs"],
  render: Default.render,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", {
      name: "Actions",
    });
    await userEvent.click(trigger);

    const menu = await within(document.body).findByRole("menu");
    await waitFor(() => expect(menu).toBeVisible());

    // Arrow keys, not tab: a menu is a single tab stop with roving focus inside.
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() =>
      expect(
        within(menu).getByRole("menuitem", { name: "Rename" }),
      ).toHaveFocus(),
    );

    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(within(document.body).queryByRole("menu")).not.toBeInTheDocument(),
    );
  },
};

/**
 * A menu opened at a point, with no trigger: `open` controlled on `DropdownMenu`, and the
 * positioner's `anchor` put where the menu belongs — here a right click on the area, for an
 * app whose context menu must not be modal. `modal={false}` leaves the page scrollable and
 * clickable while it is open, so a click elsewhere both closes the menu and reaches what it
 * lands on.
 */
export const OpensAtAPointWithoutATrigger: Story = {
  tags: ["!autodocs"],
  render: function Render() {
    const [at, setAt] = useState<{ x: number; y: number } | null>(null);
    const [clicked, setClicked] = useState(false);
    return (
      <div className="flex flex-col gap-2">
        <div
          className="grid h-32 w-72 place-items-center rounded-(--ui-radius-lg) border border-dashed border-border-strong text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted select-none"
          onContextMenu={(event) => {
            event.preventDefault();
            setAt({ x: event.clientX, y: event.clientY });
          }}
        >
          Right-click here
        </div>
        <Button variant="outline" onClick={() => setClicked(true)}>
          {clicked ? "Clicked" : "Elsewhere"}
        </Button>
        <DropdownMenu
          open={at !== null}
          modal={false}
          onOpenChange={(open) => {
            if (!open) setAt(null);
          }}
        >
          <DropdownMenuContent
            positionerProps={{
              anchor: {
                getBoundingClientRect: () =>
                  DOMRect.fromRect({ x: at?.x ?? 0, y: at?.y ?? 0 }),
              },
              side: "bottom",
              align: "start",
              sideOffset: 0,
            }}
          >
            <DropdownMenuItem>Open</DropdownMenuItem>
            <DropdownMenuItem>Rename</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const area = canvas.getByText("Right-click here");
    const box = area.getBoundingClientRect();
    const at = { x: Math.round(box.left + 30), y: Math.round(box.top + 20) };
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: area,
      coords: { clientX: at.x, clientY: at.y },
    });

    const menu = await within(document.body).findByRole("menu");
    await waitFor(() => {
      const popup = menu.getBoundingClientRect();
      return Promise.all([
        expect(Math.round(popup.left)).toBe(at.x),
        expect(Math.round(popup.top)).toBe(at.y),
      ]);
    });

    // Not modal: the click outside closes the menu and reaches the button.
    await userEvent.click(canvas.getByRole("button", { name: "Elsewhere" }));
    await waitFor(() =>
      expect(within(document.body).queryByRole("menu")).not.toBeInTheDocument(),
    );
    await expect(
      canvas.getByRole("button", { name: "Clicked" }),
    ).toBeInTheDocument();
  },
};

/**
 * Triggers only. `DropdownMenuContent` is portalled to `<body>` and follows the theme of
 * `<html>`, not the subtree its trigger sits in — asserted once for the whole kit by
 * `PortalledDialogFollowsTheDocumentTheme` in `confirm.stories.tsx`. Opening six menus
 * at once is not possible either: a menu is modal, so the second would close the first.
 */
export const ThemeMatrix: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<div className="dark">',
          '  <div data-theme="purple">',
          "    <DropdownMenu>…</DropdownMenu>",
          "  </div>",
          "</div>",
        ].join("\n"),
      },
    },
  },
  render: (args) => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <DropdownMenu {...args}>
          <DropdownMenuTrigger
            render={<Button variant="outline">{`${scheme} ${brand}`}</Button>}
          />
          <DropdownMenuContent>
            <DropdownMenuItem>Rename</DropdownMenuItem>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const triggerIn = (cell: HTMLElement) => within(cell).getByRole("button");

    await expectBrandsDiffer(
      readPerBrand(canvasElement, "light", triggerIn, "borderTopColor"),
    );
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "dark", triggerIn, "borderTopColor"),
    );
    await expectSchemesDiffer(canvasElement);
  },
};
