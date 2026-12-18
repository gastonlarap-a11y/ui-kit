"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";

import {
  addDays,
  addMonths,
  startOfMonth,
  todayHere,
  toUtc,
  weekdayOf,
} from "./calendar-dates.js";

/** A span of days, both ends included, each written `YYYY-MM-DD`. */
export interface CalendarRange {
  start: string;
  end: string;
}

/** A day of the week: `0` is Sunday, `1` Monday, up to `6` for Saturday. */
export type CalendarWeekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

interface SharedOptions {
  /**
   * The month shown first, as any date in it. Defaults to the month of the value,
   * and with no value to the current month.
   */
  defaultMonth?: string;
  /** The earliest day that can be picked. The calendar does not move before its month. */
  min?: string;
  /** The latest day that can be picked. The calendar does not move past its month. */
  max?: string;
  /**
   * Days that cannot be picked: weekends, holidays, days already taken. Such a day
   * can still be reached with the keyboard, so a screen reader can say why it is not
   * on offer. A range may span one; refuse it in `onValueChange` if yours may not.
   */
  isDateDisabled?: (date: string) => boolean;
  /**
   * A BCP 47 language tag for the month, the weekdays and each day's name. Defaults
   * to `"en-US"`, and not to the reader's own language, so that a server and a
   * browser draw the same calendar.
   */
  locale?: string;
  /**
   * The day a week starts on. Defaults to what `Intl.Locale` says for the `locale`,
   * and to Monday in a browser that does not say. Set it when the calendar is
   * rendered on a server, so both sides agree whatever the browser.
   */
  weekStartsOn?: CalendarWeekday;
  /**
   * The day marked as today. Defaults to the reader's own, read once the calendar is
   * in a browser: a server does not know which day it is where the reader is. With no
   * value and no `defaultMonth` it is also the month shown first, so give one of the
   * three to a calendar rendered on a server.
   */
  today?: string;
}

export interface UseCalendarSingleOptions extends SharedOptions {
  /** `"single"` picks one day; `"range"` picks a first and a last. */
  mode?: "single";
  /** The picked day when controlled, `null` for none. */
  value?: string | null;
  /** The day picked at first when uncontrolled. */
  defaultValue?: string | null;
  /** Called with the day that was just picked. */
  onValueChange?: (value: string) => void;
}

export interface UseCalendarRangeOptions extends SharedOptions {
  mode: "range";
  /** The picked span when controlled, `null` for none. */
  value?: CalendarRange | null;
  /** The span picked at first when uncontrolled. */
  defaultValue?: CalendarRange | null;
  /**
   * Called once both ends are picked, earliest first whichever was picked first.
   * The first of the two picks calls nothing.
   */
  onValueChange?: (value: CalendarRange) => void;
}

export type UseCalendarOptions =
  UseCalendarSingleOptions | UseCalendarRangeOptions;

export interface CalendarDay {
  /** The day, written `YYYY-MM-DD`. */
  date: string;
  /** Its number as the locale writes it: `14`. */
  text: string;
  /** Its full name, for a screen reader: `Saturday, March 14, 2026`. */
  label: string;
  /** In the month before or after the one shown. */
  outside: boolean;
  today: boolean;
  disabled: boolean;
  /** Picked: the day itself, or any day of the span. */
  selected: boolean;
  rangeStart: boolean;
  rangeEnd: boolean;
  /** Between the two ends of a span, neither of them. */
  inRange: boolean;
}

export interface CalendarInstance {
  /** Give it to the grid: after an arrow key the hook moves the focus inside it. */
  gridRef: (element: HTMLElement | null) => void;
  /** The month shown, as the locale writes it: `March 2026`. */
  title: string;
  /** The seven weekdays, in the order of a week. */
  weekdays: readonly { short: string; long: string }[];
  /** Six weeks of seven days: always six, so the calendar keeps its height. */
  weeks: readonly (readonly CalendarDay[])[];
  /** The one day in the tab order. Its element carries `data-date`. */
  focused: string;
  canGoPrevious: boolean;
  canGoNext: boolean;
  goToPreviousMonth: () => void;
  goToNextMonth: () => void;
  /** Picks a day. In a range, the first call sets one end and the second the other. */
  select: (date: string) => void;
  /**
   * For a range with one end picked: the day under the pointer, so the span can be
   * drawn before it is chosen. `null` when the pointer leaves.
   */
  preview: (date: string | null) => void;
  /**
   * For the grid. Arrows move a day or a week, mirrored under `dir="rtl"`; Home and
   * End go to the ends of the week; Page Up and Page Down move a month, and a year
   * with Shift.
   */
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
}

