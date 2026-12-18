import { BarChart } from "@galarap/ui";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

export function BarChartGroupedExample() {
  return (
    <BarChart
      aria-label="Revenue and costs by month"
      categories={MONTHS}
      series={[
        { name: "Revenue", data: [4200, 5100, 4800, 5600, 5300, 6000] },
        { name: "Costs", data: [3100, 3300, 3900, 3600, 4100, 4000] },
      ]}
      formatValue={(value) => `$${value.toLocaleString("en")}`}
      className="w-full max-w-xl"
    />
  );
}
