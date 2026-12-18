import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@galarap/ui";

export function CardExample() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Monthly report</CardTitle>
        <CardDescription>
          Generated on the first day of every month.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-fg-muted">
          Includes usage totals, billing summary and outstanding invoices.
        </p>
      </CardContent>
      <CardFooter>
        <Button size="sm">Download</Button>
        <Badge variant="success">Ready</Badge>
      </CardFooter>
    </Card>
  );
}
