import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { BillingPage } from "../../site/templates/billing.js";
import { expectNoHorizontalScroll } from "../../.storybook/template-story.js";

/**
 * Plan, usage, payment method, billing details and invoices on one page. Copy the file
 * into your app, swap `wait` for your billing API and the card list for your payment
 * provider's own form.
 */
const meta = {
  title: "Templates/Billing",
  component: BillingPage,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof BillingPage>;

export default meta;
type Story = StoryObj<typeof meta>;

const loaded = (canvasElement: HTMLElement) =>
  within(canvasElement).findByRole(
    "heading",
    { level: 1, name: "Billing" },
    { timeout: 3000 },
  );

export const Default: Story = {
  play: async ({ canvasElement }) => {
    await loaded(canvasElement);
    // The chart of charges is also a table: nothing for three months, then what each invoice below says.
    const spend = within(canvasElement).getByRole("table", {
      name: "Charges per month, last 6 months",
    });
    await expect(
      within(spend).getByRole("row", { name: "Nov $0.00" }),
    ).toBeInTheDocument();
    await expect(
      within(spend).getByRole("row", { name: "Mar $24.00" }),
    ).toBeInTheDocument();
    await expect(
      canvasElement.querySelectorAll('[data-slot="chart-bar"]'),
    ).toHaveLength(3);
  },
};

/**
 * Behaviour check, not a usage example. Runs in the green, dark document so axe audits
 * the page outside the default theme.
 *
 * The period toggle reprices every plan; an upgrade applies at once and moves the usage
 * limits; a downgrade asks first; a plan too small for what is used cannot be chosen and
 * says why. A declined card leaves the one on file; another replaces it. Details are
 * edited into the page, and an invoice downloads.
 */
export const ChangesPlanCardAndDetails: Story = {
  globals: { theme: "green", scheme: "dark" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    await expect(canvasElement.querySelector("main")).toHaveAttribute(
      "aria-busy",
      "true",
    );
    await loaded(canvasElement);
    const plan = (name: string) =>
      within(canvas.getByRole("group", { name: `${name} plan` }));
    const current = () =>
      canvasElement.querySelector("[data-slot=current-plan]")?.textContent;

    await expect(current()).toBe("Pro");
    await expect(
      canvas.getByRole("progressbar", { name: "Seats: 12 of 20" }),
    ).toBeVisible();
    await expect(
      plan("Pro").getByRole("button", { name: "Your plan" }),
    ).toBeDisabled();

    // Free cannot hold what the team uses: disabled, with the reason attached.
    const free = plan("Free").getByRole("button", {
      name: "Downgrade to Free",
    });
    await expect(free).toBeDisabled();
    await expect(free).toHaveAccessibleDescription(
      /You use 12 seats and 34 GB/,
    );

    // The period reprices every plan, and offers the switch on the current one.
    await expect(plan("Business").getByText("$60.00")).toBeVisible();
    await userEvent.click(
      canvas.getByRole("button", { name: "Yearly, 2 months free" }),
    );
    await expect(plan("Business").getByText("$600.00")).toBeVisible();
    await expect(
      plan("Pro").getByRole("button", { name: "Switch to yearly billing" }),
    ).toBeEnabled();
    await userEvent.click(canvas.getByRole("button", { name: "Monthly" }));
    // Pressing the active period again keeps it: one is always chosen.
    await userEvent.click(canvas.getByRole("button", { name: "Monthly" }));
    await expect(
      canvas.getByRole("button", { name: "Monthly" }),
    ).toHaveAttribute("aria-pressed", "true");

    // An upgrade applies at once and moves the limits.
    await userEvent.click(
      plan("Business").getByRole("button", { name: "Upgrade to Business" }),
    );
    await waitFor(() => expect(current()).toBe("Business"));
    await expect(
      canvas.getByRole("progressbar", { name: "Seats: 12 of 100" }),
    ).toBeVisible();

    // A downgrade asks first: cancelled keeps the plan, confirmed changes it.
    await userEvent.click(
      plan("Pro").getByRole("button", { name: "Downgrade to Pro" }),
    );
    const question = within(
      await body.findByRole("alertdialog", { name: "Downgrade to Pro?" }),
    );
    await userEvent.click(question.getByRole("button", { name: "Cancel" }));
    await waitFor(() =>
      expect(body.queryByRole("alertdialog")).not.toBeInTheDocument(),
    );
    await expect(current()).toBe("Business");
    await userEvent.click(
      plan("Pro").getByRole("button", { name: "Downgrade to Pro" }),
    );
    await userEvent.click(
      within(await body.findByRole("alertdialog")).getByRole("button", {
        name: "Downgrade to Pro",
      }),
    );
    await waitFor(() => expect(current()).toBe("Pro"));

    // A declined card says so and leaves the one on file.
    const onFile = () =>
      canvasElement.querySelector("[data-slot=payment-method]")?.textContent;
    await userEvent.click(canvas.getByRole("button", { name: "Replace card" }));
    const cards = within(
      await body.findByRole("dialog", { name: "Replace card" }),
    );
    const use = cards.getByRole("button", { name: "Use this card" });
    await expect(use).toBeDisabled();
    await userEvent.click(
      cards.getByRole("radio", { name: /Visa ending in 0002/ }),
    );
    await userEvent.click(use);
    await waitFor(() =>
      expect(cards.getByText("The card was declined")).toBeVisible(),
    );
    await expect(onFile()).toBe("Visa ending in 4242");
    await userEvent.click(
      cards.getByRole("radio", { name: "Mastercard ending in 5555" }),
    );
    await userEvent.click(use);
    await waitFor(() => expect(onFile()).toBe("Mastercard ending in 5555"));
    await expect(canvas.getByText("Expires 11/2027")).toBeVisible();

    // Details are edited into the page.
    await userEvent.click(canvas.getByRole("button", { name: "Edit details" }));
    const edit = within(
      await body.findByRole("dialog", { name: "Edit billing details" }),
    );
    await userEvent.clear(edit.getByLabelText("Company"));
    await userEvent.click(edit.getByRole("button", { name: "Save details" }));
    await waitFor(() =>
      expect(edit.getByText("Enter the company name.")).toBeVisible(),
    );
    await userEvent.type(edit.getByLabelText("Company"), "Difference Works");
    await userEvent.click(edit.getByRole("button", { name: "Save details" }));
    await expect(await canvas.findByText("Difference Works")).toBeVisible();

    // An invoice downloads, and the page says which file.
    await userEvent.click(
      canvas.getByRole("button", { name: "Download invoice #1041" }),
    );
    // The toast fades in: it is in the document before it can be seen.
    await waitFor(() =>
      expect(body.getByText("Downloaded invoice-1041.txt")).toBeVisible(),
    );
  },
};

/**
 * Behaviour check, not a usage example. A load that fails says nothing was charged; the
 * retry shows the page.
 */
export const RetriesAFailedLoad: Story = {
  args: { loadFails: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByText(
        "We could not load your billing",
        {},
        { timeout: 3000 },
      ),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Try again" }));
    await loaded(canvasElement);
    await expect(canvas.queryByRole("alert")).not.toBeInTheDocument();
  },
};

/** Behaviour check, not a usage example. An account that has never been charged. */
export const WithNoInvoices: Story = {
  args: { initialInvoices: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await loaded(canvasElement);
    await expect(
      canvas.getByRole("heading", { name: "No invoices yet" }),
    ).toBeVisible();
    await expect(
      canvas.queryByRole("table", { name: "Invoices" }),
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
