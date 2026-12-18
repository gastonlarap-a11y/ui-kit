import { Switch } from "@galarap/ui";

export function SwitchDisabledExample() {
  return (
    <label className="flex items-center gap-3 text-sm text-fg">
      <Switch disabled name="beta" />
      <span>Beta features</span>
    </label>
  );
}
