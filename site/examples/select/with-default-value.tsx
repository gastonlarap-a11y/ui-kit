import {
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@galarap/ui";

export function SelectWithDefaultValueExample() {
  return (
    <Field className="max-w-3xs" name="plan">
      <FieldLabel>Plan</FieldLabel>
      <Select defaultValue="pro">
        <SelectTrigger placeholder="Choose a plan" />
        <SelectContent>
          <SelectItem value="free">Free</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  );
}
