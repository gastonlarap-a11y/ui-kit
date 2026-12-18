import { Checkbox } from "@galarap/ui";

export function CheckboxDisabledExample() {
  return (
    <label className="flex items-center gap-2 text-sm text-fg">
      <Checkbox disabled name="locked" />
      <span>Managed by your administrator</span>
    </label>
  );
}
