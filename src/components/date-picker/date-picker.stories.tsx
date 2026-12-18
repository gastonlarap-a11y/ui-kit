import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import {
  classNameArgType,
  variantArgType,
} from "../../../.storybook/arg-types.js";
import {
  expectBrandsDiffer,
  expectSchemesDiffer,
  readPerBrand,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { DatePicker } from "./date-picker.js";

/**
 * Every story pins `today` and where the week starts: a test that read the clock would
 * pass in March and fail in April.
 */
const meta = {
  title: "Molecules/DatePicker",
  component: DatePicker,
  argTypes: {
    className: classNameArgType,
    size: variantArgType(["sm", "md", "lg"], "Control height."),
  },
  args: { today: "2026-03-14", weekStartsOn: 1 },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

const body = () => within(document.body);

const panel = () => body().findByRole("dialog", { name: "Choose a date" });

function dayIn(root: HTMLElement, date: string) {
  const found = root.querySelector<HTMLElement>(`[data-date="${date}"]`);
  if (!found) throw new Error(`no ${date} in the month shown`);
  return found;
}

const focusIsOn = (root: HTMLElement, date: string) =>
  waitFor(() => expect(dayIn(root, date)).toHaveFocus());

/** A story ends at rest: the panel has left, not started to leave. */
const panelIsGone = () =>
  waitFor(() => expect(body().queryByRole("dialog")).not.toBeInTheDocument());

export const Default: Story = {
  args: { name: "due", onValueChange: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole("button", { name: "Pick a date" });
    await expect(field).toHaveAttribute("data-slot", "date-picker");
    const sent = canvasElement.querySelector<HTMLInputElement>(
      'input[type="hidden"][name="due"]',
    );
    await expect(sent).toHaveValue("");

    await userEvent.click(field);
    const dialog = await panel();
    await expect(field).toHaveAttribute("aria-expanded", "true");
    // The focus lands on a day — today, with nothing picked — not on a month button.
    await focusIsOn(dialog, "2026-03-14");

    await userEvent.click(
      within(dialog).getByRole("button", { name: "Friday, March 20, 2026" }),
    );
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await expect(args.onValueChange).toHaveBeenCalledWith("2026-03-20");
    await panelIsGone();
    await expect(field).toHaveTextContent("March 20, 2026");
    await expect(field).toHaveAccessibleName("March 20, 2026");
    await expect(sent).toHaveValue("2026-03-20");
    await waitFor(() => expect(field).toHaveFocus());
  },
};

/**
 * The whole trip without a pointer: Enter opens on the picked day, the arrows move,
 * Enter picks and hands the focus back; Escape closes and changes nothing.
 */
export const KeyboardPicksAndEscapeLeavesIt: Story = {
  args: { defaultValue: "2026-03-14", onValueChange: fn() },
  play: async ({ args, canvasElement }) => {
    const field = within(canvasElement).getByRole("button");
    await userEvent.tab();
    await expect(field).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    let dialog = await panel();
    await focusIsOn(dialog, "2026-03-14");
    await userEvent.keyboard("{ArrowDown}");
    await focusIsOn(dialog, "2026-03-21");
    await userEvent.keyboard("{Enter}");
    await expect(args.onValueChange).toHaveBeenCalledWith("2026-03-21");
    await panelIsGone();
    await expect(field).toHaveTextContent("March 21, 2026");
    await waitFor(() => expect(field).toHaveFocus());

    await userEvent.keyboard("{Enter}");
    dialog = await panel();
    await focusIsOn(dialog, "2026-03-21");
    await userEvent.keyboard("{ArrowRight}");
    await focusIsOn(dialog, "2026-03-22");
    await userEvent.keyboard("{Escape}");
    await panelIsGone();
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await expect(field).toHaveTextContent("March 21, 2026");
    await waitFor(() => expect(field).toHaveFocus());
  },
};

/**
 * A field with a visible label is named by the label and the day it holds, so both are
 * read and both can be spoken. `locale` and `formatDate` decide how the day is written.
 */
export const NamedByItsLabel: Story = {
  args: { defaultValue: "2026-03-14" },
  render: (args) => (
    <div className="flex flex-col items-start gap-4">
      <div className="flex flex-col items-start gap-1.5">
        <span id="due-label" className="text-(length:--ui-text-sm) text-fg">
          Due date
        </span>
        <DatePicker {...args} aria-labelledby="due-label" />
      </div>
      <div lang="es" className="flex flex-col items-start gap-1.5">
        <span id="vence-label" className="text-(length:--ui-text-sm) text-fg">
          Vence
        </span>
        <DatePicker {...args} aria-labelledby="vence-label" locale="es" />
      </div>
      <div className="flex flex-col items-start gap-1.5">
        <span id="iso-label" className="text-(length:--ui-text-sm) text-fg">
          As it is sent
        </span>
        <DatePicker
          {...args}
          aria-labelledby="iso-label"
          formatDate={(date) => date}
        />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("button", { name: "Due date March 14, 2026" }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: "Vence 14 de marzo de 2026" }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: "As it is sent 2026-03-14" }),
    ).toBeVisible();
  },
};

