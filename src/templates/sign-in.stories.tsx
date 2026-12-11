import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { SignInPage } from "../../.storybook/templates/sign-in.js";
import source from "../../.storybook/templates/sign-in.tsx?raw";
import { expectNoHorizontalScroll } from "../../.storybook/template-story.js";

/**
 * Email and password, then a six-digit code. Copy the file below into your app and swap
 * the two `wait` calls for your auth API. Try a wrong password first: the error state is
 * part of the template.
 */
const meta = {
  title: "Templates/Sign in",
  component: SignInPage,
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
} satisfies Meta<typeof SignInPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/**
 * Behaviour check, not a usage example — kept out of the docs page. Runs in the green,
 * dark document so axe audits the page outside the default theme.
 *
 * Empty fields are refused with their own messages; a wrong password is rejected; the
 * right one leads to the code step; a full code signs in.
 */
export const SignsInWithASecondFactor: Story = {
  tags: ["!autodocs"],
  globals: { theme: "green", scheme: "dark" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("heading", { level: 1, name: "Sign in to Acme" }),
    ).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
    await expect(await canvas.findByText("Enter your email.")).toBeVisible();

    await userEvent.type(canvas.getByLabelText("Email"), "ada@example.com");
    await userEvent.type(canvas.getByLabelText("Password"), "wrong");
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
    await expect(
      await canvas.findByText("Incorrect email or password"),
    ).toBeVisible();

    await userEvent.clear(canvas.getByLabelText("Password"));
    await userEvent.type(canvas.getByLabelText("Password"), "demo1234");
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
    await expect(
      await canvas.findByRole("heading", { name: "Check your authenticator" }),
    ).toBeVisible();

    const firstDigit = canvas.getAllByRole("textbox")[0];
    if (!firstDigit) throw new Error("the code field rendered no inputs");
    await userEvent.click(firstDigit);
    await userEvent.keyboard("123456");
    await waitFor(
      () =>
        expect(
          canvas.getByRole("heading", { name: "You are signed in" }),
        ).toBeVisible(),
      { timeout: 3000 },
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
