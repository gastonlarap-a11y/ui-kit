import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { RecordDetailPage } from "../../site/templates/record-detail.js";
import { expectNoHorizontalScroll } from "../../.storybook/template-story.js";

/**
 * One record on a page: its summary as `Stat`s, its facts as a `DescriptionList`, what
 * happened to it as a `Timeline`. Copy the file into your app and swap `wait` for your API.
 */
const meta = {
  title: "Templates/Record detail",
  component: RecordDetailPage,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof RecordDetailPage>;

export default meta;
type Story = StoryObj<typeof meta>;

const loaded = (canvasElement: HTMLElement) =>
  within(canvasElement).findByRole(
    "heading",
    { level: 1, name: /Ada Lovelace/ },
    { timeout: 3000 },
  );

export const Default: Story = {
  play: async ({ canvasElement }) => {
    await loaded(canvasElement);
  },
};

/**
 * Behaviour check, not a usage example. Runs in the green, dark document so axe audits
 * the page outside the default theme.
 *
 * The page says it is loading, then shows the record. A note joins the timeline and an
 * empty one is refused; editing changes the heading, the details and the activity;
 * suspending flips the badge; deleting asks first, and can be undone.
 */
export const EditsNotesSuspendsAndDeletes: Story = {
  globals: { theme: "green", scheme: "dark" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    await expect(canvasElement.querySelector("main")).toHaveAttribute(
      "aria-busy",
      "true",
    );
    await loaded(canvasElement);
    const timeline = () =>
      within(canvas.getByRole("list", { name: "Activity" }))
        .getAllByRole("listitem")
        .map((item) => item.textContent);
    await expect(timeline()).toHaveLength(4);

    // A note: refused when empty, on top of the timeline when written.
    await userEvent.click(canvas.getByRole("button", { name: "Add note" }));
    await expect(
      await canvas.findByText("Write the note first."),
    ).toBeVisible();
    await userEvent.type(
      canvas.getByLabelText("Add a note"),
      "Asked for an annual quote.",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Add note" }));
    await waitFor(() => expect(timeline()).toHaveLength(5));
    await expect(timeline()[0]).toContain("Asked for an annual quote.");
    await expect(canvas.getByLabelText("Add a note")).toHaveValue("");

    // Editing reaches the heading, the details and the activity.
    await userEvent.click(canvas.getByRole("button", { name: "Edit" }));
    const dialog = within(
      await body.findByRole("dialog", { name: "Edit customer" }),
    );
    await userEvent.clear(dialog.getByLabelText("Name"));
    await userEvent.click(dialog.getByRole("button", { name: "Save changes" }));
    // The dialog may still be fading in: the message is in it before it can be seen.
    const refused = await dialog.findByText("Enter a name.");
    await waitFor(() => expect(refused).toBeVisible());
    await userEvent.type(dialog.getByLabelText("Name"), "Ada King");
    await userEvent.clear(dialog.getByLabelText("Email"));
    await userEvent.type(dialog.getByLabelText("Email"), "ada@king.example");
    await userEvent.click(dialog.getByRole("button", { name: "Save changes" }));
    await expect(
      await canvas.findByRole("heading", { level: 1, name: /Ada King/ }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "ada@king.example" }),
    ).toHaveAttribute("href", "mailto:ada@king.example");
    await expect(timeline()[0]).toContain("Details updated");

    // Suspending flips the badge and is written down.
    const heading = canvas.getByRole("heading", { level: 1 });
    await expect(heading).toHaveTextContent("Active");
    await userEvent.click(canvas.getByRole("button", { name: "More" }));
    await userEvent.click(
      await body.findByRole("menuitem", { name: "Suspend account" }),
    );
    await waitFor(() => expect(heading).toHaveTextContent("Suspended"));
    await expect(timeline()[0]).toContain("Account suspended");

    // Deleting asks first; cancelling keeps the record, confirming can be undone.
    // The menu that was just used is still fading out, and it holds an item of the
    // same name that can no longer be pressed: it leaves before the menu opens again.
    await waitFor(() =>
      expect(body.queryByRole("menu")).not.toBeInTheDocument(),
    );
    await userEvent.click(canvas.getByRole("button", { name: "More" }));
    await userEvent.click(
      await body.findByRole("menuitem", { name: "Delete customer" }),
    );
    const question = within(
      await body.findByRole("alertdialog", { name: "Delete Ada King?" }),
    );
    await userEvent.click(question.getByRole("button", { name: "Cancel" }));
    await waitFor(() =>
      expect(body.queryByRole("alertdialog")).not.toBeInTheDocument(),
    );
    await expect(heading).toBeVisible();

    await waitFor(() =>
      expect(body.queryByRole("menu")).not.toBeInTheDocument(),
    );
    await userEvent.click(canvas.getByRole("button", { name: "More" }));
    await userEvent.click(
      await body.findByRole("menuitem", { name: "Delete customer" }),
    );
    await userEvent.click(
      within(await body.findByRole("alertdialog")).getByRole("button", {
        name: "Delete customer",
      }),
    );
    await expect(
      await canvas.findByRole("heading", { name: "Ada King was deleted" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
    await expect(
      await canvas.findByRole("heading", { level: 1, name: /Ada King/ }),
    ).toBeVisible();
  },
};

/**
 * Behaviour check, not a usage example. A load that fails says so and changes nothing;
 * the retry shows the record.
 */
export const RetriesAFailedLoad: Story = {
  args: { loadFails: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByText(
        "We could not load this customer",
        {},
        { timeout: 3000 },
      ),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Try again" }));
    await loaded(canvasElement);
    await expect(canvas.queryByRole("alert")).not.toBeInTheDocument();
  },
};

/** Behaviour check, not a usage example. A record nothing has happened to yet. */
export const WithNoActivity: Story = {
  args: { initialActivity: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await loaded(canvasElement);
    await expect(
      canvas.getByRole("heading", { name: "No activity yet" }),
    ).toBeVisible();
    await expect(
      canvas.queryByRole("list", { name: "Activity" }),
    ).not.toBeInTheDocument();
  },
};

/** Behaviour check, not a usage example. */
export const FitsAPhone: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvasElement }) => {
    await loaded(canvasElement);
    await expectNoHorizontalScroll();
  },
};
