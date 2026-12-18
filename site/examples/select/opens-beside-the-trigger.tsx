import {
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@galarap/ui";

export function SelectOpensBesideTheTriggerExample() {
  return (
    <div className="flex flex-wrap gap-8">
      <Field className="w-3xs" name="over">
        <FieldLabel>Over the trigger</FieldLabel>
        <Select defaultValue="pro">
          <SelectTrigger />
          <SelectContent>
            <SelectItem value="free">Free</SelectItem>
            <SelectItem value="pro">Pro</SelectItem>
            <SelectItem value="enterprise">Enterprise</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field className="w-3xs" name="below">
        <FieldLabel>Below the trigger</FieldLabel>
        <Select defaultValue="pro">
          <SelectTrigger />
          <SelectContent alignItemWithTrigger={false} align="start">
            <SelectItem value="free">Free</SelectItem>
            <SelectItem value="pro">Pro</SelectItem>
            <SelectItem value="enterprise">Enterprise</SelectItem>
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
}
