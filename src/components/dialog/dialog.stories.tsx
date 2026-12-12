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
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog.js";

const meta = {
  title: "Molecules/Dialog",
  component: Dialog,
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

const Example = () => (
  <Dialog>
    <DialogTrigger render={<Button variant="outline">Delete project</Button>} />
    <DialogContent>
      <DialogTitle>Delete project</DialogTitle>
      <DialogDescription>
        This permanently removes the project and every deployment attached to
        it.
      </DialogDescription>
      <DialogFooter>
        <DialogClose render={<Button variant="ghost">Cancel</Button>} />
        <DialogClose render={<Button variant="danger">Delete</Button>} />
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

/**
 * Written out inline rather than reusing `Example`, so the snippet on the docs page
 * is the code you would actually copy instead of `<Example />`.
 */
export const Default: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger
        render={<Button variant="outline">Delete project</Button>}
      />
      <DialogContent>
        <DialogTitle>Delete project</DialogTitle>
        <DialogDescription>
          This permanently removes the project and every deployment attached to
          it.
        </DialogDescription>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost">Cancel</Button>} />
          <DialogClose render={<Button variant="danger">Delete</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

/**
 * The dialog renders in a portal on `document.body`, so these assertions query the
 * whole document rather than the story canvas.
 */
export const OpensAndTrapsFocus: Story = {
  tags: ["!autodocs"],
  render: () => <Example />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", {
      name: "Delete project",
    });
    await userEvent.click(trigger);

    const dialog = await within(document.body).findByRole("dialog");
    // The popup mounts at opacity 0 and fades in, so wait the enter animation out
    // instead of racing it — asserting immediately is what makes this flaky.
    await waitFor(() => expect(dialog).toBeVisible());

    // The accessible name and description must come from Title/Description.
    await expect(dialog).toHaveAccessibleName("Delete project");
    await expect(dialog).toHaveAccessibleDescription(
      /permanently removes the project/,
    );

    // Focus must move into the dialog, otherwise keyboard users are stranded.
    await waitFor(() =>
      expect(dialog.contains(document.activeElement)).toBe(true),
    );
  },
};

export const ClosesOnEscapeAndRestoresFocus: Story = {
  tags: ["!autodocs"],
  render: () => <Example />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", {
      name: "Delete project",
    });
    await userEvent.click(trigger);

    await within(document.body).findByRole("dialog");
    await userEvent.keyboard("{Escape}");

    await waitFor(() =>
      expect(
        within(document.body).queryByRole("dialog"),
      ).not.toBeInTheDocument(),
    );
    // Focus returning to the trigger is what keeps keyboard navigation coherent.
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

/**
 * A dialog that is read rather than answered: a header, the corner X and no footer.
 * `size="lg"` gives the content more room than the default `md`.
 */
export const WithHeaderAndCloseButton: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger
        render={<Button variant="outline">Keyboard shortcuts</Button>}
      />
      <DialogContent size="lg">
        <DialogCloseButton />
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <DialogDescription>
            Press these anywhere in the app. They work the same on every page.
          </DialogDescription>
        </DialogHeader>
        <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height)">
          <dt>Open the command menu</dt>
          <dd className="text-fg-muted">⌘ K</dd>
          <dt>Toggle the sidebar</dt>
          <dd className="text-fg-muted">⌘ B</dd>
        </dl>
      </DialogContent>
    </Dialog>
  ),
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * The X is named, closes the dialog, and hands focus back to the trigger exactly as
 * Escape does. The header leaves room for it only because it is there.
 */
export const CloseButtonClosesAndRestoresFocus: Story = {
  tags: ["!autodocs"],
  render: WithHeaderAndCloseButton.render,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", {
      name: "Keyboard shortcuts",
    });
    await userEvent.click(trigger);

    const dialog = await within(document.body).findByRole("dialog");
    const header = dialog.querySelector('[data-slot="dialog-header"]');
    if (!header) throw new Error("no dialog header rendered");
    await expect(getComputedStyle(header).paddingInlineEnd).toBe("32px");

    await userEvent.click(
      within(dialog).getByRole("button", { name: "Close" }),
    );
    await waitFor(() =>
      expect(
        within(document.body).queryByRole("dialog"),
      ).not.toBeInTheDocument(),
    );
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

/** The four steps, in the order `--ui-dialog-width-*` declares them. */
const DIALOG_WIDTHS = { sm: "384px", md: "448px", lg: "512px", xl: "672px" };

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * Each `size` reads its own `--ui-dialog-width-*` step, and leaving `size` off is `md`,
 * the 28rem the dialog had before the prop existed. The computed `max-width` is read
 * rather than the box, because `w-full` inside the viewport's padding would make a
 * width measurement depend on the window instead of the token.
 */
