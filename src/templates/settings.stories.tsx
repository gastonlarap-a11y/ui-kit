import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { SettingsPage } from "../../site/templates/settings.js";
import { expectNoHorizontalScroll } from "../../.storybook/template-story.js";

/**
 * Account settings in tabs and cards. Change anything and a bar appears to save or
 * discard; saving confirms with a toast.
 */
const meta = {
  title: "Templates/Settings",
  component: SettingsPage,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof SettingsPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/**
 * Behaviour check, not a usage example. Runs in the green,
 * dark document so axe audits the page outside the default theme.
 *
 * No save bar until something changes; a change brings it up; discarding puts the
 * control back; saving hides the bar and confirms.
 */
export const SavesAndDiscards: Story = {
  globals: { theme: "green", scheme: "dark" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = () => canvas.queryByRole("region", { name: "Unsaved changes" });
    await expect(bar()).toBeNull();

    await userEvent.click(canvas.getByRole("tab", { name: "Notifications" }));
    const digest = await canvas.findByRole("switch", { name: /Weekly digest/ });
    await expect(digest).not.toBeChecked();
    await userEvent.click(digest);
    await expect(bar()).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Discard" }));
    await expect(bar()).toBeNull();
    await userEvent.click(canvas.getByRole("tab", { name: "Notifications" }));
    await expect(
      await canvas.findByRole("switch", { name: /Weekly digest/ }),
    ).not.toBeChecked();

    await userEvent.click(
      canvas.getByRole("switch", { name: /Product updates/ }),
    );
    await userEvent.click(canvas.getByRole("button", { name: "Save changes" }));
    await expect(bar()).toBeNull();
    await waitFor(() =>
      expect(within(document.body).getByText("Settings saved")).toBeVisible(),
    );
  },
};

/** Behaviour check, not a usage example. */
export const FitsAPhone: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: async () => {
    await expectNoHorizontalScroll();
  },
};
