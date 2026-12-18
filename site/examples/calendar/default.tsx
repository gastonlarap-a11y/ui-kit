import { Calendar } from "@galarap/ui";
import { useState } from "react";

export function CalendarExample() {
  const [day, setDay] = useState<string | null>("2026-03-14");

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar value={day} onValueChange={setDay} />
      <p role="status" className="text-sm text-fg-muted">
        Picked: <code>{day ?? "nothing yet"}</code>
      </p>
    </div>
  );
}
