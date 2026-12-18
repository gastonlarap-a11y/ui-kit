import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent, waitFor, within } from "storybook/test";

import {
  classNameArgType,
  variantArgType,
} from "../../../.storybook/arg-types.js";
import { Input } from "./input.js";

const meta = {
  title: "Atoms/Input",
  component: Input,
  args: { placeholder: "you@company.com" },
  argTypes: {
    size: variantArgType(
      ["sm", "md", "lg"],
      "Control height: 32, 36 or 44px. `md` is the default, and the same three steps " +
        "`Button`, `SelectTrigger` and `Toggle` use, so controls of one size line up in " +
        "a row.",
    ),
    onClear: {
      description:
        "Shows a clear button while the field has content. Controlled only — the " +
        "component reads `value` to know whether there is anything to clear.",
    },
    className: classNameArgType,
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Standalone. Inside a `Field` the label wiring is automatic — see the Field page. */
export const Default: Story = {
  render: (args) => (
    <label className="flex max-w-sm flex-col gap-1.5">
      <span className="text-sm font-medium text-fg">Work email</span>
      <Input {...args} />
    </label>
  ),
};

export const Disabled: Story = {
  render: (args) => (
    <label className="flex max-w-sm flex-col gap-1.5">
      <span className="text-sm font-medium text-fg">Work email</span>
      <Input {...args} disabled />
    </label>
  ),
};

export const AcceptsTypedText: Story = {
  render: Default.render,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText("Work email");
    await userEvent.type(input, "ada@example.com");
    await expect(input).toHaveValue("ada@example.com");
  },
};

const BRANDS = ["blue", "green", "purple"] as const;

/**
 * Every brand in both color schemes. The clear button is the part worth auditing: it
 * sits on the input surface and reads from the muted foreground.
 */
export const ThemeMatrix: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {(["light", "dark"] as const).map((scheme) => (
        <div key={scheme} className={scheme === "dark" ? "dark" : undefined}>
          <div
            data-testid={`row-${scheme}`}
            className="flex flex-wrap gap-4 rounded-lg bg-canvas p-4"
          >
            {BRANDS.map((brand) => (
              <label
                key={brand}
                data-theme={brand}
                className="flex w-44 flex-col gap-1.5"
              >
                <span className="text-sm font-medium text-fg">{`${scheme} ${brand}`}</span>
                <Input
                  value="ada@example.com"
                  onValueChange={() => {}}
                  onClear={() => {}}
                  clearLabel={`Clear ${scheme} ${brand}`}
                />
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      getComputedStyle(canvas.getByRole("button", { name: "Clear light blue" }))
        .color,
    ).not.toBe(
      getComputedStyle(canvas.getByRole("button", { name: "Clear dark blue" }))
        .color,
    );

    await expect(
      getComputedStyle(canvas.getByTestId("row-light")).backgroundColor,
    ).not.toBe(
      getComputedStyle(canvas.getByTestId("row-dark")).backgroundColor,
    );
  },
};

/**
 * Clearable. It is controlled on purpose: an uncontrolled input would need its own
 * state to know whether it is empty, and two sources of truth for one value is how a
 * form ends up out of sync with itself.
 */
function Clearable() {
  const [value, setValue] = useState("ada@example.com");

  return (
    <label className="flex max-w-sm flex-col gap-1.5">
      <span className="text-sm font-medium text-fg">Work email</span>
      <Input
        value={value}
        onValueChange={setValue}
        onClear={() => setValue("")}
        placeholder="you@company.com"
      />
    </label>
  );
}

export const WithClearButton: Story = {
  render: () => <Clearable />,
};

/**
 * Behaviour check, not a usage example.
 *
 * `className` styles the group, so a width narrows the whole control and the clear button
 * stays with it. It did not: the group was pinned to `w-full` while `className` went to
 * the field, so `<Input className="w-56" onClear={…} />` put the button at the far edge of
 * the page. The assertion is geometric because the bug was — every class involved was
 * correct on its own.
 */
export const ClearButtonStaysWithTheField: Story = {
  render: () => (
    <div className="w-96">
      <Input
        aria-label="Search"
        value="ada@example.com"
        onValueChange={() => undefined}
        onClear={() => undefined}
        className="w-56"
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByLabelText("Search");
    const clear = canvas.getByRole("button", { name: "Clear" });

    const group = field.closest('[data-slot="input-wrapper"]');
    if (!group) throw new Error("the input rendered no group");

    // The width lands on the group, not on some full-width ancestor of it.
    await expect(Math.round(group.getBoundingClientRect().width)).toBe(224);

    // And the button is inside that box rather than off at the container's edge.
    const box = group.getBoundingClientRect();
    const button = clear.getBoundingClientRect();
    await expect(button.right).toBeLessThanOrEqual(box.right);
    await expect(button.left).toBeGreaterThanOrEqual(box.left);
  },
};

/** A password that can be looked at before it is sent. */
export const RevealablePassword: Story = {
  render: () => (
    <label className="flex max-w-sm flex-col gap-1.5">
      <span className="text-sm font-medium text-fg">Password</span>
      <Input type="password" revealable autoComplete="current-password" />
    </label>
  ),
};

/**
 * Behaviour check, not a usage example.
 *
 * The button shows what was typed and hides it again. It is one toggle with one name:
 * `aria-pressed` says which way it is, and what was typed survives the switch. A field
 * that is not a password gets no such button, whatever it is asked.
 */
export const RevealShowsAndHidesWhatWasTyped: Story = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-3">
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-fg">Password</span>
        <Input type="password" revealable />
      </label>
      <Input type="password" aria-label="Plain password" />
      <Input type="email" revealable aria-label="Email" />
      <Input
        type="password"
        revealable
        revealLabel="Mostrar contraseña"
        disabled
        aria-label="Disabled password"
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByLabelText("Password");
    const reveal = canvas.getByRole("button", { name: "Show password" });

    await userEvent.type(field, "correct horse");
    await expect(field).toHaveAttribute("type", "password");
    await expect(reveal).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(reveal);
    await expect(field).toHaveAttribute("type", "text");
    await expect(reveal).toHaveAttribute("aria-pressed", "true");
    await expect(reveal).toHaveAccessibleName("Show password");
    await expect(field).toHaveValue("correct horse");

    // From the keyboard too: it is the next tab stop after the field.
    field.focus();
    await userEvent.tab();
    await expect(reveal).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(field).toHaveAttribute("type", "password");
    await expect(field).toHaveValue("correct horse");

    // The button sits inside the field's own box, at its end.
    const box = field
      .closest('[data-slot="input-wrapper"]')
      ?.getBoundingClientRect();
    if (!box) throw new Error("the input rendered no group");
    await expect(reveal.getBoundingClientRect().right).toBeLessThanOrEqual(
      box.right,
    );

    // Opt-in, and only for a password; the label is the consumer's to translate.
    await expect(canvas.getAllByRole("button")).toHaveLength(2);
    await expect(
      canvas.getByRole("button", { name: "Mostrar contraseña" }),
    ).toBeDisabled();
  },
};

/** Behaviour check, not a usage example. */
export const ClearEmptiesAndThenHidesItself: Story = {
  render: () => <Clearable />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Work email");

    await userEvent.click(canvas.getByRole("button", { name: "Clear" }));
    await expect(input).toHaveValue("");

    // Gone rather than present-but-inert: an empty control is one more thing for a
    // screen reader user to skip past for no reason.
    await waitFor(async () => {
      await expect(
        canvas.queryByRole("button", { name: "Clear" }),
      ).not.toBeInTheDocument();
    });
  },
};
