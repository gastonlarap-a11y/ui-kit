import {
  Field,
  FieldLabel,
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectTrigger,
} from "@galarap/ui";

export function SelectGroupedExample() {
  return (
    <Field className="max-w-3xs" name="region">
      <FieldLabel>Region</FieldLabel>
      <Select>
        <SelectTrigger placeholder="Choose a region" />
        <SelectContent>
          <SelectGroup>
            <SelectGroupLabel>Europe</SelectGroupLabel>
            <SelectItem value="eu-west">Ireland</SelectItem>
            <SelectItem value="eu-central">Frankfurt</SelectItem>
          </SelectGroup>
          <SelectGroup>
            <SelectGroupLabel>Americas</SelectGroupLabel>
            <SelectItem value="us-east">Virginia</SelectItem>
            <SelectItem value="sa-east">Sao Paulo</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  );
}
