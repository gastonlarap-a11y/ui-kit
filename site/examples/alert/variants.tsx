import { Alert, AlertDescription, AlertTitle } from "@galarap/ui";

export function AlertVariantsExample() {
  return (
    <div className="flex max-w-md flex-col gap-3">
      <Alert variant="info">
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>
          A new version of the CLI is available.
        </AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Deployed</AlertTitle>
        <AlertDescription>
          Your changes are live in every region.
        </AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTitle>Approaching your limit</AlertTitle>
        <AlertDescription>
          You have used 90% of this month&apos;s build minutes.
        </AlertDescription>
      </Alert>
      <Alert variant="danger">
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>
          Your card was declined. Try another one.
        </AlertDescription>
      </Alert>
    </div>
  );
}
