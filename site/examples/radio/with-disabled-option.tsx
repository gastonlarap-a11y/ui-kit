import { Radio, RadioGroup } from "@galarap/ui";

export function RadioGroupWithDisabledOptionExample() {
  return (
    <RadioGroup name="tier" defaultValue="standard">
      <label className="flex items-center gap-2 text-sm text-fg">
        <Radio value="standard" />
        <span>Standard</span>
      </label>
      <label className="flex items-center gap-2 text-sm text-fg">
        <Radio value="priority" disabled />
        <span>Priority — not available on your plan</span>
      </label>
    </RadioGroup>
  );
}