export const SizesFollowTheTokens: Story = {
  tags: ["!autodocs"],
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(["sm", "md", "lg", "xl", undefined] as const).map((size) => (
        <Dialog key={size ?? "default"}>
          <DialogTrigger
            render={
              <Button variant="outline">{`Open ${size ?? "default"}`}</Button>
            }
          />
          <DialogContent size={size}>
            <DialogTitle>{`Dialog ${size ?? "default"}`}</DialogTitle>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const expected = { ...DIALOG_WIDTHS, default: DIALOG_WIDTHS.md };

    for (const [size, width] of Object.entries(expected)) {
      await userEvent.click(
        canvas.getByRole("button", { name: `Open ${size}` }),
      );
      const dialog = await within(document.body).findByRole("dialog");
      await expect(`${size}: ${getComputedStyle(dialog).maxWidth}`).toBe(
        `${size}: ${width}`,
      );
      await userEvent.keyboard("{Escape}");
      await waitFor(() =>
        expect(
          within(document.body).queryByRole("dialog"),
        ).not.toBeInTheDocument(),
      );
    }
  },
};

/**
 * `viewportProps` and `backdropProps` reach the two full-screen parts around the panel.
 * Here the viewport holds the dialog near the top instead of centring it, and carries a
 * data attribute that must cover the whole window — a file drop target, say — while the
 * backdrop is dimmed less.
 */
export const PlacedByItsViewport: Story = {
  tags: ["!autodocs"],
  render: () => (
    <Dialog>
      <DialogTrigger
        render={<Button variant="outline">Open near the top</Button>}
      />
      <DialogContent
        viewportProps={{
          className: "place-items-start justify-items-center pt-24",
          "data-drop-zone": "",
        }}
        backdropProps={{ className: "opacity-50", "data-scrim": "soft" }}
      >
        <DialogTitle>Import a collection</DialogTitle>
        <DialogDescription>
          Drop a file anywhere on the window.
        </DialogDescription>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Open near the top" }),
    );
    const dialog = await within(document.body).findByRole("dialog");
    const viewport = dialog.closest('[data-slot="dialog-viewport"]');
    const backdrop = document.querySelector('[data-slot="dialog-backdrop"]');
    if (
      !(viewport instanceof HTMLElement) ||
      !(backdrop instanceof HTMLElement)
    ) {
      throw new Error("the dialog has no viewport or backdrop");
    }
    await expect(viewport).toHaveAttribute("data-drop-zone");
    await expect(backdrop).toHaveAttribute("data-scrim", "soft");
    await waitFor(() => expect(getComputedStyle(backdrop).opacity).toBe("0.5"));
    // Near the top, not centred: the panel starts at the viewport's 6rem of padding.
    await waitFor(() =>
      expect(Math.round(dialog.getBoundingClientRect().top)).toBe(96),
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(
        within(document.body).queryByRole("dialog"),
      ).not.toBeInTheDocument(),
    );
  },
};

/**
 * `portalProps.container` renders the dialog into an element of the consumer's instead of
 * `<body>`: placed where the dialog is declared, it keeps the dialog in that part of the
 * document, so it stacks among its neighbours.
 */
export const RendersIntoAContainer: Story = {
  tags: ["!autodocs"],
  render: function Render() {
    const [host, setHost] = useState<HTMLElement | null>(null);
    return (
      <div data-testid="host" ref={setHost}>
        <Dialog>
          <DialogTrigger
            render={<Button variant="outline">Open in place</Button>}
          />
          <DialogContent portalProps={{ container: host }}>
            <DialogTitle>In place</DialogTitle>
          </DialogContent>
        </Dialog>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", { name: "Open in place" }),
    );
    const dialog = await within(document.body).findByRole("dialog");
    await expect(canvas.getByTestId("host").contains(dialog)).toBe(true);
    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(
        within(document.body).queryByRole("dialog"),
      ).not.toBeInTheDocument(),
    );
  },
};

/**
 * Triggers only. `DialogContent` renders into `<body>`, so it resolves the theme of
 * `<html>` and not the subtree its trigger sits in; six open dialogs here would audit
 * the document theme six times and would fight each other for the focus trap. The
 * limitation is asserted once for the whole kit by
 * `PortalledDialogFollowsTheDocumentTheme` in `confirm.stories.tsx`.
 */
export const ThemeMatrix: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<div className="dark">',
          '  <div data-theme="purple">',
          "    <Dialog>…</Dialog>",
          "  </div>",
          "</div>",
        ].join("\n"),
      },
    },
  },
  render: (args) => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <Dialog {...args}>
          <DialogTrigger
            render={<Button variant="outline">{`${scheme} ${brand}`}</Button>}
          />
          <DialogContent>
            <DialogTitle>{`Delete in ${scheme} ${brand}`}</DialogTitle>
            <DialogDescription>
              This permanently removes the project.
            </DialogDescription>
            <DialogFooter>
              <DialogClose render={<Button variant="ghost">Cancel</Button>} />
              <DialogClose render={<Button variant="danger">Delete</Button>} />
            </DialogFooter>
          </DialogContent>
        </Dialog>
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
