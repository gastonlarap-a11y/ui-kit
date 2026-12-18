import {
  Stat,
  StatChange,
  StatDescription,
  StatLabel,
  StatValue,
} from "@galarap/ui";

export function StatExample() {
  return (
    <Stat>
      <StatLabel>Revenue</StatLabel>
      <StatValue>$48,210</StatValue>
      <StatChange trend="up">+12.4%</StatChange>
      <StatDescription>vs. last month</StatDescription>
    </Stat>
  );
}
