import { Radio, RadioGroup } from "@galarap/ui";

export function RadioGroupExample() {
  return (
    <RadioGroup name="plan" defaultValue="pro">
      <label className="flex items-center gap-2 text-sm text-fg">
        <Radio value="free" />
        <span>Free</span>
      </label>
      <label className="flex items-center gap-2 text-sm text-fg">
        <Radio value="pro" />
        <span>Pro</span>
      </label>
      <label className="flex items-center gap-2 text-sm text-fg">
        <Radio value="enterprise" />
        <span>Enterprise</span>
      </label>
    </RadioGroup>
  );
}