/** `min`, `max` and `isDateDisabled` reach the calendar the field opens. */
export const PassesItsLimitsToTheCalendar: Story = {
  args: {
    defaultValue: "2026-03-12",
    min: "2026-03-10",
    max: "2026-03-20",
    isDateDisabled: (date) => date === "2026-03-13",
    onValueChange: fn(),
  },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button"));
    const dialog = await panel();
    await focusIsOn(dialog, "2026-03-12");
    for (const refused of ["2026-03-09", "2026-03-13", "2026-03-21"]) {
      const day = dayIn(dialog, refused);
      await expect(day).toHaveAttribute("aria-disabled", "true");
      await userEvent.click(day);
    }
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await expect(
      within(dialog).getByRole("button", { name: "Previous month" }),
    ).toHaveAttribute("aria-disabled", "true");
    await expect(
      within(dialog).getByRole("button", { name: "Next month" }),
    ).toHaveAttribute("aria-disabled", "true");

    await userEvent.click(dayIn(dialog, "2026-03-16"));
    await expect(args.onValueChange).toHaveBeenCalledWith("2026-03-16");
    await panelIsGone();
  },
};

export const InvalidAndDisabled: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-4">
      <DatePicker {...args} placeholder="Plain" />
      <DatePicker {...args} placeholder="Refused" invalid />
      <DatePicker {...args} placeholder="Not now" disabled />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const plain = canvas.getByRole("button", { name: "Plain" });
    const refused = canvas.getByRole("button", { name: "Refused" });
    await expect(refused).toHaveAttribute("aria-invalid", "true");
    await expect(plain).not.toHaveAttribute("aria-invalid");
    // The refusal is drawn on the field's own boundary, in the danger colour.
    const probe = document.createElement("span");
    probe.className = "border-danger";
    canvasElement.append(probe);
    const danger = getComputedStyle(probe).borderTopColor;
    probe.remove();
    await expect(getComputedStyle(refused).borderTopColor).toBe(danger);
    await expect(getComputedStyle(plain).borderTopColor).not.toBe(danger);

    const disabled = canvas.getByRole("button", { name: "Not now" });
    await expect(disabled).toBeDisabled();
    await userEvent.click(disabled, { pointerEventsCheck: 0 });
    await expect(body().queryByRole("dialog")).not.toBeInTheDocument();
  },
};

/**
 * The calendar is portalled and follows the document's theme, so the matrix audits the
 * field in the six combinations and leaves the panel to the stories above.
 */
export const ThemeMatrix: Story = {
  render: (args) => (
    <ThemeMatrixGrid>
      {() => <DatePicker {...args} defaultValue="2026-03-14" />}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const fieldIn = (cell: HTMLElement) => within(cell).getByRole("button");
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "light", fieldIn, "borderTopColor"),
    );
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "dark", fieldIn, "borderTopColor"),
    );
    await expectSchemesDiffer(canvasElement);
  },
};
