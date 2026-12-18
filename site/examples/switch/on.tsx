import { Switch } from "@galarap/ui";

export function SwitchOnExample() {
  return (
    <label className="flex items-center gap-3 text-sm text-fg">
      <Switch defaultChecked name="sync" />
      <span>Sync across devices</span>
    </label>
  );
}
