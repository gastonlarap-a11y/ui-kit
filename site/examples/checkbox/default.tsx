import { Checkbox } from "@galarap/ui";

export function CheckboxExample() {
  return (
    <label className="flex items-center gap-2 text-sm text-fg">
      <Checkbox name="terms" />
      <span>I accept the terms</span>
    </label>
  );
}
