"use client";

import { useId, type ComponentProps, type Ref } from "react";

import { cn } from "../../lib/cn.js";
import { ChevronLeftIcon, ChevronRightIcon } from "../../lib/icons.js";
import {
  useCalendar,
  type UseCalendarOptions,
} from "../../lib/use-calendar.js";

interface CalendarOwnProps extends Omit<
  ComponentProps<"div">,
  "children" | "defaultValue" | "onChange"
> {
  /** Name of the button that shows the month before. Defaults to `"Previous month"`. */
  previousLabel?: string;
  /** Name of the button that shows the month after. Defaults to `"Next month"`. */
  nextLabel?: string;
  ref?: Ref<HTMLDivElement>;
}

export type CalendarProps = CalendarOwnProps & UseCalendarOptions;

const monthButtonClasses = [
  "inline-flex size-(--ui-control-height-sm) shrink-0 items-center justify-center rounded-(--ui-radius-md) text-fg hover:bg-muted",
  "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out)",
  "outline-none focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
  "aria-disabled:cursor-not-allowed aria-disabled:opacity-(--ui-disabled-opacity) aria-disabled:hover:bg-transparent",
];

/**
 * A month of days to pick one from, or a first and a last with `mode="range"`.
 *
 * A day is a string written `YYYY-MM-DD`, like the value of `<input type="date">`: it
 * has no time and no zone, so it is the same day for everyone. `min`, `max` and
 * `isDateDisabled` say which days are on offer; `locale` names the month and the
 * weekdays, and `weekStartsOn` says where a week begins.
 *
 * The grid is one tab stop. Arrows move a day or a week, Home and End go to the ends of
 * the week, Page Up and Page Down move a month, and a year with Shift; Enter or Space
 * picks the day. Each day is read with its full name, and the month is announced when
 * it changes. For a field that opens one, use `DatePicker`; to draw your own, the
 * behaviour is `useCalendar`.
 *
 * @example
 * const [day, setDay] = useState<string | null>("2026-03-14");
 *
 * <Calendar value={day} onValueChange={setDay} min="2026-03-01" />
 */
export function Calendar({
  mode,
  value,
  defaultValue,
  onValueChange,
  defaultMonth,
  min,
  max,
  isDateDisabled,
  locale,
  weekStartsOn,
  today,
  previousLabel = "Previous month",
  nextLabel = "Next month",
  className,
  ...props
}: CalendarProps) {
  // Named one by one: a linter that sees `gridRef` given to `ref` takes every
  // other `calendar.*` read during render for a read of a ref.
  const {
    gridRef,
    title,
    weekdays,
    weeks,
    focused,
    canGoPrevious,
    canGoNext,
    goToPreviousMonth,
    goToNextMonth,
    select,
    preview,
    onKeyDown,
  } = useCalendar(
    // Taken apart to keep them off the element, and put back together: the pieces of
    // one mode are still the pieces of that mode.
    {
      mode,
      value,
      defaultValue,
      onValueChange,
      defaultMonth,
      min,
      max,
      isDateDisabled,
      locale,
      weekStartsOn,
      today,
    } as UseCalendarOptions,
  );
  const titleId = useId();

  return (
    <div
      data-slot="calendar"
      className={cn("inline-flex w-fit flex-col gap-2 text-fg", className)}
      {...props}
    >
      <div
        data-slot="calendar-header"
        className="flex items-center justify-between gap-2"
      >
        <button
          type="button"
          data-slot="calendar-previous"
          aria-label={previousLabel}
          aria-disabled={!canGoPrevious || undefined}
          onClick={goToPreviousMonth}
          className={cn(monthButtonClasses)}
        >
          <ChevronLeftIcon className="size-(--ui-icon-size) rtl:-scale-x-100" />
        </button>
        <div
          id={titleId}
          data-slot="calendar-title"
          aria-live="polite"
          aria-atomic="true"
          className="text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-(--ui-font-weight-semibold)"
        >
          {title}
        </div>
        <button
          type="button"
          data-slot="calendar-next"
          aria-label={nextLabel}
          aria-disabled={!canGoNext || undefined}
          onClick={goToNextMonth}
          className={cn(monthButtonClasses)}
        >
          <ChevronRightIcon className="size-(--ui-icon-size) rtl:-scale-x-100" />
        </button>
      </div>
      <table
        ref={gridRef}
        role="grid"
        aria-labelledby={titleId}
        aria-multiselectable={mode === "range" || undefined}
        data-slot="calendar-grid"
        onKeyDown={onKeyDown}
        onPointerLeave={() => preview(null)}
        className="border-separate border-spacing-x-0 border-spacing-y-0.5"
      >
        <thead>
          <tr>
            {weekdays.map((weekday) => (
              <th
                key={weekday.long}
                scope="col"
                abbr={weekday.long}
                data-slot="calendar-weekday"
                className="h-(--ui-control-height-sm) w-(--ui-control-height-md) p-0 text-(length:--ui-text-xs) font-(--ui-font-weight-medium) text-fg-muted"
              >
                {weekday.short}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0]?.date}>
              {week.map((day) => (
                <td
                  key={day.date}
                  role="gridcell"
                  aria-selected={day.selected}
                  data-slot="calendar-cell"
                  data-in-range={day.inRange || undefined}
                  data-range-start={
                    (day.rangeStart && !day.rangeEnd) || undefined
                  }
                  data-range-end={
                    (day.rangeEnd && !day.rangeStart) || undefined
                  }
                  className="p-0 data-in-range:bg-muted data-range-end:rounded-e-(--ui-radius-md) data-range-end:bg-muted data-range-start:rounded-s-(--ui-radius-md) data-range-start:bg-muted"
                >
                  <button
                    type="button"
                    data-slot="calendar-day"
                    data-date={day.date}
                    data-outside={day.outside || undefined}
                    data-in-range={day.inRange || undefined}
                    data-selected={(day.selected && !day.inRange) || undefined}
                    aria-label={day.label}
                    aria-current={day.today ? "date" : undefined}
                    aria-disabled={day.disabled || undefined}
                    tabIndex={day.date === focused ? 0 : -1}
                    onClick={() => select(day.date)}
                    onPointerEnter={() => preview(day.date)}
                    className={cn(
                      "inline-flex size-(--ui-control-height-md) items-center justify-center rounded-(--ui-radius-md) text-(length:--ui-text-sm) text-fg tabular-nums",
                      "outline-none focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
                      "hover:bg-muted data-in-range:text-fg data-outside:text-fg-muted data-outside:hover:text-fg",
                      "aria-[current=date]:font-(--ui-font-weight-semibold) aria-[current=date]:underline aria-[current=date]:underline-offset-4",
                      "data-selected:bg-accent data-selected:text-accent-fg data-selected:hover:bg-accent-hover data-selected:hover:text-accent-fg",
                      "aria-disabled:cursor-not-allowed aria-disabled:line-through aria-disabled:opacity-(--ui-disabled-opacity) aria-disabled:hover:bg-transparent",
                    )}
                  >
                    {day.text}
                  </button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
