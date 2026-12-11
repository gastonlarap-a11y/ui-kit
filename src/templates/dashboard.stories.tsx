import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { DashboardPage } from "../../.storybook/templates/dashboard.js";
import source from "../../.storybook/templates/dashboard.tsx?raw";
import { expectNoHorizontalScroll } from "../../.storybook/template-story.js";

/**
 * A workspace overview on `AppShell`: the month's numbers, goals and recent activity.
 * ⌘K / Ctrl+K opens the command menu and ⌘B / Ctrl+B collapses the sidebar.
 */
const meta = {
  title: "Templates/Dashboard",
  component: DashboardPage,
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
} satisfies Meta<typeof DashboardPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/**
 * Behaviour check, not a usage example — kept out of the docs page. Runs in the green,
 * dark document so axe audits the page outside the default theme.
 *
 * The sidebar collapses to its rail and back; the search button opens the command menu,
 * and running a command closes it and says what ran.
 */
export const CollapsesAndRunsACommand: Story = {
  tags: ["!autodocs"],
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

/** Behaviour check, not a usage example — kept out of the docs page. */
export const FitsAPhone: Story = {
  tags: ["!autodocs"],
  globals: { viewport: { value: "mobile1" } },
  play: async () => {
    await expectNoHorizontalScroll();
  },
};
