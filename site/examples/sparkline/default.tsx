import { Sparkline } from "@galarap/ui";

export function SparklineExample() {
  return (
    <Sparkline
      aria-label="Revenue, last 8 weeks, rising"
      data={[31, 34, 33, 38, 41, 40, 45, 48]}
    />
  );
}
