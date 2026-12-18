import { Input } from "@galarap/ui";

export function InputDisabledExample() {
  return (
    <label className="flex max-w-sm flex-col gap-1.5">
      <span className="text-sm font-medium text-fg">Work email</span>
      <Input placeholder="you@company.com" disabled />
    </label>
  );
}
