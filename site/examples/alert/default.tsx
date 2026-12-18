import { Alert, AlertDescription, AlertTitle } from "@galarap/ui";

export function AlertExample() {
  return (
    <Alert className="max-w-md">
      <AlertTitle>Scheduled maintenance</AlertTitle>
      <AlertDescription>
        The dashboard will be read-only on Sunday from 02:00 UTC.
      </AlertDescription>
    </Alert>
  );
}
