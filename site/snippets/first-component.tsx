import { Button, Card, CardHeader, CardTitle } from "@galarap/ui";

export function Example() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly report</CardTitle>
      </CardHeader>
      <Button onClick={download}>Download</Button>
    </Card>
  );
}
