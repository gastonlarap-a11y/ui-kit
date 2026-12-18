import { Checkbox } from "@galarap/ui";

export function CheckboxCheckedExample() {
  return (
    <label className="flex items-center gap-2 text-sm text-fg">
      <Checkbox defaultChecked name="newsletter" />
      <span>Send me product updates</span>
    </label>
  );
}
