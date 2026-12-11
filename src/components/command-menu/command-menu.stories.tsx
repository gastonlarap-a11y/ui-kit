import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { SearchGlyph } from "../../../.storybook/glyphs.js";
import {
  expectSchemesDiffer,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import type { CommandMenuGroup } from "../../lib/use-command-menu.js";
import { Button } from "../button/button.js";
import { Kbd, KbdGroup } from "../kbd/kbd.js";
import { CommandMenu, type CommandMenuProps } from "./command-menu.js";

const meta = {
  title: "Organisms/CommandMenu",
  component: CommandMenu,
  args: { groups: [] },
} satisfies Meta<typeof CommandMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

function commands(onRun: (label: string) => void): CommandMenuGroup[] {
  const command = (id: string, label: string, extra = {}) => ({
    id,
    label,
    onSelect: () => onRun(label),
    ...extra,
  });
  return [
    {
      label: "Navigation",
      items: [
        command("home", "Go to Home"),
        command("projects", "Go to Projects"),
        command("settings", "Settings", {
          keywords: ["preferences", "account"],
        }),
      ],
    },
    {
      label: "Actions",
      items: [
        command("new-project", "New project", { shortcut: ["⌘", "N"] }),
        command("invite", "Invite people"),
        command("theme", "Switch to dark theme", { keywords: ["appearance"] }),
        command("billing", "Open billing", { disabled: true }),
      ],
    },
  ];
}

/**
 * Opened from a visible button as well as ⌘K / Ctrl+K — a shortcut nobody can discover
 * is not a feature. The last command run is printed below.
 */
function Example(props: Partial<CommandMenuProps>) {
  const [open, setOpen] = useState(props.defaultOpen ?? false);
  const [last, setLast] = useState("nothing yet");
  return (
    <div className="flex flex-col items-start gap-3">
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="w-64 justify-start text-fg-muted"
      >
        <SearchGlyph className="size-4" />
        Search…
        <KbdGroup aria-hidden className="ms-auto">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
      <p
        className="text-(length:--ui-text-sm) text-fg-muted"
        data-testid="last"
      >
        Last command: <span className="text-fg">{last}</span>
      </p>
      <CommandMenu
        {...props}
        groups={commands(setLast)}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  );
}

export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          "const [open, setOpen] = useState(false);",
          "",
          '<Button variant="outline" onClick={() => setOpen(true)}>Search…</Button>',
          "<CommandMenu",
          "  open={open}",
          "  onOpenChange={setOpen}",
          "  groups={[",
          "    {",
          '      label: "Navigation",',
          "      items: [",
          '        { id: "settings", label: "Settings", keywords: ["preferences"], onSelect: openSettings },',
          "      ],",
          "    },",
          "  ]}",
          "/>",
        ].join("\n"),
      },
    },
  },
  render: () => <Example />,
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * ⌘K opens it with focus in the search field; typing filters by label and by keyword;
 * the first match is highlighted, so Enter runs it; running closes the menu; reopening
 * starts from the full list again.
 */
export const FiltersAndRunsFromTheKeyboard: Story = {
  tags: ["!autodocs"],
  render: () => <Example />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);

    await userEvent.keyboard("{Meta>}k{/Meta}");
    const dialog = await body.findByRole("dialog", { name: "Command menu" });
    const input = within(dialog).getByRole("combobox", {
      name: "Search commands",
    });
    await waitFor(() => expect(input).toHaveFocus());
    await expect(within(dialog).getAllByRole("option")).toHaveLength(7);

    // A keyword, not the label: "preferences" finds Settings.
    await userEvent.keyboard("prefer");
    await waitFor(() =>
      expect(
        within(dialog)
          .getAllByRole("option")
          .map((o) => o.textContent),
      ).toEqual(["Settings"]),
    );
    await userEvent.keyboard("{Enter}");

    await waitFor(() =>
      expect(body.queryByRole("dialog")).not.toBeInTheDocument(),
    );
    await expect(canvas.getByTestId("last")).toHaveTextContent("Settings");

    await userEvent.keyboard("{Control>}k{/Control}");
    const again = await body.findByRole("dialog", { name: "Command menu" });
    await expect(
      within(again).getByRole("combobox", { name: "Search commands" }),
    ).toHaveValue("");
    await expect(within(again).getAllByRole("option")).toHaveLength(7);
    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(body.queryByRole("dialog")).not.toBeInTheDocument(),
    );
  },
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * The arrow keys move the highlight and Enter runs the highlighted command; a click runs
 * one too; a disabled command is announced as disabled; a search with no match says so.
 */
export const ArrowsClicksAndNoMatch: Story = {
  tags: ["!autodocs"],
  render: () => <Example />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);

    await userEvent.click(canvas.getByRole("button", { name: /Search/ }));
    let dialog = await body.findByRole("dialog");
    await waitFor(() =>
      expect(within(dialog).getByRole("combobox")).toHaveFocus(),
    );
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await waitFor(() =>
      expect(canvas.getByTestId("last")).toHaveTextContent("Go to Projects"),
    );

    await userEvent.click(canvas.getByRole("button", { name: /Search/ }));
    dialog = await body.findByRole("dialog");
    // Disabled: announced as such, and skipped by the pointer and by `run`.
    await expect(
      within(dialog).getByRole("option", { name: "Open billing" }),
    ).toHaveAttribute("aria-disabled", "true");

    await userEvent.click(
      within(dialog).getByRole("option", { name: "Invite people" }),
    );
    await waitFor(() =>
      expect(canvas.getByTestId("last")).toHaveTextContent("Invite people"),
    );
    await waitFor(() =>
      expect(body.queryByRole("dialog")).not.toBeInTheDocument(),
    );

    await userEvent.click(canvas.getByRole("button", { name: /Search/ }));
    dialog = await body.findByRole("dialog");
    await waitFor(() =>
      expect(within(dialog).getByRole("combobox")).toHaveFocus(),
    );
    await userEvent.keyboard("zzz");
    await waitFor(() =>
      expect(within(dialog).getByText("No results.")).toBeVisible(),
    );
    await expect(within(dialog).queryAllByRole("option")).toHaveLength(0);
    await userEvent.keyboard("{Escape}");
  },
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * The open menu, audited by axe in the green dark document — the popup is portalled, so
 * the document's theme is the one it shows in.
 */
export const OpenInADarkGreenDocument: Story = {
  tags: ["!autodocs"],
  globals: { theme: "green", scheme: "dark" },
  render: () => <Example defaultOpen />,
  play: async () => {
    const dialog = await within(document.body).findByRole("dialog");
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(document.documentElement).toHaveClass("dark");
  },
};

/**
 * Triggers only: the menu is portalled to `<body>` and follows the document theme,
 * which `OpenInADarkGreenDocument` audits. Six open menus would fight for one focus trap.
 */
export const ThemeMatrix: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<div className="dark">',
          '  <div data-theme="purple">',
          '    <Button variant="outline">Search…</Button>',
          "  </div>",
          "</div>",
        ].join("\n"),
      },
    },
  },
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <Button variant="outline" className="text-fg-muted">
          <SearchGlyph className="size-4" />
          {`${scheme} ${brand}`}
          <KbdGroup aria-hidden>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Button>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    await expectSchemesDiffer(canvasElement);
  },
};
