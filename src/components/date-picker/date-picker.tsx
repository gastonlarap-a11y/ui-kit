"use client";

import { useId, useRef, type ReactNode } from "react";

import { cn } from "../../lib/cn.js";
import { CalendarIcon } from "../../lib/icons.js";
import type { UseCalendarSingleOptions } from "../../lib/use-calendar.js";
import {
  useDatePicker,
  type UseDatePickerOptions,
} from "../../lib/use-date-picker.js";
import { Button, type ButtonProps } from "../button/button.js";
import { Calendar } from "../calendar/calendar.js";
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover.js";

export interface DatePickerProps
  extends
    Omit<
      ButtonProps,
      "children" | "defaultValue" | "name" | "onChange" | "value"
    >,
    UseDatePickerOptions,
    Pick<
      UseCalendarSingleOptions,
      | "defaultMonth"
      | "isDateDisabled"
      | "max"
      | "min"
      | "today"
      | "weekStartsOn"
    > {
  /** What the field shows while no day is picked. Defaults to `"Pick a date"`. */
  placeholder?: ReactNode;
  /**
   * Sends the picked day with a form under this name, written `YYYY-MM-DD`, and an
   * empty string while there is none.
   */
  name?: string;
  /** Marks the field as holding a day that was refused. */
  invalid?: boolean;
  /** Name of the panel that holds the calendar. Defaults to `"Choose a date"`. */
  dialogLabel?: string;
  /** Name of the button that shows the month before. Defaults to `"Previous month"`. */
  previousLabel?: string;
  /** Name of the button that shows the month after. Defaults to `"Next month"`. */
  nextLabel?: string;
}

/**
 * A field that opens a `Calendar` to pick one day, and closes once it is picked.
 *
 * The field is a `Button`, `outline` unless told otherwise, and takes its props. It
 * shows the day in the locale's long form; what it holds, and what `name` sends with a
 * form, is the same day written `YYYY-MM-DD`. Opening it puts the focus on the picked
 * day, or on today; Escape closes it and changes nothing.
 *
 * Name it with `aria-labelledby`, pointing at its visible label: the picked day is
 * added to the name, so the field is read as "Due date, March 14, 2026". With no label,
 * the day or the placeholder is its name. For a span of days, put a `Calendar` with
 * `mode="range"` in a `Popover`; for other markup, the behaviour is `useDatePicker`.
 *
 * @example
 * <span id="due-label">Due date</span>
 * <DatePicker aria-labelledby="due-label" name="due" min="2026-03-01" />
 */
export function DatePicker({
  value,
  defaultValue,
  onValueChange,
  open,
  defaultOpen,
  onOpenChange,
  locale,
  formatDate,
  defaultMonth,
  isDateDisabled,
  max,
  min,
  today,
  weekStartsOn,
  placeholder = "Pick a date",
  name,
  invalid = false,
  dialogLabel = "Choose a date",
  previousLabel,
  nextLabel,
  variant = "outline",
  disabled,
  className,
  "aria-labelledby": labelledBy,
  ...props
}: DatePickerProps) {
  const picker = useDatePicker({
    value,
    defaultValue,
    onValueChange,
    open,
    defaultOpen,
    onOpenChange,
    locale,
    formatDate,
  });
  const valueId = useId();
  const panel = useRef<HTMLDivElement>(null);

  return (
    <>
      <Popover open={picker.open} onOpenChange={picker.setOpen}>
        <PopoverTrigger
          disabled={disabled}
          render={
            <Button
              data-slot="date-picker"
              variant={variant}
              disabled={disabled}
              aria-invalid={invalid || undefined}
              aria-labelledby={
                labelledBy === undefined
                  ? undefined
                  : `${labelledBy} ${valueId}`
              }
              className={cn(
                "justify-start aria-invalid:border-danger",
                className,
              )}
              {...props}
            />
          }
        >
          <CalendarIcon className="size-(--ui-icon-size) shrink-0 text-fg-muted" />
          <span
            id={valueId}
            data-slot="date-picker-value"
            className={cn("truncate", picker.text === null && "text-fg-muted")}
          >
            {picker.text ?? placeholder}
          </span>
        </PopoverTrigger>
        <PopoverContent
          ref={panel}
          aria-label={dialogLabel}
          align="start"
          className="w-auto"
          // The day, not the "Previous month" button the panel starts with.
          initialFocus={() =>
            panel.current?.querySelector<HTMLElement>(
              '[data-slot="calendar-day"][tabindex="0"]',
            ) ?? true
          }
        >
          <Calendar
            value={picker.value}
            onValueChange={picker.select}
            locale={locale}
            defaultMonth={defaultMonth}
            isDateDisabled={isDateDisabled}
            max={max}
            min={min}
            today={today}
            weekStartsOn={weekStartsOn}
            previousLabel={previousLabel}
            nextLabel={nextLabel}
          />
        </PopoverContent>
      </Popover>
      {name === undefined ? null : (
        <input
          type="hidden"
          data-slot="date-picker-input"
          name={name}
          value={picker.value ?? ""}
        />
      )}
    </>
  );
}
