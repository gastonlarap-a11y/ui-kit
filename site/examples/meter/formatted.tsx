import { Meter } from "@galarap/ui";

export function MeterFormattedExample() {
  return (
    <div className="w-full max-w-72">
      <Meter
        label="Storage used"
        value={62}
        showValue
        format={{ style: "unit", unit: "gigabyte" }}
      />
    </div>
  );
}
