import { Card, CardDescription, CardHeader, CardTitle } from "@galarap/ui";

export function CardHeadingLevelExample() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle level={2}>This month</CardTitle>
        <CardDescription>1,284 requests across 3 projects.</CardDescription>
      </CardHeader>
    </Card>
  );
}
