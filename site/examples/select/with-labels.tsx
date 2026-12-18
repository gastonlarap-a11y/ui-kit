import {
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@galarap/ui";

export function SelectWithLabelsExample() {
  return (
    <Field className="max-w-3xs" name="plan">
      <FieldLabel>Plan</FieldLabel>
      <Select
        defaultValue="pro"
        items={{ free: "Free forever", pro: "Pro", enterprise: "Enterprise" }}
      >
        <SelectTrigger placeholder="Choose a plan" />
        <SelectContent>
          <SelectItem value="free">Free forever</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
          <SelectItem value="enterprise">Enterprise</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  );
}
