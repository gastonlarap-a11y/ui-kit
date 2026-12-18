---
"@galarap/ui": minor
---

`Calendar` and `DatePicker`, drawn by the kit itself: no date library, no new dependency.

- `Calendar` is a month of days to pick one from, or a first and a last with
  `mode="range"`. `min`, `max` and `isDateDisabled` say which days are on offer,
  `locale` names the month, the weekdays and each day through `Intl`, and
  `weekStartsOn` says where a week begins — it defaults to what `Intl.Locale` says and
  to Monday where a browser does not say. The grid follows the WAI-ARIA date grid: one
  tab stop, arrows by day and week, Home and End for the week, Page Up and Page Down by
  month and by year with Shift, mirrored under `dir="rtl"`.
- `DatePicker` is a field that opens a `Calendar` in a `Popover` and closes once a day
  is picked. It shows the day in the locale's long form, sends it with a form under
  `name`, and adds it to the name a visible label gives the field through
  `aria-labelledby`.

A day is a string written `YYYY-MM-DD`, like the value of `<input type="date">`: no
time and no zone, so no reader's zone can move it.

`useCalendar` and `useDatePicker` are exported, with their types, for markup of your
own. `DatePicker` composes `Button`, `Popover` and `Calendar`: it is the kit's sixth
composite.
