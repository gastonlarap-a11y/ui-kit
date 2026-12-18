import { Meter } from "@galarap/ui";

export function MeterExample() {
  return (
    <div className="w-full max-w-72">
      <Meter label="Storage used" value={24} showValue />
    </div>
  );
}
