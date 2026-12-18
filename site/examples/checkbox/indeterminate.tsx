import { Checkbox } from "@galarap/ui";

export function CheckboxIndeterminateExample() {
  return (
    <label className="flex items-center gap-2 text-sm text-fg">
      <Checkbox indeterminate name="all" />
      <span>Select all</span>
    </label>
  );
}
