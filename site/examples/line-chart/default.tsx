import { LineChart } from "@galarap/ui";

const WEEKS = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"];

export function LineChartExample() {
  return (
    <LineChart
      aria-label="Sign-ups per week"
      categories={WEEKS}
      series={[
        { name: "Organic", data: [120, 132, 151, 170, 164, 189, 204, 230] },
        { name: "Paid", data: [80, 95, 90, 110, 125, 118, 140, 150] },
      ]}
      className="w-full max-w-xl"
    />
  );
}
