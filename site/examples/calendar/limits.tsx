import { Calendar } from "@galarap/ui";

const isWeekend = (date: string) =>
  [0, 6].includes(new Date(`${date}T00:00:00Z`).getUTCDay());

export function CalendarLimitsExample() {
  return (
    <Calendar
      defaultValue="2026-03-12"
      min="2026-03-09"
      max="2026-04-17"
      isDateDisabled={isWeekend}
      weekStartsOn={1}
    />
  );
}
