import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { SignUpPage } from "../../site/templates/sign-up.js";
import { expectNoHorizontalScroll } from "../../.storybook/template-story.js";

/**
 * Name, email, password and the terms, then "check your inbox". Copy the file into your
 * app and swap the `wait` calls for your auth API.
 */
const meta = {
  title: "Templates/Sign up",
  component: SignUpPage,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof SignUpPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/**
 * Behaviour check, not a usage example. Runs in the green, dark document so axe audits
 * the page outside the default theme.
 *
 * An empty form is refused field by field, terms included; an address that is taken says
 * so; a free one leads to the inbox step, where resending answers and then waits, and
 * starting over brings the form back.
 */
export const CreatesAnAccount: Story = {
  globals: { theme: "green", scheme: "dark" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const submit = () =>
      userEvent.click(canvas.getByRole("button", { name: "Create account" }));

    await submit();
    await expect(await canvas.findByText("Enter your name.")).toBeVisible();
    await expect(canvas.getByText("Enter your email.")).toBeVisible();
    await expect(canvas.getByText("Choose a password.")).toBeVisible();
    await expect(
      canvas.getByText("Accept the terms to continue."),
    ).toBeVisible();

    await userEvent.type(canvas.getByLabelText("Full name"), "Ada Lovelace");
    await userEvent.type(
      canvas.getByLabelText("Work email"),
      "taken@example.com",
    );
    await userEvent.type(canvas.getByLabelText("Password"), "short");
    await userEvent.click(canvas.getByRole("checkbox"));
    await submit();
    await expect(
      await canvas.findByText("Use at least 8 characters."),
    ).toBeVisible();

    await userEvent.type(canvas.getByLabelText("Password"), "-but-longer");
    await submit();
    await expect(
      await canvas.findByText("That email already has an account"),
    ).toBeVisible();

    await userEvent.clear(canvas.getByLabelText("Work email"));
    await userEvent.type(
      canvas.getByLabelText("Work email"),
      "ada@example.com",
    );
    await submit();
    await expect(
      await canvas.findByRole("heading", {
        level: 1,
        name: "Check your inbox",
      }),
    ).toBeVisible();
    await expect(canvas.getByText(/ada@example\.com/)).toBeVisible();

    // Resending answers, then holds the button back for a while.
    await userEvent.click(canvas.getByRole("button", { name: "Resend email" }));
    await expect(await canvas.findByText(/^Sent again\./)).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: /^Resend in \d+s$/ }),
    ).toBeDisabled();

    await userEvent.click(
      canvas.getByRole("button", { name: "Use a different email" }),
    );
    await expect(
      await canvas.findByRole("heading", {
        level: 1,
        name: "Create your account",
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
