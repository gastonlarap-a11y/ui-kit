import { Meter } from "@galarap/ui";

export function MeterNearlyFullExample() {
  return (
    <div className="w-full max-w-72">
      <Meter label="Seats used" value={95} showValue />
    </div>
  );
}
