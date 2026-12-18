import { Calendar, type CalendarRange } from "@galarap/ui";
import { useState } from "react";

const DAY = 86_400_000;

const nightsIn = (stay: CalendarRange) =>
  (Date.parse(stay.end) - Date.parse(stay.start)) / DAY;

export function CalendarRangeExample() {
  const [stay, setStay] = useState<CalendarRange | null>({
    start: "2026-03-10",
    end: "2026-03-14",
  });

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar mode="range" value={stay} onValueChange={setStay} />
      <p role="status" className="text-sm text-fg-muted">
        {stay
          ? `${stay.start} to ${stay.end}: ${nightsIn(stay)} nights`
          : "Pick the first and the last day."}
      </p>
    </div>
  );
}
