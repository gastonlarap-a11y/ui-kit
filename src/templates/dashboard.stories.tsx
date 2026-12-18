import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { DashboardPage } from "../../site/templates/dashboard.js";
import { expectNoHorizontalScroll } from "../../.storybook/template-story.js";

/**
 * A workspace overview on `AppShell`: the month's numbers, goals and recent activity.
 * ⌘K / Ctrl+K opens the command menu and ⌘B / Ctrl+B collapses the sidebar.
 */
const meta = {
  title: "Templates/Dashboard",
  component: DashboardPage,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof DashboardPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Every chart on the page says what it is and gives its numbers as text: a line
    // read from its table, a ring from the list beside it, a sparkline from its name.
    const revenue = canvas.getByRole("table", {
      name: "Revenue per month, last 12 months",
    });
    await expect(within(revenue).getAllByRole("row")).toHaveLength(13);
    await expect(
      within(revenue).getByRole("row", { name: "Mar $48,210" }),
    ).toBeInTheDocument();
    const plans = canvas.getByRole("figure", { name: "Subscriptions by plan" });
    await expect(
      within(plans)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["Pro1,40260%", "Team61126%", "Free30513%"]);
    await expect(
      canvas.getByRole("img", { name: "Churn, last 8 weeks, rising" }),
    ).toBeVisible();
    await expect(
      canvas.getAllByRole("img", { name: /last 8 weeks/ }),
    ).toHaveLength(4);
  },
};

/**
 * Behaviour check, not a usage example. Runs in the green,
 * dark document so axe audits the page outside the default theme.
 *
 * The sidebar collapses to its rail and back; the search button opens the command menu,
 * and running a command closes it and says what ran.
 */
export const CollapsesAndRunsACommand: Story = {
  globals: { theme: "green", scheme: "dark" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("heading", { level: 1, name: "Good morning, Ada" }),
    ).toBeVisible();

    const toggle = canvas.getByRole("button", { name: "Toggle sidebar" });
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(canvas.getByRole("button", { name: /Search/ }));
    const dialog = await within(document.body).findByRole("dialog", {
      name: "Command menu",
    });
    await waitFor(() =>
      expect(within(dialog).getByRole("combobox")).toHaveFocus(),
    );
    await userEvent.keyboard("prefer{Enter}");
    await waitFor(() =>
      expect(canvas.getByRole("status")).toHaveTextContent("Settings"),
    );
    await waitFor(() =>
      expect(
        within(document.body).queryByRole("dialog"),
      ).not.toBeInTheDocument(),
    );
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * Nothing on the page is decoration: the sidebar opens a section and marks it, "Create
 * invoice" adds a row to the activity it sits above, "Export" says what it wrote, and
 * the account menu signs out and back in.
 */
export const EveryControlDoesSomething: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    const status = canvas.getByRole("status");

    const reports = canvas.getByRole("link", { name: "Reports" });
    await userEvent.click(reports);
    await expect(reports).toHaveAttribute("aria-current", "page");
    await expect(
      canvas.getByRole("heading", { level: 1, name: "Reports" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Back to Home" }));
    await expect(canvas.getByRole("link", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await userEvent.click(
      canvas.getByRole("button", { name: "Create invoice" }),
    );
    const dialog = within(
      await body.findByRole("dialog", { name: "Create invoice" }),
    );
    // An empty form is refused, and says why on the field.
    await userEvent.click(
      dialog.getByRole("button", { name: "Create invoice" }),
    );
    await expect(dialog.getByLabelText("Customer")).toBeInvalid();
    await userEvent.type(
      dialog.getByLabelText("Customer"),
      "Katherine Johnson",
    );
    await userEvent.type(dialog.getByLabelText("Amount in dollars"), "250");
    await userEvent.click(
      dialog.getByRole("button", { name: "Create invoice" }),
    );
    await waitFor(() =>
      expect(body.queryByRole("dialog")).not.toBeInTheDocument(),
    );
    const row = canvas.getByRole("row", { name: /Katherine Johnson/ });
    await expect(row).toHaveTextContent("$250.00");
    await expect(row).toHaveTextContent("KJ");
    await expect(status).toHaveTextContent(
      "Created an invoice for Katherine Johnson.",
    );

    await userEvent.click(canvas.getByRole("button", { name: "Export" }));
    await expect(status).toHaveTextContent("Exported 5 rows to activity.csv.");

    await userEvent.click(canvas.getByRole("button", { name: /^Account/ }));
    await userEvent.click(
      await body.findByRole("menuitem", { name: "Sign out" }),
    );
    await expect(
      await canvas.findByRole("heading", { name: "You are signed out" }),
    ).toBeVisible();
    await userEvent.click(
      canvas.getByRole("button", { name: "Sign in again" }),
    );
    await expect(
      await canvas.findByRole("heading", {
        level: 1,
        name: "Good morning, Ada",
      }),
    ).toBeVisible();
  },
};

/** Behaviour check, not a usage example. */
export const FitsAPhone: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: async () => {
    await expectNoHorizontalScroll();
  },
};
