import { LineChart } from "@galarap/ui";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function LineChartAreaExample() {
  return (
    <LineChart
      aria-label="Active users per day"
      categories={DAYS}
      series={[
        { name: "Active users", data: [820, 932, 901, 934, 1290, 1330, 1320] },
      ]}
      area
      className="w-full max-w-xl"
    />
  );
}
