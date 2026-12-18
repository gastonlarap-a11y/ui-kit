import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@galarap/ui";

export function CollapsibleExample() {
  return (
    <Collapsible className="max-w-sm">
      <CollapsibleTrigger>Advanced settings</CollapsibleTrigger>
      <CollapsiblePanel>
        Requests are retried three times with exponential backoff before the job
        is marked as failed.
      </CollapsiblePanel>
    </Collapsible>
  );
}
