import { Spinner } from "@galarap/ui";

export function SpinnerSizesExample() {
  return (
    <div className="flex items-center gap-4 text-fg-muted">
      <Spinner size="sm" label="Loading small" />
      <Spinner size="md" label="Loading medium" />
      <Spinner size="lg" label="Loading large" />
    </div>
  );
}
