import { useState } from "react";
import { Checkbox, CheckboxGroup, Fieldset, FieldsetLegend } from "@galarap/ui";

const PERMISSIONS = ["read", "write", "delete"] as const;

/**
 * The "select all" pattern. Make the group controlled, list every child in `allValues`
 * and mark one `Checkbox` as `parent`; the group drives its indeterminate state.
 */
function WithParent() {
  const [value, setValue] = useState<string[]>(["read"]);

  return (
    <Fieldset>
      <FieldsetLegend>Permissions</FieldsetLegend>
      <CheckboxGroup
        value={value}
        onValueChange={setValue}
        allValues={[...PERMISSIONS]}
      >
        <label className="flex items-center gap-2 text-sm font-medium">
          <Checkbox parent />
          <span>All permissions</span>
        </label>
        <div className="ml-6 flex flex-col gap-2">
          {PERMISSIONS.map((permission) => (
            <label key={permission} className="flex items-center gap-2 text-sm">
              <Checkbox value={permission} />
              <span className="capitalize">{permission}</span>
            </label>
          ))}
        </div>
      </CheckboxGroup>
    </Fieldset>
  );
}

export function CheckboxGroupSelectAllExample() {
  return <WithParent />;
}
