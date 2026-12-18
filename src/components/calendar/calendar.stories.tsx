import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { classNameArgType } from "../../../.storybook/arg-types.js";
import {
  expectBrandsDiffer,
  expectSchemesDiffer,
  readPerBrand,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { Calendar } from "./calendar.js";

/**
 * Every story pins `today` and where the week starts: a test that read the clock would
 * pass in March and fail in April.
 */
const meta = {
  title: "Molecules/Calendar",
  component: Calendar,
  argTypes: { className: classNameArgType },
  args: { today: "2026-03-14", weekStartsOn: 1 },
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

function dayIn(root: HTMLElement, date: string) {
  const found = root.querySelector<HTMLElement>(`[data-date="${date}"]`);
  if (!found) throw new Error(`no ${date} in the month shown`);
  return found;
}

const selectedIn = (root: HTMLElement) =>
  [...root.querySelectorAll('[role="gridcell"][aria-selected="true"]')].map(
    (cell) => cell.querySelector("[data-date]")?.getAttribute("data-date"),
  );

/** Three stops lead into the grid: the two month buttons, then the one day in the tab order. */
async function tabIntoTheGrid(root: HTMLElement, date: string) {
  await userEvent.tab();
  await userEvent.tab();
  await userEvent.tab();
  await expect(dayIn(root, date)).toHaveFocus();
}

const focusIsOn = (root: HTMLElement, date: string) =>
  waitFor(() => expect(dayIn(root, date)).toHaveFocus());

export const Default: Story = {
  args: { onValueChange: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const grid = canvas.getByRole("grid", { name: "March 2026" });
    await expect(within(grid).getAllByRole("gridcell")).toHaveLength(42);
    await expect(
      within(grid)
        .getAllByRole("columnheader")
        .map((header) => header.textContent),
    ).toEqual(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]);
    // The week starts on a Monday here, so the grid opens on the last one of February.
    await expect(
      grid.querySelector("[data-date]")?.getAttribute("data-date"),
    ).toBe("2026-02-23");

    // With nothing picked, today is marked and is the one day in the tab order.
    const today = canvas.getByRole("button", {
      name: "Saturday, March 14, 2026",
    });
    await expect(today).toHaveAttribute("aria-current", "date");
    await expect(today).toHaveAttribute("tabindex", "0");
    await expect(grid.querySelectorAll('[tabindex="0"]')).toHaveLength(1);
    await expect(selectedIn(canvasElement)).toEqual([]);

    await userEvent.click(
      canvas.getByRole("button", { name: "Friday, March 20, 2026" }),
    );
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await expect(args.onValueChange).toHaveBeenCalledWith("2026-03-20");
    await expect(selectedIn(canvasElement)).toEqual(["2026-03-20"]);
    await expect(dayIn(canvasElement, "2026-03-20")).toHaveAttribute(
      "tabindex",
      "0",
    );

    // The month buttons turn the page and keep the focus they have.
    const next = canvas.getByRole("button", { name: "Next month" });
    await userEvent.click(next);
    await expect(
      canvas.getByRole("grid", { name: "April 2026" }),
    ).toBeVisible();
    await expect(next).toHaveFocus();
    await userEvent.click(
      canvas.getByRole("button", { name: "Previous month" }),
    );
    await expect(
      canvas.getByRole("grid", { name: "March 2026" }),
    ).toBeVisible();
  },
};

/**
 * The grid is one tab stop, and from there every day of any year is a few keys away.
 */
export const KeyboardMovesByDayWeekMonthAndYear: Story = {
  args: { defaultValue: "2026-03-14", onValueChange: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await tabIntoTheGrid(canvasElement, "2026-03-14");

    await userEvent.keyboard("{ArrowRight}");
    await focusIsOn(canvasElement, "2026-03-15");
    await userEvent.keyboard("{ArrowLeft}");
    await focusIsOn(canvasElement, "2026-03-14");
    await userEvent.keyboard("{ArrowDown}");
    await focusIsOn(canvasElement, "2026-03-21");
    await userEvent.keyboard("{ArrowUp}");
    await focusIsOn(canvasElement, "2026-03-14");

    // The ends of the week, which starts on a Monday here.
    await userEvent.keyboard("{Home}");
    await focusIsOn(canvasElement, "2026-03-09");
    await userEvent.keyboard("{End}");
    await focusIsOn(canvasElement, "2026-03-15");

    await userEvent.keyboard("{PageDown}");
    await focusIsOn(canvasElement, "2026-04-15");
    await expect(
      canvas.getByRole("grid", { name: "April 2026" }),
    ).toBeVisible();
    await userEvent.keyboard("{PageUp}");
    await focusIsOn(canvasElement, "2026-03-15");

    await userEvent.keyboard("{Shift>}{PageDown}{/Shift}");
    await focusIsOn(canvasElement, "2027-03-15");
    await expect(
      canvas.getByRole("grid", { name: "March 2027" }),
    ).toBeVisible();
    await userEvent.keyboard("{Shift>}{PageUp}{/Shift}");
    await focusIsOn(canvasElement, "2026-03-15");

    // An arrow walks out of the month, and the month follows.
    await userEvent.keyboard("{ArrowUp}{ArrowUp}{ArrowUp}");
    await focusIsOn(canvasElement, "2026-02-22");
    await expect(
      canvas.getByRole("grid", { name: "February 2026" }),
    ).toBeVisible();
    await expect(
      canvasElement.querySelectorAll('[role="grid"] [tabindex="0"]'),
    ).toHaveLength(1);

    // Moving picked nothing; Enter does.
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await userEvent.keyboard("{Enter}");
    await expect(args.onValueChange).toHaveBeenCalledWith("2026-02-22");
    await expect(selectedIn(canvasElement)).toEqual(["2026-02-22"]);
  },
};

/**
 * Two picks make a span, and it is reported once, earliest day first, whichever end
 * was picked first. Between the two picks the span is drawn under the pointer.
 */
export const PicksARange: Story = {
  args: { mode: "range", onValueChange: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("grid")).toHaveAttribute(
      "aria-multiselectable",
      "true",
    );

    await userEvent.click(dayIn(canvasElement, "2026-03-10"));
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await expect(selectedIn(canvasElement)).toEqual(["2026-03-10"]);

    await userEvent.hover(dayIn(canvasElement, "2026-03-13"));
    await expect(selectedIn(canvasElement)).toEqual([
      "2026-03-10",
      "2026-03-11",
      "2026-03-12",
      "2026-03-13",
    ]);
    const cellOf = (date: string) => dayIn(canvasElement, date).parentElement;
    await expect(cellOf("2026-03-10")).toHaveAttribute("data-range-start");
    await expect(cellOf("2026-03-11")).toHaveAttribute("data-in-range");
    await expect(cellOf("2026-03-13")).toHaveAttribute("data-range-end");

    await userEvent.click(dayIn(canvasElement, "2026-03-13"));
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await expect(args.onValueChange).toHaveBeenLastCalledWith({
      start: "2026-03-10",
      end: "2026-03-13",
    });

    // Picked backwards, with the keyboard: the later day first, then five days back.
    await userEvent.click(dayIn(canvasElement, "2026-03-20"));
    await expect(selectedIn(canvasElement)).toEqual(["2026-03-20"]);
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}{ArrowLeft}");
    await focusIsOn(canvasElement, "2026-03-17");
    await expect(selectedIn(canvasElement)).toEqual([
      "2026-03-17",
      "2026-03-18",
      "2026-03-19",
      "2026-03-20",
    ]);
    await userEvent.keyboard("{Enter}");
    await expect(args.onValueChange).toHaveBeenCalledTimes(2);
    await expect(args.onValueChange).toHaveBeenLastCalledWith({
      start: "2026-03-17",
      end: "2026-03-20",
    });
    await userEvent.unhover(dayIn(canvasElement, "2026-03-17"));
  },
};

