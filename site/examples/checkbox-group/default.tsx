import { Checkbox, CheckboxGroup } from "@galarap/ui";

const PERMISSIONS = ["read", "write", "delete"] as const;

export function CheckboxGroupExample() {
  return (
    <CheckboxGroup defaultValue={["read"]}>
      {PERMISSIONS.map((permission) => (
        <label key={permission} className="flex items-center gap-2 text-sm">
          <Checkbox value={permission} />
          <span className="capitalize">{permission}</span>
        </label>
      ))}
    </CheckboxGroup>
  );
}
