import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { ForgotPasswordPage } from "../../site/templates/forgot-password.js";
import { expectNoHorizontalScroll } from "../../.storybook/template-story.js";

/**
 * Ask for a reset link by email. The answer never says whether the address has an
 * account; a request that fails does say so, and can be sent again.
 */
const meta = {
  title: "Templates/Forgot password",
  component: ForgotPasswordPage,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof ForgotPasswordPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/**
 * Behaviour check, not a usage example. Runs in the green, dark document so axe audits
 * the page outside the default theme.
 */
export const SendsALink: Story = {
  globals: { theme: "green", scheme: "dark" },
  args: { resetHref: "#the-link-in-the-email" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole("button", { name: "Send reset link" }),
    );
    await expect(await canvas.findByText("Enter your email.")).toBeVisible();

    // The request fails, says so, and the button now offers the retry.
    await userEvent.type(canvas.getByLabelText("Email"), "offline@example.com");
    await userEvent.click(
      canvas.getByRole("button", { name: "Send reset link" }),
    );
    await expect(
      await canvas.findByText("We could not send the email"),
    ).toBeVisible();

    await userEvent.clear(canvas.getByLabelText("Email"));
    await userEvent.type(canvas.getByLabelText("Email"), "ada@example.com");
    await userEvent.click(canvas.getByRole("button", { name: "Try again" }));
    await expect(
      await canvas.findByRole("heading", {
        level: 1,
        name: "Check your inbox",
      }),
    ).toBeVisible();
    // Worded so it is true whether or not the address is registered.
    await expect(
      canvas.getByText(/^If ada@example\.com has an account/),
    ).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "Open the link from the email" }),
    ).toHaveAttribute("href", "#the-link-in-the-email");

    await userEvent.click(
      canvas.getByRole("button", { name: "Use a different email" }),
    );
    await expect(
      await canvas.findByRole("heading", {
        level: 1,
        name: "Reset your password",
      }),
    ).toBeVisible();
    await expect(canvas.queryByRole("alert")).not.toBeInTheDocument();
  },
};

/** Behaviour check, not a usage example. */
export const FitsAPhone: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: async () => {
    await expectNoHorizontalScroll();
  },
};
