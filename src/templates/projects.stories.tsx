import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { ProjectsPage } from "../../.storybook/templates/projects.js";
import source from "../../.storybook/templates/projects.tsx?raw";
import { expectNoHorizontalScroll } from "../../.storybook/template-story.js";

/**
 * A list to search, page through, add to, edit and delete from — `DataTable`, a `Dialog`
 * with a `Form`, `useConfirm` before deleting and a toast after every change.
 */
const meta = {
  title: "Templates/CRUD list",
  component: ProjectsPage,
  /* A literal, not a helper call: Storybook merges the JSDoc above into
     `parameters.docs`, and it can only merge into an object it can see. */
  parameters: {
    layout: "fullscreen",
    docs: {
      /* Its own frame, so the page's `100dvh` is the frame and not the docs page. */
      story: { inline: false, iframeHeight: 760 },
      source: { code: source, language: "tsx" },
    },
  },
} satisfies Meta<typeof ProjectsPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** With nothing in it, the table shows an `EmptyState` that offers the first step. */
export const Empty: Story = {
  args: { initialProjects: [] },
};

/**
 * Behaviour check, not a usage example — kept out of the docs page. Runs in the green,
 * dark document so axe audits the page outside the default theme.
 *
 * Creating refuses an empty name, then adds the row; deleting asks first, then removes
 * it.
 */
export const CreatesAndDeletes: Story = {
  tags: ["!autodocs"],
  globals: { theme: "green", scheme: "dark" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);

    await userEvent.click(canvas.getByRole("button", { name: "New project" }));
    const dialog = await body.findByRole("dialog", { name: "New project" });
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Create project" }),
    );
    // The message fades in, so wait for it rather than catching its first frame.
    await waitFor(() =>
      expect(
        within(dialog).getByText("Give the project a name."),
      ).toBeVisible(),
    );

    await userEvent.type(
      within(dialog).getByLabelText("Name"),
      "Search revamp",
    );
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Create project" }),
    );
    // By name: the toast that confirms the change is a `role="dialog"` too.
    await waitFor(() =>
      expect(
        body.queryByRole("dialog", { name: "New project" }),
      ).not.toBeInTheDocument(),
    );
    await expect(canvas.getByText("Search revamp")).toBeVisible();
    await expect(
      await body.findByText("Created “Search revamp”"),
    ).toBeVisible();

    await userEvent.click(
      canvas.getByRole("button", { name: "Actions for Search revamp" }),
    );
    await userEvent.click(
      await body.findByRole("menuitem", { name: "Delete" }),
    );
    const ask = await body.findByRole("alertdialog");
    await userEvent.click(
      within(ask).getByRole("button", { name: "Delete project" }),
    );
    await waitFor(() =>
      expect(canvas.queryByText("Search revamp")).not.toBeInTheDocument(),
    );
  },
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * The empty table shows its empty state, with the way out.
 */
export const EmptyOffersTheFirstStep: Story = {
  tags: ["!autodocs"],
  args: { initialProjects: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("heading", { name: "No projects yet" }),
    ).toBeVisible();
    await expect(
      canvas.getAllByRole("button", { name: "New project" }),
    ).toHaveLength(2);
  },
};

/** Behaviour check, not a usage example — kept out of the docs page. */
export const FitsAPhone: Story = {
  tags: ["!autodocs"],
  globals: { viewport: { value: "mobile1" } },
  play: async () => {
    await expectNoHorizontalScroll();
  },
};
