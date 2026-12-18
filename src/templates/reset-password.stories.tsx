import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { ResetPasswordPage } from "../../site/templates/reset-password.js";
import { expectNoHorizontalScroll } from "../../.storybook/template-story.js";

/**
 * Choose a new password from the emailed link: the link is checked first, the rules are
 * marked as they are met, and an expired link offers a new one.
 */
const meta = {
  title: "Templates/Reset password",
  component: ResetPasswordPage,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof ResetPasswordPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/**
 * Behaviour check, not a usage example. Runs in the green, dark document so axe audits
 * the page outside the default theme.
 *
 * The page starts busy while the link is checked. A password that breaks a rule cannot
 * be saved and each rule says whether it is met; each field can be shown and hidden
 * again; two that differ are refused; two that match are saved.
 */
export const ChoosesANewPassword: Story = {
  globals: { theme: "green", scheme: "dark" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("heading", { level: 1, name: "Checking your link" }),
    ).toBeVisible();
    await expect(
      await canvas.findByRole("heading", {
        level: 1,
        name: "Choose a new password",
      }),
    ).toBeVisible();

    const password = canvas.getByLabelText("New password");
    const confirmation = canvas.getByLabelText("Repeat the password");
    const save = canvas.getByRole("button", { name: "Save password" });
    const met = () =>
      [...canvasElement.querySelectorAll("#password-rules li")].map(
        (rule) => rule.getAttribute("data-met") === "true",
      );

    await expect(met()).toEqual([false, false, false]);
    await userEvent.type(password, "abcdefgh");
    await expect(met()).toEqual([true, false, false]);
    await expect(save).toBeDisabled();
    // Each rule says it in words too, for whoever does not see the mark or its colour.
    await expect(
      [...canvasElement.querySelectorAll("#password-rules li")].map(
        (rule) => rule.textContent,
      ),
    ).toEqual([
      "✓ At least 8 characters: met",
      "○ A number: not met",
      "○ An upper and a lower case letter: not met",
    ]);

    await userEvent.type(password, "1J");
    await expect(met()).toEqual([true, true, true]);
    await expect(save).toBeEnabled();

    await expect(password).toHaveAttribute("type", "password");
    const show = canvas.getByRole("button", { name: "Show the new password" });
    await userEvent.click(show);
    await expect(password).toHaveAttribute("type", "text");
    await expect(show).toHaveAttribute("aria-pressed", "true");
    // Each field has its own: showing one leaves the other as it was.
    await expect(confirmation).toHaveAttribute("type", "password");
    await userEvent.click(show);
    await expect(password).toHaveAttribute("type", "password");
    await userEvent.click(
      canvas.getByRole("button", { name: "Show the repeated password" }),
    );
    await expect(confirmation).toHaveAttribute("type", "text");

    await userEvent.type(confirmation, "abcdefgh1");
    await userEvent.click(save);
    await expect(
      await canvas.findByText("The two passwords differ"),
    ).toBeVisible();

    await userEvent.type(confirmation, "J");
    await userEvent.click(save);
    await expect(
      await canvas.findByRole("heading", {
        level: 1,
        name: "Password updated",
      }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "Continue to sign in" }),
    ).toHaveAttribute("href", "#sign-in");
  },
};

/** Behaviour check, not a usage example. A link that expired offers a new one. */
export const ExpiredLink: Story = {
  args: { linkExpired: true, forgotHref: "#ask-again" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByRole("heading", {
        level: 1,
        name: "This link has expired",
      }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "Request a new link" }),
    ).toHaveAttribute("href", "#ask-again");
    await expect(
      canvas.queryByLabelText("New password"),
    ).not.toBeInTheDocument();
  },
};

/** Behaviour check, not a usage example. */
export const FitsAPhone: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvasElement }) => {
    await within(canvasElement).findByRole("heading", {
      level: 1,
      name: "Choose a new password",
    });
    await expectNoHorizontalScroll();
  },
};
