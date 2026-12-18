import { LineChart } from "@galarap/ui";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function LineChartFittedExample() {
  return (
    <LineChart
      aria-label="Response time per day, 95th percentile"
      categories={DAYS}
      series={[{ name: "p95", data: [412, 409, 415, 421, 418, 411, 404] }]}
      formatValue={(value) => `${value} ms`}
      fitDomain
      height={160}
      className="w-full max-w-xl"
    />
  );
}
