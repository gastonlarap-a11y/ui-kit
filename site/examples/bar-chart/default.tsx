import { BarChart } from "@galarap/ui";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

export function BarChartExample() {
  return (
    <BarChart
      aria-label="Revenue by month"
      categories={MONTHS}
      series={[{ name: "Revenue", data: [4200, 5100, 4800, 5600, 5300, 6000] }]}
      formatValue={(value) => `$${value.toLocaleString("en")}`}
      className="w-full max-w-xl"
    />
  );
}
