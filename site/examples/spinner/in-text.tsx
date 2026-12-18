import { Spinner } from "@galarap/ui";

export function SpinnerInTextExample() {
  return (
    <p className="flex items-center gap-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-accent">
      <Spinner size="sm" label="Loading invoices" />
      Loading invoices…
    </p>
  );
}
