import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { SettingsPage } from "../../.storybook/templates/settings.js";
import source from "../../.storybook/templates/settings.tsx?raw";
import { expectNoHorizontalScroll } from "../../.storybook/template-story.js";

/**
 * Account settings in tabs and cards. Change anything and a bar appears to save or
 * discard; saving confirms with a toast.
 */
const meta = {
  title: "Templates/Settings",
  component: SettingsPage,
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
} satisfies Meta<typeof SettingsPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/**
 * Behaviour check, not a usage example — kept out of the docs page. Runs in the green,
 * dark document so axe audits the page outside the default theme.
 *
 * No save bar until something changes; a change brings it up; discarding puts the
 * control back; saving hides the bar and confirms.
 */
export const SavesAndDiscards: Story = {
  tags: ["!autodocs"],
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

/** Behaviour check, not a usage example — kept out of the docs page. */
export const FitsAPhone: Story = {
  tags: ["!autodocs"],
  globals: { viewport: { value: "mobile1" } },
  play: async () => {
    await expectNoHorizontalScroll();
  },
};
