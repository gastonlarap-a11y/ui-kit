import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { classNameArgType } from "../../../.storybook/arg-types.js";
import {
  expectBrandsDiffer,
  expectSchemesDiffer,
  readPerBrand,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { Radio, RadioCard, RadioGroup } from "./radio.js";

const meta = {
  title: "Molecules/RadioGroup",
  component: RadioGroup,
  argTypes: { className: classNameArgType },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <RadioGroup {...args} name="plan" defaultValue="pro">
      <label className="flex items-center gap-2 text-sm text-fg">
        <Radio value="free" />
        <span>Free</span>
      </label>
      <label className="flex items-center gap-2 text-sm text-fg">
        <Radio value="pro" />
        <span>Pro</span>
      </label>
      <label className="flex items-center gap-2 text-sm text-fg">
        <Radio value="enterprise" />
        <span>Enterprise</span>
      </label>
    </RadioGroup>
  ),
};

export const WithDisabledOption: Story = {
  render: (args) => (
    <RadioGroup {...args} name="tier" defaultValue="standard">
      <label className="flex items-center gap-2 text-sm text-fg">
        <Radio value="standard" />
        <span>Standard</span>
      </label>
      <label className="flex items-center gap-2 text-sm text-fg">
        <Radio value="priority" disabled />
        <span>Priority — not available on your plan</span>
      </label>
    </RadioGroup>
  ),
};

export const ArrowKeysMoveBetweenOptions: Story = {
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const pro = canvas.getByRole("radio", { name: "Pro" });
    await expect(pro).toBeChecked();

    // Roving focus is the whole point of a group: one tab stop, arrows to choose.
    pro.focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(
      canvas.getByRole("radio", { name: "Enterprise" }),
    ).toBeChecked();
    await expect(pro).not.toBeChecked();
  },
};

/** Each option as a card, for a choice whose options deserve a sentence each. */
export const Cards: Story = {
  render: (args) => (
    <RadioGroup
      {...args}
      name="storage"
      defaultValue="device"
      aria-label="Where your library lives"
      className="grid max-w-xl gap-3 sm:grid-cols-3"
    >
      <RadioCard value="device">
        <span>This device</span>
        <span className="text-fg-muted">Nothing leaves the computer.</span>
      </RadioCard>
      <RadioCard value="server">
        <span>Your server</span>
        <span className="text-fg-muted">Synced with an address you run.</span>
      </RadioCard>
      <RadioCard value="cloud" disabled>
        <span>Cloud</span>
        <span className="text-fg-muted">Not available on this plan.</span>
      </RadioCard>
    </RadioGroup>
  ),
};

/**
 * Behaviour check, not a usage example.
 *
 * The card is the target and the text is the name: pressing anywhere on it selects its
 * radio, the selected card wears the accent, the arrows still move the choice, and a
 * disabled card takes neither.
 */
export const TheWholeCardSelects: Story = {
  render: Cards.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const radio = (name: RegExp) => canvas.getByRole("radio", { name });
    const card = (name: RegExp) => {
      const found = radio(name).closest<HTMLElement>(
        '[data-slot="radio-card"]',
      );
      if (!found) throw new Error(`no card around ${name}`);
      return found;
    };
    const border = (name: RegExp) =>
      getComputedStyle(card(name)).borderTopColor;

    // The description is part of the name, since it is inside the label.
    await expect(radio(/This device/)).toBeChecked();
    const chosen = border(/This device/);
    await expect(chosen).not.toBe(border(/Your server/));

    await userEvent.click(canvas.getByText("Synced with an address you run."));
    await expect(radio(/Your server/)).toBeChecked();
    await expect(radio(/This device/)).not.toBeChecked();
    await waitFor(() => expect(border(/Your server/)).toBe(chosen));

    // One tab stop, arrows to choose; the disabled card is skipped.
    radio(/Your server/).focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(radio(/This device/)).toBeChecked();

    await userEvent.click(card(/Cloud/), { pointerEventsCheck: 0 });
    await expect(radio(/Cloud/)).not.toBeChecked();
    // Faded once each: the radio, and what the card says. Not the card over both.
    const said = card(/Cloud/).querySelector(
      '[data-slot="radio-card-content"]',
    );
    if (!said) throw new Error("the card rendered no content");
    await expect(getComputedStyle(said).opacity).toBe("0.5");
    await expect(getComputedStyle(radio(/Cloud/)).opacity).toBe("0.5");
    await expect(getComputedStyle(card(/Cloud/)).opacity).toBe("1");
    await expect(border(/Cloud/)).not.toBe(border(/Your server/));
  },
};

/**
 * The selected radio is the only place `--ui-accent-fg` is painted as a shape rather
 * than as text: the inner dot is `bg-accent-fg` on `bg-accent`. If that pair ever
 * collapses the control still looks checked to a sighted user at a glance, so nothing
 * short of comparing the two computed colours catches it.
 */
export const ThemeMatrix: Story = {
  render: (args) => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <>
          <RadioGroup {...args} name={`${scheme}-${brand}`} defaultValue="on">
            <label className="flex items-center gap-2 text-sm text-fg">
              <Radio value="on" />
              <span>on</span>
            </label>
            <label className="flex items-center gap-2 text-sm text-fg">
              <Radio value="off" />
              <span>off</span>
            </label>
          </RadioGroup>
          <RadioGroup
            name={`${scheme}-${brand}-card`}
            defaultValue="card"
            aria-label={`${scheme} ${brand} card`}
          >
            <RadioCard value="card">card</RadioCard>
          </RadioGroup>
        </>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const selected = (cell: HTMLElement) =>
      within(cell).getByRole("radio", { name: "on" });

    await expectBrandsDiffer(
      readPerBrand(canvasElement, "light", selected, "backgroundColor"),
    );
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "dark", selected, "backgroundColor"),
    );

    // The dot must stay a different colour from the fill it sits on.
    for (const scheme of ["light", "dark"] as const) {
      const radio = selected(
        within(canvasElement).getByTestId(`cell-${scheme}-blue`),
      );
      const dot = radio.querySelector('[data-slot="radio-indicator"]');
      if (!dot) throw new Error("the selected radio rendered no indicator");
      await expect(getComputedStyle(dot).backgroundColor).not.toBe(
        getComputedStyle(radio).backgroundColor,
      );
    }

    // The selected card wears the accent on its border: one colour per brand.
    await expectBrandsDiffer(
      readPerBrand(
        canvasElement,
        "light",
        (cell) => {
          const card = cell.querySelector('[data-slot="radio-card"]');
          if (!card) throw new Error("the matrix cell rendered no card");
          return card;
        },
        "borderTopColor",
      ),
    );

    await expectSchemesDiffer(canvasElement);
  },
};