const isWeekend = (date: string) =>
  [0, 6].includes(new Date(`${date}T00:00:00Z`).getUTCDay());

/**
 * A day outside `min` and `max`, or one `isDateDisabled` refuses, is not picked by a
 * click or by Enter, and the calendar does not turn to a month with no day on offer.
 */
export const BoundsAndDisabledDays: Story = {
  args: {
    defaultValue: "2026-03-06",
    min: "2026-03-05",
    max: "2026-04-20",
    isDateDisabled: isWeekend,
    onValueChange: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const previous = canvas.getByRole("button", { name: "Previous month" });
    const next = canvas.getByRole("button", { name: "Next month" });
    await expect(previous).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(previous);
    await expect(
      canvas.getByRole("grid", { name: "March 2026" }),
    ).toBeVisible();

    for (const refused of ["2026-03-04", "2026-03-07"]) {
      const day = dayIn(canvasElement, refused);
      await expect(day).toHaveAttribute("aria-disabled", "true");
      await userEvent.click(day);
    }
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await expect(selectedIn(canvasElement)).toEqual(["2026-03-06"]);

    // The keyboard reaches a day that is refused, and stops at the first one on offer.
    await userEvent.click(dayIn(canvasElement, "2026-03-06"));
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await userEvent.keyboard("{ArrowRight}");
    await focusIsOn(canvasElement, "2026-03-07");
    await userEvent.keyboard("{Enter}");
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
    await focusIsOn(canvasElement, "2026-03-05");
    await userEvent.keyboard("{ArrowLeft}{PageUp}");
    await expect(dayIn(canvasElement, "2026-03-05")).toHaveFocus();
    await expect(
      canvas.getByRole("grid", { name: "March 2026" }),
    ).toBeVisible();

    await userEvent.click(next);
    await expect(
      canvas.getByRole("grid", { name: "April 2026" }),
    ).toBeVisible();
    await expect(next).toHaveAttribute("aria-disabled", "true");
    await expect(previous).not.toHaveAttribute("aria-disabled");
  },
};

