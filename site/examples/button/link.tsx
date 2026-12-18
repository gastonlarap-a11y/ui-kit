import { Button } from "@galarap/ui";

export function ButtonLinkExample() {
  return (
    <div className="flex flex-col items-start gap-3 text-sm text-fg">
      <div className="flex items-center gap-2">
        <Button>Verify</Button>
        <Button variant="link">Send the code again</Button>
      </div>
      <p>
        No account yet?{" "}
        <Button variant="link" className="h-auto px-0">
          Create one
        </Button>
      </p>
    </div>
  );
}
