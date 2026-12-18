"use client";

import { useMemo, useState } from "react";

import { toUtc } from "./calendar-dates.js";

export interface UseDatePickerOptions {
  /** The picked day when controlled, written `YYYY-MM-DD`; `null` for none. */
  value?: string | null;
  /** The day picked at first when uncontrolled. */
  defaultValue?: string | null;
  /** Called with the day that was just picked, written `YYYY-MM-DD`. */
  onValueChange?: (value: string) => void;
  /** Whether the calendar is showing, when controlled. */
  open?: boolean;
  /** Whether the calendar shows at first when uncontrolled. Defaults to `false`. */
  defaultOpen?: boolean;
  /** Called when the calendar opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /**
   * A BCP 47 language tag for the day as the field writes it, and for the calendar.
   * Defaults to `"en-US"`, so that a server and a browser write the same.
   */
  locale?: string;
  /**
   * Writes the picked day your own way, from its `YYYY-MM-DD`. Defaults to the
   * locale's long form: `March 14, 2026`.
   */
  formatDate?: (date: string) => string;
}

export interface DatePickerInstance {
  /** The picked day, written `YYYY-MM-DD`, or `null`. */
  value: string | null;
  /** The picked day as the field writes it, or `null` when there is none. */
  text: string | null;
  open: boolean;
  setOpen: (open: boolean) => void;
  /** Picks a day and closes the calendar. */
  select: (date: string) => void;
}

/**
 * The behaviour of a `DatePicker` with no markup: the day that is picked, how it is
 * written, and a calendar that closes once a day is chosen. Use it to put a `Calendar`
 * behind a trigger of your own.
 *
 * @example
 * const picker = useDatePicker({ defaultValue: "2026-03-14" });
 *
 * <Popover open={picker.open} onOpenChange={picker.setOpen}>
 *   <PopoverTrigger>{picker.text ?? "Pick a date"}</PopoverTrigger>
 *   <PopoverContent aria-label="Choose a date">
 *     <Calendar value={picker.value} onValueChange={picker.select} />
 *   </PopoverContent>
 * </Popover>
 */
export function useDatePicker({
  value: controlled,
  defaultValue = null,
  onValueChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  locale = "en-US",
  formatDate,
}: UseDatePickerOptions = {}): DatePickerInstance {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const value = controlled === undefined ? uncontrolled : controlled;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = controlledOpen ?? uncontrolledOpen;

  const long = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, { timeZone: "UTC", dateStyle: "long" }),
    [locale],
  );
  const text =
    value === null ? null : (formatDate?.(value) ?? long.format(toUtc(value)));

  const setOpen = (next: boolean) => {
    setUncontrolledOpen(next);
    onOpenChange?.(next);
  };

  return {
    value,
    text,
    open,
    setOpen,
    select: (date) => {
      setUncontrolled(date);
      onValueChange?.(date);
      setOpen(false);
    },
  };
}
