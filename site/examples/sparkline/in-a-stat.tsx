import {
  Card,
  CardContent,
  Sparkline,
  Stat,
  StatChange,
  StatLabel,
  StatValue,
} from "@galarap/ui";

export function SparklineInAStatExample() {
  return (
    <Card className="w-full max-w-xs">
      <CardContent>
        <div className="flex items-end justify-between gap-4">
          <Stat>
            <StatLabel>Revenue</StatLabel>
            <StatValue>$48,210</StatValue>
            <StatChange trend="up">+12.4%</StatChange>
          </Stat>
          <Sparkline
            aria-label="Revenue, last 8 weeks, rising"
            data={[31, 34, 33, 38, 41, 40, 45, 48]}
            area
          />
        </div>
      </CardContent>
    </Card>
  );
}
