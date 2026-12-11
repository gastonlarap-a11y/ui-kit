import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import {
  expectSchemesDiffer,
  matrixCell,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "../dropdown-menu/dropdown-menu.js";
import { Menubar, MenubarTrigger } from "./menubar.js";

const meta = {
  title: "Molecules/Menubar",
  component: Menubar,
} satisfies Meta<typeof Menubar>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Each menu is a `DropdownMenu` whose trigger is a `MenubarTrigger`. */
export const Default: Story = {
  render: (args) => (
    <Menubar {...args}>
      <DropdownMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>New file</DropdownMenuItem>
          <DropdownMenuItem>Open…</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Export</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Undo</DropdownMenuItem>
          <DropdownMenuItem>Redo</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <DropdownMenuContent>
          <DropdownMenuCheckboxItem defaultChecked>
            Show sidebar
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Show minimap</DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Menubar>
  ),
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * The bar is one tab stop: the arrow keys move between its menus, and the trigger that
 * has focus opens its own menu.
 */
export const ArrowKeysMoveBetweenMenus: Story = {
  tags: ["!autodocs"],
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByRole("menubar");
    await expect(bar).toBeInTheDocument();

    await userEvent.tab();
    await expect(canvas.getByRole("menuitem", { name: "File" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("menuitem", { name: "Edit" })).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    const menu = await within(document.body).findByRole("menu");
    await expect(
      within(menu).getByRole("menuitem", { name: "Undo" }),
    ).toBeInTheDocument();

    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(within(document.body).queryByRole("menu")).not.toBeInTheDocument(),
    );
  },
};

/** Bars only; the menus are portalled and follow the document theme. */
export const ThemeMatrix: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<div className="dark">',
          '  <div data-theme="purple">',
          "    <Menubar>…</Menubar>",
          "  </div>",
          "</div>",
        ].join("\n"),
      },
    },
  },
  render: (args) => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <Menubar {...args} aria-label={`${scheme} ${brand}`}>
          <DropdownMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>New file</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Undo</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Menubar>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const bar = (scheme: "light" | "dark") =>
      within(matrixCell(canvasElement, scheme, "blue")).getByRole("menubar");
    // The bar's own surface and the trigger's ink must both re-resolve in `.dark`.
    await expect(getComputedStyle(bar("light")).backgroundColor).not.toBe(
      getComputedStyle(bar("dark")).backgroundColor,
    );
    await expect(
      getComputedStyle(
        within(bar("light")).getByRole("menuitem", { name: "File" }),
      ).color,
    ).not.toBe(
      getComputedStyle(
        within(bar("dark")).getByRole("menuitem", { name: "File" }),
      ).color,
    );
    await expectSchemesDiffer(canvasElement);
  },
};
