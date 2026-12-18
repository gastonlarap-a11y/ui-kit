import { Switch } from "@galarap/ui";

export function SwitchExample() {
  return (
    <label className="flex items-center gap-3 text-sm text-fg">
      <Switch name="notifications" />
      <span>Email notifications</span>
    </label>
  );
}
