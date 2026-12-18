import { DonutChart } from "@galarap/ui";

export function DonutChartExample() {
  return (
    <DonutChart
      aria-label="Seats by plan"
      data={[
        { name: "Pro", value: 64 },
        { name: "Team", value: 28 },
        { name: "Free", value: 12 },
      ]}
      className="w-full max-w-sm"
    >
      <strong>104</strong> seats
    </DonutChart>
  );
}