/* 2023-01-01 was a Sunday: the day to count weekday names from. */
const A_SUNDAY = "2023-01-01";

function firstWeekdayOf(locale: string): CalendarWeekday {
  // `getWeekInfo()` is the standard; `weekInfo` is what engines shipped before it.
  const info = new Intl.Locale(locale) as Intl.Locale & {
    getWeekInfo?: () => { firstDay: number };
    weekInfo?: { firstDay: number };
  };
  const first = info.getWeekInfo?.().firstDay ?? info.weekInfo?.firstDay;
  // Intl counts Monday as 1 and Sunday as 7.
  return first === undefined ? 1 : ((first % 7) as CalendarWeekday);
}

function subscribeToNothing() {
  return () => {};
}

function noDay() {
  return null;
}

/**
 * The behaviour of a `Calendar` with no markup: which month is shown, which day holds
 * the focus, what is picked, and what each key does. Use it to draw a calendar of your
 * own — a year view, two months side by side — and keep the rest.
 *
 * Days are strings written `YYYY-MM-DD`, like the value of `<input type="date">`: no
 * time and no zone, so a day is the same day for everyone and goes into a form as it is.
 *
 * @example
 * const calendar = useCalendar({ defaultValue: "2026-03-14" });
 *
 * <table role="grid" ref={calendar.gridRef} onKeyDown={calendar.onKeyDown}>
 *   {calendar.weeks.map((week) => (
 *     <tr key={week[0].date}>
 *       {week.map((day) => (
 *         <td key={day.date} role="gridcell" aria-selected={day.selected}>
 *           <button
 *             data-date={day.date}
 *             tabIndex={day.date === calendar.focused ? 0 : -1}
 *             onClick={() => calendar.select(day.date)}
 *           >
 *             {day.text}
 *           </button>
 *         </td>
 *       ))}
 *     </tr>
 *   ))}
 * </table>
 */
