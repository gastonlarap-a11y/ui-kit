import { Alert, AlertDescription, AlertTitle } from "@galarap/ui";

export function AlertDismissibleExample() {
  return (
    <Alert onDismiss={() => {}} className="max-w-md">
      <AlertTitle>Trial ends in 3 days</AlertTitle>
      <AlertDescription>
        Add a payment method to keep your projects running.
      </AlertDescription>
    </Alert>
  );
}
