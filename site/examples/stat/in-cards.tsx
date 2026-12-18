import { Card, Stat, StatChange, StatLabel, StatValue } from "@galarap/ui";

const METRICS = [
  { label: "Revenue", value: "$48,210", change: "+12.4%", trend: "up" },
  { label: "New customers", value: "184", change: "−8.0%", trend: "down" },
  // Up is not always good: the arrow follows the trend, the colour the tone.
  {
    label: "Churn",
    value: "1.9%",
    change: "+0.3 pts",
    trend: "up",
    tone: "negative",
  },
  { label: "Seats", value: "40", change: "No change", trend: "flat" },
] as const;

export function StatInCardsExample() {
  return (
    <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
      {METRICS.map((metric) => (
        <li key={metric.label}>
          <Card>
            <Stat>
              <StatLabel>{metric.label}</StatLabel>
              <StatValue>{metric.value}</StatValue>
              <StatChange
                trend={metric.trend}
                tone={"tone" in metric ? metric.tone : undefined}
              >
                {metric.change}
              </StatChange>
            </Stat>
          </Card>
        </li>
      ))}
    </ul>
  );
}