export function useCalendar(
  options: UseCalendarOptions = {},
): CalendarInstance {
  const { min, max, isDateDisabled, locale = "en-US" } = options;
  const weekStartsOn = options.weekStartsOn ?? firstWeekdayOf(locale);

  const [uncontrolled, setUncontrolled] = useState(
    options.defaultValue ?? null,
  );
  const value = options.value === undefined ? uncontrolled : options.value;
  /* The first end of a span, until the second is picked. */
  const [anchor, setAnchor] = useState<string | null>(null);
  const [previewed, setPreviewed] = useState<string | null>(null);

  /* `null` on a server and while hydrating, then the reader's own day. */
  const readerToday = useSyncExternalStore(
    subscribeToNothing,
    todayHere,
    noDay,
  );
  const today = options.today ?? readerToday;

  const clamp = useCallback(
    (date: string) => {
      if (min !== undefined && date < min) return min;
      if (max !== undefined && date > max) return max;
      return date;
    },
    [min, max],
  );

  /* Until the reader moves, the calendar follows the value. */
  const [moved, setMoved] = useState<string | null>(null);
  const [startedOn] = useState(todayHere);
  const valueStart = typeof value === "string" ? value : value?.start;
  const focused = clamp(
    moved ?? valueStart ?? options.defaultMonth ?? today ?? startedOn,
  );

  const [grid, setGrid] = useState<HTMLElement | null>(null);
  /* Set by a key in the grid, so that a month button keeps the focus it has. */
  const follow = useRef(false);
  useEffect(() => {
    if (!follow.current) return;
    follow.current = false;
    grid?.querySelector<HTMLElement>(`[data-date="${focused}"]`)?.focus();
  }, [grid, focused]);

  const formats = useMemo(() => {
    const format = (how: Intl.DateTimeFormatOptions) =>
      new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...how });
    return {
      title: format({ month: "long", year: "numeric" }),
      day: format({ day: "numeric" }),
      label: format({ dateStyle: "full" }),
      short: format({ weekday: "short" }),
      long: format({ weekday: "long" }),
    };
  }, [locale]);

  const weekdays = useMemo(
    () =>
      Array.from({ length: 7 }, (_, at) => {
        const day = toUtc(addDays(A_SUNDAY, weekStartsOn + at));
        return {
          short: formats.short.format(day),
          long: formats.long.format(day),
        };
      }),
    [formats, weekStartsOn],
  );

  const first = startOfMonth(focused);
  const month = first.slice(0, 7);

  let low: string | null = null;
  let high: string | null = null;
  if (anchor !== null) {
    const other = previewed ?? anchor;
    [low, high] = anchor <= other ? [anchor, other] : [other, anchor];
  } else if (typeof value === "string") {
    low = high = value;
  } else if (value) {
    ({ start: low, end: high } = value);
  }

  const isDisabled = (date: string) =>
    (min !== undefined && date < min) ||
    (max !== undefined && date > max) ||
    (isDateDisabled?.(date) ?? false);

  const gridStart = addDays(
    first,
    -((weekdayOf(first) - weekStartsOn + 7) % 7),
  );
  const weeks = Array.from({ length: 6 }, (_, week) =>
    Array.from({ length: 7 }, (_, at): CalendarDay => {
      const date = addDays(gridStart, week * 7 + at);
      const instant = toUtc(date);
      const selected =
        low !== null && high !== null && date >= low && date <= high;
      return {
        date,
        text: formats.day.format(instant),
        label: formats.label.format(instant),
        outside: date.slice(0, 7) !== month,
        today: date === today,
        disabled: isDisabled(date),
        selected,
        rangeStart: selected && date === low,
        rangeEnd: selected && date === high,
        inRange: selected && date !== low && date !== high,
      };
    }),
  );

  const canGoPrevious = min === undefined || first > min;
  const canGoNext = max === undefined || addMonths(first, 1) <= max;

  const select = (date: string) => {
    // Even a day that cannot be picked takes the focus it was clicked into, and the
    // effect puts it there: the month may have changed under the pointer, and Safari
    // does not focus a button it clicks.
    const next = clamp(date);
    follow.current = next !== focused;
    setMoved(next);
    if (isDisabled(date)) return;
    if (options.mode !== "range") {
      setUncontrolled(date);
      options.onValueChange?.(date);
      return;
    }
    if (anchor === null) {
      setAnchor(date);
      setPreviewed(null);
      return;
    }
    const span =
      anchor <= date
        ? { start: anchor, end: date }
        : { start: date, end: anchor };
    setAnchor(null);
    setPreviewed(null);
    setUncontrolled(span);
    options.onValueChange?.(span);
  };

  const moveTo = (date: string) => {
    const next = clamp(date);
    if (next === focused) return;
    follow.current = true;
    setMoved(next);
    if (anchor !== null) setPreviewed(next);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const forward =
      getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
    const intoWeek = (weekdayOf(focused) - weekStartsOn + 7) % 7;
    let next: string;
    switch (event.key) {
      case "ArrowRight":
        next = addDays(focused, forward);
        break;
      case "ArrowLeft":
        next = addDays(focused, -forward);
        break;
      case "ArrowDown":
        next = addDays(focused, 7);
        break;
      case "ArrowUp":
        next = addDays(focused, -7);
        break;
      case "Home":
        next = addDays(focused, -intoWeek);
        break;
      case "End":
        next = addDays(focused, 6 - intoWeek);
        break;
      case "PageDown":
        next = addMonths(focused, event.shiftKey ? 12 : 1);
        break;
      case "PageUp":
        next = addMonths(focused, event.shiftKey ? -12 : -1);
        break;
      default:
        return;
    }
    event.preventDefault();
    moveTo(next);
  };

  return {
    gridRef: setGrid,
    title: formats.title.format(toUtc(first)),
    weekdays,
    weeks,
    focused,
    canGoPrevious,
    canGoNext,
    goToPreviousMonth: () => {
      if (canGoPrevious) setMoved(clamp(addMonths(focused, -1)));
    },
    goToNextMonth: () => {
      if (canGoNext) setMoved(clamp(addMonths(focused, 1)));
    },
    select,
    preview: (date) => {
      if (anchor !== null) setPreviewed(date);
    },
    onKeyDown,
  };
}
