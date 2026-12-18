import { useState } from "react";
import { Input } from "@galarap/ui";

/**
 * Clearable. It is controlled on purpose: an uncontrolled input would need its own
 * state to know whether it is empty, and two sources of truth for one value is how a
 * form ends up out of sync with itself.
 */
function Clearable() {
  const [value, setValue] = useState("ada@example.com");

  return (
    <label className="flex max-w-sm flex-col gap-1.5">
      <span className="text-sm font-medium text-fg">Work email</span>
      <Input
        value={value}
        onValueChange={setValue}
        onClear={() => setValue("")}
        placeholder="you@company.com"
      />
    </label>
  );
}

export function InputWithClearButtonExample() {
  return <Clearable />;
}
