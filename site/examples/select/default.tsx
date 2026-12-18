import {
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@galarap/ui";

export function SelectExample() {
  return (
    <Field className="max-w-3xs" name="plan">
      <FieldLabel>Plan</FieldLabel>
      <Select>
        <SelectTrigger placeholder="Choose a plan" />
        <SelectContent>
          <SelectItem value="free">Free</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
          <SelectItem value="enterprise">Enterprise</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  );
}