/**
 * `locale` writes the month, the weekdays and each day's name; `weekStartsOn` says
 * where the week begins, whatever the locale would have said.
 */
export const SpeaksTheLocale: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-8">
      <div lang="es" data-testid="spanish">
        <Calendar
          {...args}
          locale="es"
          previousLabel="Mes anterior"
          nextLabel="Mes siguiente"
        />
      </div>
      <div data-testid="sunday-first">
        <Calendar {...args} weekStartsOn={0} />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const spanish = within(canvas.getByTestId("spanish"));
    const grid = spanish.getByRole("grid", { name: "marzo de 2026" });
    await expect(
      within(grid)
        .getAllByRole("columnheader")
        .map((header) => header.textContent),
    ).toEqual(["lun", "mar", "mié", "jue", "vie", "sáb", "dom"]);
    await expect(
      spanish.getByRole("button", { name: "sábado, 14 de marzo de 2026" }),
    ).toHaveAttribute("aria-current", "date");
    await expect(
      spanish.getByRole("button", { name: "Mes siguiente" }),
    ).toBeVisible();

    const sundayFirst = canvas.getByTestId("sunday-first");
    await expect(
      within(sundayFirst)
        .getAllByRole("columnheader")
        .map((header) => header.textContent),
    ).toEqual(["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);
    // March 2026 starts on a Sunday, so this grid opens on the 1st.
    await expect(
      sundayFirst.querySelector("[data-date]")?.getAttribute("data-date"),
    ).toBe("2026-03-01");
  },
};

/**
 * A controlled calendar shows the value it is given: a pick is reported and nothing
 * changes until the owner says so.
 */
export const ShowsTheValueItIsGiven: Story = {
  args: { value: "2026-03-14", onValueChange: fn() },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(dayIn(canvasElement, "2026-03-20"));
    await expect(args.onValueChange).toHaveBeenCalledWith("2026-03-20");
    await expect(selectedIn(canvasElement)).toEqual(["2026-03-14"]);
  },
};

/** Under `dir="rtl"` the days run right to left, and so do the arrows. */
export const MirrorsUnderRtl: Story = {
  args: { defaultValue: "2026-03-14" },
  render: (args) => (
    <div dir="rtl">
      <Calendar {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const previous = canvas.getByRole("button", { name: "Previous month" });
    const next = canvas.getByRole("button", { name: "Next month" });
    await expect(previous.getBoundingClientRect().left).toBeGreaterThan(
      next.getBoundingClientRect().left,
    );
    await expect(
      dayIn(canvasElement, "2026-03-10").getBoundingClientRect().left,
    ).toBeGreaterThan(
      dayIn(canvasElement, "2026-03-11").getBoundingClientRect().left,
    );

    await tabIntoTheGrid(canvasElement, "2026-03-14");
    await userEvent.keyboard("{ArrowLeft}");
    await focusIsOn(canvasElement, "2026-03-15");
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    await focusIsOn(canvasElement, "2026-03-13");
  },
};

export const ThemeMatrix: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {() => (
        <Calendar
          today="2026-03-14"
          weekStartsOn={1}
          mode="range"
          defaultValue={{ start: "2026-03-10", end: "2026-03-14" }}
        />
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[role="grid"]')).toHaveLength(
      6,
    );
    const end = (cell: HTMLElement) => dayIn(cell, "2026-03-14");
    // The ends of the span carry the brand in both schemes.
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "light", end, "backgroundColor"),
    );
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "dark", end, "backgroundColor"),
    );
    await expectSchemesDiffer(canvasElement);
  },
};
